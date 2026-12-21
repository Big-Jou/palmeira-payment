/* ===== PMB:fu – 🔔 متابعة العملاء (على جهاز المندوب + بتتسجل في لوحة المتابعة) ===== */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ST=[['hot','🔥 مهتم جدًا','#c0392b'],['wait','⏳ مستني رد','#8a6200'],['think','🤔 محتاج وقت','#2d6a8a'],['book','💰 هيحجز قريب','#0f5c52'],['done','✅ حجز','#1d7a43'],['no','❌ مش مهتم','#7b8a84']];
const stOf=k=>ST.find(s=>s[0]===k)||ST[1];
const key=()=>{let e='';try{e=(SES&&SES.email)||''}catch(x){}return 'pp-fu:'+(String(e).trim().toLowerCase()||'local')};
const load=()=>{try{return JSON.parse(localStorage.getItem(key())||'[]')}catch(e){return []}};
const store=a=>{try{localStorage.setItem(key(),JSON.stringify(a))}catch(e){}};
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dk(new Date()),plus=n=>{const d=new Date();d.setDate(d.getDate()+n);return dk(d)};
const dShow=s=>{if(!s)return '';const p=s.split('-');return +p[2]+'/'+ +p[1]+'/'+p[0]};
function rel(s){if(!s)return '';const a=new Date(s+'T00:00:00'),b=new Date(today()+'T00:00:00'),n=Math.round((a-b)/864e5);if(n===0)return 'النهارده';if(n===1)return 'بكرة';if(n===-1)return 'متأخرة من امبارح';if(n<0)return 'متأخرة '+(-n)+' يوم';if(n<7)return 'بعد '+n+' أيام';return dShow(s)}
const open_=x=>x.st!=='done'&&x.st!=='no'&&!x.closed;
const due=()=>load().filter(x=>open_(x)&&x.due&&x.due<=today());
function waNum(ph){let d=String(ph||'').replace(/[^\d]/g,'');if(!d)return '';if(d.startsWith('00'))d=d.slice(2);if(d.startsWith('0'))d='20'+d.slice(1);else if(d.length===10&&d[0]==='1')d='20'+d;return d.length>=11?d:''}
function log(x,note){try{sendLog&&sendLog({event:'followup',clientTime:new Date().toISOString(),unit:x.unit||'',system:note+' • '+stOf(x.st)[1].replace(/^\S+\s/,''),client:x.name||'',note:note+(x.due?' | متابعة '+x.due:''),approvals:'followup: '+note+(x.due?' due '+x.due:'')})}catch(e){}}
function toast(t){let m=document.getElementById('fuToast');if(!m){m=document.createElement('div');m.id='fuToast';document.body.appendChild(m)}m.textContent=t;m.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>m.className='',2600)}
function css(){if(document.getElementById('fuCss'))return;const s=document.createElement('style');s.id='fuCss';s.textContent=`
#fuToast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);opacity:0;z-index:10050;background:#0B3D35;color:#fff;border:1px solid #d9bd80;border-radius:99px;padding:10px 20px;font:700 14px 'Cairo',sans-serif;transition:.3s;pointer-events:none}#fuToast.on{opacity:1;transform:translateX(-50%)}
.fuOv{position:fixed;inset:0;z-index:9997;background:rgba(6,24,20,.55);display:flex;align-items:center;justify-content:center;padding:12px;font-family:'Cairo',Tahoma,sans-serif;color:#14302b}
.fuBox{background:#fffdf8;border-radius:18px;width:100%;max-width:520px;max-height:92vh;overflow:auto;box-shadow:0 30px 70px -20px rgba(0,0,0,.55);border:1px solid #d9bd80}
.fuBox.wide{max-width:760px}
.fuHd{background:linear-gradient(135deg,#0b3d35,#0f5c52);color:#fff;padding:14px 18px;display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:1}
.fuHd b{flex:1;font-size:17px}.fuHd button{border:0;border-radius:8px;padding:7px 12px;font:inherit;font-weight:700;cursor:pointer;background:#fff;color:#0b3d35}
.fuBd{padding:14px 18px}
.fuBd label.f{display:block;font-size:12.5px;font-weight:700;color:#4a5a55;margin-bottom:8px}
.fuBd label.f input,.fuBd label.f textarea{display:block;width:100%;box-sizing:border-box;margin-top:3px;border:1px solid #d8d0bf;border-radius:10px;padding:8px 10px;font:inherit;font-size:14.5px;font-weight:600;color:#14302b;background:#fff}
.fuBd label.f textarea{min-height:64px;resize:vertical}
.fuRow{display:flex;gap:10px}.fuRow>*{flex:1;min-width:0}
.fuCh{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}
.fuCh button{border:1px solid #cdd8d5;background:#fff;border-radius:99px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer;color:#14302b}
.fuCh button.on{background:#0f5c52;color:#fff;border-color:#0f5c52}
.fuFt{display:flex;gap:8px;justify-content:flex-start;padding:4px 18px 16px;flex-wrap:wrap}
.fuFt .btn{padding:9px 18px}
.fuTabs{display:flex;gap:6px;padding:10px 18px 0;flex-wrap:wrap}
.fuTabs button{border:0;background:#efe8d8;border-radius:99px;padding:7px 14px;font:inherit;font-weight:700;font-size:13px;cursor:pointer;color:#14302b}
.fuTabs button.on{background:#0f5c52;color:#fff}
.fuIt{border:1px solid #e8dfcb;border-radius:14px;padding:10px 12px;margin-bottom:10px;background:#fff}
.fuIt.late{border-color:#e9b44c;background:#fffaf0}
.fuIt .t{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.fuIt .t b{font-size:15.5px}
.fuIt .st{font-size:12px;font-weight:800;border-radius:99px;padding:2px 9px;color:#fff}
.fuIt .dt{font-size:12.5px;font-weight:700;color:#8a6200;margin-inline-start:auto}
.fuIt .dt.late{color:#c0392b}
.fuIt .m{font-size:13px;color:#56655f;margin-top:4px;line-height:1.7}
.fuIt .m .u{direction:ltr;unicode-bidi:isolate;font-weight:700;color:#0f5c52}
.fuIt .a{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.fuIt .a button,.fuIt .a a{border:1px solid #d8d0bf;background:#fff;border-radius:9px;padding:5px 10px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;color:#14302b;text-decoration:none}
.fuIt .a .wa{background:#25D366;color:#fff;border-color:#25D366}
.fuIt .a .ok{background:#0f5c52;color:#fff;border-color:#0f5c52}
.fuEmp{text-align:center;color:#7b8a84;padding:26px 8px;font-weight:600}
#fuNag{position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);left:50%;transform:translateX(-50%);z-index:9990;display:flex;align-items:center;gap:10px;background:#fff8e1;color:#5c430c;border:1px solid #e3c77e;border-radius:14px;padding:8px 10px 8px 14px;font:700 14px 'Cairo',sans-serif;box-shadow:0 14px 30px -12px rgba(0,0,0,.35);width:min(460px,calc(100vw - 20px));box-sizing:border-box;animation:pop .45s both}
#fuNag span{flex:1}#fuNag button{border:0;border-radius:9px;padding:7px 12px;font:inherit;font-weight:800;cursor:pointer;background:#0f5c52;color:#fff}#fuNag .x{background:transparent;color:#8a978f;font-size:17px;padding:4px 6px}
.fuBadge{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;border-radius:99px;background:#c0392b;color:#fff;font-size:12px;font-weight:800;padding:0 6px;margin-inline-start:6px}
@media print{.fuOv,#fuNag,#fuToast{display:none!important}}`;document.head.appendChild(s)}
function badge(){const n=due().length;if(n)css();document.querySelectorAll('.fuCount').forEach(e=>{e.textContent=n?String(n):'';e.className='fuCount'+(n?' fuBadge':'')})}
window.fuBadge=badge;

