
// امتحان المادة: أسئلة اختيار من متعدد من subjects.js (QUIZ)

const quizOf = () => QUIZ[state.subject.id];

// العنوان وزراري "ابدأ الامتحان" و"كل الأسئلة"
function renderQuizHeader() {
  const n = quizOf().length;
  $('sEx').innerHTML =
    `<div class="exh"><div><h3>امتحان المادة</h3>` +
    `<p class="sub">${n} أسئلة اختيار من متعدد من المنهج.</p></div>` +
    `<div class="bt"><button class="rb" data-action="start-quiz">ابدأ الامتحان</button>` +
    `<button class="ob" data-action="all-questions">كل الأسئلة (${n})</button>` +
    `<button class="ob" data-action="flashcards">Flashcards</button></div></div>` +
    `<div id="qa"></div>`;
}

function startQuiz() {
  state.quizIndex = 0;
  state.score = 0;
  askQuestion();
}

// بيعرض السؤال الحالي، أو النتيجة لو الأسئلة خلصت
function askQuestion() {
  const quiz = quizOf();
  if (state.quizIndex >= quiz.length) {
    $('qa').innerHTML = `<div class="qb"><h4>النتيجة: ${state.score} من ${quiz.length}</h4></div>`;
    return;
  }
  const { q, options } = quiz[state.quizIndex];
  $('qa').innerHTML =
    `<div class="qb"><h4>${state.quizIndex + 1}/${quiz.length}. ${q}</h4>` +
    options.map((o, i) => `<button class="op" dir="auto" data-action="answer" data-index="${i}">${o}</button>`).join('') +
    `</div>`;
}

// لما المستخدم يختار إجابة: نلوّن الصح والغلط وبعد ثانية نروح للسؤال اللي بعده
function answer(index, button) {
  const subject = state.subject;
  const correct = quizOf()[state.quizIndex].answer;
  button.parentNode.querySelectorAll('.op').forEach((b, i) => {
    b.disabled = true;
    if (i === correct) b.classList.add('ok');
  });
  if (index === correct) state.score++;
  else button.classList.add('no');
  setTimeout(() => {
    if (state.subject !== subject) return; // المستخدم خرج من المادة في الوقت ده
    state.quizIndex++;
    askQuestion();
  }, 1100);
}

// بيعرض كل الأسئلة مع الإجابة الصحيحة
function showAllQuestions() {
  $('qa').innerHTML = quizOf().map(({ q, options, answer }, i) =>
    `<div class="qb"><h4>${i + 1}. ${q}</h4>` +
    options.map((o, k) => `<div class="op${k === answer ? ' ok' : ''}" dir="auto">${o}</div>`).join('') +
    `</div>`
  ).join('');
}

