import { launch } from '../../shared/quiz.js';

const studyResourcesView = () => "<section class=\"study-resources\" aria-labelledby=\"study-resource-heading\"><p class=\"eyebrow\">READ / VIEW / DOWNLOAD</p><h2 id=\"study-resource-heading\">Course files · Computer Network 208</h2><article class=\"study-resource-card\"><span class=\"badge\">PDF · 10 pages · 3.11 MB</span><h3>Network 1 · Comprehensive Study Notes</h3><p>Supplementary study notes by Shahd. Open the PDF to revise alongside your quiz.</p><small>Network-1-Comprehensive-Study-NotesByShahd.pdf</small><div class=\"study-resource-actions\"><a href=\"./resources/Network-1-Comprehensive-Study-NotesByShahd.pdf\" target=\"_blank\" rel=\"noopener\">Open PDF ↗</a><a href=\"./resources/Network-1-Comprehensive-Study-NotesByShahd.pdf\" download>Download PDF ↓</a></div><details class=\"study-pdf-preview\"><summary>Preview PDF here</summary><iframe title=\"Computer Network 208 study notes preview\" loading=\"lazy\" src=\"./resources/Network-1-Comprehensive-Study-NotesByShahd.pdf#toolbar=1\"></iframe><p>If your browser cannot display the preview, use Open PDF above.</p></details></article></section>";

const source = q => `<span class="source">Source: Part ${q.source.part} · PDF page ${q.source.page}</span>`;

await launch({
  id: 'lab1',
  name: 'Computer Network 208',
  bank: new URL('./questions.json', import.meta.url),
  themeKey: 'network-lab-theme',
  unit: 'Part',
  unitId: q => String(q.source.part).split('-')[0],
  intro: `<p class="eyebrow"><span class="tiny-dot"></span> COMPUTER NETWORKS / STUDY SPACE</p><h1>Make the<br>connections <em>click.</em></h1><p class="hero-description">From your first packet to your next subnet. Practice the course, understand your mistakes, and head into class with confidence.</p>`,
  stat: `<div><strong>07</strong><span>source PDFs</span></div>`,
  note: `<section class="course-note"><div class="note-symbol">i</div><div><h3>Built around your course.</h3><p>Every question is grounded in the uploaded I2208 Computer Networks notes, Parts 1–7. Calculations apply the methods in those notes. Source references use PDF page numbers, not slide numbers.</p></div><span class="note-tag">STUDY / CHECK / REPEAT</span></section>`,
  resources: studyResourcesView,
  footer: `<footer class="site-footer"><a href="../concept-maps.html">Explore concept maps ↗</a><span>networklab <span>·</span> Made for learning together. · © MOUTASEM-AWAD</span><span>Computer Network 208 · Parts 1–7</span></footer>`,
  source
});
