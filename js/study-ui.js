/* Interface for language, dashboard and the offline study helper. */
const GLOSSARY = [
  [
    'deadlock',
    'التعطل المتبادل بيحصل لما عمليات تستنى موارد محتجزة عند بعض ومحدش يقدر يكمل.',
    'عمليتين كل واحدة ماسكة مورد ومستنية التانية تسيبه.',
    'إيه اللي يخلي العمليتين مش قادرين يكملوا؟',
    'Each process waits for a resource held by the other.',
  ],
  [
    'round robin',
    'الجدولة الدائرية بتدي كل عملية شريحة زمنية وترجعها للطابور لو مخلصتش.',
    'لو الشريحة 10 مللي ثانية، كل عملية تاخد دورها بالتبادل.',
    'إيه اللي يحصل لما الشريحة تخلص؟',
    'The unfinished process returns to the ready queue.',
  ],
  [
    'thread',
    'الـ Thread مسار تنفيذ داخل العملية، والخيوط بتشارك الذاكرة والموارد الأساسية.',
    'برنامج يقدر يحمل ملف في الخلفية ويحدث الواجهة في خيط تاني.',
    'إيه اللي بتشاركه الخيوط داخل العملية؟',
    'They share the process address space and resources.',
  ],
  [
    'process',
    'الـ Process نسخة برنامج قيد التنفيذ وليها حالة وموارد بيديرها النظام.',
    'تشغيل برنامج مرتين ممكن ينشئ عمليتين مستقلتين.',
    'إيه الفرق بين البرنامج والعملية؟',
    'A program is code; a process is an executing instance.',
  ],
  [
    'bresenham',
    'خوارزمية Bresenham بتختار البيكسل التالي باستخدام متغير قرار وحسابات صحيحة.',
    'لو الخط ماشي بميل، الخوارزمية تختار بين بيكسلين قريبين من الخط.',
    'ليه بنستخدم متغير القرار؟',
    'It selects the next pixel using the accumulated error.',
  ],
  [
    'scan-line',
    'طريقة Scan-line بتملا أجزاء المضلع على كل سطر بعد حساب تقاطعاته مع الحواف.',
    'في مستطيل بنملأ البيكسلات بين الحافتين في كل سطر.',
    'إيه أول حاجة نحسبها في السطر؟',
    'The intersections with polygon edges.',
  ],
  [
    'segment',
    'العنوان الفيزيائي في وضع 8086 الحقيقي بيساوي segment × 16 + offset.',
    'لو segment = 1000h و offset = 0020h يبقى العنوان 10020h.',
    'لو segment = 2000h و offset = 0010h، العنوان كام؟',
    '20010h.',
  ],
  [
    'push',
    'تعليمة PUSH في 8086 بتحط كلمة على المكدس وبتقلل SP بمقدار بايتين.',
    'لو SP كان 0100h يبقى 00FEh بعد PUSH لكلمة.',
    'ليه SP بيقل بمقدار 2؟',
    'A word occupies two bytes.',
  ],
  [
    'lexical',
    'التحليل المعجمي بيجمع حروف الكود في وحدات اسمها Tokens.',
    'التعبير x = 2 بيتقسم لاسم وعامل إسناد ورقم.',
    'إيه ناتج الـ Lexer؟',
    'A sequence of tokens.',
  ],
  [
    'semantic',
    'التحليل الدلالي بيراجع معنى الكود وتوافق الأنواع بعد تحليل القواعد.',
    'جمع رقم ونص ممكن يسبب خطأ أنواع حسب اللغة.',
    'فين بيتراجع توافق الأنواع؟',
    'During semantic analysis.',
  ],
  [
    'six sigma',
    'Six Sigma منهج لتحسين العمليات وتقليل العيوب باستخدام القياس والتحليل.',
    'مصنع يقيس عدد العيوب في كل مليون فرصة ويتابع التحسن.',
    'إيه الهدف التقليدي لكل مليون فرصة؟',
    '3.4 defects per million opportunities.',
  ],
  [
    'dmaic',
    'DMAIC خطوات لتحديد المشكلة وقياسها وتحليلها وتحسينها ثم ضبط العملية.',
    'فريق يقيس تأخر التسليم ويحلل أسبابه ثم يجرب تحسينًا ويتابع النتيجة.',
    'إيه المرحلة اللي بعد Analyze؟',
    'Improve.',
  ],
  [
    'unit test',
    'اختبار الوحدة بيفحص جزء صغير من الكود بشكل مستقل.',
    'نختبر دالة جمع بقيم مختلفة ونتأكد من الناتج.',
    'إيه اللي بيختبره Unit Test؟',
    'An individual unit such as a function.',
  ],
  [
    'integration',
    'اختبار التكامل بيتأكد إن الوحدات بتتواصل وتشتغل مع بعض.',
    'نختبر إن بيانات الطلب بتوصل من واجهة المستخدم لجزء التخزين.',
    'إيه الفرق بين اختبار الوحدة والتكامل؟',
    'Integration tests interactions between components.',
  ],
  [
    'acceptance',
    'اختبار القبول بيتأكد إن النظام بيحقق معايير العميل.',
    'العميل يجرب سيناريو طلب كامل قبل قبول النظام.',
    'مين بيحدد معايير القبول؟',
    'They come from stakeholder requirements and agreed acceptance criteria.',
  ],
];
function showTutor(selection) {
  if (!state.subject) return;
  const id = state.subject.id,
    c = chapterAt(id, state.page);
  const text = (selection || '').slice(0, 1500);
  // الكلمة لازم تكون كاملة (مع السماح بالجمع)، عشان processor متتحسبش process
  const match = GLOSSARY.find((g) => new RegExp('(?<![a-z])' + g[0] + '(?:s|es)?(?![a-z])', 'i').test(text));
  const box = $('tutor');
  box.hidden = false;
  box.replaceChildren();
  const title = document.createElement('h3');
  title.textContent = 'قاموس المصطلحات';
  box.append(title);
  if (text) {
    const quote = document.createElement('blockquote');
    quote.dir = 'auto';
    quote.textContent = text;
    box.append(quote);
  }
  const body = document.createElement('p');
  body.dir = 'auto';
  const lesson = lessonAt(id, c);
  body.textContent = match ? match[1] : lesson?.explanation || c.summary[1];
  box.append(body);
  const example = document.createElement('p');
  example.textContent = match
    ? 'مثال: ' + match[2]
    : lesson
      ? 'مثال: ' + lesson.example
      : 'ده شرح مرتبط بالشابتر. لو الفقرة عن مفهوم محدد، اكتب المصطلح في البحث داخل المساعد.';
  box.append(example);
  const form = document.createElement('form');
  form.className = 'study-tools';
  const input = document.createElement('input');
  input.placeholder = 'اكتب مصطلحًا مثل Round Robin';
  input.required = true;
  const submit = document.createElement('button');
  submit.textContent = 'اشرح';
  form.append(input, submit);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showTutor(input.value);
  });
  box.append(form);
  const question = document.createElement('p');
  const words = text.match(/[A-Za-z؀-ۿ]{5,}/g) || [];
  const term = words.sort((a, b) => b.length - a.length)[0];
  const cloze = term ? text.replace(term, '_____') : '';
  question.textContent =
    'سؤال للتأكد من الفهم: ' +
    (match
      ? match[3]
      : cloze
        ? 'أكمل الكلمة الناقصة في الفقرة: ' + cloze
        : 'لخّص الفكرة الرئيسية للشابتر بكلامك.');
  box.append(question);
  const details = document.createElement('details'),
    label = document.createElement('summary');
  label.textContent = 'اعرض إجابة مقترحة';
  const answer = document.createElement('p');
  answer.textContent = match ? match[4] : term || c.summary[1];
  answer.dir = 'auto';
  details.append(label, answer);
  box.append(details);
  const close = document.createElement('button');
  close.textContent = 'إغلاق';
  close.dataset.action = 'close-tutor';
  box.append(close);
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
let selectedStudyText = '';
document.addEventListener('selectionchange', () => {
  const sel = getSelection();
  if (sel && sel.toString().trim() && $('rpg')?.contains(sel.anchorNode))
    selectedStudyText = sel.toString().trim();
});
function refreshDashboard() {
  const host = $('dashboard');
  if (!host) return;
  const data = progressData();
  host.innerHTML =
    '<h2>لوحة المتابعة</h2><p class="muted">التقدم ووقت الدراسة ونتائج الامتحانات محفوظة على جهازك.</p><div class="dash-grid"></div>';
  const grid = host.querySelector('.dash-grid');
  SUBJECTS.forEach((s) => {
    const chapters = chapterProgress(s.id);
    const stats = data.stats[s.id] || { total: 0, correct: 0 };
    const mins = Math.floor((data.seconds[s.id] || 0) / 60);
    const card = document.createElement('article');
    card.className = 'dash-card';
    const title = document.createElement('h3');
    title.textContent = studyLanguage() === 'ar' ? SUBJECT_AR[s.id] : s.title;
    const bar = document.createElement('progress');
    bar.max = 100;
    bar.value = chapters.pct;
    const info = document.createElement('p');
    info.textContent =
      chapters.done +
      ' من ' +
      chapters.total +
      ' شابتر · ' +
      mins +
      ' دقيقة · ' +
      stats.correct +
      '/' +
      stats.total +
      ' إجابة صحيحة';
    const missed = Object.entries(stats.missed || {})
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2);
    const weak = document.createElement('p');
    weak.className = 'muted';
    weak.textContent = missed.length
      ? 'راجع: ' + missed.map(([i]) => QUIZ[s.id][Number(i)]?.q || '').join(' • ')
      : 'لا توجد أخطاء مسجلة بعد.';
    const link = document.createElement('button');
    link.dataset.action = 'dashboard-open';
    link.dataset.id = s.id;
    link.textContent = 'افتح المادة';
    card.append(title, bar, info, weak, link);
    grid.append(card);
  });
  host.append(backupControls());
}
let lastActivity = Date.now(),
  lastTick = Date.now();
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((ev) =>
  document.addEventListener(
    ev,
    () => {
      lastActivity = Date.now();
    },
    { passive: true },
  ),
);
setInterval(() => {
  const now = Date.now(),
    elapsed = Math.min(5, Math.floor((now - lastTick) / 1000));
  lastTick = now;
  if (!state.subject || document.hidden || now - lastActivity > 60000 || elapsed < 1) return;
  const data = progressData(),
    id = state.subject.id;
  data.seconds[id] = (data.seconds[id] || 0) + elapsed;
  saveLearning(data);
}, 1000);
Object.assign(actions, {
  'mark-read': markReading,
  'explain-selection': () => {
    if (!selectedStudyText) {
      showTutor('');
      return;
    }
    showTutor(selectedStudyText);
  },
  'explain-chapter': () => showTutor(''),
  'close-tutor': () => {
    $('tutor').hidden = true;
  },
  'review-wrong': () => beginPractice(true),
  'quiz-header': renderQuizHeader,
  'quiz-next': () => {
    if (practice.answered && practice.id === state.subject?.id) {
      practice.index++;
      drawPractice();
    }
  },
});
const languageBar = document.createElement('div');
languageBar.className = 'language-bar';
languageBar.innerHTML =
  '<label for="study-language">لغة القراءة</label><select id="study-language"><option value="ar">العربية · شرح الشابتر</option><option value="en">English · Original text</option></select>';
document.body.prepend(languageBar);
$('study-language').value = studyLanguage();
$('study-language').addEventListener('change', (e) => {
  store.set('language', e.target.value);
  selectedStudyText = '';
  renderShelf();
  refreshDashboard();
  if (state.subject) {
    renderHeader();
    go(state.page, true);
    renderQuizHeader();
  }
});
