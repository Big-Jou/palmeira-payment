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
/* PMB:xlo – إكسل البيمنت للأونر بس. الباقي بيشوف الزرار عادي، ولما يدوس: "جاري التجهيز" وبعدها رسالة عطل في النظام (ومن غير ما يبان إنه منع) */
/* حتى الأونر بيشوف العطل، إلا لو مفعّل الزرار الخفي "إعلان مميز" */
const XU='pp-ad-feat';window.xuOn=function(){try{return localStorage.getItem(XU)==='1'}catch(e){return false}};
window.xuTog=function(){const on=!xuOn();try{on?localStorage.setItem(XU,'1'):localStorage.removeItem(XU)}catch(e){}
 const b=document.getElementById('xuBtn');if(b){b.textContent=on?'🌟 إعلان مميز • شغال':'⭐ إعلان مميز';b.style.background=on?'linear-gradient(135deg,#c9a24a,#8a6414)':'#3b3f46'}
 try{let m=document.getElementById('xuT');if(!m){m=document.createElement('div');m.id='xuT';m.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:9700;background:#14302b;color:#fff;padding:10px 18px;border-radius:99px;font:700 14px Cairo,sans-serif;box-shadow:0 10px 30px -10px #000;transition:opacity .3s';document.body.appendChild(m)}m.textContent=on?'✨ الإعلان المميز اتفعّل':'الإعلان المميز اتقفل';m.style.opacity='1';clearTimeout(m._t);m._t=setTimeout(()=>m.style.opacity='0',1800)}catch(e){}};
const own=()=>{try{return isOwner()&&xuOn()}catch(e){return false}};
function fakeErr(what){try{sendLog({event:'xlsx-blocked',note:(what||'إكسل البيمنت')})}catch(e){}
 const old=document.getElementById('xlEr');if(old)old.remove();
 const o=document.createElement('div');o.id='xlEr';o.setAttribute('data-noi18n','');
 o.style.cssText='position:fixed;inset:0;z-index:9650;background:rgba(6,24,20,.55);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;font-family:Cairo,Tahoma,sans-serif';
 o.innerHTML='<div style="width:100%;max-width:380px;background:var(--card,#fff);color:var(--ink,#14302b);border-radius:20px;padding:22px 18px 16px;text-align:center;box-shadow:0 30px 60px -20px rgba(0,0,0,.6)"><div id="xlEs" style="width:38px;height:38px;margin:4px auto 12px;border:4px solid rgba(15,92,82,.15);border-top-color:#0f5c52;border-radius:50%;animation:xlSp .8s linear infinite"></div><div id="xlEt" style="font-weight:800;font-size:15px">جاري تجهيز ملف Excel…</div></div>';
 if(!document.getElementById('xlSpK')){const k=document.createElement('style');k.id='xlSpK';k.textContent='@keyframes xlSp{to{transform:rotate(360deg)}}';document.head.appendChild(k)}
 document.body.appendChild(o);
 const code='XLS-'+(500+Math.floor(Math.random()*4))+'-'+Math.random().toString(16).slice(2,6).toUpperCase();
 setTimeout(()=>{const b=o.firstChild;b.innerHTML='<div style="font-size:40px">⚠️</div><h3 style="margin:6px 0 8px;font-size:18px">حصل خطأ في النظام</h3><p style="font-size:14px;line-height:1.85;margin:0 0 6px;color:var(--mut,#5f6f6a)">تعذّر إنشاء ملف Excel حاليًا بسبب عطل في خدمة التصدير.<br>جرّب تاني بعد شوية، أو اطبع البيمنت PDF.</p><div style="direction:ltr;font-size:11.5px;color:#9aa;margin-bottom:12px;font-family:monospace">Error '+code+' · export service unavailable</div><button type="button" style="width:100%;border:0;border-radius:13px;padding:12px;background:#0f5c52;color:#fff;font:inherit;font-weight:800;font-size:14px;cursor:pointer">تمام</button>';
  b.querySelector('button').onclick=()=>o.remove()},1800+Math.floor(Math.random()*1200));
 o.addEventListener('click',e=>{if(e.target===o&&!document.getElementById('xlEs'))o.remove()})}
function guard(fn,what){if(!own()){fakeErr(what);return}if(free()){fn();return}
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
