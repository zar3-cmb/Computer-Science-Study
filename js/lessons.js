/* Chapter lessons are indexed in the same order as BOOKDATA.S. */
function lessonAt(id, chapter) {
  const i = BOOKDATA.S[id].findIndex((x) => x[0] === chapter.summary[0]);
  return LESSONS[id]?.[i] || null;
}
function renderArabicLesson(host, id, chapter) {
  const lesson = lessonAt(id, chapter);
  const article = document.createElement('article');
  article.className = 'arabic-reading';
  article.dir = 'rtl';
  const label = document.createElement('small');
  label.textContent = 'شرح الشابتر · ص ' + (chapter.start + 1);
  const title = document.createElement('h3');
  title.textContent = lesson?.title || arabicChapterTitle(id, chapter.summary[0]);
  article.append(label, title);
  if (lesson) {
    for (const [heading, text] of [
      ['الفكرة الأساسية', lesson.explanation],
      ['مثال تطبيقي', lesson.example],
    ]) {
      const h = document.createElement('h4');
      h.textContent = heading;
      const p = document.createElement('p');
      p.textContent = text;
      article.append(h, p);
    }
    const index = BOOKDATA.S[id].findIndex((x) => x[0] === chapter.summary[0]);
    const topics = DEEP_NOTES[id]?.[index] || [];
    if (topics.length) {
      const heading = document.createElement('h4');
      heading.textContent = 'تفصيل المفاهيم والتطبيق';
      article.append(heading);
      for (const topic of topics) {
        const section = document.createElement('section');
        section.className = 'lesson-topic';
        const h = document.createElement('h5');
        h.textContent = topic.title;
        const explanation = document.createElement('p');
        explanation.textContent = topic.explanation;
        const example = document.createElement('p');
        example.textContent = 'مثال خطوة بخطوة: ' + topic.example;
        const check = document.createElement('details'),
          label = document.createElement('summary');
        label.textContent = 'تدريب قصير · ' + topic.question;
        const answer = document.createElement('p');
        answer.textContent = 'الإجابة: ' + topic.answer;
        check.append(label, answer);
        section.append(h, explanation, example, check);
        article.append(section);
      }
    }
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'اختبر فهمك وصحّح الفكرة الشائعة';
    const q = document.createElement('p');
    q.textContent = 'سؤال: ' + lesson.question;
    const wrong = document.createElement('p');
    wrong.textContent = 'فكرة خاطئة: ' + lesson.misconception;
    const answer = document.createElement('p');
    answer.textContent = 'الإجابة: ' + lesson.answer;
    details.append(summary, q, wrong, answer);
    article.append(details);
  } else {
    const p = document.createElement('p');
    p.textContent = chapter.summary[1];
    article.append(p);
  }
  const original = document.createElement('details');
  const toggle = document.createElement('summary');
  toggle.textContent =
    'اعرض النص الأصلي للصفحة ' +
    (state.page + 1) +
    (id === 'quality-assurance' ? ' · نص مستخرج قد يحتوي أخطاء OCR' : '');
  const text = document.createElement('pre');
  text.className = 'tx';
  text.dir = 'auto';
  text.textContent = BOOKDATA.B[id][state.page];
  original.append(toggle, text);
  article.append(original);
  host.append(article);
  if (state.openOriginal) {
    state.openOriginal = false;
    original.open = true;
    setTimeout(() => original.scrollIntoView({ behavior: 'smooth', block: 'start' }), 500);
  }
}
