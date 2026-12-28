/* Spaced repetition, reading focus and Pomodoro. */
let deckSession={cards:[],index:0,back:false,mode:'due'};
function makeDeck(id) {
  return [
    ...BOOKDATA.S[id].map(([q,a],i)=>({key:'s'+i,q:arabicChapterTitle(id,q),a})),
    ...QUIZ[id].map((_,i)=>{const v=questionView(id,i);return {key:'q'+i,q:v.q,a:v.options[v.answer]+' — '+v.reason};})
  ];
}
function cardRecords(id) {return store.get('spaced:'+id,{});}
function openSpaced(mode='due') {
  if (!state.subject) return;
  const id=state.subject.id, records=cardRecords(id), now=Date.now();
  const cards=makeDeck(id).filter(c=>mode==='all' || !records[c.key] || records[c.key].due<=now);
  deckSession={cards,index:0,back:false,mode,id};
  drawSpaced();
}
function drawSpaced() {
  const d=deckSession, host=$('qa'); host.replaceChildren();
  const controls=document.createElement('div'); controls.className='study-tools';
  const make=(label,action)=>{const b=document.createElement('button');b.textContent=label;b.dataset.action=action;controls.append(b);};
  make('المستحق للمراجعة','spaced-due');make('كل البطاقات','spaced-all');host.append(controls);
  const c=d.cards[d.index];
  if (!c) {
    const p=document.createElement('p'), records=Object.values(cardRecords(d.id || state.subject.id));
    const next=records.map(r=>r.due).filter(n=>n>Date.now()).sort((a,b)=>a-b)[0];
    p.textContent=next ? 'خلصت البطاقات الحالية. المراجعة القادمة '+new Date(next).toLocaleString('ar-EG') : 'لا توجد بطاقات متاحة الآن.';
    host.append(p);return;
  }
  const card=document.createElement('button');card.className='fc'+(d.back?' back':'');card.dir='auto';
  card.textContent=d.back?c.a:c.q;card.dataset.action='spaced-flip';host.append(card);
  const note=document.createElement('p');note.className='muted';note.textContent='بطاقة '+(d.index+1)+' / '+d.cards.length;host.append(note);
  if (!d.back) {make('اقلب البطاقة','spaced-flip');return;}
  const ratings=document.createElement('div');ratings.className='study-tools';
  for(const [score,label] of [[0,'نسيتها'],[1,'صعبة'],[2,'جيدة'],[3,'سهلة']]) {
    const b=document.createElement('button');b.textContent=label;b.dataset.action='spaced-rate';b.dataset.score=score;ratings.append(b);
  }
  host.append(ratings);
}
function rateSpaced(score) {
  const d=deckSession,c=d.cards[d.index];
  if (!c || !d.back || d.id!==state.subject?.id || ![0,1,2,3].includes(score)) return;
  const records=cardRecords(d.id), old=records[c.key] || {interval:0,ease:2.5,reps:0};
  let interval,ease=old.ease,reps=old.reps;
  if(score===0){interval=1/1440;ease=Math.max(1.3,ease-.2);reps=0;}
  else if(score===1){interval=Math.max(1,old.interval*1.2);ease=Math.max(1.3,ease-.15);reps++;}
  else if(score===2){interval=reps===0?3:Math.max(3,old.interval*ease);reps++;}
  else {interval=reps===0?4:Math.max(4,old.interval*ease*1.3);ease=Math.min(3,ease+.15);reps++;}
  records[c.key]={interval,ease,reps,due:Date.now()+interval*86400000};
  store.set('spaced:'+d.id,records);d.index++;d.back=false;drawSpaced();
}
Object.assign(actions,{
  'flashcards':()=>openSpaced('due'),
  'spaced-due':()=>openSpaced('due'),
  'spaced-all':()=>openSpaced('all'),
  'spaced-flip':()=>{deckSession.back=!deckSession.back;drawSpaced();},
  'spaced-rate':el=>rateSpaced(Number(el.dataset.score))
});
let focusEnabled=false;
let pom={mode:'work',remaining:25*60,deadline:0,running:false};
const extras=document.createElement('div');extras.className='reader-extras';extras.id='reader-extras';
extras.innerHTML='<div class="study-tools"><button id="focus-toggle" aria-pressed="false">وضع التركيز</button><button id="pom-toggle" aria-expanded="false">بومودورو</button></div>'+
  '<div class="pom-panel" id="pom-panel" hidden><strong id="pom-time" aria-live="off">25:00</strong><select id="pom-mode" aria-label="نوع الجلسة"><option value="work">مذاكرة · 25 دقيقة</option><option value="break">راحة · 5 دقائق</option><option value="long">راحة طويلة · 15 دقيقة</option></select><button id="pom-start">ابدأ</button><button id="pom-reset">إعادة</button><span id="pom-status" role="status"></span></div>';
