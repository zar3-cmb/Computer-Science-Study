/* Single owner of navigation, routing and rendering the subject header. */
function renderShelf() {
  const prog = store.get('prog', {});
  $('shelf').innerHTML = SUBJECTS.map((s, i) => {
    const { done, total, pct } = chapterProgress(s.id);
    const title = studyLanguage() === 'ar' ? SUBJECT_AR[s.id] : s.title;
    return `<button class="book" style="background:${s.color};--i:${i}" data-action="open-book" data-id="${s.id}"><h3>${title}</h3>${ICONS[s.icon]}<div><small>${done} من ${total} شابتر</small><i class="pb" style="--p:${pct}%"></i></div></button>`;
  }).join('');
}
function renderHeader() {
  const s = state.subject,
    pages = BOOKDATA.B[s.id].length,
    saved = store.get('prog', {})[s.id];
  $('subject').style.setProperty('--c', s.color);
  $('sT').textContent = studyLanguage() === 'ar' ? SUBJECT_AR[s.id] : s.title;
  $('sS').textContent = s.subtitle;
  $('sI').innerHTML = ICONS[s.icon];
  $('sTh').innerHTML =
    ICONS[s.icon] + '<b>خلاصة المادة</b><span>' + BOOKDATA.I[s.id].length + ' أقسام</span>';
  $('bFull').dataset.action = saved == null ? 'first' : 'resume';
  $('bFull').textContent =
    saved == null ? 'الكتاب الكامل · ' + pages + ' صفحة' : 'استكمل القراءة · ص ' + (saved + 1);
  $('bSum').innerHTML = '<b>الملخص</b><span>في آخر الكتاب</span>';
  $('sAI').innerHTML = '<h2>شرح عام للمادة</h2>' + s.ai.map((p) => '<p>' + p + '</p>').join('');
}
function route() {
  const subject = SUBJECTS.find((s) => s.id === location.hash.slice(1));
  $('home').style.display = subject ? 'none' : 'block';
  $('subject').style.display = subject ? 'block' : 'none';
  if (!subject) {
    const wasReading = !!state.subject;
    state.subject = null;
    syncHomeSnap();
    setFocus(false);
    renderShelf();
    refreshDashboard();
    updateResume();
    if (wasReading) requestAnimationFrame(() => $('books').scrollIntoView());
    return;
  }
  if (state.subject?.id !== subject.id) setFocus(false);
  state.subject = subject;
  syncHomeSnap();
  renderHeader();
  renderBookUI(state.jump);
  state.jump = undefined;
  renderQuizHeader();
  window.scrollTo(0, 0);
}

const actions = {
  'scroll-books': () => $('books').scrollIntoView({ behavior: 'smooth' }),
  home: () => {
    location.hash = '';
  },
  'open-book': (el) => openBook(el, el.dataset.id),
  go: (el) => go(Number(el.dataset.page)),
  first: () => go(0),
  summary: () => go(lastPage()),
  'turn-next': () => turnReadingPage(1),
  'turn-prev': () => turnReadingPage(-1),
  'start-quiz': startQuiz,
  'all-questions': showAllQuestions,
  answer: (el) => answer(Number(el.dataset.index), el),
  'search-open': openSearch,
  'search-close': closeSearch,
  result: (el) => {
    closeSearch();
    jumpTo(el.dataset.id, Number(el.dataset.page), el.dataset.ar === '1');
  },
  bookmark: toggleBookmark,
  highlight: addHighlight,
  'clear-hl': clearHighlights,
  'font-down': () => changeFont(-1),
  'font-up': () => changeFont(1),
  theme: toggleTheme,
  goto: gotoPage,
  flashcards: () => openSpaced('due'),
};

function startApp() {
  document.addEventListener('click', (e) => {
    if (e.target.id === 'sm') return closeSearch();
    const el = e.target.closest('[data-action]');
    if (el && actions[el.dataset.action]) actions[el.dataset.action](el);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return closeSearch();
    if (e.target.id === 'gp' && e.key === 'Enter') return gotoPage();
    if (!state.subject || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.target.isContentEditable)
      return;
    if (!$('sm').hidden || (e.target.tagName === 'BUTTON' && !$('sRd').contains(e.target))) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      turnReadingPage(e.key === 'ArrowLeft' ? 1 : -1);
    }
  });
  $('sq').addEventListener('input', runSearch);
  $('ss').addEventListener('change', runSearch);
  addEventListener('hashchange', route);
  route();
}
