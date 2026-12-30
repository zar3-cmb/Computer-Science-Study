const navigationBar = document.querySelector('.language-bar');
const originalSearch = document.querySelector('.sfab');
if (navigationBar && originalSearch) navigationBar.prepend(originalSearch);
function syncHomeSnap() {
  document.documentElement.classList.toggle('home-snap', !state.subject);
}

let lastScroll = 0;
addEventListener(
  'scroll',
  () => {
    const y = Math.max(0, window.scrollY);
    if (Math.abs(y - lastScroll) < 8) return;
    navigationBar?.classList.toggle('bar-hidden', y > lastScroll && y > 80);
    lastScroll = y;
  },
  { passive: true },
);
