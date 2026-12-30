/* Optional, on-device translation of original pages using the browser's Translator API. */
let translationPage = 0,
  translationSubject = null,
  deviceTranslator = null,
  translationRun = 0;
function openTranslation(page) {
  if (!state.subject) return;
  translationSubject = state.subject.id;
  translationPage = Math.max(0, Math.min(page, BOOKDATA.B[translationSubject].length - 1));
  translationRun++;
  const box = $('tutor');
  box.hidden = false;
  box.replaceChildren();
  const title = document.createElement('h3');
  title.textContent = 'ترجمة الصفحة الأصلية';
  const nav = document.createElement('div');
  nav.className = 'study-tools';
  const button = (text, fn) => {
    const b = document.createElement('button');
    b.textContent = text;
    b.addEventListener('click', fn);
    nav.append(b);
    return b;
  };
  const prev = button('السابق', () => openTranslation(translationPage - 1));
  prev.disabled = translationPage === 0;
  const next = button('التالي', () => openTranslation(translationPage + 1));
  next.disabled = translationPage === BOOKDATA.B[translationSubject].length - 1;
  button('إغلاق', () => {
    translationRun++;
    box.hidden = true;
  });
  const note = document.createElement('p');
  note.textContent =
    'صفحة ' +
    (translationPage + 1) +
    ' من ' +
    BOOKDATA.B[translationSubject].length +
    '. الترجمة اختيارية وتحتاج متصفحًا يدعم الترجمة على الجهاز، وقد ينزّل حزمة اللغة عند البدء.';
  const result = document.createElement('pre');
  result.className = 'translation-result';
  result.dir = 'auto';
  const start = document.createElement('button');
  start.textContent = 'ترجم الصفحة للعربية';
  const cacheKey = 'translation:' + translationSubject + ':' + translationPage;
  const cached = store.get(cacheKey, null);
  if (cached) {
    result.textContent = cached;
    start.textContent = 'إعادة الترجمة';
  }
  start.addEventListener('click', async () => {
    const run = ++translationRun,
      id = translationSubject,
      page = translationPage;
    if (!('Translator' in globalThis)) {
      result.textContent =
        'المتصفح لا يدعم الترجمة على الجهاز. يمكنك استخدام الشرح العربي المتاح أو قراءة النص الإنجليزي.';
      return;
    }
    start.disabled = true;
    result.textContent = 'جارٍ تجهيز الترجمة…';
    try {
      if (!deviceTranslator)
        deviceTranslator = await globalThis.Translator.create({
          sourceLanguage: 'en',
          targetLanguage: 'ar',
          monitor(m) {
            m.addEventListener('downloadprogress', (e) => {
              if (run === translationRun)
                result.textContent = 'تنزيل حزمة اللغة ' + Math.round(e.loaded * 100) + '%';
            });
          },
        });
      const raw = BOOKDATA.B[id][page],
        lines = raw.split('\n'),
        output = [];
      for (let i = 0; i < lines.length; i++) {
        if (run !== translationRun || state.subject?.id !== id) return;
        const line = lines[i];
        if (!line.trim()) {
          output.push(line);
          continue;
        }
        const chunks = line.match(/[\s\S]{1,400}(?:\s|$)|[\s\S]{1,400}/g) || [];
        const translated = [];
        for (const chunk of chunks) translated.push(await deviceTranslator.translate(chunk));
        output.push(translated.join(' '));
        result.textContent = 'جارٍ ترجمة الصفحة ' + Math.round(((i + 1) / lines.length) * 100) + '%';
      }
      if (run !== translationRun) return;
      const text = output.join('\n');
      result.textContent = text;
      result.dir = 'rtl';
      result.lang = 'ar';
      store.set(cacheKey, text);
      start.textContent = 'إعادة الترجمة';
    } catch (e) {
      if (run === translationRun)
        result.textContent =
          'تعذرت الترجمة على هذا الجهاز أو المتصفح. استخدم الشرح العربي أو النص الإنجليزي.';
    } finally {
      start.disabled = false;
    }
  });
  box.append(title, nav, note, start, result);
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
Object.assign(actions, { 'translate-page': () => openTranslation(state.page) });
