// قارئ الكتاب: الفهرس + الصفحات + الملخص + العلامات والتظليل والإعدادات

const lastPage = () => BOOKDATA.B[state.subject.id].length;
const settings = () => Object.assign({ fs: 14, dark: false }, store.get('set', {}));

// أزرار الأدوات تحت شريط التنقل
const TOOLS_HTML =
  '<button data-action="search-open" title="بحث">🔍 بحث</button>' +
  '<button data-action="bookmark" id="bmb" title="علامة مرجعية">☆ علامة</button>' +
  '<button data-action="highlight" title="حدّد نص بالماوس وبعدين دوس">🖍 ظلّل المحدد</button>' +
  '<details class="more"><summary>⋯ المزيد</summary><div class="more-body">' +
  '<button data-action="clear-hl">مسح التظليل</button>' +
  '<button data-action="font-down">A−</button><button data-action="font-up">A+</button>' +
  '<button data-action="theme">◐ الوضع</button>' +
  '<span class="gt"><input id="gp" type="number" min="1" placeholder="رقم الصفحة"><button data-action="goto">روح</button></span></div></details>';

// بيرسم الفهرس وحاوية القراءة. start = الصفحة اللي نبدأ منها (وإلا آخر صفحة وقفنا عندها)
function renderBookUI(start) {
  const id = state.subject.id;
  const rows = BOOKDATA.I[id]
    .map(
      ([title, page]) =>
        `<button class="ix" data-action="go" data-page="${page}"><span dir="auto">${title}</span><em>ص ${page + 1}</em></button>`,
    )
    .join('');
  $('sCh').innerHTML =
    '<h3 class="ih">الفهرس</h3>' +
    rows +
    `<button class="ix" data-action="summary"><span>الملخص (آخر الكتاب)</span><em>ص ${lastPage() + 1}</em></button>`;
  $('sRd').innerHTML =
    '<div class="rb2" id="rbar"></div><div class="rt">' +
    TOOLS_HTML +
    '</div><div id="bm"></div><div id="rpg"></div>';
  const saved = store.get('prog', {})[id];
  go(start != null ? start : saved != null ? saved : 0, true);
}

