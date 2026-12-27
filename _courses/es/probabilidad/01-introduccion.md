---
layout: lesson
course: probabilidad
order: 1
title: Espacios de probabilidad
description: Experimentos aleatorios, eventos y axiomas de Kolmogorov.
materials:
  - name: Datos de ejemplo (CSV)
    file: /assets/teaching/probabilidad/datos.csv
    icon: fa-file-csv
---

Un **espacio de probabilidad** es una terna $(\Omega, \mathcal{F}, P)$ donde $P$ cumple:

1. $P(A) \ge 0$ para todo $A \in \mathcal{F}$,
2. $P(\Omega) = 1$,
3. $P\left(\bigcup_{i} A_i\right) = \sum_i P(A_i)$ si los $A_i$ son disjuntos.

De los axiomas se deduce, por ejemplo, $P(A^c) = 1 - P(A)$.
