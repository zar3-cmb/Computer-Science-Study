
// الملف الرئيسي: التنقل بين الصفحات + ربط الأحداث + تشغيل الموقع

// رف الكتب (--i بيتحول في الـ CSS لتأخير ظهور كل كتاب) + شريط تقدمك في كل كتاب
function renderShelf() {
  const prog = store.get('prog', {});
  $('shelf').innerHTML = SUBJECTS.map((s, i) => {
    const total = BOOKDATA.B[s.id].length;
    const saved = prog[s.id];
    const pct = saved != null ? Math.round(((saved + 1) / total) * 100) : 0;
    const note = saved != null ? `وصلت ص ${saved + 1} / ${total}` : 'الشرح جاهز';
    return `<button class="book" style="background:${s.color};--i:${i}" data-action="open-book" data-id="${s.id}">` +
      `<h3>${s.title}</h3>${ICONS[s.icon]}<div><small>${note}</small><i class="pb" style="--p:${pct}%"></i></div></button>`;
  }).join('');
}

// رأس صفحة المادة: العنوان واللون والكروت وشرح الـ AI
function renderHeader() {
  const s = state.subject;
  const pages = BOOKDATA.B[s.id].length;
  const chapters = BOOKDATA.I[s.id].length;
  $('subject').style.setProperty('--c', s.color);
  $('sT').textContent = s.title;
  $('sS').textContent = s.subtitle;
  $('sI').innerHTML = ICONS[s.icon];
  $('sTh').innerHTML = `${ICONS[s.icon]}<b>خلاصة المادة</b><span>${chapters} أقسام بالترتيب</span>`;
  $('bFull').innerHTML = `<b>الكتاب الكامل</b><span>${pages} صفحة من ملازمك</span>`;
  $('bSum').innerHTML = '<b>الملخص</b><span>في آخر الكتاب</span>';
  $('sAI').innerHTML = '<h2>شرح AI للمادة</h2>' + s.ai.map((p) => `<p>${p}</p>`).join('');
}

// التنقل: الرابط (#advanced-os مثلًا) هو اللي بيحدد إيه اللي يظهر
function route() {
  const subject = SUBJECTS.find((s) => s.id === location.hash.slice(1));
  $('home').style.display = subject ? 'none' : 'block';
  $('subject').style.display = subject ? 'block' : 'none';

  if (!subject) {
    if (state.subject) { // راجع من مادة: نحدّث التقدم وننزل لصفحة الكتب
      state.subject = null;
      renderShelf();
      requestAnimationFrame(() => $('books').scrollIntoView());
    }
    return;
  }
  state.subject = subject;
  renderHeader();
  renderBookUI(state.jump); // state.jump = صفحة جاية من نتيجة بحث
  state.jump = undefined;
  renderQuizHeader();
  window.scrollTo(0, 0);
}

// كل الأزرار فيها data-action، وبنسمع للضغط مرة واحدة على الصفحة كلها
const actions = {
  'scroll-books': () => $('books').scrollIntoView({ behavior: 'smooth' }),
  'home': () => { location.hash = ''; },
  'open-book': (el) => openBook(el, el.dataset.id),
  'go': (el) => go(Number(el.dataset.page)),
  'first': () => go(0),
  'summary': () => go(lastPage()),
  'next': () => go(state.page + 1),
  'prev': () => go(state.page - 1),
  'start-quiz': startQuiz,
  'all-questions': showAllQuestions,
  'answer': (el) => answer(Number(el.dataset.index), el),
  'search-open': openSearch,
  'search-close': closeSearch,
  'result': (el) => { closeSearch(); jumpTo(el.dataset.id, Number(el.dataset.page)); },
  'bookmark': toggleBookmark,
  'highlight': addHighlight,
  'clear-hl': clearHighlights,
  'font-down': () => changeFont(-1),
  'font-up': () => changeFont(1),
  'theme': toggleTheme,
  'goto': gotoPage,
  'flashcards': startFlashcards,
  'flip': flipCard,
  'fc-next': () => stepCard(1),
  'fc-prev': () => stepCard(-1),
  'fc-shuffle': shuffleCards,
};
document.addEventListener('click', (e) => {
  if (e.target.id === 'sm') return closeSearch(); // الضغط على الخلفية يقفل البحث
  const el = e.target.closest('[data-action]');
  if (el && actions[el.dataset.action]) actions[el.dataset.action](el);
});

// الكيبورد: Esc يقفل البحث، الأسهم تقلّب الصفحات (الكتاب عربي: ← التالي و → السابق)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') return closeSearch();
  if (e.target.id === 'gp' && e.key === 'Enter') return gotoPage();
  if (!state.subject || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === 'ArrowLeft') go(state.page + 1);
  else if (e.key === 'ArrowRight') go(state.page - 1);
});
$('sq').addEventListener('input', runSearch);
$('ss').addEventListener('change', runSearch);

// تشغيل
renderShelf();
addEventListener('hashchange', route);
route();