/* إضافة / تعديل متابعة */
function edit(x,after){css();const isNew=!x;x=x||{};if(isNew){let name='',unit='',sys='',net='';try{name=(document.getElementById('name')||{}).value||'';const I=unitInfo&&unitInfo();unit=I&&I.u?I.u.code:'';const P=window.PLAN_X;if(P&&P.I&&P.I.u&&P.I.u.code===unit){sys=P.S&&P.S.t||'';net=P.netShow!=null?P.netShow:P.net}}catch(e){}
  x={id:'f'+Date.now().toString(36),name:name.trim(),phone:'',unit,sys,net,st:'wait',due:plus(1),note:'',created:new Date().toISOString()}}
 const o=document.createElement('div');o.className='fuOv';o.setAttribute('data-noi18n','');o.setAttribute('dir','rtl');
 const dues=[[0,'النهارده'],[1,'بكرة'],[3,'بعد 3 أيام'],[7,'بعد أسبوع'],[14,'بعد أسبوعين']];
 o.innerHTML='<div class="fuBox" role="dialog" aria-modal="true"><div class="fuHd"><b>🔔 '+(isNew?'متابعة عميل':'تعديل المتابعة')+'</b><button type="button" class="x">✕</button></div><div class="fuBd">'+
  '<div class="fuRow"><label class="f">اسم العميل<input id="fuN" value="'+E(x.name)+'"></label><label class="f">موبايل العميل<input id="fuP" type="tel" dir="ltr" style="text-align:right" placeholder="01xxxxxxxxx" value="'+E(x.phone)+'"></label></div>'+
  '<label class="f">الوحدة<input id="fuU" list="units" dir="ltr" style="text-align:right" value="'+E(x.unit)+'"></label>'+
  '<div style="font-size:12.5px;font-weight:700;color:#4a5a55">حالة العميل</div><div class="fuCh" id="fuSt">'+ST.map(s=>'<button type="button" data-v="'+s[0]+'"'+(x.st===s[0]?' class="on"':'')+'>'+s[1]+'</button>').join('')+'</div>'+
  '<div style="font-size:12.5px;font-weight:700;color:#4a5a55">أتابع معاه إمتى؟</div><div class="fuCh" id="fuDu">'+dues.map(d=>'<button type="button" data-v="'+plus(d[0])+'"'+(x.due===plus(d[0])?' class="on"':'')+'>'+d[1]+'</button>').join('')+'</div>'+
  '<label class="f">أو اختار تاريخ<input id="fuD" type="date" value="'+E(x.due)+'"></label>'+
  '<label class="f">ملاحظة (اتكلمنا في إيه / مستني إيه)<textarea id="fuT">'+E(x.note)+'</textarea></label>'+
  (x.sys||x.net?'<div style="font-size:12.5px;color:#6a7a75">البيمنت: '+E(x.sys)+(x.net?' • '+Number(x.net).toLocaleString('en-US')+' جنيه':'')+'</div>':'')+
  '</div><div class="fuFt"><button type="button" class="btn" id="fuSave">حفظ المتابعة</button>'+(isNew?'':'<button type="button" class="btn ghost" id="fuDel" style="color:#b02a2a">حذف</button>')+'</div></div>';
 document.body.appendChild(o);const q=s=>o.querySelector(s),close=()=>{o.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 q('.x').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});
 q('#fuSt').onclick=e=>{const b=e.target.closest('button');if(!b)return;x.st=b.dataset.v;q('#fuSt').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===b))};
 q('#fuDu').onclick=e=>{const b=e.target.closest('button');if(!b)return;q('#fuD').value=b.dataset.v;q('#fuDu').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===b))};
 q('#fuD').oninput=()=>q('#fuDu').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y.dataset.v===q('#fuD').value));
 q('#fuSave').onclick=()=>{x.name=q('#fuN').value.trim();x.phone=q('#fuP').value.trim();x.unit=q('#fuU').value.trim().toUpperCase();x.due=q('#fuD').value;x.note=q('#fuT').value.trim();x.updated=new Date().toISOString();
  if(!x.name&&!x.phone){q('#fuN').focus();q('#fuN').style.borderColor='#c0392b';return}
  const a=load(),i=a.findIndex(y=>y.id===x.id);if(i>=0)a[i]=x;else a.unshift(x);store(a);log(x,isNew?'جديدة':'تعديل');badge();close();toast(isNew?'✅ اتسجلت المتابعة – هفكرك '+rel(x.due):'✅ اتحفظ');if(after)after()};
 if(q('#fuDel'))q('#fuDel').onclick=()=>{const bk=load(),bi=bk.findIndex(y=>y.id===x.id);store(bk.filter(y=>y.id!==x.id));badge();close();if(window.gdUndo)gdUndo('🗑️ اتحذفت متابعة '+(x.name||x.phone||''),()=>{const a=load();if(!a.some(y=>y.id===x.id)){a.splice(Math.max(0,bi),0,bk[bi]);store(a)}badge();if(after)after()});else toast('اتحذفت');if(after)after()};
 setTimeout(()=>{const n=q(x.name?'#fuP':'#fuN');if(n&&window.innerWidth>700)n.focus()},120)}
