// أنيميشن فتح الكتاب لما تدوس على كتاب في الرف
// بنعمل نسخة مزيفة من الكتاب: تروح لنص الشاشة، الغلاف يتقلب، وبعدين تكبر وتختفي
function openBook(bookEl, subjectId) {
  // لو المستخدم مفعّل تقليل الحركة نفتح المادة على طول
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
    location.hash = subjectId;
    return;
  }

  const rect = bookEl.getBoundingClientRect();
  const color = getComputedStyle(bookEl).backgroundColor;
  const W = innerWidth,
    H = innerHeight;
  const w = Math.min(W * 0.8, 380),
    h = Math.min(H * 0.78, 520);

  // الصفحة اللي ورا + الغلاف (وش أمامي بلون الكتاب ووش خلفي كريمي)
  const clone = document.createElement('div');
  clone.className = 'bko';
  clone.innerHTML =
    `<div class="bkp" style="--c:${color}">${bookEl.querySelector('svg').outerHTML}<b>${bookEl.querySelector('h3').textContent}</b>` +
    `<small>${SUBJECTS.find((s) => s.id === subjectId).subtitle}</small></div>` +
    `<div class="bkc">` +
    `<div class="bkf" style="background:${color}">${bookEl.innerHTML}</div>` +
    `<div class="bkb"></div>` +
    `</div>`;
  // نبدأ من نفس مكان وحجم الكتاب الأصلي
  Object.assign(clone.style, {
    left: rect.left + 'px',
    top: rect.top + 'px',
    width: rect.width + 'px',
    height: rect.height + 'px',
  });
  document.body.appendChild(clone);
  bookEl.classList.add('open'); // نخفي الكتاب الأصلي

  // requestAnimationFrame مرتين = نتأكد إن المتصفح رسم البداية قبل ما نبدأ الحركة
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      // 1) الكتاب يتحرك لنص الشاشة ويكبر
      Object.assign(clone.style, {
        left: (W - w) / 2 + 'px',
        top: (H - h) / 2 + 'px',
        width: w + 'px',
        height: h + 'px',
      });
      setTimeout(() => clone.classList.add('op'), 600); // 2) الغلاف يتقلب
      setTimeout(() => {
        location.hash = subjectId; // 3) صفحة المادة تترسم ورا الكتاب
        // 4) الصفحة اللي جوه تكبر لحد ما تبقى مكان صفحة المادة
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'instant' });
          const card = $('subject').querySelector('.card2');
          card.getAnimations().forEach((animation) => animation.finish());
          const t = card.getBoundingClientRect();
          clone.classList.add('grow');
          Object.assign(clone.style, {
            left: t.left + 'px',
            top: t.top + 'px',
            width: t.width + 'px',
            height: Math.min(t.height, H - t.top) + 'px',
          });
          setTimeout(() => clone.classList.add('gone'), 30);
          setTimeout(() => clone.remove(), 1000);
        }, 60);
      }, 1550);
    }),
  );
}
