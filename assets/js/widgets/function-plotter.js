/*
 * function-plotter: interactive plot of y = f(x; params) with sliders.
 *
 * Usage in a page/post (front matter: `widgets: [function-plotter]`):
 *   {% include widget.liquid name="function-plotter"
 *      config='{"expr": "a*Math.sin(b*x + c)", "tex": "f(x) = a\\sin(bx + c)",
 *               "params": {"a": [0, 3, 1], "b": [0.5, 5, 1], "c": [-3.14, 3.14, 0]},
 *               "x": [-6.28, 6.28], "y": [-3.5, 3.5]}' %}
 *
 * params: name -> [min, max, initial]; expr is a JavaScript expression in x and the params.
 * Dependency-free (canvas), follows the site's light/dark theme.
 */
(function () {
  "use strict";

  const DEFAULTS = {
    expr: "a*Math.sin(b*x + c)",
    tex: "f(x) = a\\sin(bx + c)",
    params: { a: [0, 3, 1], b: [0.5, 5, 1], c: [-3.14, 3.14, 0] },
    x: [-2 * Math.PI, 2 * Math.PI],
    y: [-3.5, 3.5],
    height: 320,
  };

  function cssVar(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  function niceStep(range) {
    const raw = range / 8;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / mag;
    return (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
  }

  function mount(el) {
    if (el.dataset.mounted) return;
    el.dataset.mounted = "true";
    el.innerHTML = "";

    let cfg = {};
    try {
      cfg = el.dataset.config ? JSON.parse(el.dataset.config) : {};
    } catch (e) {
      el.textContent = "function-plotter: invalid JSON in config";
      return;
    }
    cfg = Object.assign({}, DEFAULTS, cfg);

    const names = Object.keys(cfg.params);
    let f;
    try {
      f = new Function("x", ...names, '"use strict"; return (' + cfg.expr + ");");
    } catch (e) {
      el.textContent = "function-plotter: invalid expression";
      return;
    }

    const values = {};
    names.forEach((n) => (values[n] = cfg.params[n][2]));

    const canvas = document.createElement("canvas");
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", cfg.tex || cfg.expr);
    el.appendChild(canvas);

    const controls = document.createElement("div");
    controls.className = "widget-controls";
    names.forEach((n) => {
      const [min, max, init] = cfg.params[n];
      const label = document.createElement("label");
      const input = document.createElement("input");
      const out = document.createElement("output");
      input.type = "range";
      input.min = min;
      input.max = max;
      input.step = (max - min) / 200;
      input.value = init;
      out.textContent = Number(init).toFixed(2);
      input.addEventListener("input", () => {
        values[n] = parseFloat(input.value);
        out.textContent = values[n].toFixed(2);
        draw();
      });
      label.append(n, input, out);
      controls.appendChild(label);
    });
    el.appendChild(controls);

    if (cfg.tex) {
      const formula = document.createElement("div");
      formula.className = "widget-formula";
      formula.textContent = "\\(" + cfg.tex + "\\)";
      el.appendChild(formula);
      if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([formula]);
    }

    function draw() {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth || el.clientWidth;
      const h = cfg.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.height = h + "px";
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);

      const [x0, x1] = cfg.x;
      const [y0, y1] = cfg.y;
      const sx = (x) => ((x - x0) / (x1 - x0)) * w;
      const sy = (y) => h - ((y - y0) / (y1 - y0)) * h;

      const text = cssVar("--global-text-color", "#000");
      const light = cssVar("--global-text-color-light", "#888");
      const grid = cssVar("--global-divider-color", "rgba(0,0,0,.1)");
      const theme = cssVar("--global-theme-color", "#b509ac");

      ctx.clearRect(0, 0, w, h);
      ctx.font = "11px sans-serif";

      // grid + tick labels
      const gx = niceStep(x1 - x0);
      const gy = niceStep(y1 - y0);
      ctx.strokeStyle = grid;
      ctx.fillStyle = light;
      ctx.lineWidth = 1;
      for (let x = Math.ceil(x0 / gx) * gx; x <= x1; x += gx) {
        ctx.beginPath();
        ctx.moveTo(sx(x), 0);
        ctx.lineTo(sx(x), h);
        ctx.stroke();
        if (Math.abs(x) > 1e-9) ctx.fillText(+x.toFixed(2), sx(x) + 2, Math.min(Math.max(sy(0) + 12, 12), h - 2));
      }
      for (let y = Math.ceil(y0 / gy) * gy; y <= y1; y += gy) {
        ctx.beginPath();
        ctx.moveTo(0, sy(y));
        ctx.lineTo(w, sy(y));
        ctx.stroke();
        if (Math.abs(y) > 1e-9) ctx.fillText(+y.toFixed(2), Math.min(Math.max(sx(0) + 3, 3), w - 30), sy(y) - 2);
      }

      // axes
      ctx.strokeStyle = text;
      ctx.beginPath();
      if (y0 <= 0 && y1 >= 0) {
        ctx.moveTo(0, sy(0));
        ctx.lineTo(w, sy(0));
      }
      if (x0 <= 0 && x1 >= 0) {
        ctx.moveTo(sx(0), 0);
        ctx.lineTo(sx(0), h);
      }
      ctx.stroke();

      // curve (break the path on non-finite values / jumps)
      ctx.strokeStyle = theme;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      let pen = false;
      const args = names.map((n) => values[n]);
      for (let px = 0; px <= w; px++) {
        const x = x0 + (px / w) * (x1 - x0);
        let y;
        try {
          y = f(x, ...args);
        } catch (e) {
          y = NaN;
        }
        if (!Number.isFinite(y) || Math.abs(y) > 1e6) {
          pen = false;
          continue;
        }
        const py = sy(y);
        pen ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        pen = true;
      }
      ctx.stroke();
    }

    draw();
    window.addEventListener("resize", draw);
    // redraw when the site theme toggles (al-folio sets data-theme on <html>)
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  function mountAll() {
    document.querySelectorAll('.widget[data-widget="function-plotter"]').forEach(mount);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll);
  else mountAll();
})();
