---
permalink: /
title: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
  - /news/
  - /publications/
  - /projects/
  - /teaching/
  - /blog/
---

<h2 id="about">Duong M. Nguyen</h2>

Hey there! Duong M. Nguyen is a second-year Ph.D. student in [Computer Science](https://siebelschool.illinois.edu/) at the [University of Illinois Urbana-Champaign](https://illinois.edu/), jointly advised by [Prof. Alexander Schwing](https://www.alexander-schwing.de) and [Prof. Zhizhen Zhao](https://zhizhenz.ece.illinois.edu).

Prior to UIUC, he obtained his B.Sc. degree (advanced program) at the [Hanoi University of Science and Technology](https://hust.edu.vn/en/) under the supervision of [Prof. Phi Le Nguyen](https://scholar.google.com/citations?user=L_NKoQwAAAAJ&hl=en), and was a research assistant at the [Institute for AI Innovation and Societal Impact (AI4LIFE)](https://ai4life.hust.edu.vn/).

<h2 id="news">News</h2>

{% include news-list.html %}

<h2 id="research-interests">Research Interests</h2>

<p>
Duong's research interests are centered around machine learning and its applications, particularly trustworthy and efficient systems, spanning <span class="topic-tag topic-trust">Trustworthy &amp; Efficient ML</span>, <span class="topic-tag topic-gen">Generative Modeling</span>, and <span class="topic-tag topic-health">ML for Healthcare &amp; Security</span>.
</p>

<p>
His research spans (1) <strong>trustworthy machine learning</strong>, including model efficiency, robustness, and scalability; and (2) <strong>generative modeling</strong>, spanning both theoretical foundations and practical applications. He has experience building machine learning-driven solutions for <strong>healthcare imaging</strong> and <strong>agentic security</strong>.
</p>

<h2 id="publications">Selected Publications</h2>

{% for p in site.data.publications.papers %}{% if p.selected %}
{% include pub-card.html paper=p %}
{% endif %}{% endfor %}

<details class="more-pubs">
<summary>Other Publications</summary>
{% for p in site.data.publications.papers %}{% unless p.selected %}
{% include pub-card.html paper=p %}
{% endunless %}{% endfor %}
</details>

<h2 id="experience">Experience</h2>

<div class="edu-list">
  <div class="edu-item">
    <div class="edu-degree">Research Intern, Agent Warden Team</div>
    <div class="edu-school"><a href="https://www.dynamo.ai">Dynamo AI</a>, New York, NY</div>
    <div class="edu-time">Summer 2026</div>
  </div>
  <div class="edu-item">
    <div class="edu-degree">Graduate Researcher, MASCOT: Manufacturing Agile and Scalable Organoid Tumor Models</div>
    <div class="edu-school">ARPA-H Funded Project, University of Illinois Urbana-Champaign</div>
    <div class="edu-time">2026 &ndash; present</div>
    <div class="edu-note"><a href="https://arpa-h.gov/explore-funding/awards/1631">Project page</a> &middot; <a href="https://grainger.illinois.edu/news/stories/arpa-h-tumor-models">News</a></div>
  </div>
  <div class="edu-item">
    <div class="edu-degree">Research Intern</div>
    <div class="edu-school"><a href="https://csl.illinois.edu/">Coordinated Science Laboratory (CSL)</a>, UIUC</div>
    <div class="edu-time">2025</div>
    <div class="edu-note">Supervised by <a href="https://minhdo.ece.illinois.edu/">Prof. Minh N. Do</a></div>
  </div>
  <div class="edu-item">
    <div class="edu-degree">Research Assistant</div>
    <div class="edu-school"><a href="https://vishc.illinois.edu/">VinUni-Illinois Smart Health Center</a></div>
    <div class="edu-time">2024 &ndash; 2025</div>
  </div>
</div>

<h2 id="education">Education</h2>

<div class="edu-list">
  <div class="edu-item">
    <div class="edu-degree">Ph.D. in Computer Science</div>
    <div class="edu-school">University of Illinois Urbana-Champaign</div>
    <div class="edu-time">2025 &ndash; present</div>
    <div class="edu-note">Advised by Prof. Alexander Schwing and Prof. Zhizhen Zhao</div>
  </div>
  <div class="edu-item">
    <div class="edu-degree">B.Sc. (Advanced Program)</div>
    <div class="edu-school">Hanoi University of Science and Technology</div>
    <div class="edu-time">Graduated 2025</div>
    <div class="edu-note">Best Presentation Award, Graduation Thesis Defense</div>
  </div>
</div>

<h2 id="honors">Honors &amp; Service</h2>

<ul>
  <li>Gold Reviewer Award, ICML 2026</li>
  <li>Best Presentation Award, Graduation Thesis Defense, Hanoi University of Science and Technology, 2025</li>
</ul>
