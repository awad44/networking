import { launch, esc } from '../../shared/quiz.js';

const source = q => `<span class="source">Source: ${esc(q.source.file)} · ${esc(q.source.reference)}</span>`;

await launch({
  id: 'I3336',
  name: 'I3336',
  bank: new URL('./questions.json', import.meta.url),
  themeKey: 'i3336-theme',
  unit: 'Module',
  unitId: q => q.source.file.match(/Module-(\d+)/)?.[1] || 'cases',
  titles: { 2: 'Assets, threats & attack models' },
  intro: `<p class="eyebrow"><span class="tiny-dot"></span> I3336 / 2025–2026</p><h1>Introduction to <em>Cybersecurity.</em></h1><p class="hero-description">Practice cybersecurity foundations, network defense, identity, web security, and secure development. Use the case studies to apply those ideas.</p>`,
  stat: `<div><strong>02</strong><span>lab guides</span></div>`,
  note: `<section class="course-note"><div class="note-symbol">i</div><div><h3>Source references</h3><p>Answer explanations cite the relevant course PDF pages.</p></div><span class="note-tag">STUDY / CHECK / REPEAT</span></section>`,
  source
});
