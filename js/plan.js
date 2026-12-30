/* جدول المذاكرة: خطط جاهزة أو مخصصة، وتوزيع الشابترات على الأيام */
(function () {
  const PRESETS = [7, 10, 15, 20, 25, 30];
  const MINUTES = 45; // متوسط تقديري لمذاكرة الشابتر
  const host = $('planner');
  let editing = false;
  let showAll = false;
  const subjectOf = (id) => SUBJECTS.find((s) => s.id === id);
  const nameOf = (id) => (studyLanguage() === 'ar' ? SUBJECT_AR[id] : subjectOf(id).title);
  function chapterName(id, page) {
    const summary = chapterAt(id, page).summary;
    const lesson = LESSONS[id][BOOKDATA.S[id].indexOf(summary)];
    return studyLanguage() === 'ar' && lesson ? lesson.title : summary[0];
  }

  // التاريخ بتوقيت الجهاز بصيغة YYYY-MM-DD
  const iso = (d) =>
    [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  const addDays = (date, n) => {
    const d = new Date(date + 'T12:00');
    d.setDate(d.getDate() + n);
    return iso(d);
  };
  const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 86400000);
  const dayName = (date) =>
    new Date(date + 'T12:00').toLocaleDateString('ar-EG', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
    });

  // الشابترات الباقية لمادة، والوقت التقديري على حسب طول كل واحد
  function remaining(id) {
    const all = SUBJECTS.flatMap((s) => chapterList(s.id));
    const average = all.reduce((sum, c) => sum + c.end - c.start, 0) / all.length;
    return chapterList(id)
      .filter((c) => !chapterDone(id, c))
      .map((c) => {
        const size = Math.min(1.6, Math.max(0.6, (c.end - c.start) / average));
        return { id, page: c.start, min: Math.round((MINUTES * size) / 5) * 5 };
      });
  }

  // المادة اللي امتحانها أقرب الأول، ومن غير مواعيد بنبدّل بين المواد (والمركّز عليها بتيجي أكتر)
  function order(options) {
    const queues = options.subjects.map((id) => {
      const list = remaining(id);
      const focus = options.focus.includes(id);
      if (focus) list.forEach((task) => (task.min = Math.round((task.min * 1.5) / 5) * 5));
      return list.map((task, i) => ({ ...task, at: (i + 0.5) / list.length - (focus ? 0.15 : 0) }));
    });
    return queues
      .flat()
      .sort(
        (a, b) => (options.exams[a.id] || '9999').localeCompare(options.exams[b.id] || '9999') || a.at - b.at,
      )
      .map(({ at, ...task }) => task);
  }

  // وقت اليوم كله = الساعات اللي المستخدم كتبها، متقسمة على المهام حسب حجم كل واحدة
  function fitDay(day, target) {
    const total = day.reduce((sum, t) => sum + t.min, 0);
    const step = target / day.length >= 10 ? 5 : 1;
    let passed = 0;
    let given = 0;
    day.forEach((task, i) => {
      task.need = task.min; // الوقت التقديري، بنستخدمه في التنبيه بس
      passed += task.need;
      const upTo = i === day.length - 1 ? target : Math.round(((passed / total) * target) / step) * step;
      task.min = upTo - given;
      given = upTo;
    });
  }

  // 150 دقيقة تتكتب "2 س 30 د"
  const duration = (minutes) =>
    [Math.floor(minutes / 60) && Math.floor(minutes / 60) + ' س', minutes % 60 && (minutes % 60) + ' د']
      .filter(Boolean)
      .join(' ') || '0 د';

  function build(options) {
    const reviewDays = options.days > 1 ? Math.max(1, Math.round(options.days * 0.2)) : 0;
    const studyDays = options.days - reviewDays;
    const queue = order(options);
    const total = queue.reduce((sum, t) => sum + t.min, 0);
    const schedule = Array.from({ length: options.days }, () => []);
    let passed = 0;
    queue.forEach((task) => {
      // منتصف وقت المهمة هو اللي بيحدد يومها، فالأيام تطلع متقاربة
      const day = Math.min(studyDays - 1, Math.floor(((passed + task.min / 2) / total) * studyDays));
      schedule[day].push(task);
      passed += task.min;
    });
    options.subjects.forEach((id, i) => {
      if (reviewDays) schedule[studyDays + (i % reviewDays)].push({ id, review: true, min: 30 });
    });
    // لو الأيام أكتر من الشابترات، اليوم الفاضي يبقى مراجعة
    schedule.forEach((day, i) => {
      if (!day.length) day.push({ id: options.subjects[i % options.subjects.length], review: true, min: 30 });
    });
    schedule.forEach((day) => fitDay(day, Math.round(options.hours * 60)));
    return { ...options, schedule, checked: [] };
  }

  const isDone = (plan, task, key) => {
    if (task.review) return !!task.done || plan.checked.includes(key);
    const chapter = chapterList(task.id).find((c) => c.start === task.page);
    return !!chapter && chapterDone(task.id, chapter);
  };

  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const button = (text, onClick, className) => {
    const node = el('button', text, className);
    node.type = 'button';
    node.addEventListener('click', onClick);
    return node;
  };
  const field = (label, input) => {
    const node = el('label', label);
    node.append(input);
    return node;
  };
  const input = (type, value, extra = {}) => Object.assign(el('input'), { type, value, ...extra });

  function save(plan) {
    store.set('plan', plan);
    render();
  }

  function create(options) {
    if (!options.subjects.length) return alert('اختار مادة واحدة على الأقل.');
    if (!options.subjects.some((id) => remaining(id).length)) return alert('المواد دي مخلصة كلها.');
    if (store.get('plan', null) && !confirm('الخطة الجديدة هتحل محل الحالية. تكمل؟')) return;
    save(build({ ...options, start: iso(new Date()) }));
  }

  function form() {
    const box = el('div', '', 'plan-form');
    const hours = input('number', 3, { min: 0.5, max: 16, step: 0.5 });
    const days = input('number', 14, { min: 1, max: 90 });
    const hoursValue = () => Math.min(16, Math.max(0.5, Number(hours.value) || 3));
    const rows = SUBJECTS.map((s) => {
      const row = el('div', '', 'plan-subject');
      const on = input('checkbox', s.id, { checked: true });
      const focus = input('checkbox', s.id);
      const exam = input('date', '', { min: iso(new Date()) });
      row.append(field(nameOf(s.id), on), field('وقت أكتر', focus), field('الامتحان', exam));
      return { row, on, focus, exam, id: s.id };
    });
    const presets = el('div', '', 'study-tools');
    PRESETS.forEach((n) =>
      presets.append(
        button(n + ' يوم', () =>
          create({ days: n, hours: hoursValue(), subjects: SUBJECTS.map((s) => s.id), focus: [], exams: {} }),
        ),
      ),
    );
    const custom = el('details');
    custom.append(el('summary', 'خطة مخصصة'), field('عدد الأيام', days));
    rows.forEach((r) => custom.append(r.row));
    custom.append(
      button(
        'اعمل الجدول',
        () => {
          const chosen = rows.filter((r) => r.on.checked);
          create({
            days: Math.min(90, Math.max(1, Math.floor(Number(days.value) || 14))),
            hours: hoursValue(),
            subjects: chosen.map((r) => r.id),
            focus: chosen.filter((r) => r.focus.checked).map((r) => r.id),
            exams: Object.fromEntries(chosen.filter((r) => r.exam.value).map((r) => [r.id, r.exam.value])),
          });
        },
        'plan-main',
      ),
    );
    const ownDays = input('number', 7, { min: 1, max: 90 });
    const own = el('details');
    own.append(
      el('summary', 'أعمل جدولي بنفسي'),
      field('عدد الأيام', ownDays),
      button(
        'ابدأ بأيام فاضية',
        () => createEmpty(Math.min(90, Math.max(1, Math.floor(Number(ownDays.value) || 7))), hoursValue()),
        'plan-main',
      ),
    );
    box.append(
      field('ساعات المذاكرة في اليوم', hours),
      el('p', 'خطة جاهزة لكل المواد:'),
      presets,
      custom,
      own,
    );
    return box;
  }

  const hoursInput = (minutes) =>
    input('number', Math.round((minutes / 60) * 100) / 100, { min: 0.25, max: 16, step: 0.25 });
  const toMinutes = (value) => Math.round(Math.min(16, Math.max(0.25, Number(value) || 1)) * 60);
  const select = (options, label) => {
    const node = el('select');
    node.setAttribute('aria-label', label);
    node.append(...options.map(([value, text]) => Object.assign(el('option', text), { value })));
    return node;
  };
  const dayOptions = (plan, first) => [
    ['', first],
    ...plan.schedule.map((_, i) => [String(i), 'يوم ' + (i + 1)]),
  ];

  // أي تعديل باليد بيخلي الخطة "يدوية"، فإعادة التوزيع متغيّرش ساعاتك
  function edit(plan, change) {
    // أرقام المهام بتتغير، فننقل علامات المراجعة القديمة للمهام نفسها الأول
    plan.checked.forEach((key) => {
      const [d, i] = key.split(':');
      if (plan.schedule[d]?.[i]) plan.schedule[d][i].done = true;
    });
    plan.checked = [];
    change();
    plan.manual = true;
    plan.subjects = [...new Set([...plan.subjects, ...plan.schedule.flat().map((t) => t.id)])];
    save(plan);
  }

  function taskEditor(plan, index, i) {
    const task = plan.schedule[index][i];
    const row = el('div', '', 'plan-edit');
    const hours = hoursInput(task.min);
    hours.setAttribute('aria-label', 'عدد الساعات');
    hours.addEventListener('change', () =>
      edit(plan, () => {
        task.min = toMinutes(hours.value);
        delete task.need;
      }),
    );
    const move = select(dayOptions(plan, 'انقل لـ...'), 'نقل المهمة ليوم تاني');
    move.addEventListener('change', () => {
      if (move.value === '' || Number(move.value) === index) return;
      edit(plan, () => plan.schedule[Number(move.value)].push(...plan.schedule[index].splice(i, 1)));
    });
    row.append(
      field('ساعات', hours),
      move,
      button('مسح', () => edit(plan, () => plan.schedule[index].splice(i, 1))),
    );
    return row;
  }

  function dayEditor(plan, index) {
    const box = el('div', '', 'plan-edit plan-add');
    const subject = select(
      SUBJECTS.map((s) => [s.id, nameOf(s.id)]),
      'المادة',
    );
    const chapter = select([], 'الشابتر');
    const fill = () =>
      chapter.replaceChildren(
        ...chapterList(subject.value).map((c) =>
          Object.assign(el('option', chapterName(subject.value, c.start) + ' (ص ' + (c.start + 1) + ')'), {
            value: c.start,
          }),
        ),
        Object.assign(el('option', 'مراجعة + امتحان'), { value: 'review' }),
      );
    subject.addEventListener('change', fill);
    fill();
    const hours = hoursInput(60);
    const add = button(
      'ضيف',
      () =>
        edit(plan, () => {
          const what = chapter.value === 'review' ? { review: true } : { page: Number(chapter.value) };
          plan.schedule[index].push({ id: subject.value, ...what, min: toMinutes(hours.value) });
        }),
      'plan-main',
    );
    const copy = select(dayOptions(plan, 'انسخ اليوم ده لـ...'), 'نسخ اليوم');
    copy.addEventListener('change', () => {
      if (copy.value === '' || Number(copy.value) === index) return;
      edit(plan, () =>
        plan.schedule[Number(copy.value)].push(
          ...plan.schedule[index].map(({ done, ...task }) => ({ ...task })),
        ),
      );
    });
    box.append(subject, chapter, field('ساعات', hours), add, copy);
    return box;
  }

  function totals(plan) {
    const sums = {};
    plan.schedule.flat().forEach((t) => (sums[t.id] = (sums[t.id] || 0) + t.min));
    const text = Object.entries(sums).map(([id, min]) => nameOf(id) + ': ' + +(min / 60).toFixed(1) + ' س');
    return el('p', text.length ? 'مجموع الساعات · ' + text.join(' · ') : 'لسه مضفتش مهام.');
  }

  // الخطة اليدوية: بننقل المتأخر بس لأخف الأيام الجاية، من غير ما نغيّر الباقي
  function moveLate(plan) {
    const today = Math.max(0, dayDiff(plan.start, iso(new Date())));
    edit(plan, () => {
      while (plan.schedule.length <= today && plan.schedule.length < 90) plan.schedule.push([]);
      plan.days = plan.schedule.length;
      const first = Math.min(today, plan.days - 1);
      const late = [];
      for (let d = 0; d < first; d++) {
        late.push(...plan.schedule[d].filter((t, i) => !isDone(plan, t, d + ':' + i)));
        plan.schedule[d] = plan.schedule[d].filter((t, i) => isDone(plan, t, d + ':' + i));
      }
      const load = (day) => day.reduce((sum, t) => sum + t.min, 0);
      late.forEach((task) =>
        plan.schedule
          .slice(first)
          .reduce((best, day) => (load(day) < load(best) ? day : best))
          .push(task),
      );
    });
  }

  function createEmpty(days, hours) {
    if (store.get('plan', null) && !confirm('الخطة الجديدة هتحل محل الحالية. تكمل؟')) return;
    editing = true;
    const schedule = Array.from({ length: days }, () => []);
    const subjects = SUBJECTS.map((s) => s.id);
    save({
      days,
      hours,
      subjects,
      focus: [],
      exams: {},
      schedule,
      checked: [],
      manual: true,
      start: iso(new Date()),
    });
  }

  function dayCard(plan, index) {
    const date = addDays(plan.start, index);
    const tasks = plan.schedule[index];
    const card = el('article', '', 'plan-day');
    const minutes = tasks.reduce((sum, t) => sum + t.min, 0);
    card.append(el('h3', 'يوم ' + (index + 1) + ' · ' + dayName(date)), el('small', duration(minutes)));
    tasks.forEach((task, i) => {
      const key = index + ':' + i;
      const done = isDone(plan, task, key);
      const row = el('div', '', 'plan-task' + (done ? ' done' : ''));
      row.style.setProperty('--c', subjectOf(task.id).color);
      const chapterTitle = task.review
        ? 'مراجعة + امتحان'
        : chapterName(task.id, task.page) + ' (ص ' + (task.page + 1) + ')';
      const open = button('', () => {
        state.jump = task.review ? 0 : task.page;
        location.hash = task.id;
      });
      open.append(
        el('b', nameOf(task.id)),
        Object.assign(el('span', chapterTitle + ' · ' + duration(task.min)), { dir: 'auto' }),
      );
      const mark = input('checkbox', '', { checked: done });
      mark.setAttribute('aria-label', task.review ? 'تمت المراجعة' : 'تم مذاكرة الشابتر');
      mark.addEventListener('change', () => {
        if (task.review) {
          task.done = mark.checked;
          plan.checked = plan.checked.filter((k) => k !== key);
          save(plan);
          return;
        }
        const chapter = chapterList(task.id).find((c) => c.start === task.page);
        setPagesDone(task.id, chapterPages(chapter), mark.checked);
        renderShelf();
        refreshDashboard();
        render();
      });
      row.append(mark, open);
      card.append(row);
      if (editing) card.append(taskEditor(plan, index, i));
    });
    if (editing) card.append(dayEditor(plan, index));
    return card;
  }

  function view(plan) {
    const box = el('div');
    const today = dayDiff(plan.start, iso(new Date()));
    const tasks = plan.schedule.flatMap((day, d) =>
      day.map((task, i) => ({ task, d, done: isDone(plan, task, d + ':' + i) })),
    );
    const late = tasks.filter((t) => !t.done && t.d < today).length;
    const heaviest = Math.max(
      ...plan.schedule.map((day) => day.reduce((sum, t) => sum + (t.need ?? t.min), 0)),
    );
    box.append(el('p', 'خلصت ' + tasks.filter((t) => t.done).length + ' من ' + tasks.length + ' مهمة'));
    if (heaviest > plan.hours * 60)
      box.append(
        el(
          'p',
          'تنبيه: أتقل يوم محتاج حوالي ' +
            (heaviest / 60).toFixed(1) +
            ' ساعة، وأنت محدد ' +
            plan.hours +
            '. زود الأيام أو الساعات.',
          'plan-warn',
        ),
      );
    const afterExam = [
      ...new Set(
        tasks
          .filter(
            (t) => plan.exams[t.task.id] && addDays(plan.start, t.d) >= plan.exams[t.task.id] && !t.done,
          )
          .map((t) => nameOf(t.task.id)),
      ),
    ];
    if (afterExam.length)
      box.append(el('p', 'تنبيه: فيه مذاكرة بعد أو يوم الامتحان في: ' + afterExam.join('، '), 'plan-warn'));

    const actionsRow = el('div', '', 'study-tools');
    if (late || today >= plan.days)
      actionsRow.append(
        button(
          'وزّع الباقي من النهارده (' + late + ' متأخرة)',
          () => {
            if (plan.manual) return moveLate(plan);
            const days = Math.max(1, plan.days - Math.max(0, today));
            save(
              build({
                days,
                hours: plan.hours,
                subjects: plan.subjects,
                focus: plan.focus,
                exams: plan.exams,
                start: iso(new Date()),
              }),
            );
          },
          'plan-main',
        ),
      );
    actionsRow.append(
      button(editing ? 'خلصت التعديل' : 'عدّل الجدول', () => {
        editing = !editing;
        render();
      }),
      button('امسح الخطة', () => {
        if (!confirm('تمسح الخطة؟ تقدمك في المذاكرة مش هيتمسح.')) return;
        localStorage.removeItem('cs:plan');
        render();
      }),
    );
    box.append(actionsRow);
    box.append(totals(plan));

    const current = Math.min(plan.days - 1, Math.max(0, today));
    if (!editing) box.append(el('h3', 'خطة النهارده'), dayCard(plan, current));
    const all = el('details');
    all.open = editing || showAll;
    all.addEventListener('toggle', () => (showAll = all.open));
    all.append(el('summary', 'الجدول كله (' + plan.days + ' يوم)'));
    const grid = el('div', '', 'plan-grid');
    plan.schedule.forEach((_, i) => grid.append(dayCard(plan, i)));
    all.append(grid);
    box.append(all);
    return box;
  }

  function render() {
    const plan = store.get('plan', null);
    const scroll = window.scrollY;
    host.replaceChildren(el('h2', 'جدول المذاكرة'));
    if (plan) {
      host.append(view(plan));
      const change = el('details');
      change.append(el('summary', 'خطة جديدة'), form());
      host.append(change);
    } else host.append(form());
    // إعادة الرسم متنطّش الصفحة من مكانها
    if (editing) window.scrollTo({ top: scroll, behavior: 'instant' });
  }

  // الجدول بيتحدث مع كل رجوع للرئيسية، ومعاه زرار سريع في الهيرو
  const shortcut = button(
    'خطة النهارده',
    () => host.scrollIntoView({ behavior: 'smooth' }),
    'cta plan-shortcut',
  );
  $('hero').querySelector('.in').append(shortcut);
  function refresh() {
    shortcut.hidden = !store.get('plan', null);
    render();
  }
  addEventListener('hashchange', () => !state.subject && refresh());
  refresh();
})();
