
// قارئ الكتاب: الفهرس + الصفحات + الملخص + العلامات والتظليل والإعدادات

const lastPage = () => BOOKDATA.B[state.subject.id].length;
const settings = () => Object.assign({ fs: 14, dark: false }, store.get('set', {}));

// أزرار الأدوات تحت شريط التنقل
const TOOLS_HTML =
  '<button data-action="search-open" title="بحث">🔍 بحث</button>' +
  '<button data-action="bookmark" id="bmb" title="علامة مرجعية">☆ علامة</button>' +
  '<button data-action="highlight" title="حدّد نص بالماوس وبعدين دوس">🖍 ظلّل المحدد</button>' +
  '<button data-action="clear-hl">مسح التظليل</button>' +
  '<button data-action="font-down">A−</button><button data-action="font-up">A+</button>' +
  '<button data-action="theme">◐ الوضع</button>' +
  '<span class="gt"><input id="gp" type="number" min="1" placeholder="رقم الصفحة"><button data-action="goto">روح</button></span>';

// بيرسم الفهرس وحاوية القراءة. start = الصفحة اللي نبدأ منها (وإلا آخر صفحة وقفنا عندها)
function renderBookUI(start) {
  const id = state.subject.id;
  const rows = BOOKDATA.I[id].map(([title, page]) =>
    `<button class="ix" data-action="go" data-page="${page}"><span dir="auto">${title}</span><em>ص ${page + 1}</em></button>`
  ).join('');
  $('sCh').innerHTML =
    '<h3 class="ih">الفهرس</h3>' + rows +
    `<button class="ix" data-action="summary"><span>الملخص (آخر الكتاب)</span><em>ص ${lastPage() + 1}</em></button>`;
  $('sRd').innerHTML =
    '<div class="rb2" id="rbar"></div><div class="rt">' + TOOLS_HTML + '</div><div id="bm"></div><div id="rpg"></div>';
  const saved = store.get('prog', {})[id];
  go(start != null ? start : (saved != null ? saved : 0), true);
}

function go(n, silent) {
  const id = state.subject.id;
  const pages = BOOKDATA.B[id];
  const last = pages.length;
  state.page = Math.max(0, Math.min(last, Number.isFinite(n) ? n : 0));
  const onSummary = state.page === last;
  const set = settings();

  $('rbar').innerHTML =
    `<button data-action="next" ${onSummary ? 'disabled' : ''}>التالي ←</button>` +
    `<span>${onSummary ? 'ملخص كل شابتر' : `صفحة ${state.page + 1} / ${last}`}</span>` +
    `<button data-action="prev" ${state.page < 1 ? 'disabled' : ''}>→ السابق</button>`;

  if (!onSummary) { // نحفظ آخر صفحة وقفنا عندها
    const prog = store.get('prog', {});
    prog[id] = state.page;
    store.set('prog', prog);
  }

  const marks = (store.get('hl', {})[id] || {})[state.page] || [];
  const html = onSummary
    ? '<div class="sm"><h3>ملخص كل شابتر</h3>' +
      BOOKDATA.S[id].map(([title, text]) => `<h4 dir="auto">${title}</h4><p>${text}</p>`).join('') + '</div>'
    : `<pre class="tx" dir="auto">${renderText(pages[state.page], marks, SYN_KIND[id])}</pre>`;
  const box = $('rpg');
  box.className = set.dark ? 'rdark' : '';
  box.style.setProperty('--fs', set.fs + 'px');
  box.innerHTML = '<div>' + html + '</div>';

  renderBookmarks();
  if (!silent) $('sRd').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// العلامات المرجعية
function renderBookmarks() {
  const list = (store.get('bm', {})[state.subject.id] || []).slice().sort((a, b) => a - b);
  $('bmb').textContent = (list.includes(state.page) ? '★' : '☆') + ' علامة';
  $('bm').innerHTML = list.length
    ? '<b>علاماتك:</b> ' + list.map((p) => `<button data-action="go" data-page="${p}">ص ${p + 1}</button>`).join('')
    : '';
}
function toggleBookmark() {
  if (state.page === lastPage()) return;
  const all = store.get('bm', {});
  const list = all[state.subject.id] || [];
  const i = list.indexOf(state.page);
  if (i > -1) list.splice(i, 1); else list.push(state.page);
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

