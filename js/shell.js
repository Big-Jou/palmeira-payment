/* ===== PMB:shell – شكل التطبيق: شريط تنقل تحت على الموبايل + صفحة «حسابي» + مؤشر الأوفلاين ===== */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ses=()=>{try{return (typeof SES!=='undefined'&&SES)||null}catch(e){return null}};
const em=()=>String((ses()&&ses().email)||'local').trim().toLowerCase();
const noMis=()=>['donia','mv'].includes(em());
const mk=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
/* عدّاد الشغل الشهري على الجهاز */
function stLoad(){try{return JSON.parse(localStorage.getItem('pp-st:'+em())||'{}')}catch(e){return{}}}
function stAdd(ev){try{const s=stLoad(),m=mk();s[m]=s[m]||{};s[m][ev]=(s[m][ev]||0)+1;const ks=Object.keys(s).sort();while(ks.length>13)delete s[ks.shift()];localStorage.setItem('pp-st:'+em(),JSON.stringify(s))}catch(e){}}
function hook(){if(typeof window.sendLog!=='function'||window.sendLog.__st)return;const o=window.sendLog;const w=function(x){try{const ev=x&&x.event;if(ev==='plan'||ev==='print'||ev==='ad_image'||ev==='avail_image'||ev==='compare'||ev==='form'||ev==='mission'||(ev==='followup'&&/^جديدة/.test(String(x.note||''))))stAdd(ev)}catch(e){}return o.apply(this,arguments)};Object.keys(o).forEach(k=>w[k]=o[k]);w.__st=true;window.sendLog=w}

