/* Learning progress, adaptive practice and chapter reading. */
const studyLanguage = () => store.get('language', 'ar');
const progressData = () => store.get('learning', { done: {}, stats: {}, wrong: {}, seconds: {} });
function saveLearning(data) { store.set('learning', data); }
function chapterAt(id, page) {
  const rows = BOOKDATA.I[id].filter(x => Number.isInteger(x[1]) && x[1] < BOOKDATA.B[id].length);
  let row = rows[0] || ['', 0];
  for (const r of rows) if (r[1] <= page && r[1] >= row[1]) row = r;
  const summaries = BOOKDATA.S[id];
  const exact = summaries.find(x => x[0].trim() === row[0].trim());
  return { title: row[0], start: row[1], summary: exact || summaries[0] || ['', 'لا يوجد ملخص لهذا الجزء بعد.'] };
}
function doneCount(id) {
  return new Set(progressData().done[id] || []).size;
}
function markReading() {
  if (!state.subject) return;
  const id = state.subject.id, data = progressData(), pages = new Set(data.done[id] || []);
  const start = studyLanguage() === 'ar' ? chapterAt(id, state.page).start : state.page;
  const next = BOOKDATA.I[id].map(x => x[1]).filter(n => n > start).sort((a,b) => a-b)[0] ?? BOOKDATA.B[id].length;
  if (studyLanguage() === 'ar') for (let n = start; n < next; n++) pages.add(n);
  else if (state.page < BOOKDATA.B[id].length) pages.add(state.page);
  data.done[id] = [...pages]; saveLearning(data);
  $('mark-read').textContent = '✓ تم تسجيل الإنجاز';
  if (typeof refreshDashboard === 'function') refreshDashboard();
}
const originalGo = go;
go = function(n, silent) {
  if (!state.subject) return;
  const id = state.subject.id, total = BOOKDATA.B[id].length;
  if (studyLanguage() === 'ar' && n < total) n = chapterAt(id, Math.max(0,n)).start;
  originalGo(n, silent);
  const pg = $('rpg');
  if (!pg) return;
  if (studyLanguage() === 'ar' && state.page < total) {
    const c = chapterAt(id, state.page);
    pg.innerHTML = '<article class="arabic-reading" dir="rtl"><small>شرح عربي للشابتر</small><h3></h3><p></p><p class="muted">الشرح ملخص للشابتر. اختار English لقراءة النص الأصلي صفحة بصفحة.</p></article>';
    pg.querySelector('h3').textContent = arabicChapterTitle(id,c.summary[0]);
    pg.querySelector('p').textContent = c.summary[1];
    const starts = [...new Set(BOOKDATA.I[id].map(x => x[1]).filter(x => x < total))].sort((a,b) => a-b);
    const next = starts.find(x => x > c.start);
    const prev = starts.filter(x => x < c.start).pop();
    $('rbar').innerHTML = '<button data-action="go" data-page="'+(next ?? total)+'">التالي ←</button><span>شرح الشابتر</span><button '+(prev == null ? 'disabled' : '')+' data-action="go" data-page="'+(prev ?? 0)+'">→ السابق</button>';
  }
  if (state.page < total) {
    const tools = document.createElement('div'); tools.className = 'study-tools';
    tools.innerHTML = '<button id="mark-read" data-action="mark-read">✓ تمّت المذاكرة</button><button data-action="explain-selection">اشرح النص المحدد</button><button data-action="explain-chapter">اشرح الشابتر</button><button data-action="translate-page">ترجمة الصفحة الأصلية</button>';
    pg.prepend(tools);
  }
  if ($('tutor')) $('tutor').hidden = true;
};
let practice = { items: [], index: 0, score: 0, review: false, token: 0 };
function questionView(id, i) {
  const q = QUIZ[id][i], note = QUESTION_NOTES[id]?.[i];
  return { q: studyLanguage() === 'en' && note ? note[0] : q.q,
    options: studyLanguage() === 'en' && note ? note[1] : q.options,
    answer: q.answer, reason: note ? note[studyLanguage() === 'en' ? 2 : 3] : '',
    level: note?.[4] || 'medium' };
}
function renderQuizHeader() {
  const id = state.subject.id;
  const wrong = (progressData().wrong[id] || []).length;
  $('sEx').innerHTML = '<div class="exh"><div><h3>الامتحانات الذكية</h3><p class="sub">اختار المستوى أو راجع أخطاءك.</p></div></div>'+
    '<div class="study-tools"><select id="level" aria-label="مستوى الامتحان"><option value="all">كل المستويات</option><option value="easy">سهل</option><option value="medium">متوسط</option><option value="hard">صعب</option></select>'+
    '<button data-action="start-quiz">ابدأ الامتحان</button><button data-action="review-wrong" '+(wrong ? '' : 'disabled')+'>مراجعة الأخطاء ('+wrong+')</button>'+
    '<button data-action="all-questions">كل الأسئلة</button><button data-action="flashcards">Flashcards</button></div><div id="qa"></div>';
}
function beginPractice(review) {
  const id = state.subject.id, level = $('level').value;
  const wrong = progressData().wrong[id] || [];
  const items = QUIZ[id].map((_,i) => i).filter(i => review ? wrong.includes(i) : level === 'all' || questionView(id,i).level === level);
  practice = { items, index: 0, score: 0, review, id, token: practice.token + 1, answered: false };
  drawPractice();
}
function startQuiz() { beginPractice(false); }
function drawPractice() {
  const p = practice;
  if (!p.items.length || p.index >= p.items.length) {
    $('qa').innerHTML = '<div class="qb"><h4>'+(p.items.length ? 'النتيجة '+p.score+' من '+p.items.length : 'لا توجد أسئلة لهذا المستوى أو للمراجعة.')+'</h4><button data-action="quiz-header">رجوع</button></div>';
    return;
  }
  const q = questionView(p.id, p.items[p.index]);
  p.answered = false;
  $('qa').innerHTML = '<div class="qb"><small>'+ (p.index+1)+' / '+p.items.length +'</small><h4 dir="auto"></h4><div class="options"></div><div class="feedback" aria-live="polite"></div></div>';
  const box = $('qa').querySelector('.qb');
  box.querySelector('h4').textContent = q.q;
  const order=q.options.map((_,i)=>i);
  for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  order.forEach(i => {
    const o=q.options[i];
    const b = document.createElement('button'); b.className='op'; b.dataset.action='answer'; b.dataset.index=i; b.dir='auto'; b.textContent=o;
    box.querySelector('.options').append(b);
  });
}
function answer(index, button) {
  const p = practice;
  if (p.answered || !state.subject || p.id !== state.subject.id || !p.items.length) return;
  p.answered = true;
  const i = p.items[p.index], q = questionView(p.id,i), correct = index === q.answer;
  const data = progressData(), stats = data.stats[p.id] || { correct:0, total:0, missed:{} };
  stats.total++; if (correct) p.score++; else stats.missed[i]=(stats.missed[i] || 0)+1;
  if (correct) stats.correct++;
  data.stats[p.id]=stats;
  const wrong = new Set(data.wrong[p.id] || []);
  if (!correct) wrong.add(i); else if (p.review) wrong.delete(i);
  data.wrong[p.id]=[...wrong]; saveLearning(data);
  const box=button.closest('.qb');
  box.querySelectorAll('.op').forEach((b,k) => { b.disabled=true; if (Number(b.dataset.index)===q.answer) b.classList.add('ok'); else if (Number(b.dataset.index)===index) b.classList.add('no'); });
  const feedback=box.querySelector('.feedback');
  const reason=document.createElement('p'); reason.dir='auto'; reason.textContent=q.reason || 'الإجابة الصحيحة: '+q.options[q.answer];
  feedback.append(reason);
  const next=document.createElement('button'); next.dataset.action='quiz-next'; next.textContent='التالي ←'; feedback.append(next);
  if (typeof refreshDashboard === 'function') refreshDashboard();
}
function showAllQuestions() {
  const id=state.subject.id, box=$('qa'); box.replaceChildren();
  QUIZ[id].forEach((_,i) => {
    const q=questionView(id,i), card=document.createElement('div'); card.className='qb';
    const title=document.createElement('h4'); title.dir='auto'; title.textContent=(i+1)+'. '+q.q; card.append(title);
    q.options.forEach((o,k) => { const row=document.createElement('div'); row.className='op'+(k===q.answer?' ok':''); row.dir='auto'; row.textContent=o; card.append(row); });
    const why=document.createElement('p'); why.dir='auto'; why.textContent=q.reason; card.append(why); box.append(card);
  });
}