window.fuAdd=()=>edit(null);

/* قايمة متابعاتي */
let TAB='due';
function list(){css();let o=document.querySelector('.fuOv.lst');if(o)o.remove();o=document.createElement('div');o.className='fuOv lst';o.setAttribute('data-noi18n','');o.setAttribute('dir','rtl');
 o.innerHTML='<div class="fuBox wide" role="dialog" aria-modal="true"><div class="fuHd"><b>📋 متابعاتي</b><button type="button" class="add">＋ متابعة جديدة</button><button type="button" class="x">✕</button></div><div class="fuTabs"></div><div class="fuBd" id="fuL"></div></div>';
 document.body.appendChild(o);const q=s=>o.querySelector(s),close=()=>{o.remove();document.removeEventListener('keydown',esc);badge()},esc=e=>{if(e.key==='Escape'&&document.querySelectorAll('.fuOv').length<=1)close()};document.addEventListener('keydown',esc);
 q('.x').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});q('.add').onclick=()=>edit(null,draw);
 function draw(){const a=load(),t=today(),G={due:a.filter(x=>open_(x)&&x.due&&x.due<=t),next:a.filter(x=>open_(x)&&(!x.due||x.due>t)),closed:a.filter(x=>!open_(x))};
  G.due.sort((x,y)=>x.due.localeCompare(y.due));G.next.sort((x,y)=>(x.due||'9').localeCompare(y.due||'9'));G.closed.sort((x,y)=>(y.updated||'').localeCompare(x.updated||''));
  q('.fuTabs').innerHTML=[['due','🔔 النهارده والمتأخر'],['next','📅 الجاية'],['closed','📁 اتقفلت']].map(k=>'<button type="button" data-t="'+k[0]+'"'+(TAB===k[0]?' class="on"':'')+'>'+k[1]+' ('+G[k[0]].length+')</button>').join('');
  q('.fuTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;TAB=b.dataset.t;draw()};
  const L=G[TAB];q('#fuL').innerHTML=L.length?L.map(x=>{const s=stOf(x.st),late=x.due&&x.due<t&&open_(x),wa=waNum(x.phone),msg='أهلاً أستاذ '+(x.name||'')+'، معاك من Palmeira Residence'+(x.unit?' بخصوص الوحدة '+x.unit:'')+'، حبيت أطمن على حضرتك وأشوف لو محتاج أي تفاصيل 🌴';
   return '<div class="fuIt'+(late?' late':'')+'" data-id="'+x.id+'"><div class="t"><b>'+E(x.name||'عميل')+'</b><span class="st" style="background:'+s[2]+'">'+s[1]+'</span>'+(open_(x)&&x.due?'<span class="dt'+(late?' late':'')+'">'+rel(x.due)+'</span>':'')+'</div>'+
    '<div class="m">'+(x.unit?'الوحدة <span class="u">'+E(x.unit)+'</span>':'')+(x.sys?' • '+E(x.sys):'')+(x.phone?' • <span class="u">'+E(x.phone)+'</span>':'')+(x.note?'<br>📝 '+E(x.note):'')+'</div>'+
    '<div class="a">'+(x.phone?'<a href="tel:'+E(x.phone.replace(/[^\d+]/g,''))+'">📞 اتصال</a>':'')+(wa?'<a class="wa" target="_blank" rel="noopener" href="https://wa.me/'+wa+'?text='+encodeURIComponent(msg)+'">💬 واتساب</a>':'')+
     (open_(x)?'<button type="button" data-a="p1">⏰ بكرة</button><button type="button" data-a="p3">⏰ 3 أيام</button><button type="button" data-a="p7">⏰ أسبوع</button><button type="button" class="ok" data-a="book">💰 حجز</button><button type="button" data-a="no">❌ مش مهتم</button>':'<button type="button" data-a="reopen">↩ رجّعها</button>')+
     '<button type="button" data-a="edit">✏️ تعديل</button></div></div>'}).join(''):'<div class="fuEmp">'+(TAB==='due'?'مفيش متابعات النهارده 👌':TAB==='next'?'مفيش متابعات جاية':'مفيش')+'</div>'}
 q('#fuL').onclick=e=>{const b=e.target.closest('button[data-a]');if(!b)return;const id=b.closest('.fuIt').dataset.id,a=load(),x=a.find(y=>y.id===id);if(!x)return;const act=b.dataset.a;
  if(act==='edit'){edit(x,draw);return}
  if(/^p\d/.test(act)){x.due=plus(+act.slice(1));log(x,'تأجيل');toast('⏰ اتأجلت لـ '+rel(x.due))}
  else if(act==='book'){x.st='done';x.closed=true;log(x,'حجز');toast('🎉 مبروك الحجز')}
  else if(act==='no'){x.st='no';x.closed=true;log(x,'مش مهتم');toast('اتقفلت')}
  else if(act==='reopen'){x.closed=false;if(x.st==='done'||x.st==='no')x.st='wait';x.due=plus(1);log(x,'رجعت')}
  x.updated=new Date().toISOString();store(a);badge();draw()};
 draw()}
