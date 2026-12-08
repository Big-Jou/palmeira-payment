/* ===== PMB:xlg – تنبيه قبل فتح/تحميل الإكسل (3 مرات) – للكل ما عدا يوسف =====
   البيمنت في البرنامج متراجع ومحسوب صح (والكسور دايماً لصالح الشركة) – فأي تعديل في الإكسل بيتسجل بسببه. */
(function(){
const me=()=>{try{return String(SES&&SES.email||'').trim().toLowerCase()}catch(e){return ''}};
const free=()=>{try{return me()==='you'&&isOwner()}catch(e){return false}};
const css=document.createElement('style');css.textContent=`
#xlG{position:fixed;inset:0;z-index:9600;background:rgba(6,24,20,.6);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;font-family:Cairo,Tahoma,sans-serif;animation:xlF .2s both}
@keyframes xlF{from{opacity:0}}
#xlG .b{width:100%;max-width:440px;background:var(--card,#fff);color:var(--ink,#14302b);border-radius:22px;padding:20px 18px 16px;box-shadow:0 30px 60px -20px rgba(0,0,0,.6);animation:xlU .3s cubic-bezier(.2,1.2,.4,1) both}
@keyframes xlU{from{transform:translateY(20px) scale(.97)}}
#xlG .st{display:flex;gap:6px;justify-content:center;margin-bottom:12px}#xlG .st i{width:28px;height:6px;border-radius:9px;background:rgba(15,92,82,.15)}#xlG .st i.on{background:#c0392b}
#xlG .ic{font-size:40px;text-align:center}#xlG h3{margin:6px 0 8px;text-align:center;font-size:18px}
#xlG p{font-size:14.5px;line-height:1.85;margin:0 0 10px}
#xlG textarea{width:100%;box-sizing:border-box;border:1.5px solid var(--line,#e5dccb);border-radius:12px;padding:10px;font:inherit;font-size:14px;min-height:74px;background:var(--bg,#fff);color:inherit}
#xlG .er{color:#b3261e;font-size:12.5px;min-height:16px;font-weight:700}
#xlG .bt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
#xlG button{border:0;border-radius:13px;padding:12px 8px;font:inherit;font-weight:800;font-size:14px;cursor:pointer}
#xlG .no{background:#0f5c52;color:#fff}#xlG .go{background:rgba(192,57,43,.1);color:#a3291c}`;
document.head.appendChild(css);
const STEPS=[
 {ic:'✋',h:'استنى ثانية قبل الإكسل',p:'البيمنت اللي في البرنامج <b>متراجع ومحسوب صح</b>، والكسور فيه محسوبة دايماً لصالح الشركة.<br>اتأكد الأول إن البيمنت محتاج تعديل فعلاً.',no:'تمام، مش محتاج',go:'محتاج أعدّل فعلاً'},
 {ic:'⏳',h:'التعديل في الإكسل بيتعب يوسف',p:'يا جماعة أي تعديل في الإكسل بياخد من <b>يوسف</b> وقت كبير علشان يراجعه ويظبطه في البرنامج والشيتات.<br>ولو الفرق <b>جنيه أو 2 جنيه</b> متعدلوش – يوسف هيدفعهم بنفسه 🙂',no:'رجوع',go:'فاهم، كمّل'},
 {ic:'📝',h:'آخر خطوة',p:'اكتب بالظبط هتعدّل إيه وليه – علشان يوسف يعرف ويظبطه في البرنامج للكل:',no:'إلغاء',go:'افتح الإكسل',ask:1}];
function guard(fn,what){if(free()){fn();return}
 let i=0;const o=document.createElement('div');o.id='xlG';o.setAttribute('data-noi18n','');document.body.appendChild(o);
 const draw=()=>{const s=STEPS[i];o.innerHTML='<div class="b" role="dialog"><div class="st">'+STEPS.map((x,j)=>'<i'+(j<=i?' class="on"':'')+'></i>').join('')+'</div><div class="ic">'+s.ic+'</div><h3>'+s.h+'</h3><p>'+s.p+'</p>'+(s.ask?'<textarea id="xlR" placeholder="مثلاً: العميل طالب يغيّر تاريخ القسط التالت"></textarea><div class="er" id="xlE"></div>':'')+'<div class="bt"><button type="button" class="no">'+s.no+'</button><button type="button" class="go">'+s.go+'</button></div></div>';
  o.querySelector('.no').onclick=()=>{try{sendLog({event:'xlsx-stop',note:(what||'')+' – وقف في الخطوة '+(i+1)})}catch(e){}o.remove()};
  o.querySelector('.go').onclick=()=>{if(s.ask){const r=(o.querySelector('#xlR').value||'').trim();if(r.length<6){o.querySelector('#xlE').textContent='اكتب السبب بالتفصيل من فضلك';return}
    try{sendLog({event:'xlsx-open',note:((what||'')+' – '+r).slice(0,300)})}catch(e){}o.remove();fn();return}
   i++;draw()};if(s.ask)setTimeout(()=>{const t=o.querySelector('#xlR');t&&t.focus()},100)};
 draw()}
window.xlGuard=guard;
['exportXlsx','savedXlsx'].forEach(k=>{const f=window[k];if(typeof f!=='function'||f.__xlg)return;const w=function(){const a=arguments,t=this;guard(()=>f.apply(t,a),k==='savedXlsx'?'إكسل بيمنت محفوظ '+(a[0]||''):'إكسل البيمنت')};w.__xlg=1;window[k]=w});
})();
