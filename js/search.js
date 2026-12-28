
// البحث في الكتب (كل المواد أو المادة الحالية)

function openSearch() {
  $('sm').hidden = false;
  $('ss').value = state.subject ? 'cur' : 'all';
  $('sq').focus();
  runSearch();
}
const closeSearch = () => { $('sm').hidden = true; };

function runSearch() {
  const q = $('sq').value.trim().toLowerCase();
  const out = $('sr');
  if (q.length < 2) { out.innerHTML = '<p class="sub">اكتب كلمتين أو أكتر للبحث.</p>'; return; }
  const ids = $('ss').value === 'cur' && state.subject ? [state.subject.id] : SUBJECTS.map((s) => s.id);
  const MAX = 60;
  const hits = [];
  for (const id of ids) {
    BOOKDATA.B[id].forEach((text, page) => {
      if (hits.length >= MAX) return;
      const i = text.toLowerCase().indexOf(q);
      if (i < 0) return;
      const a = text.slice(Math.max(0, i - 40), i).replace(/\s+/g, ' ');
      const m = text.slice(i, i + q.length);
      const b = text.slice(i + q.length, i + q.length + 70).replace(/\s+/g, ' ');
      hits.push({ id, page, html: esc(a) + '<b>' + esc(m) + '</b>' + esc(b) });
    });
  }
  const title = (id) => SUBJECTS.find((s) => s.id === id).title;
  out.innerHTML = hits.length
    ? `<p class="sub">${hits.length >= MAX ? 'أول ' + MAX : hits.length} نتيجة</p>` + hits.map((h) =>
        `<button class="sr1" data-action="result" data-id="${h.id}" data-page="${h.page}" dir="auto">` +
        `<small>${title(h.id)} · ص ${h.page + 1}</small><br>${h.html}</button>`).join('')
    : '<p class="sub">مفيش نتائج.</p>';
}

// يفتح مادة على صفحة معينة (من نتيجة بحث)
function jumpTo(id, page) {
  if (state.subject && state.subject.id === id) go(page);
  else { state.jump = page; location.hash = id; }
}