window.fuList=list;

/* تنبيه أول ما البرنامج يفتح لو فيه متابعات النهارده */
function nag(){const n=due().length;badge();if(!n||window.DM_ON)return;try{if(localStorage.getItem('pp-fu-nag')===today()+':'+n)return}catch(e){}
 const busy=()=>['loginOv','welcome','lock','ryAsk','wnOv','pwaOv','offerOv','pmOv','avOv','rfOv','dshOv','invOv','viewOv'].some(id=>{const e=document.getElementById(id);return e&&!e.classList.contains('hide')&&!e.hidden&&getComputedStyle(e).display!=='none'})||document.getElementById('pwaBar')&&document.getElementById('pwaBar').classList.contains('on');
 let k=0;(function w(){if(++k>120)return;if(busy()){setTimeout(w,5000);return}css();if(document.getElementById('fuNag'))return;const b=document.createElement('div');b.id='fuNag';b.setAttribute('dir','rtl');b.setAttribute('data-noi18n','');
  b.innerHTML='<span>🔔 عندك '+(n===1?'متابعة واحدة':n===2?'متابعتين':n+' متابعات')+' النهارده</span><button type="button">افتح</button><button type="button" class="x" aria-label="إغلاق">✕</button>';document.body.appendChild(b);
  const off=()=>{b.remove();try{localStorage.setItem('pp-fu-nag',today()+':'+n)}catch(e){}};b.querySelector('button').onclick=()=>{off();TAB='due';list()};b.querySelector('.x').onclick=off;setTimeout(()=>{if(b.isConnected)b.remove()},20000)})()}
window.addEventListener('load',()=>setTimeout(nag,6000));
setInterval(badge,60000);
})();

