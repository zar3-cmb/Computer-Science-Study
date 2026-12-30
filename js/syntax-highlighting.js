// عرض نص الصفحة: تظليل المستخدم (mark) + تلوين الأكواد (أسمبلي و C)

// نوع الكود في كل مادة
const SYN_KIND = {
  microprocessing: 'asm',
  'advanced-os': 'c',
  'computer-graphics': 'c',
  'programming-languages': 'c',
  'software-engineering-2': 'c',
};
// المجموعات: c تعليق، k كلمة محجوزة، r سجل، n رقم hex
const SYN = {
  asm: /(?<c>(?<=^|\s);[^\n]*)|(?<k>\b(?:MOV|ADD|ADC|SUB|SBB|MUL|DIV|AND|OR|XOR|SHL|SHR|SAL|SAR|ROL|ROR|CMP|JMP|JNZ|JZ|JC|JNC|JB|CALL|RET|RETF|PUSH|POP|INC|DEC|LOOP|INT|DB|DW|DD|DQ|DT|DUP|ORG)\b)|(?<r>\b(?:AX|BX|CX|DX|AH|AL|BH|BL|CH|CL|DH|DL|SI|DI|SP|BP|CS|DS|ES|SS|IP)\b)|(?<n>\b[0-9][0-9A-F]*H\b)/gm,
  c: /(?<c>\/\/[^\n]*)|(?<k>#include|\b(?:void|struct|printf|pthread_\w+|sem_\w+)\b)/g,
};

// بيلوّن نص (بعد ما اتهرّب) حسب النوع
function syntax(html, kind) {
  const re = SYN[kind];
  if (!re) return html;
  return html.replace(re, (...a) => {
    const g = a[a.length - 1];
    const cls = g.c ? 'tc' : g.k ? 'tk' : g.r ? 'tr' : 'tn';
    return `<span class="${cls}">${a[0]}</span>`;
  });
}

// raw = نص الصفحة، marks = النصوص اللي المستخدم ظلّلها
function renderText(raw, marks, kind) {
  // نجمع كل أماكن النصوص المظللة وندمج المتداخل منها
  const found = [];
  for (const m of marks) {
    for (let i = raw.indexOf(m); i > -1; i = raw.indexOf(m, i + 1)) found.push([i, i + m.length]);
  }
  found.sort((a, b) => a[0] - b[0]);
  const ranges = [];
  for (const r of found) {
    const last = ranges[ranges.length - 1];
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else ranges.push([r[0], r[1]]);
  }
  const part = (t) => syntax(esc(t), kind);
  let out = '',
    pos = 0;
  for (const [a, b] of ranges) {
    out += part(raw.slice(pos, a)) + '<mark>' + part(raw.slice(a, b)) + '</mark>';
    pos = b;
  }
  return out + part(raw.slice(pos));
}
