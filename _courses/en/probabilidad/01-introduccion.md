---
layout: lesson
course: probabilidad
order: 1
title: Probability spaces
description: Random experiments, events and Kolmogorov's axioms.
materials:
  - name: Sample data (CSV)
    file: /assets/teaching/probabilidad/datos.csv
    icon: fa-file-csv
---

A **probability space** is a triple $(\Omega, \mathcal{F}, P)$ where $P$ satisfies:

1. $P(A) \ge 0$ for every $A \in \mathcal{F}$,
2. $P(\Omega) = 1$,
3. $P\left(\bigcup_{i} A_i\right) = \sum_i P(A_i)$ for disjoint $A_i$.

From the axioms it follows, for instance, that $P(A^c) = 1 - P(A)$.
