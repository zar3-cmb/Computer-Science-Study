/* تصدير واستيراد التقدم كملف JSON */
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isPage = (v) => Number.isInteger(v) && v >= 0;
const isSubject = (id) => SUBJECTS.some((s) => s.id === id);
const bySubject = (v, check) =>
  isObject(v) && Object.entries(v).every(([id, x]) => isSubject(id) && check(x));
const pageList = (v) => Array.isArray(v) && v.every(isPage);
const numbers = (v) => isObject(v) && Object.values(v).every(Number.isFinite);

// الملف جاي من برا، فبنقبل بس المفاتيح المعروفة وبالشكل المتوقع
const BACKUP_RULES = [
  [/^prog$/, (v) => bySubject(v, isPage)],
  [/^bm$/, (v) => bySubject(v, pageList)],
  [
    /^hl$/,
    (v) =>
      bySubject(
        v,
        (p) =>
          isObject(p) &&
          Object.values(p).every((m) => Array.isArray(m) && m.every((t) => typeof t === 'string' && t)),
      ),
  ],
  [/^set$/, (v) => isObject(v) && Number.isFinite(v.fs) && typeof v.dark === 'boolean'],
  [/^language$/, (v) => v === 'ar' || v === 'en'],
  [/^last-read$/, (v) => isObject(v) && isSubject(v.id) && isPage(v.page)],
  [
    /^learning$/,
    (v) =>
      isObject(v) &&
      bySubject(v.done, pageList) &&
      bySubject(v.wrong, pageList) &&
      numbers(v.seconds) &&
      bySubject(
        v.stats,
        (s) => isObject(s) && Number.isFinite(s.correct) && Number.isFinite(s.total) && numbers(s.missed),
      ),
  ],
  [
    /^plan$/,
    (v) =>
      isObject(v) &&
      /^\d{4}-\d\d-\d\d$/.test(v.start) &&
      isPage(v.days) &&
      v.days >= 1 &&
      v.days <= 90 &&
      Number.isFinite(v.hours) &&
      [v.subjects, v.focus].every((l) => Array.isArray(l) && l.every(isSubject)) &&
      bySubject(v.exams, (d) => typeof d === 'string') &&
      Array.isArray(v.checked) &&
      v.checked.every((k) => typeof k === 'string') &&
      Array.isArray(v.schedule) &&
      v.schedule.length === v.days &&
      v.schedule.every(
        (day) =>
          Array.isArray(day) &&
          day.every(
            (t) => isObject(t) && isSubject(t.id) && isPage(t.min) && (t.review === true || isPage(t.page)),
          ),
      ),
  ],
  [/^spaced:/, (v) => isObject(v) && Object.values(v).every(numbers)],
];

function exportProgress() {
  const data = {};
  for (const key of Object.keys(localStorage)) {
    const name = key.slice(3);
    if (key.startsWith('cs:') && BACKUP_RULES.some(([pattern]) => pattern.test(name)))
      data[name] = store.get(name, null);
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(
    new Blob([JSON.stringify({ app: 'study-hub', data })], { type: 'application/json' }),
  );
  link.download = 'study-hub-progress.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

async function importProgress(file) {
  let entries;
  try {
    const parsed = JSON.parse(await file.text());
    entries = Object.entries(parsed.data);
    const valid =
      parsed.app === 'study-hub' &&
      entries.length &&
      entries.every(([name, value]) =>
        BACKUP_RULES.some(([pattern, check]) => pattern.test(name) && check(value)),
      );
    if (!valid) throw new Error('invalid');
  } catch (e) {
    alert('الملف ده مش ملف تقدم صالح. مفيش حاجة اتغيرت.');
    return;
  }
  if (!confirm('الاستيراد هيستبدل التقدم الموجود على الجهاز ده. تكمل؟')) return;
  for (const key of Object.keys(localStorage)) {
    if (BACKUP_RULES.some(([pattern]) => key.startsWith('cs:') && pattern.test(key.slice(3))))
      localStorage.removeItem(key);
  }
  for (const [name, value] of entries) store.set(name, value);
  location.reload();
}

function backupControls() {
  const box = document.createElement('div');
  box.className = 'study-tools backup';
  const save = document.createElement('button');
  save.textContent = 'تصدير التقدم';
  save.addEventListener('click', exportProgress);
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.hidden = true;
  input.addEventListener('change', () => input.files[0] && importProgress(input.files[0]));
  const load = document.createElement('button');
  load.textContent = 'استيراد التقدم';
  load.addEventListener('click', () => input.click());
  box.append(save, load, input);
  return box;
}
