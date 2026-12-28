
// أنيميشن الورق في الصفحة الرئيسية
// الورق بيبدأ مجمّع في النص ورا العنوان، وبيطير لأماكن عشوائية كل ما الهيرو يظهر
(function initPapers() {
  const hero = $('hero');
  const SHEETS = 30;
  let flown = false;      // هل الورق طاير دلوقتي؟
  let firstTime = true;   // أول ظهور بنستنى شوية قبل الطيران

  // 1) إنشاء الورقات (بنحطها في أول الهيرو عشان تبقى ورا الكلام)
  for (let i = 0; i < SHEETS; i++) {
    const sheet = document.createElement('div');
    const width = 80 + Math.random() * 80;
    sheet.className = 'sheet';
    sheet.style.cssText =
      `width:${width}px;height:${width * 1.3}px;` +
      `--r:${Math.random() * 360}deg;` +            // دوران الورقة
      `--dx:${Math.random() * 70 - 35}px;` +        // مدى الحركة الخفيفة بعد الطيران
      `--dy:${Math.random() * 70 - 35}px;` +
      `--d:${5 + Math.random() * 6}s;` +            // مدة الحركة
      `transition-delay:${i * 40}ms`;               // كل ورقة تتأخر شوية عن اللي قبلها
    hero.insertBefore(sheet, hero.firstChild);
  }
  const sheets = () => hero.querySelectorAll('.sheet');

  // 2) الطيران: كل ورقة تروح لمكان عشوائي
  function fly() {
    if (flown) return;
    flown = true;
    sheets().forEach((sheet) => {
      sheet.classList.remove('rst');
      void sheet.offsetWidth; // نجبر المتصفح يطبّق التغيير قبل ما نحرك
      sheet.style.left = Math.random() * 100 + '%';
      sheet.style.top = Math.random() * 100 + '%';
      sheet.classList.add('on');
    });
  }

  // 3) الإخفاء: نرجّع الورق للنص فورًا (من غير حركة) وإحنا بعيد عن الهيرو
  function gather() {
    flown = false;
    sheets().forEach((sheet) => {
      sheet.classList.add('rst');
      sheet.classList.remove('on');
      sheet.style.left = '50%';
      sheet.style.top = '50%';
    });
  }

  // 4) نراقب ظهور الهيرو: ظاهر 60% أو أكتر = يطير، تقريبًا مش ظاهر = يتلم
  new IntersectionObserver((entries) => {
    const ratio = entries[0].intersectionRatio;
    if (ratio >= 0.6) {
      firstTime ? setTimeout(fly, 700) : fly();
      firstTime = false;
    } else if (ratio <= 0.05) {
      gather();
    }
  }, { threshold: [0, 0.05, 0.6, 1] }).observe(hero);
})();