$('sRd').before(extras);
function setFocus(on) {
  focusEnabled=on;$('subject').classList.toggle('focus-mode',on);
  $('focus-toggle').textContent=on?'إنهاء التركيز':'وضع التركيز';
  $('focus-toggle').setAttribute('aria-pressed',String(on));
}
$('focus-toggle').addEventListener('click',()=>setFocus(!focusEnabled));
$('pom-toggle').addEventListener('click',()=>{
  const panel=$('pom-panel');panel.hidden=!panel.hidden;$('pom-toggle').setAttribute('aria-expanded',String(!panel.hidden));
});
const durations={work:1500,break:300,long:900};
function paintPom(){
  const sec=Math.max(0,pom.remaining);
  $('pom-time').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
  $('pom-start').textContent=pom.running?'إيقاف مؤقت':sec===durations[pom.mode]?'ابدأ':'استكمل';
}
function resetPom(){
  pom.running=false;pom.remaining=durations[pom.mode];pom.deadline=0;$('pom-status').textContent='';paintPom();
}
$('pom-mode').addEventListener('change',e=>{pom.mode=e.target.value;resetPom();});
$('pom-reset').addEventListener('click',resetPom);
$('pom-start').addEventListener('click',()=>{
  if(pom.running){pom.remaining=Math.max(0,Math.ceil((pom.deadline-Date.now())/1000));pom.running=false;}
  else {if(!pom.remaining) pom.remaining=durations[pom.mode];pom.deadline=Date.now()+pom.remaining*1000;pom.running=true;$('pom-status').textContent='';}
  paintPom();
});
setInterval(()=>{
  if(!pom.running)return;
  pom.remaining=Math.max(0,Math.ceil((pom.deadline-Date.now())/1000));
  if(!pom.remaining){pom.running=false;$('pom-status').textContent=pom.mode==='work'?'خلصت جلسة المذاكرة. خذ راحة.':'خلصت الراحة.';}
  paintPom();
},250);
const trackedGo=go;
go=function(n,silent){
  trackedGo(n,silent);
  const text=$('rpg')?.querySelector('.tx');
  if(text) {
    const raw=text.textContent;
    if(/\t|\|[^\n]+\|/.test(raw) || /(^|\n)\s*(MOV|PUSH|POP|ADD|#include|int |void |for\s*\()/m.test(raw)) {
      text.classList.add('structured-text');
      const hint=document.createElement('small');hint.className='scroll-hint';hint.textContent='يمكن تمرير الكود أو الجدول أفقيًا.';text.before(hint);
    }
  }
  if(state.subject && state.page<BOOKDATA.B[state.subject.id].length) store.set('last-read',{id:state.subject.id,page:state.page});
};
actions.resume=()=>{const id=state.subject?.id;if(id) go(store.get('prog',{})[id] ?? 0);};
const trackedHeader=renderHeader;
renderHeader=function(){
  trackedHeader();
  const id=state.subject.id, saved=store.get('prog',{})[id];
  if(saved!=null){$('bFull').dataset.action='resume';$('bFull').textContent='استكمل القراءة · ص '+(saved+1);}
  else {$('bFull').dataset.action='first';}
};
const trackedRoute=route;
route=function(){
  const before=state.subject?.id;
  trackedRoute();
  if(before!==state.subject?.id){setFocus(false);deckSession={cards:[],index:0,back:false,mode:'due'};}
};
addEventListener('hashchange',()=>{if(!state.subject){setFocus(false);}});
if(state.subject) renderHeader();
const resumeButton=document.createElement('button');resumeButton.className='cta';resumeButton.id='resume-home';resumeButton.hidden=true;
$('hero').querySelector('.in').append(resumeButton);
function updateResume(){
  const r=store.get('last-read',null);
  const s=r && SUBJECTS.find(x=>x.id===r.id);
  resumeButton.hidden=!s;
  if(s) resumeButton.textContent='استكمل '+(studyLanguage()==='ar'?SUBJECT_AR[s.id]:s.title)+' · ص '+(r.page+1);
}
resumeButton.addEventListener('click',()=>{
  const r=store.get('last-read',null);if(!r || !SUBJECTS.some(s=>s.id===r.id))return;
  state.jump=r.page;location.hash=r.id;
});
addEventListener('hashchange',updateResume);
updateResume();

const baseRefreshDashboard=refreshDashboard;
refreshDashboard=function(){
  baseRefreshDashboard();
  const host=$('dashboard');
  host.querySelectorAll('[data-action="open-book"]').forEach(b=>{b.dataset.action='dashboard-open';});
  const footer=document.createElement('div');footer.className='dashboard-footer';
  const top=document.createElement('button');top.textContent='العودة لأعلى الصفحة';
  top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));footer.append(top);host.append(footer);
};
actions['dashboard-open']=el=>{location.hash=el.dataset.id;};
refreshDashboard();
