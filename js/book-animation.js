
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
  const W = innerWidth, H = innerHeight;
  const w = Math.min(W * 0.8, 380), h = Math.min(H * 0.78, 520);

  // الصفحة اللي ورا + الغلاف (وش أمامي بلون الكتاب ووش خلفي كريمي)
  const clone = document.createElement('div');
  clone.className = 'bko';
  clone.innerHTML =
    `<div class="bkp">${bookEl.querySelector('h3').textContent}</div>` +
    `<div class="bkc">` +
      `<div class="bkf" style="background:${color}">${bookEl.innerHTML}</div>` +
      `<div class="bkb"></div>` +
    `</div>`;
  // نبدأ من نفس مكان وحجم الكتاب الأصلي
  Object.assign(clone.style, {
    left: rect.left + 'px', top: rect.top + 'px',
    width: rect.width + 'px', height: rect.height + 'px',
  });
  document.body.appendChild(clone);
  bookEl.classList.add('open'); // نخفي الكتاب الأصلي

  // requestAnimationFrame مرتين = نتأكد إن المتصفح رسم البداية قبل ما نبدأ الحركة
  requestAnimationFrame(() => requestAnimationFrame(() => {
    // 1) الكتاب يتحرك لنص الشاشة ويكبر
    Object.assign(clone.style, {
      left: (W - w) / 2 + 'px', top: (H - h) / 2 + 'px',
      width: w + 'px', height: h + 'px',
    });
    setTimeout(() => clone.classList.add('op'), 600);   // 2) الغلاف يتقلب
    setTimeout(() => clone.classList.add('zm'), 1600);  // 3) الكتاب يكبر ويختفي
    setTimeout(() => { location.hash = subjectId; }, 1850); // 4) نفتح صفحة المادة
    setTimeout(() => clone.remove(), 2400);             // 5) نمسح النسخة المزيفة
  }));
}