const css=document.createElement('style');css.textContent=`
#tabBar{display:none}
@media (max-width:760px){
 body.hasTabs{padding-bottom:calc(env(safe-area-inset-bottom,0px) + 150px)!important}
 #tabBar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:60;background:var(--card,#fff);border-top:1px solid var(--line,#e5dccb);padding:6px 6px calc(env(safe-area-inset-bottom,0px) + 6px);box-shadow:0 -10px 30px -18px rgba(0,0,0,.45);direction:rtl;font-family:'Cairo',Tahoma,sans-serif}
 #tabBar button{flex:1;border:0;background:transparent;color:var(--ink,#14302b);font:inherit;font-size:11px;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:2px;padding:5px 2px;border-radius:14px;cursor:pointer;position:relative;opacity:.78}
 #tabBar button i{font-style:normal;font-size:21px;line-height:1.1}
 #tabBar button.on{opacity:1;color:#0f5c52;background:rgba(15,92,82,.09)}
 #tabBar button b{position:absolute;top:2px;left:calc(50% - 20px);min-width:17px;height:17px;border-radius:99px;background:#c0392b;color:#fff;font-size:10.5px;display:flex;align-items:center;justify-content:center;padding:0 4px}
 #tabBar button b:empty{display:none}
 body.hasTabs #themeBar{display:none!important}
 body.hasTabs #invOv,body.hasTabs #dmOv,body.hasTabs .fuOv,body.hasTabs #acOv,body.hasTabs #avOv,body.hasTabs #dshOv{bottom:calc(env(safe-area-inset-bottom,0px) + 64px)!important}
 body.hasTabs .fuOv.lst,body.hasTabs #dmOv{padding:0!important;background:var(--bg,#f6f1e6)!important;backdrop-filter:none!important}
 body.hasTabs .fuOv.lst .fuBox,body.hasTabs #dmOv .dmBox{max-width:none!important;width:100%;height:100%;max-height:none!important;border-radius:0!important;border:0!important;box-shadow:none!important}
 body.hasTabs #dmOv .dmHd{border-radius:0!important;padding-top:calc(env(safe-area-inset-top,0px) + 18px)}
 body.hasTabs .fuOv.lst .fuHd{padding-top:calc(env(safe-area-inset-top,0px) + 14px)}
 body.hasTabs .fuOv.lst .fuHd .x,body.hasTabs #dmOv .dmX{display:none!important}
 /* ترتيب الطبقات: صفحات التابات تحت الشريط، والشاشات اللي بتتفتح منها (الإعلان، الاستمارة…) فوق الكل */
 #tabBar{z-index:120}
 body.hasTabs #invOv,body.hasTabs #avOv,body.hasTabs #acOv,body.hasTabs #dmOv,body.hasTabs .fuOv.lst{z-index:110!important}
 body.hasTabs .invDet{z-index:118!important;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 74px)!important}
 body.hasTabs .surprise,body.hasTabs #tourHelp{display:none!important}
 body.hasTabs #dmBtn,body.hasTabs #invBtn,body.hasTabs #fuBtn,body.hasTabs #pwaBtn{display:none!important}
 body.hasTabs .pkBtns .invBtn{padding:7px 12px;font-size:12.5px}
 body.hasTabs .hero{padding:14px 14px 12px!important;border-radius:18px}
 body.hasTabs .note{font-size:11.5px;padding:8px 12px}
 body.hasTabs .surprise{bottom:calc(env(safe-area-inset-bottom,0px) + 80px)!important}
 body.hasTabs #tourHelp{bottom:calc(env(safe-area-inset-bottom,0px) + 144px)!important}
 body.hasTabs #dmNudge,body.hasTabs #fuToast{bottom:calc(env(safe-area-inset-bottom,0px) + 82px)!important}
}
#acOv{position:fixed;inset:0;z-index:9994;background:var(--bg,#f6f1e6);overflow:auto;font-family:'Cairo',Tahoma,sans-serif;direction:rtl;color:var(--ink,#14302b);animation:acIn .28s cubic-bezier(.2,1.1,.35,1) both;overscroll-behavior:contain}
@keyframes acIn{from{transform:translateY(24px);opacity:0}}
#acOv .acW{max-width:560px;margin:0 auto;padding:0 14px calc(env(safe-area-inset-bottom,0px) + 110px)}
#acOv .acHd{margin:0 -14px;padding:calc(env(safe-area-inset-top,0px) + 18px) 20px 54px;color:#fff;background:radial-gradient(120% 120% at 100% 0%,rgba(217,189,128,.3),transparent 55%),linear-gradient(150deg,#0b4038,#0f5c52 60%,#0a3a32);text-align:center;position:relative}
#acOv .acX{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);left:14px;border:0;background:rgba(255,255,255,.14);color:#fff;width:38px;height:38px;border-radius:12px;font-size:17px;cursor:pointer}
#acOv .acAv{width:92px;height:92px;margin:6px auto 10px;border-radius:50%;background:linear-gradient(145deg,#f7e7bb,#d9bd80 55%,#b8975a);display:flex;align-items:center;justify-content:center;font:900 38px 'Alexandria','Cairo';color:#241800;border:3px solid rgba(255,255,255,.85);box-shadow:0 14px 30px -12px rgba(0,0,0,.6);overflow:hidden;position:relative;cursor:pointer}
#acOv .acAv img{width:100%;height:100%;object-fit:cover}
#acOv .acAv span{position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,.45);color:#fff;font:700 10.5px 'Cairo';padding:2px 0}
#acOv .acHd b{display:block;font-size:21px;font-weight:900}#acOv .acHd small{color:rgba(255,255,255,.78);font-size:13px}
#acOv .acSt{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:-38px;position:relative}
#acOv .acSt div{background:var(--card,#fff);border:1px solid var(--line,#e8dfcb);border-radius:18px;padding:12px 6px;text-align:center;box-shadow:0 14px 30px -20px rgba(0,0,0,.5)}
#acOv .acSt b{display:block;font:900 24px 'Alexandria','Cairo';color:#0f5c52}#acOv .acSt small{font-size:12px;color:var(--mut,#6a7a75);font-weight:700}
#acOv h4{margin:20px 4px 8px;font-size:15px}
#acOv .acC{background:var(--card,#fff);border:1px solid var(--line,#e8dfcb);border-radius:18px;padding:12px 14px}
#acOv .acG{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#acOv .acG div{border-radius:14px;background:rgba(15,92,82,.06);padding:10px 4px;text-align:center}
#acOv .acG b{display:block;font:900 20px 'Alexandria','Cairo';color:#0f5c52}#acOv .acG small{font-size:11.5px;font-weight:700;color:var(--mut,#6a7a75)}
#acOv .acL{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--line,#eee4d1)}#acOv .acL:last-child{border:0}
#acOv .acL div{flex:1;min-width:0}#acOv .acL b{display:block;font-size:14px;direction:ltr;text-align:right}#acOv .acL small{font-size:12px;color:var(--mut,#6a7a75)}
#acOv .acL button,#acOv .acB{border:0;border-radius:11px;padding:8px 12px;font:inherit;font-weight:800;font-size:13px;cursor:pointer;background:#0f5c52;color:#fff;white-space:nowrap}
#acOv .acRow{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
#acOv .acRow button{flex:1 1 30%;border:1px solid var(--line,#e2d9c5);border-radius:12px;padding:10px 6px;font:inherit;font-size:13px;font-weight:800;cursor:pointer;background:transparent;color:var(--ink,#14302b)}
#acOv .acRow button.on{background:#0f5c52;color:#fff;border-color:#0f5c52}
#acOv .acLv{display:flex;align-items:center;gap:10px;font-weight:800}#acOv .acLv .bar{flex:1;height:9px;border-radius:99px;background:rgba(15,92,82,.12);overflow:hidden}#acOv .acLv .bar i{display:block;height:100%;background:linear-gradient(90deg,#d9bd80,#b8975a)}
#acOv .acOut{width:100%;margin-top:14px;border:1px solid #e7c3c3;background:transparent;color:#b02a2a;border-radius:14px;padding:12px;font:inherit;font-weight:800;cursor:pointer}
#offB{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 10px);transform:translate(-50%,-80px);z-index:9997;background:#3a3a3a;color:#fff;border-radius:99px;padding:7px 16px;font:700 13px 'Cairo',sans-serif;transition:transform .35s;direction:rtl;box-shadow:0 10px 24px -12px rgba(0,0,0,.6);white-space:nowrap;max-width:calc(100vw - 20px);overflow:hidden;text-overflow:ellipsis}
#offB.on{transform:translate(-50%,0)}#offB.back{background:#1d7a43}
@media print{#tabBar,#acOv,#offB{display:none!important}}`;document.head.appendChild(css);

