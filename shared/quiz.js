import { openProgress } from './progress.js';

const root = document.querySelector('#root');
const levels = ['Normal', 'Medium', 'Hard'];
const levelCopy = ['Build your foundations', 'Connect the concepts', 'Work through the challenge'];
const selected = new Set();
const state = {
  screen: 'home', level: 'Normal', topic: 'All topics', length: '10', mode: 'practice',
  sessionMode: 'practice', session: [], answers: {}, index: 0, locked: false,
  missedOnly: false, runPool: [], completedIds: new Set(), batchSize: 10, collection: ''
};
let course, questions, byId, topics, units, progress;
let theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

export const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const btn = (action, text, cls = 'primary', attrs = '') => `<button type="button" class="${cls}" data-action="${action}" ${attrs}>${text}</button>`;
const source = q => course.source(q);
const countLabel = n => n + (n === 1 ? ' question' : ' questions');
const paths = {
  star: 'M12 2.6 15 8.8l6.8 1-4.9 4.8 1.1 6.8-6-3.2-6 3.2 1.1-6.8-4.9-4.8 6.8-1Z',
  retry: 'M4 11a8 8 0 1 1 2 6M4 4v7h7',
  history: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2',
  next: 'm9 6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
  close: 'M6 6l12 12M6 18 18 6',
  device: 'M3 4h18v13H3ZM8 21h8M12 17v4',
  sparkle: 'M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z'
};
const icon = name => `<svg class="study-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

function matchesUnit(q) {
  return !selected.size || selected.has(course.unitId(q));
}
function pool(level = state.level) {
  return questions.filter(q => matchesUnit(q)
    && (level === 'All' || q.difficulty === level)
    && (state.topic === 'All topics' || q.topic === state.topic));
}
function sessionCount(list) {
  return state.length === 'all' ? list.length : Math.min(Number(state.length), list.length);
}
function missed() {
  return state.session.filter(q => state.answers[q.id] !== q.correctIndex);
}
function start(list, count) {
  if (!list.length) return;
  state.session = shuffle(list).slice(0, count).map(q => ({ ...q, order: shuffle([0, 1, 2, 3]) }));
  state.sessionMode = state.collection ? 'practice' : state.mode;
  state.answers = {};
  state.index = 0;
  state.locked = false;
  state.missedOnly = false;
  state.screen = 'quiz';
  render(true);
}
function startRun(collection = '') {
  const list = collection ? progress.data[collection].map(id => byId.get(id)).filter(Boolean) : pool();
  if (!list.length) return;
  state.collection = collection;
  state.runPool = list;
  state.completedIds = new Set();
  state.batchSize = sessionCount(list);
  start(list, state.batchSize);
}
function remaining() {
  return state.runPool.filter(q => !state.completedIds.has(q.id));
}
function continueRun(all = false) {
  const available = remaining();
  start(available, all ? available.length : state.batchSize);
}
function next() {
  if (state.index + 1 === state.session.length) {
    progress.finish(state.session, state.answers, state.sessionMode);
    state.session.forEach(q => state.completedIds.add(q.id));
    state.screen = 'results';
  } else {
    state.index++;
    state.locked = false;
  }
  render(true);
}

function unitName(id) {
  return id === 'cases' ? 'Case studies' : course.unit + ' ' + id;
}
function selectedLabel() {
  if (!selected.size || selected.size === units.length) return 'All ' + course.unit.toLowerCase() + 's';
  const ids = units.filter(u => selected.has(u.id)).map(u => u.id);
  if (ids.length === 1) return unitName(ids[0]);
  if (ids.length > 3 || ids.includes('cases')) return ids.length + ' selected';
  return course.unit + 's ' + ids.join(', ');
}

function lecturePicker() {
  return `<div class="lecture-picker">
    <div class="picker-label"><span id="lecture-label">${course.unit}</span><small>Select one or more</small></div>
    ${btn('lectures', `<span id="lecture-choice">${selectedLabel()}</span>${icon('down')}`, 'lecture-toggle',
      'aria-expanded="false" aria-labelledby="lecture-label lecture-choice" aria-controls="lecture-menu"')}
    <div id="lecture-menu" role="group" aria-labelledby="lecture-label" hidden>
      <div class="picker-top">
        ${btn('all-lectures', 'All ' + course.unit.toLowerCase() + 's', 'all-units')}
        <span class="unit-count">${countLabel(pool().length)}</span>
        ${btn('close-picker', 'Done', 'picker-done')}
      </div>
      <div class="unit-list">
        ${units.map(u => `<label>
          <input type="checkbox" data-lecture="${u.id}" ${selected.has(u.id) ? 'checked' : ''}>
          <span>${unitName(u.id)}${u.title ? ' · ' + esc(u.title) : ''}</span>
        </label>`).join('')}
      </div>
    </div>
  </div>`;
}
function topicsView() {
  const relevant = new Set(questions.filter(matchesUnit).map(q => q.topic));
  return ['All topics', ...topics.filter(t => relevant.has(t))]
    .map(t => `<option ${state.topic === t ? 'selected' : ''}>${esc(t)}</option>`).join('');
}
function readyView() {
  const list = pool();
  return `<strong>${countLabel(sessionCount(list))} ready</strong>
    <p>${list.length ? list.length + ' match your selection · shuffled every session' : 'Try a different level or choose All topics.'}</p>`;
}
function updateUnits() {
  // Update the counts in place so keyboard focus and scroll stay in the open checklist.
  state.topic = 'All topics';
  root.querySelector('#lecture-choice').textContent = selectedLabel();
  root.querySelector('[data-setting="topic"]').innerHTML = topicsView();
  root.querySelector('.builder-count').innerHTML = readyView();
  root.querySelector('.unit-count').textContent = countLabel(pool().length);
  root.querySelectorAll('.level-card').forEach(card => {
    card.querySelector('.level-count').textContent = countLabel(pool(card.dataset.value).length);
  });
  root.querySelector('[data-action="start"]').disabled = !pool().length;
}
function showPicker(open, restoreFocus = false) {
  const menu = root.querySelector('#lecture-menu');
  const button = root.querySelector('.lecture-toggle');
  if (!menu) return;
  menu.hidden = !open;
  button.setAttribute('aria-expanded', String(open));
  if (open) {
    const rect = button.getBoundingClientRect();
    const below = innerHeight - rect.bottom;
    const above = rect.top;
    menu.classList.toggle('open-up', below < 365 && above > below);
    menu.style.setProperty('--picker-space', Math.max(125, Math.max(above, below) - 82) + 'px');
    menu.querySelector('.all-units').focus({ preventScroll: true });
  } else if (restoreFocus) button.focus({ preventScroll: true });
}
document.addEventListener('click', event => {
  if (!event.target.closest('.lecture-picker')) showPicker(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && root.querySelector('#lecture-menu:not([hidden])')) {
    event.preventDefault();
    showPicker(false, true);
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.lecture-picker')) showPicker(false);
});


const mark = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 12 28 20 12 28Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4"/><circle cx="28" cy="20" r="4"/><circle cx="12" cy="28" r="4"/></svg>`;
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
  return result;
}
function art() { return `<div class="network-art" aria-hidden="true"><div class="art-top"><span>THE LEARNING NETWORK</span><span class="live-dot">CONNECTED</span></div><svg viewBox="0 0 420 260"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#7d9386" opacity=".25"/></pattern></defs><rect width="420" height="260" fill="url(#dots)"/><g stroke="#8ea787" stroke-width="1.3" fill="none"><path d="M70 70 200 130 335 65M70 200 200 130 340 200M70 70 70 200M335 65 340 200M200 130 205 30M200 130 205 235"/><path d="M70 70 335 65M70 200 340 200" stroke-dasharray="4 6" opacity=".5"/></g><g fill="#263d32" stroke="#94b478"><circle cx="70" cy="70" r="23"/><circle cx="335" cy="65" r="23"/><circle cx="70" cy="200" r="23"/><circle cx="340" cy="200" r="23"/><circle cx="205" cy="30" r="8"/><circle cx="205" cy="235" r="8"/></g><circle cx="200" cy="130" r="40" fill="#c6ed86"/><circle cx="200" cy="130" r="49" fill="none" stroke="#c6ed86" opacity=".35"/><g font-family="monospace" font-size="12" fill="#c6ed86" text-anchor="middle"><text x="70" y="74">01</text><text x="335" y="69">02</text><text x="70" y="204">03</text><text x="340" y="204">04</text><text x="200" y="134" fill="#152925" font-weight="bold">YOU</text></g></svg><div class="art-bottom"><span>CONCEPT → PRACTICE → CONFIDENCE</span><span>↗</span></div></div>`; }

