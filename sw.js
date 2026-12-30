// غيّر رقم النسخة مع كل رفع جديد
const CACHE = 'study-hub-v13';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/content.css',
  'css/navigation.css',
  'css/reading-tools.css',
  'css/study.css',
  'css/styles.css',
  'data/books/advanced-os.js',
  'data/books/computer-graphics.js',
  'data/books/microprocessing.js',
  'data/books/programming-languages.js',
  'data/books/quality-assurance.js',
  'data/books/software-engineering-2.js',
  'data/deep-notes.js',
  'data/hard-options.js',
  'data/icons.js',
  'data/init.js',
  'data/lessons.js',
  'data/quizzes/advanced-os.js',
  'data/quizzes/computer-graphics.js',
  'data/quizzes/microprocessing.js',
  'data/quizzes/programming-languages.js',
  'data/quizzes/quality-assurance.js',
  'data/quizzes/software-engineering-2.js',
  'data/subjects.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'js/backup.js',
  'js/book-animation.js',
  'js/chapter-questions.js',
  'js/extra-questions.js',
  'js/helpers.js',
  'js/hero-animation.js',
  'js/labels.js',
  'js/lessons.js',
  'js/main.js',
  'js/navigation.js',
  'js/plan.js',
  'js/paper-gather.js',
  'js/progress.js',
  'js/question-notes.js',
  'js/quiz.js',
  'js/reader.js',
  'js/reading-tools.js',
  'js/search.js',
  'js/study-ui.js',
  'js/syntax-highlighting.js',
  'js/translation.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('study-hub-') && k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
// الشبكة الأول عشان التحديثات توصل، ولو مفيش نت ناخد من الكاش
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok || response.type === 'opaque') {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true })),
  );
});
