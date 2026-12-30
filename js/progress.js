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
function chapterList(id) {
  const total = BOOKDATA.B[id].length;
  const starts = [
    ...new Set(BOOKDATA.I[id].map((x) => x[1]).filter((n) => Number.isInteger(n) && n < total)),
  ].sort((a, b) => a - b);
  if (starts[0] !== 0) starts.unshift(0);
  return starts.map((start, i) => ({ start, end: starts[i + 1] ?? total }));
}
function chapterDone(id, { start, end }) {
  const read = new Set(progressData().done[id] || []);
  for (let page = start; page < end; page++) if (!read.has(page)) return false;
  return true;
}
function chapterProgress(id) {
  const chapters = chapterList(id);
  const done = chapters.filter((c) => chapterDone(id, c)).length;
  return { done, total: chapters.length, pct: Math.round((done / chapters.length) * 100) };
}
// بيعلّم صفحات الشابتر كلها خلصت، أو بيشيل العلامة
function setPagesDone(id, pages, done) {
  const data = progressData();
  const read = new Set(data.done[id] || []);
  pages.forEach((page) => (done ? read.add(page) : read.delete(page)));
  data.done[id] = [...read];
  saveLearning(data);
}
const chapterPages = ({ start, end }) => Array.from({ length: end - start }, (_, i) => start + i);
function markReading() {
  if (!state.subject) return;
  const id = state.subject.id;
  const chapter = chapterList(id)
    .filter((c) => c.start <= state.page)
    .at(-1);
  setPagesDone(id, studyLanguage() === 'ar' ? chapterPages(chapter) : [state.page], true);
  $('mark-read').textContent = '✓ تم تسجيل الإنجاز';
  if (typeof refreshDashboard === 'function') refreshDashboard();
}
