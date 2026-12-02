(function(){
const KEY='interview-practice-seen-v1',app=document.getElementById('app');
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const cats=window.QUESTIONS.map(c=>({...c,qs:c.qs.map(([q,h,a])=>({id:hash(q),q,h:h||[],a:a||''}))}));
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(seen))}catch(e){}};
let seen=load(),cur=null;
const left=c=>c.qs.filter(q=>!(seen[c.id]||[]).includes(q.id));
const el=(h)=>{app.innerHTML=h};
const esc=s=>s.replace(/[&<>]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[m]));

function home(){
  cur=null;
  el(`<h1>Interview practice</h1><p class="sub">Pick a section. Answer in your head, then tap Next.</p>
  <div class="cats">${cats.map(c=>`<button class="cat" data-id="${c.id}"><b>${c.name}</b><span>${left(c).length} of ${c.qs.length} questions left</span></button>`).join('')}</div>
  <p class="foot"><button class="link" id="resetAll">Reset all progress</button></p>`);
  app.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{cur=cats.find(c=>c.id===b.dataset.id);next()});
  document.getElementById('resetAll').onclick=()=>{if(confirm('Reset progress for every section?')){seen={};save();home()}};
}
function next(){
  const pool=left(cur);
  if(!pool.length)return done();
  const q=pool[Math.floor(Math.random()*pool.length)];
  (seen[cur.id]=seen[cur.id]||[]).push(q.id);save();
  const n=seen[cur.id].length,t=cur.qs.length;
  el(`<div class="top"><button class="link" id="back">← All sections</button><span>${cur.name} · ${n} of ${t}</span></div>
  <div class="q">${esc(q.q)}</div>
  ${q.h.length?`<details id="hint"><summary>Hint</summary><div class="kw">${q.h.map(k=>`<span>${esc(k)}</span>`).join('')}</div>${q.a?`<details class="full" id="full"><summary>Full answer</summary><div class="ans">${esc(q.a)}</div></details>`:''}</details>`:''}
  <button class="next" id="next">Next question</button>
  <div class="keys">Enter or → next · H hint · A full answer</div>`);
  document.getElementById('back').onclick=home;
  document.getElementById('next').onclick=next;
}
function done(){
  el(`<div class="done"><h1>${cur.name} complete</h1><p class="sub">You have seen all ${cur.qs.length} questions.</p>
  <button class="next" id="again">Reshuffle and start again</button>
  <p class="foot"><button class="link" id="back">← All sections</button></p></div>`);
  document.getElementById('again').onclick=()=>{seen[cur.id]=[];save();next()};
  document.getElementById('back').onclick=home;
}
document.addEventListener('keydown',e=>{
  if(!cur)return;
  const h=document.getElementById('hint'),nx=document.getElementById('next');
  if((e.key==='Enter'||e.key==='ArrowRight')&&nx&&document.activeElement.tagName!=='SUMMARY'){e.preventDefault();next()}
  else if((e.key==='a'||e.key==='A')&&h&&h.open&&document.getElementById('full'))document.getElementById('full').open=!document.getElementById('full').open;
  else if((e.key==='h'||e.key==='H')&&h)h.open=!h.open;
});
home();
})();
