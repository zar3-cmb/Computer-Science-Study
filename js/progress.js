/* Learning progress, adaptive practice and chapter reading. */
const studyLanguage = () => store.get('language', 'ar');
const progressData = () => store.get('learning', { done: {}, stats: {}, wrong: {}, seconds: {} });
function saveLearning(data) {
  store.set('learning', data);
}
function chapterAt(id, page) {
  const rows = BOOKDATA.I[id]
    .filter((x) => Number.isInteger(x[1]) && x[1] < BOOKDATA.B[id].length)
    .sort((a, b) => a[1] - b[1]);
  const row = rows.filter((x) => x[1] <= page).at(-1) || rows[0] || ['', 0];
  const summaries = BOOKDATA.S[id];
  const exact = summaries.find((x) => x[0].trim() === row[0].trim());
  const previous = rows
    .filter((x) => x[1] <= page && summaries.some((s) => s[0].trim() === x[0].trim()))
    .at(-1);
  const summary = exact ||
    summaries.find((x) => x[0].trim() === previous?.[0].trim()) ||
    summaries[0] || ['', 'لا يوجد ملخص بعد.'];
  const starts = [...new Set(rows.map((x) => x[1]))];
  return {
    title: row[0],
    start: row[1],
    summary,
    next: starts.find((n) => n > row[1]) ?? BOOKDATA.B[id].length,
    previous: starts.filter((n) => n < row[1]).at(-1),
  };
}
function doneCount(id) {
  return new Set(progressData().done[id] || []).size;
}
function chapterProgress(id) {
  const total = BOOKDATA.B[id].length;
  const starts = [
    ...new Set(BOOKDATA.I[id].map((x) => x[1]).filter((n) => Number.isInteger(n) && n < total)),
  ].sort((a, b) => a - b);
  if (starts[0] !== 0) starts.unshift(0);
  const read = new Set(progressData().done[id] || []);
  const done = starts.filter((start, i) => {
    for (let page = start; page < (starts[i + 1] ?? total); page++) if (!read.has(page)) return false;
    return true;
  }).length;
  return { done, total: starts.length, pct: Math.round((done / starts.length) * 100) };
}
function markReading() {
  if (!state.subject) return;
  const id = state.subject.id,
    data = progressData(),
    pages = new Set(data.done[id] || []);
  const start = studyLanguage() === 'ar' ? chapterAt(id, state.page).start : state.page;
  const next =
    BOOKDATA.I[id]
      .map((x) => x[1])
      .filter((n) => n > start)
      .sort((a, b) => a - b)[0] ?? BOOKDATA.B[id].length;
  if (studyLanguage() === 'ar') for (let n = start; n < next; n++) pages.add(n);
  else if (state.page < BOOKDATA.B[id].length) pages.add(state.page);
  data.done[id] = [...pages];
  saveLearning(data);
  $('mark-read').textContent = '✓ تم تسجيل الإنجاز';
  if (typeof refreshDashboard === 'function') refreshDashboard();
}
