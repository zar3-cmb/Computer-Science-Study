
// Flashcards: من ملخصات الشابترات + أسئلة الامتحان
const fc = { cards: [], i: 0, back: false };

function startFlashcards() {
  const id = state.subject.id;
  fc.cards = [
    ...BOOKDATA.S[id].map(([t, a]) => ({ q: 'ملخص: ' + t, a })),
    ...QUIZ[id].map(({ q, options, answer }) => ({ q, a: options[answer] })),
  ];
  fc.i = 0; fc.back = false;
  drawCard();
}
function drawCard() {
  const c = fc.cards[fc.i];
  $('qa').innerHTML =
    `<div class="fc${fc.back ? ' back' : ''}" data-action="flip" dir="auto">${fc.back ? c.a : c.q}</div>` +
    `<p class="sub" style="text-align:center">${fc.i + 1} / ${fc.cards.length} · دوس على الكارت لقلبه</p>` +
    `<div class="fcn"><button class="ob" data-action="fc-next">← التالي</button>` +
    `<button class="ob" data-action="fc-shuffle">🔀 خلط</button>` +
    `<button class="ob" data-action="fc-prev">السابق →</button></div>`;
}
const flipCard = () => { fc.back = !fc.back; drawCard(); };
function stepCard(d) { fc.i = (fc.i + d + fc.cards.length) % fc.cards.length; fc.back = false; drawCard(); }
function shuffleCards() {
  for (let i = fc.cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fc.cards[i], fc.cards[j]] = [fc.cards[j], fc.cards[i]];
  }
  fc.i = 0; fc.back = false; drawCard();
}

