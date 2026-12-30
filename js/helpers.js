// دوال مساعدة بسيطة بتستخدمها باقي الملفات

// اختصار لـ document.getElementById
const $ = (id) => document.getElementById(id);

// بنهرّب & و < عشان نص الكتب يتحط بـ innerHTML من غير ما يتفسر كوسم HTML
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// حالة الموقع: المادة المفتوحة، رقم صفحة القراءة، وبيانات الامتحان
const state = { subject: null, page: 0, quizIndex: 0, score: 0 };

// تخزين محلي في المتصفح (التقدم والعلامات والتظليل والإعدادات). لو التخزين مش متاح بنكمّل عادي
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem('cs:' + key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem('cs:' + key, JSON.stringify(value));
    } catch (e) {
      /* مش مشكلة */
    }
  },
};
