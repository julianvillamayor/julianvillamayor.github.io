# julianvillamayor.github.io

Personal academic site: portfolio, publications, blog and teaching materials, in **Spanish** (default, at `/`)
and **English** (at `/en/`). Built with [Jekyll](https://jekyllrb.com/) on the
[multi-language-al-folio](https://github.com/george-gca/multi-language-al-folio) theme
([jekyll-polyglot](https://github.com/untra/polyglot) for i18n), deployed to GitHub Pages with GitHub Actions.

The original theme documentation is in [`TEMPLATE_README.md`](TEMPLATE_README.md), [`CUSTOMIZE.md`](CUSTOMIZE.md) and [`INSTALL.md`](INSTALL.md).

## Where things live

| What | Spanish | English |
|---|---|---|
| Pages (nav tabs) | `_pages/es/` | `_pages/en/` |
| Blog posts | `_posts/es/` | `_posts/en/` |
| Projects | `_projects/es/` | `_projects/en/` |
| News (home page) | `_news/es/` | `_news/en/` |
| Courses & lessons | `_courses/es/` | `_courses/en/` |
| CV | `_data/es/cv.yml` + `assets/pdf/es/cv.pdf` | `_data/en/cv.yml` + `assets/pdf/en/cv.pdf` |
| UI strings | `_data/es/strings.yml` | `_data/en/strings.yml` |

Shared (not translated): `_bibliography/papers.bib`, `_data/socials.yml`, `assets/` (images, PDFs, JS, teaching files).
Site-wide settings: `_config.yml`.

## Translations

- A translation is **the same filename** in the other language folder (for pages: same `page_id` and `permalink`).
- Translations are **optional**: if a file only exists in `es/`, the English site shows the Spanish version.
- The navbar language button links to the same page in the other language.

## Common tasks

**New blog post** – create `_posts/es/YYYY-MM-DD-slug.md` (and optionally `_posts/en/` with the same name):

```yaml
---
layout: post
title: título de la entrada
date: 2027-01-15 10:00:00-0300
description: resumen corto
tags: math research
---
```

**New project** – `_projects/es/N_name.md` with `layout: page`, `title`, `description`, `img`, `importance`
and `category` (one of `research`, `software`, `teaching`; categories are listed in `_pages/*/projects.md`
and translated in `strings.yml → categories`).

**New publication** – add a BibTeX entry to `_bibliography/papers.bib`. Extra fields: `selected={true}` (shown
on the home page), `pdf`, `code`, `slides`, `html`, `abbr`, `preview`, `bibtex_show={true}`.

**New course** – create `_courses/es/<slug>.md`:

```yaml
---
layout: course
course_id: <slug>
title: Nombre del curso
description: ...
institution: ...
term: 1.er cuatrimestre 2027
year: 2027          # used to sort courses on /teaching/
role: Docente
materials:          # optional downloads
  - name: Programa
    file: /assets/teaching/<slug>/programa.pdf
    icon: fa-file-pdf
---
```

**New lesson** – `_courses/es/<slug>/NN-name.md` with `layout: lesson`, `course: <slug>`, `order: N`, `title`,
optional `description` and `materials`. Lessons are listed on the course page in `order`, with previous/next links.
Put downloadable files in `assets/teaching/<slug>/`.

## Math and interactive content

- **Math**: LaTeX with `$...$` (inline) and `$$...$$` or `\begin{equation}` (display), rendered by MathJax.
- **Built-in widgets**, enabled per page in front matter:
  - `chart: {plotly: true}` → ` ```plotly ` code blocks (also `chartjs`, `echarts`, `vega_lite`)
  - `mermaid: {enabled: true}` → ` ```mermaid ` diagrams
  - `pseudocode: true`, `tikzjax: true`, `map: true`, `typograms: true`, Jupyter notebooks via `{% jupyter_notebook "path.ipynb" %}`
  - See the theme's demo posts upstream for examples: <https://github.com/george-gca/multi-language-al-folio/tree/main/_posts/en-us>
- **Custom widgets**: plain JS files in `assets/js/widgets/<name>.js`. To use one in a page:

  ```liquid
  ---
  widgets: [function-plotter]
  ---
  {% include widget.liquid name="function-plotter" config='{"expr": "a*x*x", "params": {"a": [-2, 2, 1]}}' %}
  ```

  The script mounts into every `<div class="widget" data-widget="<name>">` and reads its JSON `data-config`.
  `function-plotter.js` is a dependency-free example (canvas plot with sliders, follows light/dark mode).
  Styles for widgets and the teaching area are in `_sass/_custom.scss`.

## Local preview

Requires Ruby (≥ 3.1), Bundler, ImageMagick and Node.js (the JS minifier, jekyll-terser, needs a
JavaScript runtime; without it every site script is silently dropped from the build — no inline math,
dark mode, search or widgets):

```bash
sudo apt install ruby-full build-essential zlib1g-dev imagemagick nodejs
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --livereload   # http://localhost:4000 and http://localhost:4000/en/
```

Or with Docker: `docker compose up` (see `INSTALL.md`).

## Deployment

1. Create the public repository **`julianvillamayor/julianvillamayor.github.io`** on GitHub and push `main`.
2. In *Settings → Actions → General → Workflow permissions*, select **Read and write permissions**.
3. The `Deploy site` workflow builds the site and pushes it to the `gh-pages` branch.
4. In *Settings → Pages*, set **Source: Deploy from a branch**, branch **`gh-pages`**, folder `/ (root)`.

The site will be available at <https://julianvillamayor.github.io>.

## Updating the theme

```bash
git remote add template https://github.com/george-gca/multi-language-al-folio.git
git fetch template
git merge template/main --allow-unrelated-histories   # first time; resolve conflicts carefully
```
