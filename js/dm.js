/* ===== PMB:dm – 🎯 مهام النهارده (زي دولينجو): ستوري + رسالة بروكرز + متابعات، عداد أيام، نقاط، وتذكيرات ===== */
(function(){
window.DM_ON=true;
const NOMIS=['donia','mv'];const noMis=()=>{try{return NOMIS.includes(String(SES&&SES.email||'').trim().toLowerCase())}catch(e){return false}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n0=x=>Math.round(+x||0).toLocaleString('en-US');
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dk(new Date());
const dayN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const ses=()=>{try{return (typeof SES!=='undefined'&&SES)||null}catch(e){return null}};
const email=()=>{const s=ses();return String(s&&s.email||'local').trim().toLowerCase()};
const first=()=>{const s=ses();const n=String(s&&s.name||'').trim().split(/\s+/)[0];return n||''};
const KEY=()=>'pp-dm:'+email();
function load(){let s;try{s=JSON.parse(localStorage.getItem(KEY())||'null')}catch(e){}s=s||{};s.d=s.d||{};s.xp=+s.xp||0;s.hist=s.hist||[];s.nt=s.nt||{};return s}
function store(s){try{const ks=Object.keys(s.d).sort();while(ks.length>70)delete s.d[ks.shift()];Object.keys(s.nt).forEach(k=>{if(!k.startsWith(today()))delete s.nt[k]});s.hist=s.hist.slice(-30);localStorage.setItem(KEY(),JSON.stringify(s))}catch(e){}swState(s)}
const doneToday=s=>s.d[today()]||[];
const hash=t=>{let h=2166136261;for(const c of String(t)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rphone=()=>{try{return (localStorage.getItem('pp-ad-phone')||'').trim()}catch(e){return ''}};
const rname=()=>{try{return (localStorage.getItem('pp-ad-name')||'').trim()}catch(e){return ''}};

/* ---------- وحدة النهارده ---------- */
function pool(){const out=[];try{(typeof DATA!=='undefined'?DATA:[]).forEach(r=>{const u0=BY[r[0]];if(!u0||u0.bad)return;const u=Object.assign({},u0,(typeof OVR!=='undefined'&&OVR[u0.code])||{});
 if(u.st!=='Available'||(typeof isBulk==='function'&&isBulk(u))||(typeof isContr==='function'&&isContr(u)))return;out.push(u.code)})}catch(e){}return out.sort()}
function plan(s){const P=pool(),t=today();if(s.day&&s.day.date===t&&(!s.day.unit||P.includes(s.day.unit)))return s.day;
 const recent=new Set(s.hist),C=P.filter(c=>!recent.has(c)),L=C.length?C:P,h=hash(email()+'|'+t);
 const unit=L.length?L[h%L.length]:'';const TT=['t1','t2','t3','t4','t5'];
 s.day={date:t,unit,t:TT[dayN()%5],bt:(h>>>3)%BT.length,bv:0};if(unit){s.hist.push(unit)}store(s);return s.day}
function desc(code){try{return window.adDesc?adDesc(code):null}catch(e){return null}}

/* ---------- رسايل البروكرز (بتتغير كل يوم) ---------- */
const hi=()=>{const h=new Date().getHours();return h<12?'صباح الفل':h<17?'نهاركم سعيد':'مساء الخير'};
const BT=[
 (d,N,ph)=>hi()+' يا شباب 🌴\nبالميرا ريزيدنس – العلمين الجديدة\nمتاح النهارده '+N+' وحدة بأنظمة سداد لحد 10 سنين.\n\n⭐ ترشيح النهارده: '+d.kind+' '+d.area+' م²'+(d.ex?' + '+d.ex[0]+' '+d.ex[1]+' م²':'')+'\n'+d.fl+' – عمارة '+d.bld+(d.view?' – '+d.view:'')+'\n\nمقدم من 5% ✅ والتفاصيل كلها عندي'+ph,
 (d,N,ph)=>'🔥 وحدة النهارده في بالميرا\n'+d.kind+' بمساحة '+d.area+' م²'+(d.ex?' + '+d.ex[0]+' '+d.ex[1]+' م²':'')+'\n'+d.fl+' – عمارة '+d.bld+'\n\n• 10% مقدم وتقسيط 10 سنين\n• أو 5% مقدم وتقسيط 8 سنين\n\nوعندي '+N+' وحدة متاحة غيرها – ابعتلي «متاح» وأبعتلك الصورة بالأسعار 📲'+ph,
 (d,N,ph)=>'أهلاً يا جماعة 👋\nلو عندكم عميل بيدور على '+d.kind+' في العلمين الجديدة، عندي '+d.kind+' '+d.area+' م² في بالميرا ريزيدنس – '+d.fl+(d.view?' – '+d.view:'')+'.\n\nأنظمة السداد:\n✅ 5% مقدم – 8 سنين\n✅ 10% مقدم – 10 سنين\n\nكلموني وأبعتلكم المسقط والسعر'+ph,
 (d,N,ph)=>'📣 تحديث المتاح – بالميرا ريزيدنس\n'+N+' وحدة متاحة النهارده في العلمين الجديدة.\n\nأبرزهم: '+d.kind+' '+d.area+' م² – عمارة '+d.bld+'\n\nمحتاج صورة المتاح بالأسعار ونظام السداد؟ ابعتلي وأبعتهالك فورًا 📲'+ph,
 (d,N,ph)=>hi()+' يا شركاء النجاح 🤝\nبالميرا ريزيدنس – العلمين الجديدة\n'+d.kind+' '+d.area+' م²'+(d.ex?' + '+d.ex[0]+' '+d.ex[1]+' م²':'')+' – '+d.fl+'\n\nتقسيط لحد 10 سنين ومقدم يبدأ من 5%.\nلو عندك عميل جاد كلمني ونرتب زيارة للموقع'+ph];
function brokerText(s){const day=plan(s),d=desc(day.unit),N=pool().length,ph=rphone(),nm=rname();const sig=ph?'\n\n📞 '+(nm?nm+' – ':'')+ph:((typeof hotOn==='function'&&hotOn()?'16339':'')?'\n\n📞 16339':'');
 if(!d)return hi()+' يا شباب 🌴\nبالميرا ريزيدنس – العلمين الجديدة\nفيه وحدات متاحة بأنظمة سداد لحد 10 سنين ومقدم يبدأ من 5%.\nابعتلي وأبعتلك المتاح بالأسعار 📲'+sig;
 return BT[(day.bt+(day.bv||0))%BT.length](d,N,sig)}

/* ---------- المهام ---------- */
function fuDue(){return 0;/* ميزة متابعة العملاء اتشالت 22/12 */try{const a=JSON.parse(localStorage.getItem('pp-fu:'+email())||'[]'),t=today();return a.filter(x=>x.st!=='done'&&x.st!=='no'&&!x.closed&&x.due&&x.due<=t).length}catch(e){return 0}}
function missions(s){const day=plan(s),d=day.unit?desc(day.unit):null,n=fuDue();if(!(s.fuMode&&s.fuMode.date===today())){s.fuMode={date:today(),due:n>0};store(s)}
 return[
  {id:'story',ic:'📱',xp:20,title:'ستوري النهارده',sub:d?d.kind+' '+d.area+' م² • '+d.fl+' • عمارة '+d.bld:'اعمل صورة إعلانية لأي وحدة متاحة',cta:d?'افتح الستوري جاهز':'اختار وحدة',unit:day.unit,t:day.t},
  {id:'broker',ic:'📣',xp:20,title:'رسالة تنشيط للبروكرز',sub:'رسالة جديدة كل يوم + صورة المتاح – ابعتها لجروب أو بروكر',cta:'شوف الرسالة'},
  ...(s.fuMode.due?[{id:'fu',ic:'🔔',xp:15,title:'كلّم '+(n===1?'عميل واحد':n===2?'عميلين':n+' عملاء')+' من متابعاتك',sub:n?'ميعادهم النهارده أو متأخرين – اتصال أو واتساب بضغطة':'كلهم اتابعوا 👌',cta:'افتح متابعاتي'}]:[])]}

/* ---------- العداد والمستويات ---------- */
function streak(s){let n=0;const c=new Date(),on=k=>(s.d[k]||[]).length>0;if(!on(dk(c)))c.setDate(c.getDate()-1);
 for(let i=0;i<400;i++){if(on(dk(c)))n++;else if(c.getDay()!==5)break;c.setDate(c.getDate()-1)}return n}
const LV=[['🥉','برونزي',0],['🥈','فضي',200],['🥇','ذهبي',600],['💎','ماسي',1500]];
function level(xp){let i=0;LV.forEach((l,j)=>{if(xp>=l[2])i=j});const nx=LV[i+1];return{ic:LV[i][0],nm:LV[i][1],xp,next:nx?nx[2]:null,pct:nx?Math.min(100,Math.round((xp-LV[i][2])/(nx[2]-LV[i][2])*100)):100,nxNm:nx?nx[1]:''}}
function flame(n){return n>=30?['#9b6bff','#d4b8ff']:n>=7?['#e0a100','#ffe08a']:n>=1?['#ff6a00','#ffb347']:['#9aa5a2','#cfd6d4']}

/* ---------- واجهة ---------- */
function css(){if(document.getElementById('dmCss'))return;const s=document.createElement('style');s.id='dmCss';s.textContent=`
#dmOv{position:fixed;inset:0;z-index:9996;background:rgba(5,22,19,.6);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:12px;font-family:'Cairo',Tahoma,sans-serif;direction:rtl;color:#14302b;animation:dmIn .3s both}
@keyframes dmIn{from{opacity:0}}
#dmOv .dmBox{width:100%;max-width:470px;max-height:94vh;overflow:auto;background:#fbf8f1;border-radius:26px;box-shadow:0 40px 90px -30px rgba(0,0,0,.7);border:1px solid #d9bd80;animation:dmUp .45s cubic-bezier(.2,1.2,.35,1) both;overscroll-behavior:contain}
@keyframes dmUp{from{transform:translateY(30px) scale(.96);opacity:0}}
#dmOv .dmHd{position:relative;padding:18px 20px 20px;color:#fff;background:radial-gradient(130% 120% at 100% 0%,rgba(217,189,128,.28),transparent 50%),linear-gradient(150deg,#0b4038,#0f5c52 60%,#0a3a32);border-radius:25px 25px 0 0;overflow:hidden}
#dmOv .dmHd::after{content:"";position:absolute;left:-40px;bottom:-60px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(217,189,128,.18),transparent 70%)}
#dmOv .dmTp{display:flex;align-items:flex-start;gap:10px}
#dmOv .dmTp div{flex:1}#dmOv .dmTp b{display:block;font-size:19px;font-weight:800}#dmOv .dmTp small{font-size:12.5px;color:rgba(255,255,255,.75)}
#dmOv .dmX{border:0;background:rgba(255,255,255,.12);color:#fff;width:34px;height:34px;border-radius:11px;font-size:16px;cursor:pointer;flex:none}
#dmOv .dmSt{display:flex;align-items:center;gap:14px;margin-top:14px;position:relative;z-index:1}
#dmOv .dmFl{position:relative;width:74px;height:74px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:22px;background:rgba(255,255,255,.08);border:1px solid rgba(217,189,128,.4)}
#dmOv .dmFl svg{width:46px;height:54px;filter:drop-shadow(0 4px 10px var(--fg2))}
#dmOv .dmFl.live svg{animation:dmFlk 1.6s ease-in-out infinite}
@keyframes dmFlk{0%,100%{transform:scale(1) rotate(-2deg)}50%{transform:scale(1.07) rotate(2deg)}}
#dmOv .dmN{font-size:40px;font-weight:900;line-height:1;font-family:'Alexandria','Cairo'}
#dmOv .dmN small{font-size:14px;font-weight:600;color:rgba(255,255,255,.8);margin-inline-start:6px;font-family:'Cairo'}
#dmOv .dmLv{margin-top:6px;font-size:12.5px;color:rgba(255,255,255,.85)}
#dmOv .dmBar{height:7px;border-radius:99px;background:rgba(255,255,255,.15);margin-top:5px;overflow:hidden}
#dmOv .dmBar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#f3dfa8,#d9bd80);transition:width .8s}
#dmOv .dmWk{display:flex;justify-content:space-between;gap:4px;margin-top:16px;position:relative;z-index:1}
#dmOv .dmWk span{flex:1;text-align:center;font-size:11.5px;color:rgba(255,255,255,.7)}
#dmOv .dmWk i{display:flex;align-items:center;justify-content:center;width:30px;height:30px;margin:0 auto 4px;border-radius:50%;border:1.5px solid rgba(255,255,255,.25);font-style:normal;font-size:14px;color:#241800}
#dmOv .dmWk .on i{background:linear-gradient(135deg,#f3dfa8,#d9bd80);border-color:transparent}
#dmOv .dmWk .td i{border:2px solid #f3dfa8;box-shadow:0 0 0 4px rgba(243,223,168,.18)}
#dmOv .dmWk .fr i{border-style:dashed;opacity:.6}
#dmOv .dmBd{padding:16px 16px 6px}
#dmOv .dmPg{display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:700;margin:0 4px 12px}
#dmOv .dmPg .dmBar{flex:1;background:#e9e1cf;height:9px;margin:0}
#dmOv .dmPg .dmBar i{background:linear-gradient(90deg,#1d8a72,#0f5c52)}
#dmOv .dmM{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid #e8dfcb;border-radius:18px;padding:12px;margin-bottom:10px;transition:transform .15s}
#dmOv .dmM.ok{background:#f1f8f4;border-color:#bfe0cc}
#dmOv .dmIc{width:50px;height:50px;flex:none;border-radius:15px;display:flex;align-items:center;justify-content:center;font-size:25px;background:linear-gradient(145deg,#fff7e3,#f1e3bf);border:1px solid #e8d6a6}
#dmOv .dmM.ok .dmIc{background:linear-gradient(145deg,#2aa37a,#0f5c52);border-color:#0f5c52;color:#fff;font-size:24px}
#dmOv .dmC{flex:1;min-width:0}
#dmOv .dmC b{display:block;font-size:15.5px;line-height:1.35}
#dmOv .dmC span{display:block;font-size:12.5px;color:#5c6b66;margin-top:2px;line-height:1.5}
#dmOv .dmC em{font-style:normal;display:inline-block;margin-top:6px;font-size:11.5px;font-weight:800;color:#8a6200;background:#fbefcf;border-radius:99px;padding:1px 9px}
#dmOv .dmGo{border:0;border-radius:13px;padding:10px 14px;font:inherit;font-size:13.5px;font-weight:800;cursor:pointer;color:#fff;background:linear-gradient(135deg,#13705f,#0f5c52);box-shadow:0 8px 16px -10px rgba(15,92,82,.9);white-space:nowrap}
#dmOv .dmGo:active{transform:scale(.96)}
#dmOv .dmM.ok .dmGo{background:#e6efe9;color:#0f5c52;box-shadow:none}
#dmOv .dmTh{width:46px;height:82px;flex:none;border-radius:9px;object-fit:cover;background:#0f5c52;border:1px solid #d9bd80;display:block}
#dmOv .dmNt{display:flex;align-items:center;gap:10px;background:#fff8e6;border:1px solid #edd9a3;border-radius:16px;padding:10px 12px;margin:4px 0 12px;font-size:13px}
#dmOv .dmNt div{flex:1;line-height:1.5}#dmOv .dmNt b{display:block;font-size:13.5px}
#dmOv .dmNt button{border:0;border-radius:11px;padding:8px 12px;font:inherit;font-weight:800;cursor:pointer;background:#0f5c52;color:#fff;white-space:nowrap}
#dmOv .dmNt.ok{background:#f1f8f4;border-color:#bfe0cc}
#dmOv .dmFt{padding:0 16px 16px;display:flex;gap:8px}
#dmOv .dmFt button{flex:1;border:0;border-radius:14px;padding:13px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;background:linear-gradient(135deg,#f7e7bb,#d9bd80 45%,#b8975a);color:#241800}
#dmOv .dmAll{text-align:center;padding:4px 10px 12px;font-size:14px;font-weight:700;color:#0f5c52}
#dmOv .dmSh textarea{width:100%;box-sizing:border-box;min-height:230px;border:1px solid #d8d0bf;border-radius:14px;padding:12px;font:inherit;font-size:14px;line-height:1.7;background:#fff;color:#14302b;resize:vertical}
#dmOv .dmSh .dmBs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
#dmOv .dmSh .dmBs button{border:1px solid #d8d0bf;background:#fff;border-radius:13px;padding:11px;font:inherit;font-weight:800;font-size:13.5px;cursor:pointer;color:#14302b}
#dmOv .dmSh .dmBs .wa{background:#25D366;border-color:#25D366;color:#fff;grid-column:1/-1;font-size:15px}
#dmOv .dmSh h4{margin:0 0 8px;font-size:15px}
#dmOv .dmSh p{font-size:12.5px;color:#5c6b66;margin:8px 2px 0}
.dmChip{background:linear-gradient(135deg,#fff3d6,#f6e3b4)!important;color:#5c3d00!important;border-color:#e3c77e!important}
.dmChip .dmS{font-weight:900}
.dmChip .dmLeft{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;border-radius:99px;background:#c0392b;color:#fff;font-size:12px;font-weight:800;padding:0 6px;margin-inline-start:6px}
.dmChip .dmLeft:empty{display:none}
#dmToast{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 14px);transform:translate(-50%,-30px);opacity:0;z-index:10060;display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,#0b4038,#0f5c52);color:#fff;border:1px solid #d9bd80;border-radius:16px;padding:10px 16px;font:700 14.5px 'Cairo',sans-serif;box-shadow:0 18px 40px -16px rgba(0,0,0,.6);transition:.35s cubic-bezier(.2,1.3,.4,1);pointer-events:none;direction:rtl;max-width:calc(100vw - 24px);white-space:nowrap}@media (max-width:420px){#dmToast{font-size:13px;padding:9px 12px}}
#dmToast.on{opacity:1;transform:translate(-50%,0)}#dmToast em{font-style:normal;background:linear-gradient(135deg,#f3dfa8,#d9bd80);color:#241800;border-radius:99px;padding:2px 10px;font-weight:900}
#dmNudge{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);transform:translateX(-50%);z-index:9989;display:flex;align-items:center;gap:10px;width:min(460px,calc(100vw - 20px));box-sizing:border-box;background:#fffdf8;border:1px solid #d9bd80;border-radius:18px;padding:10px 10px 10px 14px;font:700 14px 'Cairo',sans-serif;color:#14302b;box-shadow:0 20px 44px -18px rgba(0,0,0,.5);direction:rtl;animation:dmUp .45s both}
#dmNudge .i{font-size:24px}#dmNudge div{flex:1;line-height:1.45}#dmNudge small{display:block;font-weight:600;color:#5c6b66;font-size:12.5px}
#dmNudge button{border:0;border-radius:11px;padding:8px 14px;font:inherit;font-weight:800;cursor:pointer;background:#0f5c52;color:#fff}#dmNudge .x{background:transparent;color:#8a978f;font-size:16px;padding:4px 6px}
#dmCf{position:fixed;inset:0;z-index:10055;pointer-events:none}
#dmMsg{position:fixed;inset:0;z-index:10050;background:rgba(5,22,19,.62);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:'Cairo',Tahoma,sans-serif;direction:rtl;animation:dmIn .3s both}
#dmMsg .dmMb{position:relative;width:100%;max-width:400px;text-align:center;color:#fff;border-radius:28px;padding:34px 26px 24px;background:radial-gradient(120% 90% at 50% 0%,rgba(217,189,128,.3),transparent 60%),linear-gradient(160deg,#0b4038,#0f5c52 55%,#0a3a32);border:1px solid rgba(217,189,128,.6);box-shadow:0 40px 90px -30px rgba(0,0,0,.8);animation:dmUp .5s cubic-bezier(.2,1.25,.35,1) both}
#dmMsg .dmMi{width:84px;height:84px;margin:-76px auto 12px;border-radius:26px;display:flex;align-items:center;justify-content:center;font-size:44px;background:linear-gradient(145deg,#f7e7bb,#d9bd80 55%,#b8975a);box-shadow:0 16px 30px -12px rgba(0,0,0,.6);animation:dmFlk 2.2s ease-in-out infinite}
#dmMsg small{display:block;font-size:12.5px;letter-spacing:.5px;color:#e6cf98;font-weight:700}
#dmMsg b{display:block;font-size:22px;font-weight:900;margin:6px 0 8px;font-family:'Alexandria','Cairo'}
#dmMsg p{font-size:19px;line-height:1.75;color:rgba(255,255,255,.95);margin:0 0 20px;font-weight:600}
#dmMsg button{border:0;border-radius:15px;padding:13px 34px;font:inherit;font-size:16px;font-weight:800;cursor:pointer;color:#241800;background:linear-gradient(135deg,#f7e7bb,#d9bd80 45%,#b8975a);box-shadow:0 12px 24px -12px rgba(217,189,128,.9)}
@media (max-width:420px){#dmOv .dmM{flex-wrap:wrap}#dmOv .dmGo{flex:1 1 100%;margin-top:2px}}
@media print{#dmOv,#dmToast,#dmNudge,#dmCf{display:none!important}}
@media (prefers-reduced-motion:reduce){#dmOv,#dmOv .dmBox,#dmOv .dmFl.live svg{animation:none}}`;document.head.appendChild(s)}
const FL=c=>'<svg viewBox="0 0 40 48" aria-hidden="true"><defs><linearGradient id="dmG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs><path fill="url(#dmG)" d="M20 2c2 7 9 11 11 19 2 9-3 17-11 17S7 32 8 24c.6-5 3.5-7.5 5-10 .8 3 2 4.5 3.5 5.5C16 13 17 7 20 2z"/><path fill="#fff" opacity=".85" d="M20 22c1 3 5 5 5 9.5 0 3.5-2.4 6-5 6s-5-2.4-5-6c0-3 2-4.5 3-6.5.4 1.5 1 2.3 2 3 0-2.2-.3-4 0-6z"/></svg>';
function toast(h){css();let m=document.getElementById('dmToast');if(!m){m=document.createElement('div');m.id='dmToast';document.body.appendChild(m)}m.innerHTML=h;m.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>m.classList.remove('on'),2800)}
function confetti(){const c=document.createElement('canvas');c.id='dmCf';c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const g=c.getContext('2d'),C=['#d9bd80','#f3dfa8','#0f5c52','#2aa37a','#ff8a3d','#ffffff'],P=[];
 for(let i=0;i<150;i++)P.push({x:c.width/2+(Math.random()-.5)*80,y:c.height*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,r:Math.random()*6+3,c:C[i%C.length],a:Math.random()*6,va:(Math.random()-.5)*.3});
 let f=0;(function tick(){g.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.99;p.a+=p.va;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);g.restore()});if(++f<150)requestAnimationFrame(tick);else c.remove()})()}

const DAYS=['ح','ن','ث','ر','خ','ج','س'];
function weekHtml(s){const t=new Date(),st=new Date(t);st.setDate(t.getDate()-((t.getDay()+1)%7));let h='';
 for(let i=0;i<7;i++){const d=new Date(st);d.setDate(st.getDate()+i);const k=dk(d),on=(s.d[k]||[]).length>0,td=k===today(),fr=d.getDay()===5;
  h+='<span class="'+(on?'on ':'')+(td?'td ':'')+(fr&&!on?'fr':'')+'"><i>'+(on?'✓':fr?'☕':'')+'</i>'+DAYS[d.getDay()]+'</span>'}return h}
function greet(){const h=new Date().getHours(),n=first();return (h<12?'صباح الفل':h<17?'يومك سعيد':'مساء الخير')+(n?' يا '+n:'')+' '+(h<12?'☀️':h<17?'🌴':'🌙')}
const dateAr=()=>new Date().toLocaleDateString('ar-EG-u-nu-latn',{weekday:'long',day:'numeric',month:'long'});

let OV=null,VIEW='list';
function close(){if(OV){OV.remove();OV=null;document.removeEventListener('keydown',esc,true)}chip()}
const esc=e=>{if(e.key==='Escape'){e.stopPropagation();close()}};
function open(o){o=o||{};css();if(OV)OV.remove();VIEW=o.view||'list';OV=document.createElement('div');OV.id='dmOv';OV.setAttribute('data-noi18n','');OV.innerHTML='<div class="dmBox" role="dialog" aria-modal="true" aria-label="مهام النهارده"></div>';
 document.body.appendChild(OV);OV.addEventListener('click',e=>{if(e.target===OV)close()});document.addEventListener('keydown',esc,true);render();
 const s=load();s.shown=today();store(s)}
function render(){if(!OV)return;const s=load(),M=missions(s),dn=doneToday(s),n=streak(s),L=level(s.xp),fc=flame(n),box=OV.querySelector('.dmBox'),k=M.filter(m=>dn.includes(m.id)).length;
 const hd='<div class="dmHd" style="--fg2:'+fc[0]+'88"><div class="dmTp"><div><b>'+E(greet())+'</b><small>'+E(dateAr())+'</small></div><button type="button" class="dmX" aria-label="قفل">✕</button></div>'+
  '<div class="dmSt"><div class="dmFl'+(dn.length?' live':'')+'">'+FL(fc)+'</div><div style="flex:1;min-width:0"><div class="dmN">'+n+'<small>'+(n===1?'يوم':n===2?'يومين':n>=3&&n<=10?'أيام':'يوم')+' ورا بعض</small></div>'+
  '<div class="dmLv">'+L.ic+' مستوى '+L.nm+' • '+n0(L.xp)+' نقطة'+(L.next?' – فاضلك '+n0(L.next-L.xp)+' لـ'+L.nxNm:'')+'</div><div class="dmBar"><i style="width:'+L.pct+'%"></i></div></div></div>'+
  '<div class="dmWk">'+weekHtml(s)+'</div></div>';
 let bd;
 if(VIEW==='broker'){bd='<div class="dmBd dmSh"><h4>📣 رسالة النهارده للبروكرز</h4><textarea id="dmTx" dir="rtl">'+E(brokerText(s))+'</textarea>'+
   '<div class="dmBs"><button type="button" class="wa" id="dmWa">💬 ابعتها واتساب</button><button type="button" id="dmCp">📋 نسخ</button><button type="button" id="dmNx">🔁 صيغة تانية</button><button type="button" id="dmAv" style="grid-column:1/-1">🖼️ صورة المتاح بالأسعار</button></div>'+
   '<p>واتساب هيفتحلك تختار الجروب أو البروكر. تقدر تعدّل في الرسالة قبل ما تبعتها.</p></div><div class="dmFt"><button type="button" id="dmBk" style="background:#efe8d8;color:#14302b">↩ رجوع للمهام</button></div>'}
 else{const nt=notifState(s);
  bd='<div class="dmBd"><div class="dmPg"><span>خلصت '+k+' من '+M.length+'</span><div class="dmBar"><i style="width:'+Math.round(k/M.length*100)+'%"></i></div><span>'+(k===M.length?'🏆':'🎯')+'</span></div>'+
   M.map(m=>{const ok=dn.includes(m.id);return '<div class="dmM'+(ok?' ok':'')+'" data-m="'+m.id+'"><div class="dmIc">'+(ok?'✓':m.ic)+'</div><div class="dmC"><b>'+E(m.title)+'</b><span>'+E(m.sub)+'</span><em>'+(ok?'اتعملت ✓ +':'+')+m.xp+' نقطة</em></div>'+(m.id==='story'&&m.unit?'<img class="dmTh" id="dmTh" alt="">':'')+'<button type="button" class="dmGo" data-m="'+m.id+'">'+(ok?'تاني؟':E(m.cta))+'</button></div>'}).join('')+
   (k===M.length?'<div class="dmAll">🎉 عاش! خلصت مهام النهارده – شوفك بكرة 🔥</div>':'')+
   (nt?'<div class="dmNt'+(nt.ok?' ok':'')+'"><div><b>'+nt.t+'</b>'+nt.s+'</div>'+(nt.b?'<button type="button" id="dmNo">'+nt.b+'</button>':'')+'</div>':'')+
   '</div><div class="dmFt"><button type="button" id="dmCl">'+(k===M.length?'تمام 👌':k?'كمّل بعدين':'يلا نبدأ 💪')+'</button></div>'}
 box.innerHTML=hd+bd;const q=x=>box.querySelector(x);
 q('.dmX').onclick=close;
 if(VIEW==='broker'){
  q('#dmWa').onclick=()=>{const t=q('#dmTx').value;window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener');mark('broker')};
  q('#dmCp').onclick=e=>{const t=q('#dmTx').value,b=e.target,ok=()=>{b.textContent='✓ اتنسخت';setTimeout(()=>b.textContent='📋 نسخ',1500)};try{navigator.clipboard.writeText(t).then(ok,()=>{})}catch(x){}mark('broker')};
  q('#dmNx').onclick=()=>{const s2=load();s2.day.bv=(s2.day.bv||0)+1;store(s2);q('#dmTx').value=brokerText(s2)};
  q('#dmAv').onclick=()=>{close();try{avOpen()}catch(e){}};
  q('#dmBk').onclick=()=>{VIEW='list';render()};return}
 q('#dmCl').onclick=close;
 box.querySelectorAll('.dmGo').forEach(b=>b.onclick=()=>go(b.dataset.m));
 const no=q('#dmNo');if(no)no.onclick=enableNotif;
 const th=q('#dmTh');if(th){const m=M[0];thumb(m.unit,m.t).then(u=>{if(u&&th.isConnected)th.src=u})}}
const TH={};
function thumb(code,t){const k=code+'|'+t;if(!TH[k])TH[k]=(async()=>{try{const cv=await adPreview(code,t,'story');if(!cv)return null;const c=document.createElement('canvas');c.width=138;c.height=246;c.getContext('2d').drawImage(cv,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)}catch(e){return null}})();return TH[k]}

function go(id){const s=load(),M=missions(s),m=M.find(x=>x.id===id);if(!m)return;
 if(id==='story'){close();if(m.unit&&window.adQuick&&adQuick(m.unit,{t:m.t,size:'story'})){setTimeout(()=>toast('📱 الستوري جاهز – دوس <em>مشاركة</em> أو <em>تحميل</em>'),700)}else{try{invOpen()}catch(e){}}return}
 if(id==='broker'){if(!OV)open({view:'broker'});else{VIEW='broker';render()}return}
 if(id==='fu'){close();try{fuList()}catch(e){}}}
window.dmOpen=()=>open();
window.dmTick=()=>tick();
window.dmGo=id=>{if(id==='msg'){msgCard();return}if(id==='list'||!id)open();else go(id)};

/* ---------- تسجيل إنجاز المهام (من الأحداث اللي البرنامج بيسجلها أصلاً) ---------- */
let ORIG=null;
function mark(id){const s=load(),t=today();s.d[t]=s.d[t]||[];if(s.d[t].includes(id))return;s.d[t].push(id);const m=missions(s).find(x=>x.id===id),xp=m?m.xp:10;s.xp+=xp;
 const all=missions(s).every(x=>s.d[t].includes(x.id));if(all)s.xp+=15;store(s);const n=streak(s);
 try{ORIG&&ORIG.call(window,{event:'mission',clientTime:new Date().toISOString(),unit:'',system:id+' • 🔥'+n,client:'',note:all?'all':''})}catch(e){}
 toast('✅ '+E(m?m.title:'مهمة')+' <em>+'+xp+'</em>');chip();
 if(all){setTimeout(()=>{confetti();toast('🏆 خلصت مهام النهارده! <em>+15 بونص</em> 🔥 '+n)},900)}
 if(OV)render()}
function hook(){if(typeof window.sendLog!=='function'||window.sendLog.__dm)return;ORIG=window.sendLog;const w=function(x){try{const ev=x&&x.event,nt=String(x&&x.note||'');
  if(ev==='ad_image'&&/download|share/.test(nt))mark('story');
  else if(ev==='avail_image')mark('broker');
  else if(ev==='followup'){const s=load();if(s.fuMode&&s.fuMode.due&&s.fuMode.date===today()&&/تأجيل|حجز|مش مهتم|تعديل|جديدة/.test(nt))mark('fu')}}catch(e){}return ORIG.apply(this,arguments)};w.__dm=true;window.sendLog=w}

/* ---------- الشريحة في الصفحة ---------- */
function chip(){const s=load(),n=streak(s),dn=doneToday(s).length,tot=missions(s).length;document.querySelectorAll('.dmChip').forEach(b=>b.style.display=noMis()?'none':'');document.querySelectorAll('.dmChip').forEach(b=>{const x=b.querySelector('.dmS'),l=b.querySelector('.dmLeft');if(x)x.textContent=n;if(l)l.textContent=dn<tot?String(tot-dn):''})}

/* ---------- التذكيرات ---------- */
const SLOTS=[['story',11,'📱 ستوري النهارده جاهز','وحدة النهارده وتصميمها جاهزين – دوس وانزلها في ثانية'],['broker',14,'📣 وقت رسالة البروكرز','رسالة النهارده جاهزة – ابعتها لجروب البروكرز'],['fu',19,'🔔 متابعات النهارده','فيه عملاء مستنيين منك مكالمة أو رسالة']];
function notifState(s){if(!('Notification' in window))return{t:'🔔 التذكيرات',s:'المتصفح ده مش بيدعم التذكيرات – نزّل البرنامج كتطبيق على موبايلك.',ok:false};
 const p=Notification.permission;if(p==='granted'&&s.notif)return{t:'🔔 التذكيرات شغالة',s:'هفكرك الساعة 11 الصبح و2 الضهر و7 بالليل لو فيه مهمة لسه.',ok:true};
 if(p==='denied')return{t:'🔕 التذكيرات مقفولة',s:'افتحها من إعدادات المتصفح للموقع ده (الإشعارات).',ok:false};
 return{t:'🔔 فعّل التذكيرات',s:'هفكرك بمهام كل يوم في مواعيدها.',b:'فعّل'}}
async function enableNotif(){try{const p=await Notification.requestPermission();const s=load();if(p==='granted'){s.notif=true;store(s);show('🎉 التذكيرات اشتغلت','هفكرك بمهام النهارده في مواعيدها 🔥','list');periodic()}else{s.notif=false;store(s)}render()}catch(e){}}
async function show(title,body,m){try{const reg=navigator.serviceWorker&&await Promise.race([navigator.serviceWorker.getRegistration(),new Promise(r=>setTimeout(()=>r(null),1500))]);
  const o={body,icon:'media/icon-192.png',badge:'media/icon-192.png',tag:'pp-dm-'+m,lang:'ar',dir:'rtl',data:{m}};if(reg&&reg.showNotification){await reg.showNotification(title,o);return}
  const n=new Notification(title,o);n.onclick=()=>{try{window.focus()}catch(e){}window.dmGo(m);n.close()}}catch(e){}}
async function periodic(){try{const reg=await navigator.serviceWorker.ready;if(reg.periodicSync){const st=await navigator.permissions.query({name:'periodic-background-sync'});if(st.state==='granted')await reg.periodicSync.register('pp-dm',{minInterval:3*3600e3})}}catch(e){}}
function nudge(sl){css();let b=document.getElementById('dmNudge');if(b)b.remove();b=document.createElement('div');b.id='dmNudge';b.setAttribute('data-noi18n','');
 b.innerHTML='<span class="i">'+sl[2].split(' ')[0]+'</span><div>'+E(sl[2].replace(/^\S+\s/,''))+'<small>'+E(sl[3])+'</small></div><button type="button">يلا</button><button type="button" class="x" aria-label="بعدين">✕</button>';document.body.appendChild(b);
 b.querySelector('button').onclick=()=>{b.remove();window.dmGo(sl[0])};b.querySelector('.x').onclick=()=>b.remove();setTimeout(()=>{if(b.isConnected)b.remove()},25000)}
function busy(){return ['loginOv','welcome','lock','ryAsk','wnOv','pwaOv','offerOv','pmOv','avOv','rfOv','dshOv','invOv','viewOv','dmOv','acOv','ppSplash'].some(id=>{const e=document.getElementById(id);return e&&!e.classList.contains('hide')&&!e.hidden&&getComputedStyle(e).display!=='none'})||!!document.querySelector('.fuOv')||!!(document.getElementById('pwaBar')&&document.getElementById('pwaBar').classList.contains('on'))}
function tick(){const s=load(),h=new Date().getHours(),dn=doneToday(s);if(!ses()||noMis())return;
 for(const sl of SLOTS){const k=today()+':'+sl[0];if(h<sl[1]||h>=22||dn.includes(sl[0])||s.nt[k])continue;
  if(sl[0]==='fu'&&!fuDue())continue;
  if(document.visibilityState==='visible'){if(busy())continue;s.nt[k]=1;store(s);sent(sl[0]);nudge(sl)}
  else if(s.notif&&'Notification' in window&&Notification.permission==='granted'){s.nt[k]=1;store(s);sent(sl[0]);show(sl[2],sl[3],sl[0])}
  break}}
function sent(id){try{if(!('caches' in window))return;caches.open('pp-dm').then(async c=>{const r=await c.match('dm-sent');let S={};try{S=r?await r.json():{}}catch(e){}if(S.date!==today())S={date:today(),ids:[]};if(!S.ids.includes(id))S.ids.push(id);await c.put('dm-sent',new Response(JSON.stringify(S),{headers:{'Content-Type':'application/json'}}))}).catch(()=>{})}catch(e){}}
/* ---------- رسايل من الإدارة: messages.json في الموقع، موجهة لإيميلات معينة (متخزنة كـ hash مش الإيميل نفسه) ---------- */
let EH=null,MSGBUSY=false;
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function seenAll(){let a=[];try{a=JSON.parse(localStorage.getItem('pp-msg-seen')||'[]')}catch(e){}try{const c=await caches.open('pp-dm'),r=await c.match('msg-seen');if(r)a=a.concat(await r.json())}catch(e){}return a}
async function seenAdd(id){try{const a=JSON.parse(localStorage.getItem('pp-msg-seen')||'[]');a.push(id);localStorage.setItem('pp-msg-seen',JSON.stringify(a.slice(-100)))}catch(e){}
 try{const c=await caches.open('pp-dm'),r=await c.match('msg-seen');const a=r?await r.json():[];a.push(id);await c.put('msg-seen',new Response(JSON.stringify(a.slice(-100))))}catch(e){}}
async function msgCheck(){const s=ses();if(MSGBUSY||!s||!s.email||!/^https?:/.test(location.protocol)||!(window.crypto&&crypto.subtle))return;MSGBUSY=true;
 try{const r=await fetch('messages.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const j=await r.json(),L=Array.isArray(j)?j:(j.messages||[]);
  if(!EH){EH=await sha(email());swState(load())}const seen=await seenAll();
  for(const m of L){if(!m||!m.id||seen.includes(m.id))continue;if(m.to&&m.to!=='all'&&!(Array.isArray(m.to)&&m.to.includes(EH)))continue;if(m.until&&Date.now()>Date.parse(m.until))continue;
   await seenAdd(m.id);try{localStorage.setItem('pp-msg-last',JSON.stringify(m))}catch(e){}
   if('Notification' in window&&Notification.permission==='granted')show(m.title||'💌 رسالة ليك',m.body||'','msg');
   msgCard(m);break}}catch(e){}finally{MSGBUSY=false}}
function msgCard(m){if(!m){try{m=JSON.parse(localStorage.getItem('pp-msg-last')||'null')}catch(e){}}if(!m)return;css();let o=document.getElementById('dmMsg');if(o)o.remove();
 o=document.createElement('div');o.id='dmMsg';o.setAttribute('data-noi18n','');
 o.innerHTML='<div class="dmMb" role="dialog" aria-modal="true"><div class="dmMi">💌</div><small>'+E(m.from||'رسالة من الإدارة')+'</small><b>'+E(m.title||'رسالة ليك')+'</b><p>'+E(m.body||'').replace(/\n/g,'<br>')+'</p><button type="button">'+E(m.btn||'تمام ❤️')+'</button></div>';
 document.body.appendChild(o);const x=()=>o.remove();o.querySelector('button').onclick=x;o.addEventListener('click',e=>{if(e.target===o)x()});if(m.confetti!==false)setTimeout(confetti,250)}
/* حالة مختصرة للـService Worker (علشان يفكر حتى لو البرنامج في الخلفية) */
function swState(s){try{if(!('caches' in window))return;const st={date:today(),done:doneToday(s),notif:!!s.notif,fu:fuDue(),name:first(),streak:streak(s),eh:EH||''};caches.open('pp-dm').then(c=>c.put('dm-state',new Response(JSON.stringify(st),{headers:{'Content-Type':'application/json'}}))).catch(()=>{})}catch(e){}}

/* ---------- التشغيل ---------- */
let LAST=0;['pointerdown','keydown','input'].forEach(ev=>document.addEventListener(ev,()=>{LAST=Date.now()},true));
function soft(){const s=load(),dn=doneToday(s).length,n=streak(s);s.shown=today();store(s);nudge(['list',0,'🎯 مهام النهارده جاهزة',(missions(s).length-dn)+' مهام مستنياك'+(n?' • العداد 🔥'+n:'')+' – خلّصها وزوّد نقاطك'])}
function auto(){const s=load();chip();swState(s);if(noMis()||s.shown===today())return;let k=0;(function w(){if(++k>90)return;if(!ses()||busy()){setTimeout(w,4000);return}const s2=load();if(s2.shown===today())return;
 const c=document.getElementById('code'),working=Date.now()-LAST<8000||(c&&c.value.trim());if(working)soft();else open()})()}
function boot(){css();hook();chip();const m=new URLSearchParams(location.search).get('m');
 if(m){try{history.replaceState(null,'',location.pathname)}catch(e){}let k=0;(function w(){if(++k>40)return;if(!ses()||busy()){setTimeout(w,700);return}const s=load();s.shown=today();store(s);window.dmGo(m)})()}
 else setTimeout(auto,4500);
 setInterval(()=>{tick();chip()},60000);setTimeout(tick,20000);setTimeout(msgCheck,3500);setInterval(()=>{if(document.visibilityState==='visible'||Math.random()<.34)msgCheck()},60000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){chip();setTimeout(tick,3000);msgCheck()}});
 try{navigator.serviceWorker&&navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.dm)window.dmGo(e.data.dm)})}catch(e){}
 try{const s=load();if(s.notif&&Notification.permission==='granted')periodic()}catch(e){}}
if(document.readyState==='complete')boot();else window.addEventListener('load',boot);
})();