function quizView() {
  const q = state.session[state.index], answer = state.answers[q.id], reveal = state.locked && state.sessionMode === 'practice';
  return `<section class="quiz-layout"><div class="quiz-top">${btn('exit', '← Leave session', 'text-button')}<span>${state.sessionMode === 'practice' ? 'Practice' : 'Exam'} mode · ${countLabel(state.session.length)}</span></div><div class="progress-heading"><span>Question ${state.index + 1} of ${state.session.length}</span><span>${Math.round(state.index / state.session.length * 100)}% complete</span></div><div class="progress" role="progressbar" aria-label="Quiz progress" aria-valuenow="${state.index}" aria-valuemin="0" aria-valuemax="${state.session.length}"><div style="width:${state.index / state.session.length * 100}%"></div></div>
  <article class="question-card"><div class="question-meta"><span class="badge ${q.difficulty.toLowerCase()}">${q.difficulty}</span><span>${unitName(course.unitId(q))} · ${esc(q.topic)}</span><span class="question-id">${q.id.toUpperCase()}</span>${saveButton(q)}</div><h1 tabindex="-1" class="question-title">${esc(q.prompt)}</h1><p class="instruction">Select one answer.</p><div class="options" role="group" aria-label="Answer options">${q.order.map((o, pos) => {
    const selected = answer === o, correct = o === q.correctIndex;
    return btn('answer', `<span class="option-letter">${'ABCD'[pos]}</span><span>${esc(q.options[o])}</span>${reveal && (correct || selected) ? `<span class="option-status">${correct ? '✓ Correct' : '✕ Your answer'}</span>` : ''}`, `option ${selected ? 'selected' : ''} ${reveal && correct ? 'correct' : ''} ${reveal && selected && !correct ? 'incorrect' : ''}`, `data-value="${o}" aria-pressed="${selected}" ${state.locked ? 'disabled' : ''}`);
  }).join('')}</div>
  ${reveal ? `<div class="feedback ${answer === q.correctIndex ? 'success' : ''}" role="status"><strong>${answer === q.correctIndex ? 'That’s right.' : 'A connection to revisit.'}</strong><p>${esc(q.explanation)}</p>${source(q)}</div>` : ''}
  <div class="question-footer"><span>${state.sessionMode === 'exam' ? 'Answers revealed at the end' : state.locked ? 'Take a moment to understand why.' : 'No timer. Take your time.'}</span>${state.locked ? btn('next', `${state.index + 1 === state.session.length ? 'See results' : 'Next question'} →`) : btn('check', `${state.sessionMode === 'practice' ? 'Check answer' : state.index + 1 === state.session.length ? 'Finish session' : 'Save &amp; continue'} →`, 'primary', answer === undefined ? 'disabled' : '')}</div></article></section>`;
}
function resultsView() {
  const available = remaining(), nextCount = Math.min(state.batchSize, available.length);
  const wrong = missed(), correct = state.session.length - wrong.length, percent = Math.round(correct / state.session.length * 100);
  return `<section class="results"><p class="eyebrow">SESSION COMPLETE / KEEP CONNECTING</p><div class="result-hero"><div><h1 tabindex="-1">${percent >= 80 ? 'Great connections.' : percent >= 50 ? 'You’re getting there.' : 'A starting point to grow.'}</h1><p>${correct} correct out of ${state.session.length}. ${wrong.length ? 'Review the explanations below and give the tricky ones another try.' : 'You answered every question correctly. Try another level or topic next.'}</p><p class="run-progress">${state.completedIds.size} of ${state.runPool.length} questions completed in this selection. ${available.length ? `${available.length} remaining.` : 'You have completed this selection.'}</p><div class="result-actions">${available.length ? btn('continue', `Next ${nextCount} questions →`) : ''}${available.length > nextCount ? btn('continue-all', `Do all ${available.length} remaining`, 'secondary') : ''}${btn('home', 'New session ↗')}${wrong.length ? btn('retry', `Retry ${wrong.length} missed`, 'secondary') : ''}${btn('restart', 'Restart this set ↻', 'text-button')}</div></div><div class="score-circle" style="--score:${percent}%"><div><strong>${percent}<small>%</small></strong><span>YOUR SCORE</span></div></div></div>
  <div class="topic-results"><h2>By topic</h2>${topics.filter(t => state.session.some(q => q.topic === t)).map(t => { const subset = state.session.filter(q => q.topic === t), n = subset.filter(q => state.answers[q.id] === q.correctIndex).length; return `<div class="topic-row"><span>${esc(t)}</span><div class="mini-progress"><div style="width:${n / subset.length * 100}%"></div></div><strong>${n} / ${subset.length}</strong></div>`; }).join('')}</div>
  <div class="review-heading"><div><p class="eyebrow">02 / UNDERSTAND THE WHY</p><h2>Review your answers</h2></div>${btn('review', state.missedOnly ? 'Show all answers' : 'Show missed only', 'secondary', `aria-pressed="${state.missedOnly}"`)}</div>
  ${state.missedOnly && !wrong.length ? '<p class="empty-state">Nothing to revisit — all answers are correct.</p>' : ''}
  ${(state.missedOnly ? wrong : state.session).map(q => reviewCard(q, state.answers[q.id])).join('')}</section>`;
}


