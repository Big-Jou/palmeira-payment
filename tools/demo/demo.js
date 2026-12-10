/* ===== JORA DEMO – نسخة عرض: من غير سيرفر، بيانات وهمية، دخول بأدوار جاهزة ===== */
(function(){
window.DEMO=true;
try{sessionStorage.setItem('pp-bypass','1')}catch(e){}
const ROLES=[
 {k:'owner',email:'you',name:'مدير المبيعات',ic:'🛡️',t:'مدير المبيعات (أونر)',d:'كل الصلاحيات: التقارير، اعتماد العقود، الإعدادات'},
 {k:'agent',email:'sales',name:'أحمد – سيلز',ic:'💼',t:'مستشار مبيعات (سيلز)',d:'بيمنت بلان، لينك العميل، المتاح، البروكر'}];
let S=null;try{S=JSON.parse(localStorage.getItem('pp-ses')||'null')}catch(e){}
const pick=r=>{try{localStorage.setItem('pp-ses',JSON.stringify({token:'demo',email:r.email,name:r.name,role:r.k,exp:Date.now()+30*864e5,vf:1}));localStorage.setItem('palTour1','1');localStorage.setItem('pp-wn-seen','2099');localStorage.setItem('pp-msg-seen',JSON.stringify([]))}catch(e){}location.reload()};
window.demoRole=()=>{try{localStorage.removeItem('pp-ses')}catch(e){}location.reload()};
const css=`#demoPick{position:fixed;inset:0;z-index:99999;background:radial-gradient(900px 600px at 50% 20%,#11544a,#062a25);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Cairo,system-ui,sans-serif;direction:rtl}
#demoPick .c{max-width:440px;width:100%;color:#fff;text-align:center}
#demoPick img{height:70px;margin-bottom:8px}
#demoPick h1{font-size:24px;margin:6px 0 2px}#demoPick p{opacity:.8;font-size:14px;margin:0 0 18px;line-height:1.7}
#demoPick button{display:flex;gap:14px;align-items:center;width:100%;text-align:right;margin-top:10px;padding:14px 16px;border-radius:18px;border:1px solid rgba(233,196,106,.45);background:rgba(255,255,255,.07);color:#fff;font:inherit;cursor:pointer}
#demoPick button i{font-style:normal;font-size:28px;width:52px;height:52px;border-radius:14px;background:rgba(233,196,106,.16);display:grid;place-items:center;flex:0 0 auto}
#demoPick button b{display:block;font-size:17px}#demoPick button span{font-size:12.5px;opacity:.8}
#demoPick small{display:block;margin-top:18px;opacity:.6;font-size:12px}
#demoTag{position:fixed;left:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 74px);z-index:9000;background:#e9c46a;color:#062a25;font:800 11.5px Cairo,system-ui,sans-serif;padding:5px 10px;border-radius:99px;box-shadow:0 4px 12px rgba(0,0,0,.25);cursor:pointer;direction:rtl}
@media(min-width:900px){#demoTag{bottom:14px}}
.v3d,.v3dH{display:none!important}`;
const st=document.createElement('style');st.textContent=css;
const boot=()=>{document.head.appendChild(st);
 const app=!/\/(p|b)\.html$/.test(location.pathname);
 if(!app){const t=document.createElement('div');t.id='demoTag';t.textContent='🧪 نسخة تجريبية – بيانات وهمية';document.body.appendChild(t);return}
 if(!S||!S.token){const o=document.createElement('div');o.id='demoPick';
  o.innerHTML='<div class="c"><img src="media/logo_pal_white.png" alt=""><h1>نسخة تجريبية</h1><p>نظام مبيعات كامل لشركات التطوير العقاري – البيانات والمشروع هنا وهمية للعرض.<br>اختار هتدخل بأنهي دور:</p>'+
   ROLES.map((r,i)=>'<button type="button" data-i="'+i+'"><i>'+r.ic+'</i><div><b>'+r.t+'</b><span>'+r.d+'</span></div></button>').join('')+'<small>Powered by JORA</small></div>';
  document.body.appendChild(o);o.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(ROLES[+b.dataset.i]));return}
 const t=document.createElement('div');t.id='demoTag';t.textContent='🧪 نسخة تجريبية • غيّر الدور';t.onclick=()=>{if(confirm('تغيّر الدور؟'))demoRole()};document.body.appendChild(t);
 setTimeout(()=>{try{for(const id of ['loginOv','welcome'])document.getElementById(id)&&document.getElementById(id).classList.add('hide')}catch(e){}try{applySession()}catch(e){}try{render()}catch(e){}},300);
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,a');if(b&&/واتساب/.test(b.textContent)&&window.lkToast){let u='';try{u=document.getElementById('code').value}catch(_){}demoOpened(u)}},true);
 // ملفات PDF مش موجودة في الديمو
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="docs/"]');if(a){e.preventDefault();alert('الملف ده متاح في النسخة الكاملة للمشروع')}},true)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();

/* ---------- JORA AI أوفلاين: بيفهم طلبات بسيطة (النظام، المقدم، الوحدة) ---------- */
window.demoAI=function(body){return new Promise(res=>setTimeout(()=>{
 if(body&&body.check)return res({ok:true,ready:true});
 const m=(body&&body.msgs||[]).filter(x=>x.r==='u').pop();const t=String(m&&m.t||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
 const set={};let parts=[];
 const u=t.match(/[A-Za-z]-?\d{2}-\d{2}-\d{2}/);if(u){set.unit=u[0].toUpperCase();parts.push('الوحدة '+set.unit)}
 if(/كاش|cash/i.test(t)){set.sel='cash';parts.push('كاش')}
 else{const y=t.match(/(\d{1,2})\s*(سن|سنة|سنين|years?)/);const w={'تلات':3,'ثلاث':3,'خمس':5,'تمان':8,'ثمان':8,'عشر':10};let n=y?+y[1]:0;if(!n)for(const k in w)if(t.includes(k)){n=w[k];break}
  if([3,5,8,10].includes(n)){set.sel=String(n);parts.push(n+' سنين')}}
 const d=t.match(/مقدم\s*(\d{1,2})\s*%|(\d{1,2})\s*%\s*مقدم|مقدم\s*(\d{1,2})/);if(d){set.dp=+(d[1]||d[2]||d[3]);parts.push('مقدم '+set.dp+'%')}
 const reply=parts.length?'تمام ✅ ظبطتلك البيمنت: '+parts.join(' • ')+' – شوف التفاصيل تحت':'قولي النظام والمقدم، مثلاً: «10 سنين بمقدم 15%» أو «كاش» – وأنا أظبطهولك.';
 res({ok:true,out:{reply,need:parts.length?'':'',set}})},900))};

/* ---------- محاكاة إشعار «العميل فتح العرض» بعد ما تبعت اللينك ---------- */
window.demoOpened=function(unit,who){setTimeout(()=>{try{window.lkToast&&lkToast({who:who||'أحمد',unit:unit||'',n:1,id:'demo'})}catch(e){}},7000)};
})();
