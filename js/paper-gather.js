/* الانتقال من الهيرو للكتب: الورق يتلم في رزم، والأغلفة تنزل عليه */
(function () {
  const hero = $('hero');
  let running = false;
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const box = (r) => ({
    left: r.left + 'px',
    top: r.top + 'px',
    width: r.width + 'px',
    height: r.height + 'px',
  });
  const play = (el, frames, options) => el.animate(frames, { fill: 'both', ...options }).finished;

  async function gatherPapers() {
    if (running || state.subject) return;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      $('books').scrollIntoView();
      return;
    }
    running = true;
    const layer = document.createElement('div');
    layer.className = 'gather';
    layer.innerHTML = '<p>كل ورقة بترجع مكانها</p>';

    // نسخة من الورق من نفس مكانه في الهيرو
    const sheets = [...hero.querySelectorAll('.sheet')].map((sheet) => {
      const r = sheet.getBoundingClientRect();
      const copy = document.createElement('div');
      copy.className = 'fly';
      const angle = parseFloat(sheet.style.getPropertyValue('--r')) || 0;
      Object.assign(copy.style, {
        left: r.left + r.width / 2 - sheet.offsetWidth / 2 + 'px',
        top: r.top + r.height / 2 - sheet.offsetHeight / 2 + 'px',
        width: sheet.offsetWidth + 'px',
        height: sheet.offsetHeight + 'px',
        rotate: angle + 'deg',
      });
      layer.append(copy);
      return { copy, angle };
    });
    try {
      document.body.append(layer);
      await play(layer, [{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
      document.body.classList.add('gathering');
      $('books').scrollIntoView({ behavior: 'instant' });
      const books = [...$('shelf').querySelectorAll('.book')];
      const targets = books.map((book) => book.getBoundingClientRect());
      play(layer.querySelector('p'), [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });

      // 1) كل ورقة تروح لرزمة الكتاب بتاعها
      await Promise.all(
        sheets.map(({ copy, angle }, i) => {
          const layerNo = Math.floor(i / books.length);
          const t = targets[i % books.length];
          const shift = (layerNo - 2) * 3;
          return play(
            copy,
            [
              {
                left: copy.style.left,
                top: copy.style.top,
                width: copy.style.width,
                height: copy.style.height,
                rotate: angle + 'deg',
              },
              {
                left: t.left + shift + 'px',
                top: t.top + shift + 'px',
                width: t.width + 'px',
                height: t.height + 'px',
                rotate: (angle > 180 ? 360 : 0) + shift / 2 + 'deg',
              },
            ],
            { duration: 1100, delay: i * 14, easing: 'cubic-bezier(.65,0,.25,1)' },
          );
        }),
      );
      await wait(300);
      play(layer.querySelector('p'), [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });

      // 2) الأغلفة تنزل من فوق على الرزم
      const covers = books.map((book, i) => {
        const cover = book.cloneNode(true);
        cover.removeAttribute('data-action');
        cover.classList.add('falling');
        Object.assign(cover.style, box(targets[i]));
        layer.append(cover);
        return cover;
      });
      await Promise.all(
        covers.map((cover, i) =>
          play(
            cover,
            [
              { translate: `0 -${targets[i].bottom + 60}px`, rotate: (i % 2 ? 14 : -14) + 'deg' },
              { translate: '0 0', rotate: '0deg' },
            ],
            { duration: 650, delay: i * 110, easing: 'cubic-bezier(.3,.7,.3,1.15)' },
          ),
        ),
      );
      // 3) العناوين تظهر
      await Promise.all(
        covers.flatMap((cover) =>
          [...cover.children].map((child) =>
            play(child, [{ opacity: 0 }, { opacity: 1 }], { duration: 350 }),
          ),
        ),
      );
    } finally {
      document.body.classList.remove('gathering');
      layer.remove();
      running = false;
    }
  }

  actions['scroll-books'] = gatherPapers;
  // السكرول لتحت أو السحب لفوق من الهيرو بيشغل نفس الحركة
  addEventListener(
    'wheel',
    (e) => {
      if (running) e.preventDefault();
      else if (!state.subject && e.deltaY > 0 && window.scrollY < 20 && $('sm').hidden) {
        e.preventDefault();
        gatherPapers();
      }
    },
    { passive: false },
  );
  let touchY = null;
  hero.addEventListener('touchstart', (e) => (touchY = e.touches[0].clientY), { passive: true });
  hero.addEventListener(
    'touchmove',
    (e) => {
      e.preventDefault();
      if (touchY !== null && touchY - e.touches[0].clientY > 40) {
        touchY = null;
        gatherPapers();
      }
    },
    { passive: false },
  );
})();