/* ---------- صفحة حسابي ---------- */
function dmState(){try{return JSON.parse(localStorage.getItem('pp-dm:'+em())||'{}')}catch(e){return{}}}
function streakOf(s){s.d=s.d||{};let n=0;const c=new Date(),k=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),on=x=>(s.d[x]||[]).length>0;if(!on(k(c)))c.setDate(c.getDate()-1);for(let i=0;i<400;i++){if(on(k(c)))n++;else if(c.getDay()!==5)break;c.setDate(c.getDate()-1)}return n}
const LV=[['🥉','برونزي',0],['🥈','فضي',200],['🥇','ذهبي',600],['💎','ماسي',1500]];
function photo(){try{return localStorage.getItem('pp-photo:'+em())||''}catch(e){return ''}}
function account(){let o=document.getElementById('acOv');if(o)o.remove();o=document.createElement('div');o.id='acOv';o.setAttribute('data-noi18n','');
 const S=ses()||{},nm=S.name||S.email||'',ini=(String(nm).trim()[0]||'؟').toUpperCase(),D=dmState(),xp=+D.xp||0,n=streakOf(D);let li=0;LV.forEach((l,j)=>{if(xp>=l[2])li=j});const L=LV[li],nx=LV[li+1],pct=nx?Math.round((xp-L[2])/(nx[2]-L[2])*100):100;
 const st=stLoad()[mk()]||{},role=(()=>{try{return isOwner()?'الأونر':noMis()?'الحسابات':'مسئول مبيعات'}catch(e){return 'مسئول مبيعات'}})();
 let rec=[];try{rec=recGet()}catch(e){}const ph=photo();const th=(()=>{try{return document.documentElement.dataset.theme||'light'}catch(e){return 'light'}})();
 const mon=new Date().toLocaleDateString('ar-EG-u-nu-latn',{month:'long'});
 o.innerHTML='<div class="acW"><div class="acHd"><button type="button" class="acX" aria-label="قفل">✕</button><div class="acAv" id="acAv" title="غيّر الصورة">'+(ph?'<img src="'+ph+'" alt="">':E(ini))+'<span>📷 صورتك</span></div><input type="file" id="acPh" accept="image/*" hidden><b>'+E(nm)+'</b><small>'+E(role)+' • '+E(S.email||'')+'</small></div>'+
  (noMis()?'':'<div class="acSt"><div><b>🔥 '+n+'</b><small>أيام ورا بعض</small></div><div><b>'+xp.toLocaleString('en-US')+'</b><small>نقطة</small></div><div><b>'+L[0]+'</b><small>'+L[1]+'</small></div></div>'+
  '<div class="acC" style="margin-top:12px"><div class="acLv"><span>'+L[0]+' '+L[1]+'</span><div class="bar"><i style="width:'+pct+'%"></i></div><span>'+(nx?nx[0]+' '+nx[1]:'🏆')+'</span></div><small style="color:var(--mut,#6a7a75)">'+(nx?'فاضلك '+(nx[2]-xp).toLocaleString('en-US')+' نقطة توصل '+nx[1]:'وصلت لأعلى مستوى 💎')+'</small></div>')+
  '<h4>📊 شغلك في شهر '+E(mon)+'</h4><div class="acC"><div class="acG"><div><b>'+(st.plan||0)+'</b><small>بيمنت</small></div><div><b>'+(st.print||0)+'</b><small>طباعة / PDF</small></div><div><b>'+(st.ad_image||0)+'</b><small>صورة إعلانية</small></div><div><b>'+(st.avail_image||0)+'</b><small>صورة متاح</small></div><div><b>'+(st.compare||0)+'</b><small>مقارنة</small></div><div><b>'+(st.followup||0)+'</b><small>متابعة جديدة</small></div></div><small style="display:block;margin-top:8px;color:var(--mut,#6a7a75)">بيتحسب من الجهاز ده من أول النهارده.</small></div>'+
  '<h4>🕘 آخر بيمنتات عملتها</h4><div class="acC">'+(rec.length?rec.map((x,i)=>'<div class="acL"><div><b>'+E(x.unit||'')+'</b><small>'+E(x.sys||'')+(x.name?' • '+E(x.name):'')+'</small></div><button type="button" data-r="'+i+'">↩ افتح</button></div>').join(''):'<small>لسه مفيش بيمنتات على الجهاز ده.</small>')+'</div>'+
  '<h4>⚙️ الإعدادات</h4><div class="acC"><small>الشكل</small><div class="acRow">'+[['light','☀️ فاتح'],['dark','🌙 غامق']].map(t=>'<button type="button" data-t="'+t[0]+'"'+(th===t[0]?' class="on"':'')+'>'+t[1]+'</button>').join('')+'</div>'+
  '<small>النسخة</small><div class="acRow"><button type="button" id="acUpd" data-noi18n style="background:#0f5c52;color:#fff;border-color:#0f5c52">🔄 تحديث لآخر نسخة • '+E(window.ppVerName?ppVerName():'')+'</button></div>'+
  (window.ny27Active?'<small>احتفال السنة الجديدة</small><div class="acRow"><button type="button" id="acNy">'+(ny27On()?'✨ احتفال 2027 شغال':'✨ احتفال 2027 مقفول')+'</button>'+(ny27On()?'<button type="button" id="acNyS">🎆 اتفرج عليه تاني</button>':'')+'</div><div class="acRow"><button type="button" id="acNyK" style="background:#0f5c52;color:#fff;border-color:#0f5c52">🎁 تهنئة البروكرز (صورة + فيديو + رسالة)</button></div>':'')+'<div class="acRow"><button type="button" id="acSnd">'+(typeof SND!=='undefined'&&SND?'🔊 الصوت شغال':'🔇 الصوت مقفول')+'</button><button type="button" id="acGame">🕹️ مغامرة</button></div>'+
  '<div class="acRow"><button type="button" id="acKp" style="background:#0f4f45;color:#fff;border-color:#0f4f45">📊 تقرير الشغل</button><button type="button" id="acRf" style="background:#17324d;color:#fff;border-color:#17324d">🧾 طلب استرداد</button></div>'+'<div class="acRow"><button type="button" id="acTour">❓ شرح البرنامج</button><button type="button" id="acSurp">🎁 مفاجأة</button></div>'+
  '<div class="acRow"><button type="button" id="acInst" class="pwaChip" style="background:#0f5c52;color:#fff;border-color:#0f5c52">📲 ثبّت التطبيق</button>'+(noMis()?'':'<button type="button" id="acNot">🔔 التذكيرات</button>')+'</div></div>'+
  '<button type="button" class="acOut" id="acOut">تسجيل خروج</button></div>';
 document.body.appendChild(o);document.body.classList.add('acOpen');new MutationObserver((m,ob)=>{if(!o.isConnected){document.body.classList.remove('acOpen');ob.disconnect()}}).observe(document.body,{childList:true});const q=s=>o.querySelector(s),close=()=>{o.remove();setTab('home')};
 q('.acX').onclick=close;
 q('#acAv').onclick=()=>q('#acPh').click();
 q('#acPh').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const c=document.createElement('canvas'),s=Math.min(im.width,im.height);c.width=c.height=200;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,200,200);try{localStorage.setItem('pp-photo:'+em(),c.toDataURL('image/jpeg',.82))}catch(x){}URL.revokeObjectURL(u);account()};im.src=u};
 o.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{o.remove();setTab('home');try{recOpen(+b.dataset.r)}catch(e){}});
 o.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{try{setTheme(b.dataset.t)}catch(e){}account()});
 o.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{try{setLang(b.dataset.l)}catch(e){}account()});
 q('#acSnd').onclick=()=>{try{sndToggle()}catch(e){}account()};if(q('#acNy'))q('#acNy').onclick=()=>{try{ny27Toggle()}catch(e){}account()};if(q('#acNyK'))q('#acNyK').onclick=()=>{close();setTimeout(()=>{try{nyKit()}catch(e){}},200)};if(q('#acNyS'))q('#acNyS').onclick=()=>{close();setTimeout(()=>{try{ny27Show()}catch(e){}},200)};
 q('#acGame').onclick=()=>{o.remove();setTab('home');try{pmToggle()}catch(e){}};
 q('#acInst').onclick=()=>{try{pwaInstall()}catch(e){}};
 q('#acTour').onclick=()=>{o.remove();try{startTour()}catch(e){}};
 q('#acSurp').onclick=()=>{o.remove();try{surprise()}catch(e){}};
 const nb=q('#acNot');if(nb)nb.onclick=()=>{o.remove();setTab('home');try{dmOpen()}catch(e){}};
 q('#acRf').onclick=()=>{try{refundOpen()}catch(e){}};
 q('#acKp').onclick=()=>{try{kpiOpen()}catch(e){}};
 {const u=q('#acUpd');if(u)u.onclick=()=>{try{ppUpdate(u)}catch(e){location.reload()}}};{const f=q('#acFu');if(f)f.onclick=()=>{o.remove();document.body.classList.remove('acOpen');try{fuList()}catch(e){}}};
 q('#acOut').onclick=()=>{try{logout()}catch(e){}};
 setTab('me')}
