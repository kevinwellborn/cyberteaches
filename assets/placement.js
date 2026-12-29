// Shared placement quiz for CyberTeaches self-study courses (first used by ai-olympiad/placement/).
// CTPlacement.start({key, units:{n:[title, href]}, questions:[{u, q, code?, o:[...], a, why}], after?, allDone?, firstNote?, lockedNote?,
//   unitWord?, unitName?})  unitWord = table heading ('Unit', or 'Big Idea' for AP CSP); unitName(n) = how to name unit n ('Unit 3')
// The page needs <div id="result">, <div id="quiz">, <div id="bar"> with #done and #left. Questions are grouped by unit u (1..N).
// A unit is Strong when every question in it is right; the suggested start is the first unit that isn't, or `after` (for example a
// mock exam unit) when all are. The result is saved in localStorage under `key`:
//   {v:1, at:ISO time, total, of, start, byUnit:{'1':{right,of}, ...}, answers:[option index per question, -1 = I don't know yet]}
window.CTPlacement={start:function(cfg){
const KEY=cfg.key, UNITS=cfg.units, Q=cfg.questions, N=Math.max(...Q.map(x=>x.u)), esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const UW=cfg.unitWord||'Unit', UN=cfg.unitName||(n=>UW+' '+n);
const quiz=document.getElementById('quiz');
quiz.innerHTML=Q.map((x,i)=>`<fieldset class="q" id="q${i}" style="margin-inline:0"><legend class="k">Question ${i+1} of ${Q.length}</legend><p>${esc(x.q)}</p>${x.code?`<pre>${esc(x.code)}</pre>`:''}<div class="opts">`
 +x.o.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join('')
 +`<label class="opt idk"><input type="radio" name="q${i}" value="-1"><span>I don't know yet</span></label></div></fieldset>`).join('');
const picked=i=>{const r=quiz.querySelector(`input[name="q${i}"]:checked`);return r?+r.value:null};
const left=()=>{const n=Q.filter((x,i)=>picked(i)===null).length;document.getElementById('left').textContent=n?`${n} question${n>1?'s':''} left`:'All answered'};
quiz.addEventListener('change',left);left();
// Result: per unit 2 of 2 = Strong, 1 = Review, 0 = New. Start at the first unit that is not Strong.
function score(answers){
 const byUnit={};for(let u=1;u<=N;u++)byUnit[u]={right:0,of:0};
 Q.forEach((x,i)=>{byUnit[x.u].of++;if(answers[i]===x.a)byUnit[x.u].right++});
 let start=cfg.after||N;for(let u=1;u<=N;u++)if(byUnit[u].right<byUnit[u].of){start=u;break}
 return {byUnit,start};
}
function show(r,answers,fresh){
 const lab=b=>b.right===b.of?'<span class="tag s">Strong</span>':b.right?'<span class="tag r">Review</span>':'<span class="tag n">New to you</span>';
 const total=Object.values(r.byUnit).reduce((n,b)=>n+b.right,0);
 document.getElementById('result').innerHTML=`<div class="res" id="res"><h2>Start with ${UN(r.start)}: ${UNITS[r.start][0]}</h2>
  <p>You got <b>${total} of ${Q.length}</b>. ${r.start===1?(cfg.firstNote||'Start from the beginning: Unit 1 builds what everything after it needs.'):r.start>N||(cfg.after&&r.start===cfg.after)?(cfg.allDone||'You know every topic. Go back to any unit you want to sharpen.'):`You know the topics before ${UN(r.start)} well. Skim the earlier units any time you want a refresher.`}</p>
  ${cfg.lockedNote&&cfg.lockedNote(r.start)?`<p><b>${esc(cfg.lockedNote(r.start))}</b></p>`:''}<p><a class="b" href="${UNITS[r.start][1]}">Go to ${UN(r.start)} →</a></p>
  <table><thead><tr><th>${UW}</th><th>Topic</th><th>Your result</th></tr></thead><tbody>${Object.entries(r.byUnit).map(([u,b])=>`<tr><td>${u}</td><td><a href="${UNITS[u][1]}">${UNITS[u][0]}</a></td><td>${lab(b)} ${b.right} of ${b.of}</td></tr>`).join('')}</tbody></table>
  <p class="note">Strong = all right. Review = some right. New to you = none right yet. ${fresh?'':'This is your saved result from '+new Date(r.at).toLocaleDateString()+'.'}</p>
  <div class="bar"><button class="b sec" type="button" id="again">Take it again</button></div></div>`;
 if(answers)Q.forEach((x,i)=>{const box=document.getElementById('q'+i);box.querySelectorAll('input').forEach(inp=>{inp.disabled=true;const v=+inp.value;inp.checked=v===answers[i];
   if(v===x.a)inp.parentNode.classList.add('right');else if(v===answers[i])inp.parentNode.classList.add('wrong')});
   if(!box.querySelector('.why'))box.insertAdjacentHTML('beforeend',`<p class="why">${answers[i]===x.a?'✓ Right. ':'✗ '}${esc(x.why)}</p>`)});
 document.getElementById('bar').hidden=true;
 document.getElementById('again').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}location.reload()};
}
document.getElementById('done').onclick=()=>{
 const answers=Q.map((x,i)=>picked(i)===null?-1:picked(i));
 const n=answers.filter((a,i)=>picked(i)===null).length;
 if(n&&!confirm(`${n} question${n>1?'s are':' is'} not answered yet. They will count as "I don't know yet". See your result anyway?`))return;
 const r=score(answers);r.v=1;r.at=new Date().toISOString();r.answers=answers;r.total=Object.values(r.byUnit).reduce((t,b)=>t+b.right,0);r.of=Q.length;
 try{localStorage.setItem(KEY,JSON.stringify(r))}catch(e){}
 show(r,answers,true);document.getElementById('res').scrollIntoView({behavior:'smooth'});
};
try{const old=JSON.parse(localStorage.getItem(KEY)||'null');if(old&&old.v===1&&old.byUnit)show(old,old.answers,false)}catch(e){}
}};
