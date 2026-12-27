---
page_id: teaching
layout: page
permalink: /teaching/
title: teaching
description: Courses I teach and class materials.
nav: true
nav_order: 4
---

Here you will find syllabi, lessons and downloadable materials for the courses I teach.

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