window.acOpen=account;

/* ---------- شريط التنقل ---------- */
function setTab(t){document.querySelectorAll('#tabBar button').forEach(b=>b.classList.toggle('on',b.dataset.t===t))}
function tabs(){if(document.getElementById('tabBar'))return;const b=document.createElement('nav');b.id='tabBar';b.setAttribute('data-noi18n','');b.setAttribute('aria-label','التنقل');
 const TBI={"brk": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18M11 13v2h2v-2\"/>", "home": "<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5\"/>", "units": "<rect x=\"4\" y=\"3\" width=\"10\" height=\"18\" rx=\"1.5\"/><path d=\"M14 9h5a1 1 0 0 1 1 1v11H14M7.5 7h3M7.5 11h3M7.5 15h3M17 13h.01M17 17h.01M3 21h18\"/>", "dm": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\"/><circle cx=\"12\" cy=\"12\" r=\".8\" fill=\"currentColor\"/>", "cmp": "<path d=\"M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z\"/>", "fu": "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4V3h6v1M9 10h6M9 14h6M9 18h3\"/>", "me": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>"},ic=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+TBI[k]+'</svg>';
 const T=[['home',ic('home'),'الرئيسية'],['units',ic('units'),'الوحدات'],noMis()?['cmp',ic('cmp'),'مقارنة']:['dm',ic('dm'),'المهام'],['brk',ic('brk'),'البروكر'],['me',ic('me'),'حسابي']];
 b.innerHTML=T.map(x=>'<button type="button" data-t="'+x[0]+'"'+(x[0]==='home'?' class="on"':'')+'><i>'+x[1]+'</i>'+x[2]+'<b class="'+(x[0]==='dm'?'tbDm':x[0]==='fu'?'tbFu':'')+'"></b></button>').join('');
 document.body.appendChild(b);document.body.classList.add('hasTabs');
 b.onclick=e=>{const x=e.target.closest('button');if(!x)return;const t=x.dataset.t;try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}if(t===cur()&&t!=='home')return;closeAll();setTab(t);
  try{if(t==='home'){window.scrollTo({top:0,behavior:'smooth'})}else if(t==='units')invOpen();else if(t==='dm')dmOpen();else if(t==='cmp')cmOpen();else if(t==='fu')fuList();else if(t==='brk')brkOpen();else if(t==='me')account()}catch(err){}
  };
 badges();setInterval(badges,30000)}
