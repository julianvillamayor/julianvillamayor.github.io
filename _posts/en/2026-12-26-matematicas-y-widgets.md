---
layout: post
title: math and interactive widgets
date: 2026-12-26 12:00:00-0300
description: Example post with equations, a custom interactive plot, plotly and diagrams.
tags: math teaching
categories: examples
related_posts: false
toc:
  sidebar: left
widgets: [function-plotter]
chart:
  plotly: true
mermaid:
  enabled: true
  zoomable: true
---

This post is a template: it shows everything you can use in posts, projects and lessons.

## Equations

Formulas are written in LaTeX and rendered by MathJax. Inline: $e^{i\pi} + 1 = 0$. Display:

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
\qquad
\nabla \cdot \mathbf{E} = \frac{\rho}{\varepsilon_0}
$$

With numbering and references:

\begin{equation}
\label{eq:taylor}
f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x-a)^n
\end{equation}

Equation \eqref{eq:taylor} is the Taylor series.

## Custom widget: function plotter

Move the sliders to change the parameters of $f(x) = a\sin(bx + c)$:

{% include widget.liquid name="function-plotter" config='{"expr": "a*Math.sin(b*x + c)", "tex": "f(x) = a\\sin(bx + c)", "params": {"a": [0, 3, 1], "b": [0.5, 5, 1], "c": [-3.14, 3.14, 0]}}' caption="Interactive plotter (assets/js/widgets/function-plotter.js)." %}

The same widget works for any expression, e.g. a Gaussian:

{% include widget.liquid name="function-plotter" config='{"expr": "Math.exp(-((x-m)**2)/(2*s*s))/(s*Math.sqrt(2*Math.PI))", "tex": "\\mathcal{N}(x;\\mu,\\sigma)", "params": {"m": [-3, 3, 0], "s": [0.3, 3, 1]}, "x": [-6, 6], "y": [-0.1, 1.4]}' %}

## Plotly chart

```plotly
{
  "data": [
    { "x": [1, 2, 3, 4, 5], "y": [1, 4, 9, 16, 25], "type": "scatter", "name": "x²" },
    { "x": [1, 2, 3, 4, 5], "y": [1, 8, 27, 64, 125], "type": "scatter", "name": "x³", "yaxis": "y2" }
  ],
  "layout": { "title": { "text": "Powers" }, "yaxis2": { "overlaying": "y", "side": "right" } }
}
```

## Mermaid diagram

```mermaid
flowchart LR
    A[Question] --> B[Model] --> C[Experiments] --> D{Works?}
    D -- yes --> E[Paper]
    D -- no --> B
```
