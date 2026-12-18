import { launch } from '../../shared/quiz.js';

const studyResourcesView = () => "<section class=\"study-resources\" aria-labelledby=\"study-resource-heading\"><p class=\"eyebrow\">READ / VIEW / DOWNLOAD</p><h2 id=\"study-resource-heading\">Course files · Administration &amp; Security 304</h2><article class=\"study-resource-card\"><span class=\"badge\">PDF · 9 pages · 1.40 MB</span><h3>Administration &amp; Security · Study Notes</h3><p>Supplementary study notes by Shahd. Open the PDF to revise alongside your quiz.</p><small>Network-Adminstration-and-SecurityByShahd.pdf</small><div class=\"study-resource-actions\"><a href=\"./resources/Network-Adminstration-and-SecurityByShahd.pdf\" target=\"_blank\" rel=\"noopener\">Open PDF ↗</a><a href=\"./resources/Network-Adminstration-and-SecurityByShahd.pdf\" download>Download PDF ↓</a></div><details class=\"study-pdf-preview\"><summary>Preview PDF here</summary><iframe title=\"Administration &amp; Security 304 study notes preview\" loading=\"lazy\" src=\"./resources/Network-Adminstration-and-SecurityByShahd.pdf#toolbar=1\"></iframe><p>If your browser cannot display the preview, use Open PDF above.</p></details></article></section>";

const source = q => `<span class="source">Source: ${q.source.part === "5-Exercises" ? "Part 5 Exercises" : `Part ${q.source.part}`} · PDF page ${q.source.page}</span>`;

await launch({
  id: 'lab2',
  name: 'Administration &amp; Security 304',
  bank: new URL('./questions.json', import.meta.url),
  themeKey: 'network2-lab-theme',
  unit: 'Part',
  unitId: q => String(q.source.part).split('-')[0],
  intro: `<p class="eyebrow"><span class="tiny-dot"></span> NETWORK ADMINISTRATION &amp; SECURITY / STUDY SPACE</p><h1>Make the<br>connections <em>click.</em></h1><p class="hero-description">From your first route to a secure connection. Practice the course, understand your mistakes, and head into class with confidence.</p>`,
  stat: `<div><strong>08</strong><span>source PDFs</span></div>`,
  note: `<section class="course-note"><div class="note-symbol">i</div><div><h3>Built around your course.</h3><p>Every question is grounded in the uploaded I3304 Network Administration and Security notes, Parts 1–7 and Part 5 Exercises. Calculations apply the methods in those notes. Source references use PDF page numbers, not slide numbers.</p></div><span class="note-tag">STUDY / CHECK / REPEAT</span></section>`,
  resources: studyResourcesView,
  footer: `<footer class="site-footer"><a href="../concept-maps.html">Explore concept maps ↗</a><span>networklab <span>·</span> Made for learning together. · © MOUTASEM-AWAD</span><span>Administration &amp; Security 304 · 8 PDFs</span></footer>`,
  source
});
