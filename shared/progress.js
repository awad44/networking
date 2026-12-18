// Question IDs repeat across courses. Keep saved questions and results in separate stores.
export function openProgress(courseId, bank) {
  const key = 'networklab:progress:v1:' + courseId;
  const known = new Set(bank.map(q => q.id));
  let memoryOnly = false;
  let data = { saved: [], missed: [], history: [], correct: 0, total: 0, sessions: 0 };

  function read() {
    if (memoryOnly) return;
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const ids = list => [...new Set(list.filter(id => known.has(id)))];
      const history = parsed.history.filter(item =>
        Number.isSafeInteger(item?.time) && Array.isArray(item.answers) && item.answers.length > 0 &&
        Number.isInteger(item.correct) && item.correct >= 0 && item.correct <= item.answers.length &&
        item.answers.every(pair => Array.isArray(pair) && typeof pair[0] === 'string' &&
          Number.isInteger(pair[1]) && pair[1] >= 0 && pair[1] < 4)).slice(0, 50);
      const { correct, total, sessions } = parsed;
      if (![correct, total, sessions].every(n => Number.isSafeInteger(n) && n >= 0) || correct > total) return;
      data = { saved: ids(parsed.saved), missed: ids(parsed.missed), history, correct, total, sessions };
    } catch (error) {
      // A damaged record can be replaced on the next save. Restricted storage needs a tab-only fallback.
      if (error.name === 'SecurityError') memoryOnly = true;
    }
  }

  function write() {
    try { localStorage.setItem(key, JSON.stringify(data)); }
    catch { memoryOnly = true; }
  }

  read();
  return {
    get data() { return data; },
    get memoryOnly() { return memoryOnly; },
    refresh: read,
    toggle(id) {
      if (!known.has(id)) return;
      read();
      if (data.saved.includes(id)) data.saved = data.saved.filter(item => item !== id);
      else data.saved.unshift(id);
      write();
    },
    finish(session, choices, mode) {
      read();
      const missed = new Set(data.missed);
      let correct = 0;
      const answers = session.map(q => {
        const answer = choices[q.id];
        if (answer === q.correctIndex) {
          correct++;
          missed.delete(q.id);
        } else {
          missed.add(q.id);
        }
        return [q.id, answer, q.order];
      });
      data.missed = [...missed];
      data.total += session.length;
      data.correct += correct;
      data.sessions++;
      data.history.unshift({ time: Date.now(), mode, answers, correct });
      // Keep lifetime totals while bounding the size of detailed answer records.
      data.history.length = Math.min(data.history.length, 50);
      write();
    }
  };
}