/* كل تاب صفحة: أي شاشة مفتوحة بتتقفل لما تروح لتاب تاني، والتاب المنوّر بيتبع الشاشة المفتوحة */
const vis=id=>{const e=document.getElementById(id);return !!e&&!e.classList.contains('hide')&&!e.hidden&&getComputedStyle(e).display!=='none'};
function cur(){if(vis('acOv'))return 'me';if(vis('bkOv'))return 'brk';if(vis('invOv'))return 'units';if(vis('dmOv'))return 'dm';if(document.querySelector('.fuOv.lst'))return 'fu';if(vis('avOv')&&document.getElementById('avOv').classList.contains('cmMode'))return 'cmp';return 'home'}
function closeAll(){try{if(vis('invOv'))invClose()}catch(e){}['acOv','dmOv','avOv','dcOv','bkOv','bkSh'].forEach(id=>{const e=document.getElementById(id);if(e&&id!=='dcOv')e.remove()});document.querySelectorAll('.fuOv').forEach(e=>e.remove());document.body.classList.remove('acOpen')}
setInterval(()=>{if(document.getElementById('tabBar'))setTab(cur())},400);
function badges(){try{const dm=document.querySelector('#tabBar .tbDm'),fu=document.querySelector('#tabBar .tbFu');const l=document.querySelector('.dmChip .dmLeft'),c=document.querySelector('#fuBtn .fuCount');if(dm)dm.textContent=l?l.textContent:'';if(fu)fu.textContent=c?c.textContent:''}catch(e){}}

