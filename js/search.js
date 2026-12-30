// البحث في الكتب (كل المواد أو المادة الحالية)

function openSearch() {
  $('sm').hidden = false;
  $('ss').value = state.subject ? 'cur' : 'all';
  $('sq').focus();
  runSearch();
}
const closeSearch = () => {
  $('sm').hidden = true;
};

// بيوحّد أشكال الحروف ويشيل التشكيل، وبيحفظ مكان كل حرف في النص الأصلي عشان التظليل
const LETTERS = { أ: 'ا', إ: 'ا', آ: 'ا', ٱ: 'ا', ة: 'ه', ى: 'ي', ؤ: 'و', ئ: 'ي' };
function normalize(text) {
  let value = '';
  const map = [];
  for (let i = 0; i < text.length; i++) {
    if (/[\u064B-\u065F\u0670\u0640]/.test(text[i])) continue;
    for (const c of text[i].toLowerCase()) {
      value += LETTERS[c] || c;
      map.push(i);
    }
  }
  return { value, map };
}
function findMatch(text, q) {
  const n = normalize(text);
  const at = n.value.indexOf(q);
  if (at < 0) return null;
  const start = n.map[at];
  const end = n.map[at + q.length - 1] + 1;
  const clean = (t) => esc(t.replace(/\s+/g, ' '));
  return (
    clean(text.slice(Math.max(0, start - 40), start)) +
    '<b>' +
    clean(text.slice(start, end)) +
    '</b>' +
    clean(text.slice(end, end + 70))
  );
}

function runSearch() {
  const q = normalize($('sq').value.trim()).value;
  const out = $('sr');
  if (q.length < 2) {
    out.innerHTML = '<p class="sub">اكتب حرفين أو أكتر للبحث.</p>';
    return;
  }
  const ids = $('ss').value === 'cur' && state.subject ? [state.subject.id] : SUBJECTS.map((s) => s.id);
  const MAX = 60;
  const hits = [];
  for (const id of ids) {
    LESSONS[id].forEach((lesson, i) => {
      const page = lessonPage(id, i);
      const text = [
        lesson.title,
        lesson.explanation,
        lesson.example,
        ...(DEEP_NOTES[id]?.[i] || []).flatMap((t) => [t.title, t.explanation, t.example]),
      ].join(' • ');
      const html = findMatch(text, q);
      if (page == null || !html || hits.length >= MAX) return;
      hits.push({ id, page, ar: true, html });
    });
  }
  for (const id of ids) {
    BOOKDATA.B[id].forEach((text, page) => {
      if (hits.length >= MAX) return;
      const html = findMatch(text, q);
      if (html) hits.push({ id, page, html });
    });
  }
  const title = (id) => (studyLanguage() === 'ar' ? SUBJECT_AR[id] : SUBJECTS.find((s) => s.id === id).title);
  out.innerHTML = hits.length
    ? `<p class="sub">${hits.length >= MAX ? 'أول ' + MAX : hits.length} نتيجة</p>` +
      hits
        .map(
          (h) =>
            `<button class="sr1" data-action="result" data-id="${h.id}" data-page="${h.page}" data-ar="${h.ar ? 1 : ''}" dir="auto">` +
            `<small>${title(h.id)} · ص ${h.page + 1}</small><br>${h.html}</button>`,
        )
        .join('')
    : '<p class="sub">مفيش نتائج.</p>';
}

// أول صفحة للشابتر اللي الدرس بتاعه
function lessonPage(id, i) {
  const title = BOOKDATA.S[id][i]?.[0];
  return BOOKDATA.I[id]
    .map((row) => row[1])
    .filter(Number.isInteger)
    .sort((a, b) => a - b)
    .find((page) => page < BOOKDATA.B[id].length && chapterAt(id, page).summary[0] === title);
}

// نتيجة من الشرح العربي تفتح الشرح، ونتيجة من النص الأصلي تفتحه من غير ما تغيّر لغة القراءة
function jumpTo(id, page, arabic) {
  if (arabic) {
    store.set('language', 'ar');
    if ($('study-language')) $('study-language').value = 'ar';
  } else state.openOriginal = true;
  if (state.subject && state.subject.id === id) {
    renderHeader();
    go(page);
  } else {
    state.jump = page;
    location.hash = id;
  }
}