function momentumView() {
  const { correct, total, sessions, saved, missed } = progress.data;
  const accuracy = total ? Math.round(100 * correct / total) : 0;
  return `<aside id="momentum" class="momentum" aria-labelledby="momentum-title">
    <div class="momentum-heading"><h2 id="momentum-title">Your momentum</h2>${icon('sparkle')}</div>
    <div class="accuracy"><strong>${total ? accuracy + '%' : '—'}</strong> accuracy</div>
    <div class="accuracy-track" aria-hidden="true"><div style="width:${accuracy}%"></div></div>
    <p class="accuracy-note">${total ? `${correct} of ${total} correct · ${sessions} session${sessions === 1 ? '' : 's'}` : 'Finish a session to see your progress.'}</p>
    <div class="momentum-actions">
      ${btn('missed', `${icon('retry')} Retry missed questions <span>${missed.length}</span>`, 'momentum-action', missed.length ? '' : 'disabled')}
      ${btn('saved', `${icon('star')} Saved questions <span>${saved.length}</span>`, 'momentum-action', 'aria-haspopup="dialog"')}
      ${btn('history', `${icon('history')} Session history ${icon('next')}`, 'momentum-action', 'aria-haspopup="dialog"')}
    </div>
    <p class="storage-note">${icon('device')}${progress.memoryOnly ? 'Storage unavailable. Progress lasts for this tab.' : 'Progress is saved in this browser.'}</p>
  </aside>`;
}
function saveButton(q) {
  const saved = progress.data.saved.includes(q.id);
  return btn('save-question', `${icon('star')}<span>${saved ? 'Saved' : 'Save'}</span>`, 'save-question',
    `data-value="${q.id}" aria-label="${saved ? 'Unsave' : 'Save'} question ${q.id.toUpperCase()}" aria-pressed="${saved}"`);
}
function reviewCard(q, answer) {
  const correct = answer === q.correctIndex;
  const order = q.order || [0, 1, 2, 3];
  return `<article class="review-card">
    <div class="question-meta">
      <span class="${correct ? 'review-correct' : 'review-incorrect'}">${correct ? '✓ Correct' : '✕ Incorrect'}</span>
      <span>${q.difficulty} · ${esc(q.topic)}</span>
      <span class="question-id">${q.id.toUpperCase()}</span>${saveButton(q)}
    </div>
    <h3>${esc(q.prompt)}</h3>
    <div class="review-options">${order.map((o, i) => `<div class="review-option ${o === q.correctIndex ? 'correct' : answer === o ? 'incorrect' : ''}">
      <span>${'ABCD'[i]}.</span><span>${esc(q.options[o])}</span>
      <small>${o === q.correctIndex ? '✓ Correct answer' : answer === o ? '✕ Your answer' : ''}</small>
    </div>`).join('')}</div>
    <p class="review-explanation">${esc(q.explanation)}</p>${source(q)}
  </article>`;
}
function savedView() {
  const list = progress.data.saved.map(id => byId.get(id));
  if (!list.length) return '<p class="empty-state">Select the star on a question during a quiz or review to save it here.</p>';
  return `<div class="library-tools"><span>${countLabel(list.length)}</span>
    ${btn('practice-saved', 'Practice saved questions', 'primary')}</div>
    ${list.map(q => `<div class="saved-item">
      <div><small>${unitName(course.unitId(q))} · ${q.difficulty} · ${q.id.toUpperCase()}</small><p>${esc(q.prompt)}</p></div>
      ${saveButton(q)}
    </div>`).join('')}`;
}
function historyView() {
  const { history, sessions } = progress.data;
  if (!history.length) return '<p class="empty-state">Finish a practice session or exam to see your scores and review your answers here.</p>';
  return `<p class="history-caption">${sessions > history.length ? 'Showing the latest ' + history.length + ' sessions.' : 'Choose a session to review your answers.'}</p>
    ${history.map((item, index) => {
      const date = new Date(item.time).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
      const total = item.answers.length;
      const mode = item.mode === 'exam' ? 'Exam' : 'Practice';
      const ids = new Set(item.answers.map(([id]) => byId.get(id)).filter(Boolean).map(course.unitId));
      const unitText = units.filter(u => ids.has(u.id)).map(u => unitName(u.id)).join(', ');
      return btn('record', `<div><strong>${mode} · ${item.correct}/${total} correct</strong>
        <small>${esc(date)}</small><small>${esc(unitText)}</small></div>
        <b>${Math.round(100 * item.correct / total)}%</b>${icon('next')}`,
        'history-row', `data-value="${index}"`);
    }).join('')}`;
}
function showLibrary(view, index) {
  const dialog = root.querySelector('.library');
  dialog.dataset.view = view;
  let title = view === 'saved' ? 'Saved questions' : 'Session history';
  let content;
  if (view === 'record') {
    const entry = progress.data.history[index];
    title = `Session review · ${entry.correct}/${entry.answers.length}`;
    content = btn('history', '← Session history', 'text-button') + entry.answers.map(([id, answer, order]) => {
      const q = byId.get(id);
      if (!q) return '<p>This question is no longer available.</p>';
      const originalOrder = Array.isArray(order) && order.length === 4 && [0, 1, 2, 3].every(i => order.includes(i));
      return reviewCard(originalOrder ? { ...q, order } : q, answer);
    }).join('');
  } else content = view === 'saved' ? savedView() : historyView();
  dialog.innerHTML = `<div class="library-top"><h2 id="library-title">${title}</h2>
    ${btn('close-library', icon('close'), 'close-library', 'aria-label="Close"')}</div>
    <div class="library-content">${content}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('.close-library').focus({ preventScroll: true });
}
function toggleSaved(button) {
  const id = button.dataset.value;
  progress.toggle(id);
  const dialog = button.closest('.library');
  if (dialog?.dataset.view === 'saved') {
    const item = button.closest('.saved-item');
    const nextItem = item.nextElementSibling || item.previousElementSibling;
    const nextId = nextItem?.querySelector('.save-question')?.dataset.value;
    const y = dialog.scrollTop;
    showLibrary('saved');
    dialog.scrollTop = y;
    dialog.querySelector(`.save-question[data-value="${nextId}"]`)?.focus({ preventScroll: true });
  } else {
    const saved = progress.data.saved.includes(id);
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', (saved ? 'Unsave' : 'Save') + ' question ' + id.toUpperCase());
    button.querySelector('span').textContent = saved ? 'Saved' : 'Save';
  }
  const panel = root.querySelector('.momentum');
  if (panel) panel.outerHTML = momentumView();
}

function homeView() {
  return `<section class="hero">
    <div class="hero-copy">
      ${course.intro}
      <nav class="hero-links" aria-label="Quiz shortcuts">
        <a class="text-link" href="#setup">Find your starting point <span>↓</span></a>
        <a class="text-link" href="#momentum">My progress <span>↓</span></a>
      </nav>
    </div>${art()}
  </section>
  <section class="stats" aria-label="Question bank overview">
    <div><strong>${questions.length}</strong><span>course-based questions</span></div>
    <div><strong>03</strong><span>difficulty levels</span></div>
    ${course.stat}
    <div><span class="stat-icon">✓</span><span>Explanations &amp; source<br>references for every answer</span></div>
  </section>
  <section id="setup" class="setup">
    <div class="section-heading">
      <div><p class="eyebrow">01 / CHOOSE YOUR PATH</p><h2>Build your session</h2></div>
      ${btn('mix', `${state.level === 'All' ? '✓' : '↻'} Mix all three levels`, 'mix-button', `aria-pressed="${state.level === 'All'}"`)}
    </div>
    <div class="study-layout">
      <div class="session-controls">
        <fieldset class="level-field">
          <legend class="sr-only">Difficulty level</legend>
          <div class="level-grid">${levels.map((level, i) => btn('level', `
            <div class="card-top"><span class="level-number">0${i + 1}</span><span class="radio-dot"></span></div>
            <h3>${level}</h3><p>${levelCopy[i]}</p>
            <div class="card-bottom">
              <span class="level-count">${countLabel(pool(level).length)}</span>
              <span class="bars">${'▮'.repeat(i + 1)}<span>${'▮'.repeat(2 - i)}</span></span>
            </div>`, `level-card ${state.level === level ? 'active' : ''}`, `data-value="${level}" aria-pressed="${state.level === level}"`)).join('')}
          </div>
        </fieldset>
        <div class="session-builder">
          <div class="builder-fields">
            ${lecturePicker()}
            <label>Focus on a topic<select data-setting="topic">${topicsView()}</select></label>
            <label>Session length<select data-setting="length">
              ${[['10', '10 questions'], ['20', '20 questions'], ['all', 'All matching questions']].map(([v, t]) => `<option value="${v}" ${state.length === v ? 'selected' : ''}>${t}</option>`).join('')}
            </select></label>
            <fieldset class="mode-field">
              <legend>How do you want to practice?</legend>
              <div class="segmented">
                ${btn('mode', 'Practice', '', `data-value="practice" aria-pressed="${state.mode === 'practice'}"`)}
                ${btn('mode', 'Exam', '', `data-value="exam" aria-pressed="${state.mode === 'exam'}"`)}
              </div>
              <small>${state.mode === 'practice' ? 'Feedback after each answer' : 'Review when you finish'}</small>
            </fieldset>
          </div>
          <div class="builder-action">
            <div class="builder-count" role="status">${readyView()}</div>
            ${btn('start', 'Start session <span>↗</span>', 'primary', !pool().length ? 'disabled' : '')}
          </div>
        </div>
      </div>
      ${momentumView()}
    </div>
  </section>
  ${course.note}`;
}

function render(move = false, focusKey = '') {
  document.documentElement.dataset.theme = theme;
  const main = root.querySelector('#screen');
  main.innerHTML = state.screen === 'home' ? homeView() : state.screen === 'quiz' ? quizView() : resultsView();
  const toggle = root.querySelector('.theme-toggle');
  toggle.innerHTML = theme === 'dark' ? '☀<span>Light</span>' : '☾<span>Dark</span>';
  toggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  if (move) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    root.querySelector('h1')?.focus({ preventScroll: true });
  } else if (focusKey) root.querySelector(focusKey)?.focus({ preventScroll: true });
}

function mount() {
  // Keep the course files mounted when answering, filtering or closing a dialog.
  root.innerHTML = `<a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="header-inner">
        ${btn('brand', `${mark}<span>network<span class="brand-light">lab</span></span>`, 'brand', 'aria-label="Network Lab home"')}
        <div class="header-right">
          <span class="course-pill">${course.name}</span>
          ${btn('theme', '', 'theme-toggle')}
        </div>
      </div>
    </header>
    <main id="main" class="container"><div id="screen"></div>${course.resources?.() || ''}</main>
    ${course.footer || ''}
    <dialog class="leave" aria-labelledby="leave-title">
      <h2 id="leave-title">Leave this session?</h2>
      <p>This attempt will not count toward your progress. Your saved questions will stay in your list.</p>
      <div class="dialog-actions">
        ${btn('cancel-exit', 'Keep practicing', 'secondary', 'autofocus')}
        ${btn('confirm-exit', 'Leave session')}
      </div>
    </dialog>
    <dialog class="library" aria-labelledby="library-title"></dialog>`;
  root.querySelector('.library').addEventListener('close', () => {
    const dialog = root.querySelector('.library');
    if (state.screen === 'home') {
      const action = dialog.dataset.view === 'saved' ? 'saved' : 'history';
      root.querySelector(`[data-action="${action}"]`)?.focus({ preventScroll: true });
    }
    dialog.innerHTML = '';
  });
  render();
}

root.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  const { action, value } = button.dataset;
  switch (action) {
    case 'theme':
      theme = theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(course.themeKey, theme); } catch {}
      render(false, '[data-action="theme"]');
      break;
    case 'level':
      state.level = value;
      render(false, `[data-action="level"][data-value="${value}"]`);
      break;
    case 'mix':
      state.level = state.level === 'All' ? 'Normal' : 'All';
      render(false, '[data-action="mix"]');
      break;
    case 'mode':
      state.mode = value;
      render(false, `[data-action="mode"][data-value="${value}"]`);
      break;
    case 'lectures': showPicker(button.getAttribute('aria-expanded') !== 'true'); break;
    case 'close-picker': showPicker(false, true); break;
    case 'all-lectures':
      selected.clear();
      root.querySelectorAll('[data-lecture]').forEach(input => { input.checked = false; });
      updateUnits();
      showPicker(false, true);
      break;
    case 'save-question': toggleSaved(button); break;
    case 'missed': startRun('missed'); break;
    case 'saved': case 'history': case 'record': showLibrary(action, value); break;
    case 'close-library': button.closest('dialog').close(); break;
    case 'practice-saved':
      button.closest('dialog').close();
      startRun('saved');
      break;
    case 'start': startRun(); break;
    case 'continue': continueRun(); break;
    case 'continue-all': continueRun(true); break;
    case 'answer':
      if (!state.locked) {
        state.answers[state.session[state.index].id] = Number(value);
        render(false, `[data-action="answer"][data-value="${value}"]`);
      }
      break;
    case 'check':
      if (state.answers[state.session[state.index].id] === undefined) return;
      if (state.sessionMode === 'practice') {
        state.locked = true;
        render(false, '[data-action="next"]');
      } else next();
      break;
    case 'next': next(); break;
    case 'retry': start(missed(), missed().length); break;
    case 'restart': start(state.session, state.session.length); break;
    case 'review':
      state.missedOnly = !state.missedOnly;
      render(false, '[data-action="review"]');
      break;
    case 'exit': root.querySelector('.leave').showModal(); break;
    case 'cancel-exit': root.querySelector('.leave').close(); break;
    case 'brand':
      if (state.screen === 'quiz') { root.querySelector('.leave').showModal(); break; }
      // On setup and results, the brand returns to course home.
    case 'home': case 'confirm-exit':
      root.querySelector('.leave').close();
      progress.refresh();
      state.screen = 'home';
      render(true);
      break;
  }
});
root.addEventListener('change', event => {
  const { setting, lecture } = event.target.dataset;
  if (lecture) {
    if (event.target.checked) selected.add(lecture);
    else selected.delete(lecture);
    updateUnits();
  } else if (setting === 'topic' || setting === 'length') {
    state[setting] = event.target.value;
    render(false, `[data-setting="${setting}"]`);
  }
});
window.addEventListener('beforeunload', event => {
  if (state.screen === 'quiz') event.preventDefault();
});

export async function launch(config) {
  course = config;
  try { theme = localStorage.getItem(course.themeKey) || theme; } catch {}
  try {
    const response = await fetch(course.bank);
    if (!response.ok) throw new Error('Question bank could not be loaded');
    questions = await response.json();
    topics = [...new Set(questions.map(q => q.topic))];
    byId = new Map(questions.map(q => [q.id, q]));
    const ids = [...new Set(questions.map(course.unitId))].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
    units = ids.map(id => ({
      id, title: id === 'cases' ? '' : course.titles?.[id] || questions.find(q => course.unitId(q) === id).topic
    }));
    progress = openProgress(course.id, questions);
    const requested = new URLSearchParams(location.search);
    if (topics.includes(requested.get('topic'))) state.topic = requested.get('topic');
    if (levels.includes(requested.get('level')) || requested.get('level') === 'All') state.level = requested.get('level');
    mount();
  } catch (error) {
    console.error(error);
    root.innerHTML = '<main class="container" style="padding-block:60px"><h1>Let’s reconnect.</h1><p>The question bank could not be loaded. Refresh the page or use the local server described in the README.</p></main>';
  }
}