/* ---------- مؤشر الأوفلاين ---------- */
function off(){let b=document.getElementById('offB');if(!b){b=document.createElement('div');b.id='offB';b.setAttribute('data-noi18n','');document.body.appendChild(b)}
 if(!navigator.onLine){b.className='on';b.textContent='📴 انت أوفلاين – البيمنت شغال عادي، والسجل هيتبعت أول ما النت يرجع'}
 else if(b.classList.contains('on')){b.className='on back';b.textContent='✅ النت رجع';setTimeout(()=>{b.className=''},2200)}}
window.addEventListener('offline',off);window.addEventListener('online',off);

function boot(){hook();const t=()=>{if(ses()&&!document.getElementById('tabBar'))tabs()};t();setInterval(t,3000);if(!navigator.onLine)off()}
if(document.readyState==='complete')boot();else window.addEventListener('load',boot);
})();
/* ===== ورقة البيمنت على الموبايل: تتصغر على قد عرض الشاشة كاملة بدل ما تتقص (والطباعة/PDF بحجمها الطبيعي) ===== */
(function(){
let t=null;
const st=document.createElement('style');st.textContent='html,body{-webkit-text-size-adjust:100%;text-size-adjust:100%}@media screen and (max-width:760px){body.ppDesk #planBody .scroll{overflow:hidden!important;direction:ltr}body.ppDesk #planBody .paper{width:800px!important;max-width:none!important;min-width:800px!important;box-sizing:border-box;margin:0!important;transform-origin:0 0;-webkit-text-size-adjust:100%;text-size-adjust:100%}}';document.head.appendChild(st);
/* على الموبايل: الورقة بنفس شكل الـ PDF (عرض 800) ومتصغرة على قد الشاشة بـ scale (من غير zoom علشان الآيفون) */
function fit(){const w=document.querySelector('#planBody .scroll');if(!w)return;const P=[...w.querySelectorAll('.paper')];P.forEach(p=>{p.style.transform='';p.style.marginBottom=''});w.style.zoom='';
 const mob=window.innerWidth<=760&&!document.body.classList.contains('printing');document.body.classList.toggle('ppDesk',mob);if(!mob)return;
 const avail=w.clientWidth;if(!(avail>0&&avail<800))return;const k=avail/800;P.forEach(p=>{const h=p.offsetHeight;p.style.transform='scale('+k.toFixed(4)+')';p.style.marginBottom=(-(h*(1-k))+12).toFixed(1)+'px'})}
window.ppFit=fit;window.ppUnfit=()=>{const w=document.querySelector('#planBody .scroll');if(w){w.style.zoom='';w.querySelectorAll('.paper').forEach(p=>{p.style.transform='';p.style.marginBottom=''})}document.body.classList.remove('ppDesk')};
const q=()=>{clearTimeout(t);t=setTimeout(fit,120)};
function boot(){const pb=document.getElementById('planBody');if(pb)new MutationObserver(q).observe(pb,{childList:true,subtree:true});window.addEventListener('resize',q);window.addEventListener('orientationchange',q);
 window.addEventListener('beforeprint',window.ppUnfit);window.addEventListener('afterprint',()=>setTimeout(fit,300));q()}
if(document.readyState==='complete')boot();else window.addEventListener('load',boot);
})();

