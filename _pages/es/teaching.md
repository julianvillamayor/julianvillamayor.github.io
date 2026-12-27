---
page_id: teaching
layout: page
permalink: /teaching/
title: docencia
description: Cursos que dicto y materiales de clase.
nav: true
nav_order: 4
---

Aquí encontrarás los programas, clases y materiales descargables de los cursos en los que participo como docente.

{% assign courses = site.courses | where: 'layout', 'course' | sort: 'year' | reverse %}
{% assign strings = site.data[site.active_lang].strings.teaching %}

{% if courses.size > 0 %}
<ul class="course-list">
  {% for course in courses %}
    <li>
      <h3 class="mb-1"><a href="{{ course.url | relative_url }}">{{ course.title }}</a></h3>
      <div class="item-meta">
        {% if course.institution %}{{ course.institution }}{% endif %}
        {% if course.term %} &middot; {{ course.term }}{% endif %}
        {% if course.role %} &middot; {{ course.role }}{% endif %}
      </div>
      {% if course.description %}<p class="mb-0">{{ course.description }}</p>{% endif %}
    </li>
  {% endfor %}
</ul>
{% else %}
<p>{{ strings.no_courses }}</p>
{% endif %}
