---
layout: post
title: matemáticas y widgets interactivos
date: 2026-12-26 12:00:00-0300
description: Ejemplo de entrada con ecuaciones, un gráfico interactivo propio, plotly y diagramas.
tags: math teaching
categories: ejemplos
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

Esta entrada sirve como plantilla: muestra todo lo que puedes usar en entradas, proyectos y clases.

## Ecuaciones

Las fórmulas se escriben en LaTeX y las renderiza MathJax. En línea: $e^{i\pi} + 1 = 0$. En bloque:

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
\qquad
\nabla \cdot \mathbf{E} = \frac{\rho}{\varepsilon_0}
$$

Con numeración y referencias:

\begin{equation}
\label{eq:taylor}
f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x-a)^n
\end{equation}

La ecuación \eqref{eq:taylor} es la serie de Taylor.

## Widget propio: graficador de funciones

Mueve los deslizadores para cambiar los parámetros de $f(x) = a\sin(bx + c)$:

{% include widget.liquid name="function-plotter" config='{"expr": "a*Math.sin(b*x + c)", "tex": "f(x) = a\\sin(bx + c)", "params": {"a": [0, 3, 1], "b": [0.5, 5, 1], "c": [-3.14, 3.14, 0]}}' caption="Graficador interactivo (assets/js/widgets/function-plotter.js)." %}

El mismo widget sirve para cualquier expresión, por ejemplo una gaussiana:

{% include widget.liquid name="function-plotter" config='{"expr": "Math.exp(-((x-m)**2)/(2*s*s))/(s*Math.sqrt(2*Math.PI))", "tex": "\\mathcal{N}(x;\\mu,\\sigma)", "params": {"m": [-3, 3, 0], "s": [0.3, 3, 1]}, "x": [-6, 6], "y": [-0.1, 1.4]}' %}

## Gráfico con plotly

```plotly
{
  "data": [
    { "x": [1, 2, 3, 4, 5], "y": [1, 4, 9, 16, 25], "type": "scatter", "name": "x²" },
    { "x": [1, 2, 3, 4, 5], "y": [1, 8, 27, 64, 125], "type": "scatter", "name": "x³", "yaxis": "y2" }
  ],
  "layout": { "title": { "text": "Potencias" }, "yaxis2": { "overlaying": "y", "side": "right" } }
}
```

## Diagrama con mermaid

```mermaid
flowchart LR
    A[Pregunta] --> B[Modelo] --> C[Experimentos] --> D{¿Funciona?}
    D -- sí --> E[Artículo]
    D -- no --> B
```