function turnReadingPage(direction) {
  if (!state.subject) return;
  const id = state.subject.id,
    last = BOOKDATA.B[id].length;
  if (studyLanguage() === 'ar' && state.page < last) {
    const c = chapterAt(id, state.page);
    if (direction > 0) return go(c.next);
    if (c.previous != null) return go(c.previous);
    return go(0);
  }
  if (studyLanguage() === 'ar' && state.page === last) return go(chapterAt(id, last - 1).start);
  go(state.page + direction);
}
function go(n, silent = false) {
  if (!state.subject) return;
  const id = state.subject.id,
    pages = BOOKDATA.B[id],
    last = pages.length;
  const previousPage = state.page;
  state.page = Math.max(0, Math.min(last, Number.isFinite(n) ? Math.trunc(n) : 0));
  if (state.page !== previousPage || state.selectionSubject !== id) selectedStudyText = '';
  state.selectionSubject = id;
  const summary = state.page === last,
    ar = studyLanguage() === 'ar',
    set = settings();
  $('rbar').innerHTML =
    '<button data-action="turn-next" ' +
    (summary ? 'disabled' : '') +
    '>التالي ←</button>' +
    '<span>' +
    (summary ? 'ملخص كل شابتر' : 'صفحة ' + (state.page + 1) + ' / ' + last) +
    '</span>' +
    '<button data-action="turn-prev" ' +
    (state.page === 0 ? 'disabled' : '') +
    '>→ السابق</button>';
  if (!summary) {
    const prog = store.get('prog', {});
    prog[id] = state.page;
    store.set('prog', prog);
    store.set('last-read', { id, page: state.page });
    updateResume();
  }
  const box = $('rpg');
  box.className = set.dark ? 'rdark' : '';
  box.style.setProperty('--fs', set.fs + 'px');
  if (summary) {
    box.innerHTML =
      '<div class="sm"><h3>ملخص كل شابتر</h3>' +
      BOOKDATA.S[id].map(([t, v]) => '<h4 dir="auto">' + t + '</h4><p>' + v + '</p>').join('') +
      '</div>';
  } else if (ar) {
    const c = chapterAt(id, state.page);
    box.replaceChildren();
    renderArabicLesson(box, id, c);
  } else {
    const marks = (store.get('hl', {})[id] || {})[state.page] || [];
    box.innerHTML =
      '<div><pre class="tx" dir="auto">' +
      renderText(pages[state.page], marks, SYN_KIND[id]) +
      '</pre></div>';
    decorateStructuredPage(box);
  }
  if (!summary) {
    const tools = document.createElement('div');
    tools.className = 'study-tools';
    tools.innerHTML =
      '<button id="mark-read" data-action="mark-read">✓ تمّت المذاكرة</button><button data-action="explain-chapter">اشرح الشابتر</button><details class="more"><summary>⋯ المزيد</summary><div class="more-body"><button data-action="explain-selection">اشرح المصطلح المحدد</button><button data-action="translate-page">ترجمة الصفحة الأصلية</button></div></details>';
    box.prepend(tools);
  }
  $('tutor').hidden = true;
  renderBookmarks();
  if (!silent) $('sRd').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function decorateStructuredPage(box) {
  const text = box.querySelector('.tx');
  if (!text) return;
  if (
    /\t|\|[^\n]+\|/.test(text.textContent) ||
    /(^|\n)\s*(MOV|PUSH|POP|ADD|#include|int |void |for\s*\()/m.test(text.textContent)
  ) {
    text.classList.add('structured-text');
    const hint = document.createElement('small');
    hint.className = 'scroll-hint';
    hint.textContent = 'يمكن تمرير الكود أو الجدول أفقيًا.';
    text.before(hint);
  }
}

// العلامات المرجعية
function renderBookmarks() {
  const list = (store.get('bm', {})[state.subject.id] || []).slice().sort((a, b) => a - b);
  $('bmb').textContent = (list.includes(state.page) ? '★' : '☆') + ' علامة';
  $('bm').innerHTML = list.length
    ? '<b>علاماتك:</b> ' +
      list.map((p) => `<button data-action="go" data-page="${p}">ص ${p + 1}</button>`).join('')
    : '';
}
function toggleBookmark() {
  if (state.page === lastPage()) return;
  const all = store.get('bm', {});
  const list = all[state.subject.id] || [];
  const i = list.indexOf(state.page);
  if (i > -1) list.splice(i, 1);
  else list.push(state.page);
  all[state.subject.id] = list;
  store.set('bm', all);
  renderBookmarks();
}

// التظليل: بيحفظ النص المحدد ويظلله في الصفحة دي
function addHighlight() {
  const sel = getSelection();
  const text = sel ? sel.toString().trim() : '';
  if (text.length < 2 || !sel.anchorNode || !$('rpg').contains(sel.anchorNode)) return;
  const all = store.get('hl', {});
  const subject = (all[state.subject.id] = all[state.subject.id] || {});
  (subject[state.page] = subject[state.page] || []).push(text);
  store.set('hl', all);
  go(state.page, true);
}
function clearHighlights() {
  const all = store.get('hl', {});
  if (all[state.subject.id]) delete all[state.subject.id][state.page];
  store.set('hl', all);
  go(state.page, true);
}

// الإعدادات: حجم الخط والوضع الغامق
function changeFont(delta) {
  const set = settings();
  set.fs = Math.max(11, Math.min(26, set.fs + delta));
  store.set('set', set);
  go(state.page, true);
}
function toggleTheme() {
  const set = settings();
  set.dark = !set.dark;
  store.set('set', set);
  go(state.page, true);
}
function gotoPage() {
  const n = parseInt($('gp').value, 10);
  if (n >= 1) go(n - 1);
}
