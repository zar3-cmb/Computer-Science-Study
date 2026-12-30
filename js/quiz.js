/* Quiz sessions and feedback. */
let practice = { items: [], index: 0, score: 0, review: false, token: 0 };
function questionView(id, i) {
  const q = QUIZ[id][i],
    note = QUESTION_NOTES[id]?.[i];
  return {
    q: studyLanguage() === 'en' && note ? note[0] : q.q,
    options: studyLanguage() === 'en' && note ? note[1] : q.options,
    answer: q.answer,
    reason: note ? note[studyLanguage() === 'en' ? 2 : 3] : '',
    level: note?.[4] || 'medium',
  };
}
function shuffled(n) {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
function renderQuizHeader() {
  const id = state.subject.id;
  const wrong = (progressData().wrong[id] || []).length;
  $('sEx').innerHTML =
    '<div class="exh"><div><h3>الامتحانات الذكية</h3><p class="sub">اختار الشابتر والمستوى أو راجع أخطاءك. الأسئلة الإضافية بالعربية.</p></div></div>' +
    '<div class="study-tools"><select id="level" aria-label="مستوى الامتحان"><option value="all">كل المستويات</option><option value="easy">سهل</option><option value="medium">متوسط</option><option value="hard">صعب</option></select>' +
    '<select id="quiz-chapter" aria-label="الشابتر"><option value="all">كل الشابترات</option>' +
    LESSONS[id].map((l, i) => '<option value="' + i + '">' + l.title + '</option>').join('') +
    '</select>' +
    '<button data-action="start-quiz">ابدأ الامتحان</button><button data-action="review-wrong" ' +
    (wrong ? '' : 'disabled') +
    '>مراجعة الأخطاء (' +
    wrong +
    ')</button>' +
    '<button data-action="all-questions">كل الأسئلة</button><button data-action="flashcards">Flashcards</button></div><div id="qa"></div>';
}
function beginPractice(review) {
  const id = state.subject.id,
    level = $('level').value;
  const wrong = progressData().wrong[id] || [];
  const chapter = $('quiz-chapter').value;
  const items = QUIZ[id]
    .map((_, i) => i)
    .filter((i) =>
      review
        ? wrong.includes(i)
        : (level === 'all' || questionView(id, i).level === level) &&
          (chapter === 'all' || QUIZ[id][i].chapter === Number(chapter)),
    );
  practice = { items, index: 0, score: 0, review, id, token: practice.token + 1, answered: false };
  drawPractice();
}
function startQuiz() {
  beginPractice(false);
}
function drawPractice() {
  const p = practice;
  if (!p.items.length || p.index >= p.items.length) {
    $('qa').innerHTML =
      '<div class="qb"><h4>' +
      (p.items.length
        ? 'النتيجة ' + p.score + ' من ' + p.items.length
        : 'لا توجد أسئلة لهذا المستوى أو للمراجعة.') +
      '</h4><button data-action="quiz-header">رجوع</button></div>';
    return;
  }
  const q = questionView(p.id, p.items[p.index]);
  p.answered = false;
  $('qa').innerHTML =
    '<div class="qb"><small>' +
    (p.index + 1) +
    ' / ' +
    p.items.length +
    '</small><h4 dir="auto"></h4><div class="options"></div><div class="feedback" aria-live="polite"></div></div>';
  const box = $('qa').querySelector('.qb');
  box.querySelector('h4').textContent = q.q;
  shuffled(q.options.length).forEach((i) => {
    const o = q.options[i];
    const b = document.createElement('button');
    b.className = 'op';
    b.dataset.action = 'answer';
    b.dataset.index = i;
    b.dir = 'auto';
    b.textContent = o;
    box.querySelector('.options').append(b);
  });
}
function answer(index, button) {
  const p = practice;
  if (p.answered || !state.subject || p.id !== state.subject.id || !p.items.length) return;
  p.answered = true;
  const i = p.items[p.index],
    q = questionView(p.id, i),
    correct = index === q.answer;
  const data = progressData(),
    stats = data.stats[p.id] || { correct: 0, total: 0, missed: {} };
  stats.total++;
  if (correct) p.score++;
  else stats.missed[i] = (stats.missed[i] || 0) + 1;
  if (correct) stats.correct++;
  data.stats[p.id] = stats;
  const wrong = new Set(data.wrong[p.id] || []);
  if (!correct) wrong.add(i);
  else if (p.review) wrong.delete(i);
  data.wrong[p.id] = [...wrong];
  saveLearning(data);
  const review = document.querySelector('[data-action="review-wrong"]');
  review.disabled = !wrong.size;
  review.textContent = 'مراجعة الأخطاء (' + wrong.size + ')';
  const box = button.closest('.qb');
  box.querySelectorAll('.op').forEach((b) => {
    b.disabled = true;
    if (Number(b.dataset.index) === q.answer) b.classList.add('ok');
    else if (Number(b.dataset.index) === index) b.classList.add('no');
  });
  const feedback = box.querySelector('.feedback');
  const reason = document.createElement('p');
  reason.dir = 'auto';
  reason.textContent = q.reason || 'الإجابة الصحيحة: ' + q.options[q.answer];
  feedback.append(reason);
  const next = document.createElement('button');
  next.dataset.action = 'quiz-next';
  next.textContent = 'التالي ←';
  feedback.append(next);
  if (typeof refreshDashboard === 'function') refreshDashboard();
}
function showAllQuestions() {
  const id = state.subject.id,
    box = $('qa');
  box.replaceChildren();
  QUIZ[id].forEach((_, i) => {
    const q = questionView(id, i),
      card = document.createElement('div');
    card.className = 'qb';
    const title = document.createElement('h4');
    title.dir = 'auto';
    title.textContent = i + 1 + '. ' + q.q;
    card.append(title);
    shuffled(q.options.length).forEach((k) => {
      const o = q.options[k];
      const row = document.createElement('div');
      row.className = 'op' + (k === q.answer ? ' ok' : '');
      row.dir = 'auto';
      row.textContent = o;
      card.append(row);
    });
    const why = document.createElement('p');
    why.dir = 'auto';
    why.textContent = q.reason;
    card.append(why);
    box.append(card);
  });
}
