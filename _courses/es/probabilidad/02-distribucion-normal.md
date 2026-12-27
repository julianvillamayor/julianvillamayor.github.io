---
layout: lesson
course: probabilidad
order: 2
title: La distribución normal
description: Densidad, parámetros y estandarización.
widgets: [function-plotter]
---

La densidad de $X \sim \mathcal{N}(\mu, \sigma^2)$ es

$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right).
$$

Explora cómo cambian la posición y la forma de la curva con $\mu$ (`m`) y $\sigma$ (`s`):

{% include widget.liquid name="function-plotter" config='{"expr": "Math.exp(-((x-m)**2)/(2*s*s))/(s*Math.sqrt(2*Math.PI))", "tex": "f(x;\\mu,\\sigma)", "params": {"m": [-3, 3, 0], "s": [0.3, 3, 1]}, "x": [-6, 6], "y": [-0.1, 1.4]}' %}

Si $X \sim \mathcal{N}(\mu,\sigma^2)$, entonces $Z = \frac{X-\mu}{\sigma} \sim \mathcal{N}(0,1)$.
