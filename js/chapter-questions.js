/* Three additional practice items per chapter, appended to preserve saved question IDs. */
for (const subject of SUBJECTS) {
  const id = subject.id,
    rows = LESSONS[id];
  rows.forEach((lesson, i) => {
    const others = rows.filter((_, j) => j !== i);
    const generated = [
      {
        q: lesson.question,
        options: [lesson.answer, ...lesson.wrong],
        level: 'easy',
        reason: lesson.explanation,
      },
      {
        q: 'أي موضوع يفسر المثال التالي؟ ' + lesson.example,
        options: [lesson.title, ...others.slice(0, 3).map((x) => x.title)],
        level: 'medium',
        reason: lesson.explanation,
      },
      {
        q: 'طالب قال «' + lesson.misconception + '» أي رد يصحح الفكرة؟',
        options: HARD_OPTIONS[id][i],
        level: 'hard',
        reason: lesson.explanation,
      },
    ];
    for (const item of generated) {
      QUIZ[id].push({ q: item.q, options: item.options, answer: 0, chapter: i, language: 'ar' });
      QUESTION_NOTES[id].push([item.q, item.options, item.reason, item.reason, item.level]);
    }
  });
}
