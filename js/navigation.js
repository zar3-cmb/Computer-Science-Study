const navigationBar=document.querySelector('.language-bar');
const originalSearch=document.querySelector('.sfab');
if(navigationBar && originalSearch) navigationBar.prepend(originalSearch);
function syncHomeSnap(){
  document.documentElement.classList.toggle('home-snap',!state.subject);
}
syncHomeSnap();
addEventListener('hashchange',syncHomeSnap);
