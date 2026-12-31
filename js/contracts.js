/* ===== العقود المعتمدة + العروض (الأونر بس) ===== */
(function(){
var CAP=null,CTRS=null,CLOAD=null,OFFS={},SENT={};
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function msg(t){var m=$('xlMsg');if(!m)return;m.textContent=t;m.classList.add('on');clearTimeout(msg.t);msg.t=setTimeout(function(){m.classList.remove('on')},4200)}
function ready(){try{return typeof apiUrl==='function'&&!!apiUrl()&&sesOk()}catch(e){return false}}
function own(){try{return isOwner()}catch(e){return false}}
function api(b){return apiCall(Object.assign({token:SES.token},b))}
async function cap(){if(CAP!==null)return CAP;if(!ready())return false;try{var r=await apiCall({action:'ping',ctr:1});CAP=!!(r&&r.ctr)}catch(e){return false}return CAP}
function money(n){n=+n;if(!isFinite(n)||n===''||n===null)return '';try{return fmt(n)}catch(e){return String(n)}}
function dt(t){var d=new Date(t);if(isNaN(d))return '';return ('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear()}
/* حالة البيمنت الحالية بالكامل (علشان يتفتح تاني بالظبط) */
function curState(){var v={};RECF.forEach(function(id){v[id]=fv(id)});var I=null;try{I=unitInfo()}catch(e){}var code=I&&I.u0?I.u0.code:String($('code').value||'').trim().toUpperCase();
 return{t:Date.now(),unit:code,sel:sel,name:($('name').value||'').trim(),au:AU.on,nx:NX,sk1:SKIP1,ft:firstTouched,sp:!!(SP.ok&&SP.on),bd:bdOn()?{amt:BD.amt,freq:BD.freq,kind:BD.kind,pf:BD.pf,pdp:BD.pdp,pq:BD.pq}:null,ct:!!CT.on,v:v,ovr:(code&&OVR[code])?OVR[code]:null,cu:(sel==='cu'&&window.CU)?JSON.parse(JSON.stringify(window.CU)):null}}
function applyState(x){recBusy=true;try{
 setUnitMode(x.au?'adm':'res');recFill(x.v);if(x.cu)try{window.CU=x.cu;window.cuDraw&&setTimeout(cuDraw,0)}catch(e){}
 if((x.sp||x.bd)&&!SP.ok){var v=$('spOn').checked;spUnlock();$('spOn').checked=v}
 if(x.bd&&(x.bd.kind!=='p'||polAllowed())){BD.on=true;BD.amt=x.bd.amt;BD.freq=x.bd.freq;BD.kind=x.bd.kind||'c';BD.pf=x.bd.pf||'';BD.pdp=x.bd.pdp===undefined?null:x.bd.pdp;BD.pq=+x.bd.pq||0}else BD.on=false;
 if(!x.au)syncSel();NX=x.nx||0;SKIP1=!!x.sk1;$('nxSel').value=NX;firstTouched=!!x.ft;unlocked=null;
 try{for(var k in OVR)delete OVR[k]}catch(e){}if(x.ovr&&x.unit)OVR[x.unit]=x.ovr;
 if(x.ct&&!CT.on&&CT.ok){CT.on=true;try{ctLabel()}catch(e){}}
 window.BDNOASK=true;try{if(x.sel&&SYS[x.sel])pick(x.sel);else{sel=null;render()}}finally{window.BDNOASK=false}
}finally{setTimeout(function(){recBusy=false},400)}}
window.applyState=applyState;window.curState=curState;
/* نسخة متجمدة من ورقة البيمنت زي ما اتطبعت */
function frozenPaper(){var ps=[].slice.call(document.querySelectorAll('#planBody .paper'));return ps.map(function(p){var c=p.cloneNode(true);
 [].forEach.call(c.querySelectorAll('.noprint,script,style,button,input'),function(x){x.remove()});
 [].forEach.call(c.querySelectorAll('img'),function(im,i){im.removeAttribute('src');im.setAttribute('data-lg',String(i))});
 c.classList.remove('fxp');c.classList.remove('printing');c.removeAttribute('style');[].forEach.call(c.querySelectorAll('tr[style]'),function(tr){tr.removeAttribute('style')});return c.outerHTML}).join('')}
function paperNode(html){var d=document.createElement('div');d.innerHTML=html;[].forEach.call(d.querySelectorAll('img[data-lg]'),function(im){try{im.src=im.getAttribute('data-lg')==='0'?LOGO_PAL:LOGO_MO}catch(e){}});return d}
/* طابور محلي لو السيرفر لسه متحدّثش */
function qGet(){try{return JSON.parse(localStorage.getItem('pp-ctr-q')||'[]')}catch(e){return[]}}
function qSet(a){try{localStorage.setItem('pp-ctr-q',JSON.stringify(a.slice(-40)))}catch(e){msg('مساحة الجهاز مش كفاية لحفظ العقد')}}
async function qFlush(){if(!own()||!(await cap()))return;var q=qGet();while(q.length){try{var r=await api(q[0]);if(r&&r.ok){q.shift();qSet(q)}else break}catch(e){break}}if(!qGet().length)CTRS=null}
/* قايمة العقود المعتمدة */
async function ctrLoad(force){if(!own())return {};if(CTRS&&!force)return CTRS;if(CLOAD&&!force)return CLOAD;
 CLOAD=(async function(){var m={};try{if(await cap()){var r=await api({action:'ctrList'});if(r&&r.ok){r.rows.forEach(function(x){if(x.status==='معتمد'){var u=String(x.unit).toUpperCase();if(!m[u]||m[u].t<x.t)m[u]=x}});CTRS=m;try{localStorage.setItem('pp-ctr-c',JSON.stringify(m))}catch(e){}}}}catch(e){}
  if(!CTRS){try{CTRS=JSON.parse(localStorage.getItem('pp-ctr-c')||'{}')}catch(e){CTRS={}}}
  qGet().forEach(function(it){if(it.action==='ctrSave'&&it.sum){var u=String(it.sum.unit).toUpperCase();CTRS[u]={id:'local',t:new Date().toISOString(),unit:u,client:it.sum.client,system:it.sum.system,net:it.sum.net,dp:it.sum.dp,firstInst:it.sum.firstInst,status:'معتمد',local:it.data}}});
  CLOAD=null;return CTRS})();return CLOAD}
window.ctrUnits=function(){return CTRS||{}};
/* ✅ اعتمد كعقد */
window.ctrApprove=async function(){if(!own())return;var s=null;try{s=planSnapshot()}catch(e){}if(!s){msg('اختار الوحدة والنظام الأول');return}
 var sum=s.payload;if(!sum.client){msg('اكتب اسم العميل الأول');try{$('name').focus()}catch(e){}return}
 var m=await ctrLoad(),old=m[String(sum.unit).toUpperCase()];
 var o=document.createElement('div');o.id='ctQ';o.innerHTML='<div class="ctQb" role="dialog" aria-modal="true"><h3>✅ اعتماد البيمنت كعقد</h3>'+
  '<div class="ctL"><span>الوحدة</span><b dir="ltr">'+esc(sum.unit)+'</b></div><div class="ctL"><span>العميل</span><b>'+esc(sum.client)+'</b></div><div class="ctL"><span>النظام</span><b>'+esc(sum.system)+'</b></div>'+
  '<div class="ctL"><span>الإجمالي بعد الخصم</span><b>'+money(sum.net)+'</b></div><div class="ctL"><span>المقدم</span><b>'+money(sum.dp)+'</b></div><div class="ctL"><span>أول قسط</span><b>'+money(sum.firstInst)+'</b></div><div class="ctL"><span>تاريخ التعاقد</span><b>'+esc(sum.contract)+'</b></div>'+
  (old?'<div class="ctW">⚠️ الوحدة دي عليها عقد معتمد قبل كده باسم <b>'+esc(old.client)+'</b> ('+esc(old.system)+') – الجديد هيحل محله وهيتسجل إن القديم اتغير (ملحق).</div>':'')+
  '<div class="ctN">البيمنت هيتسجل على الوحدة زي ما هو دلوقتي بالظبط (الأقساط والتواريخ والمبالغ) ومش هيتغير بعد كده حتى لو الأنظمة اتغيرت. والـ Sold بتعمله انت من الشيت بتاعك.</div>'+
  '<div class="ctA"><button type="button" class="recB" data-x="1">إلغاء</button><button type="button" class="btn" data-ok="1">✅ اعتمد</button></div></div>';
 document.body.appendChild(o);o.addEventListener('click',function(e){if(e.target===o)o.remove()});o.querySelector('[data-x]').onclick=function(){o.remove()};
 o.querySelector('[data-ok]').onclick=async function(){var b=this;b.disabled=true;b.textContent='جاري الحفظ…';
  var item={action:'ctrSave',sum:sum,rep:(SES&&(SES.name||SES.email))||'',data:JSON.stringify({v:1,sum:sum,st:curState(),paper:frozenPaper()})};
  var ok=false,srv=false;try{if(await cap()){srv=true;var r=await api(item);ok=!!(r&&r.ok);if(!ok&&r&&r.error==='auth'){o.remove();msg('لازم تسجل دخول تاني');try{sessionExpired()}catch(e){}return}}}catch(e){}
  if(!ok){var q=qGet();q.push(item);qSet(q)}
  try{var nm0=typeof buyerName==='function'?buyerName(sum.unit):'';if(typeof buyerSave==='function'&&!(old&&old.client===sum.client)&&nm0!==sum.client)buyerSave(sum.unit,sum.client,'')}catch(e){}
  CTRS=null;await ctrLoad(true);o.remove();try{snd('ok')}catch(e){}
  msg(ok?'✅ اتسجل العقد على الوحدة '+sum.unit:srv?'⚠️ اتحفظ على الجهاز – هيتبعت للسيرفر أول ما النت يرجع':'⚠️ اتحفظ على الجهاز ده – محتاج تضيف كود العقود في شيت جوجل علشان يتسجل أونلاين');
  try{ctBar()}catch(e){}};}
/* عرض/طباعة/إكسل للعقد المتجمد */
async function ctrData(c){if(c.local)return JSON.parse(c.local);var r=await api({action:'ctrGet',id:c.id});if(!r||!r.ok)throw new Error('get');return JSON.parse(r.data)}
function viewPaper(html,title){var o=document.createElement('div');o.id='ctV';o.innerHTML='<div class="ctVb"><div class="ctVh"><b>'+esc(title)+'</b><span><button type="button" class="btn" data-p="1">🖨️ طباعة / PDF</button><button type="button" class="btn" data-x2="1">⬇ Excel</button><button type="button" class="btn ghost" data-c="1">✕</button></span></div><div class="ctVp"></div></div>';
 o.querySelector('.ctVp').appendChild(paperNode(html));document.body.appendChild(o);o.addEventListener('click',function(e){if(e.target===o)o.remove()});o.querySelector('[data-c]').onclick=function(){o.remove()};
 o.querySelector('[data-x2]').onclick=function(){var go=function(){xlFrom(o.querySelectorAll('.ctVp .paper'),title)};window.xlGuard?xlGuard(go,'إكسل '+title):go()};
 o.querySelector('[data-p]').onclick=function(){var w=window.open('','_blank');if(!w){msg('اسمح بفتح النوافذ علشان الطباعة');return}var css=[].map.call(document.querySelectorAll('style'),function(s){return s.textContent}).join('\n');
  var n=paperNode(html);[].forEach.call(n.querySelectorAll('.paper'),function(p){p.classList.add('printing')});
  w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>'+css+'</style><style>html,body{background:#fff!important;margin:0;padding:0}body::before,body::after{display:none!important}@page{size:A4;margin:8mm}.paper{margin:0 auto!important;box-shadow:none!important;border:0!important}</style></head><body>'+n.innerHTML+'<script>setTimeout(function(){print()},400)<\/script></body></html>');w.document.close()}}
function xlFrom(pages,title){try{pages=[].slice.call(pages);var add=pages.filter(function(p){return !p.classList.contains('printing')});add.forEach(function(p){p.classList.add('printing')});var X;try{X=xlPaperBuild(pages)}finally{add.forEach(function(p){p.classList.remove('printing')})}
 var a=document.createElement('a');a.href=URL.createObjectURL(xlZip(X));a.download=String(title||'Palmeira').replace(/[\\\/:*?"<>|]+/g,'').replace(/\s+/g,'_')+'.xlsx';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);msg('✅ اتحمّل ملف Excel')}catch(e){try{console.error(e)}catch(x){}msg('حصلت مشكلة في تحميل Excel')}}
/* العروض: كل بيمنت بيتطبع أو يتحمل بيتسجل كعرض (من غير ما المندوب يشوف أي حاجة جديدة) */
window.offSaveNow=async function(){try{if(!ready())return;var s=planSnapshot();if(!s||SENT[s.sig])return;if(!(await cap()))return;SENT[s.sig]=1;
 var r=await api({action:'offSave',sum:s.payload,rep:(SES&&(SES.name||SES.email))||'',data:JSON.stringify({v:1,sum:s.payload,st:curState()})});if(!r||!r.ok)delete SENT[s.sig]}catch(e){}};
if(typeof logPrint==='function'){var _lp=logPrint;logPrint=function(){var r=_lp.apply(this,arguments);try{offSaveNow()}catch(e){}return r}}
/* صندوق العقد والعروض جوه تفاصيل الوحدة */
function ctBoxHTML(code,u,c,srv){var h='<div class="ctH">📑 العقد والعروض</div>';
 if(c){h+='<div class="ctOk">✅ عقد معتمد: <b>'+esc(c.client)+'</b> • '+esc(c.system)+(c.t?' • '+dt(c.t):'')+'</div><div class="ctBt"><button type="button" data-cv="1">📄 فتح العقد</button><button type="button" data-cx="1">⬇ Excel</button><button type="button" data-co="1">↩ افتحه في البرنامج</button><button type="button" data-cc="1" class="rd">✕ إلغاء الاعتماد</button></div>';
  if(u&&u.st!=='Sold')h+='<div class="dn err">⚠️ الوحدة دي عليها عقد معتمد ولسه مش Sold في الشيت – غيّرها لـ Sold من شيتك.</div>'}
 else h+='<div class="ctNo">مفيش عقد معتمد على الوحدة دي. افتح عرض من تحت أو اعمل بيمنت واضغط «✅ اعتمد كعقد».</div>';
 if(srv===false)h+='<div class="dn">⚠️ علشان العقود والعروض تتسجل أونلاين ومن أي جهاز، لازم تضيف كود العقود في شيت جوجل مرة واحدة.</div>';
 else h+='<div class="ctOf"><div class="ctOt">العروض اللي اتعملت على الوحدة دي</div><div class="ctOl" id="ctOl"><small>جاري التحميل…</small></div></div>';
 return h}
async function ctBox(code){if(!own())return;var d=$('invDet')&&$('invDet').querySelector('.invDI');if(!d)return;var old=d.querySelector('.ctBox');if(old)old.remove();
 var w=document.createElement('div');w.className='ctBox';w.innerHTML='<div class="ctH">📑 العقد والعروض</div><small>جاري التحميل…</small>';d.insertBefore(w,d.querySelector('.db'));
 var srv=await cap(),m=await ctrLoad(),c=m[code],u=BY[code];if(!w.isConnected)return;w.innerHTML=ctBoxHTML(code,u,c,srv);
 if(c){var title='Palmeira_'+code+'_'+(c.client||'');
  w.querySelector('[data-cv]').onclick=async function(){try{var D=await ctrData(c);viewPaper(D.paper,'عقد '+code+' – '+(c.client||''))}catch(e){msg('تعذّر تحميل العقد')}};
  w.querySelector('[data-cx]').onclick=function(){var go=async function(){try{var D=await ctrData(c),n=paperNode(D.paper);n.style.cssText='position:absolute;left:-12000px;top:0;width:820px';document.body.appendChild(n);try{xlFrom(n.querySelectorAll('.paper'),title)}finally{n.remove()}}catch(e){msg('تعذّر تحميل العقد')}};window.xlGuard?xlGuard(go,'إكسل عقد '+title):go()};
  w.querySelector('[data-co]').onclick=async function(){try{var D=await ctrData(c);invClose();applyState(D.st);setTimeout(function(){try{$('plan').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}},300);msg('اتفتح البيمنت بتاع العقد – لو عدّلت فيه واعتمدته تاني هيتسجل كملحق')}catch(e){msg('تعذّر تحميل العقد')}};
  w.querySelector('[data-cc]').onclick=async function(){var b=this;if(!b.dataset.arm){b.dataset.arm=1;b.textContent='⚠️ متأكد؟ اضغط تاني';setTimeout(function(){if(b.isConnected){delete b.dataset.arm;b.textContent='✕ إلغاء الاعتماد'}},3500);return}
   try{if(c.id==='local'){qSet(qGet().filter(function(it){return !(it.action==='ctrSave'&&String(it.sum.unit).toUpperCase()===code)}))}else{var r=await api({action:'ctrCancel',id:c.id});if(!r||!r.ok)throw 0}CTRS=null;await ctrLoad(true);msg('اتلغى اعتماد العقد');ctBox(code);try{ctBar()}catch(e){}}catch(e){msg('تعذّر إلغاء الاعتماد')}}}
 if(srv){var L=w.querySelector('#ctOl');try{var r=await api({action:'offList',unit:code});if(!L.isConnected)return;var rows=(r&&r.ok&&r.rows)||[];rows.sort(function(a,b){return a.t<b.t?1:-1});
  L.innerHTML=rows.length?rows.slice(0,30).map(function(x,i){return '<div class="ctOr"><div><b>'+esc(x.client||'بدون اسم')+'</b><small>'+dt(x.t)+' • '+esc(x.system)+(x.dp!==''&&x.dp!=null?' • مقدم '+money(x.dp):'')+(x.firstInst?' • أول قسط '+money(x.firstInst):'')+' • '+esc(x.by||'')+'</small></div><button type="button" data-i="'+i+'">↩ افتح</button></div>'}).join(''):'<small>لسه مفيش عروض متسجلة على الوحدة دي (العروض بتتسجل لما البيمنت يتطبع أو يتحمل PDF/Excel).</small>';
  [].forEach.call(L.querySelectorAll('[data-i]'),function(b){b.onclick=async function(){var x=rows[+b.dataset.i];try{var g=await api({action:'offGet',id:x.id});if(!g||!g.ok)throw 0;var D=JSON.parse(g.data);invClose();applyState(D.st);setTimeout(function(){try{$('plan').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}},300);msg('اتفتح العرض – راجعه واضغط «✅ اعتمد كعقد» لو العميل اشترى')}catch(e){msg('تعذّر فتح العرض')}}})}catch(e){if(L.isConnected)L.innerHTML='<small>تعذّر تحميل العروض</small>'}}}
if(typeof invDet==='function'){var _idc=invDet;invDet=function(code){_idc.apply(this,arguments);try{ctBox(code)}catch(e){}}}
/* شريط في شيت المتاح: وحدات عليها عقد ولسه مش Sold */
function ctBar(){var box=$('invBox');if(!box)return;var el=$('invCtBar');if(!own()||!CTRS){if(el)el.remove();return}
 var pend=Object.keys(CTRS).filter(function(k){var u=BY[k];return u&&u.st!=='Sold'});if(!pend.length){if(el)el.remove();return}
 if(!el){el=document.createElement('div');el.id='invCtBar';el.className='invCtBar';box.insertBefore(el,$('invSum'))}
 el.innerHTML='<span>⚠️ وحدات عليها عقد معتمد ولسه مش Sold في الشيت:</span>'+pend.map(function(k){return '<button type="button" data-u="'+esc(k)+'" dir="ltr">'+esc(k)+'</button>'}).join('');
 [].forEach.call(el.querySelectorAll('[data-u]'),function(b){b.onclick=function(){invDet(b.dataset.u)}})}
window.ctBar=ctBar;
if(typeof invRender==='function'){var _ir=invRender;invRender=function(){var r=_ir.apply(this,arguments);try{ctBar()}catch(e){}return r}}
if(typeof invOpen==='function'){var _io2=invOpen;invOpen=function(){var r=_io2.apply(this,arguments);try{if(own())ctrLoad().then(function(){ctBar()})}catch(e){}return r}}
window.addEventListener('load',function(){setTimeout(function(){if(own())qFlush()},4000)});
window.addEventListener('online',function(){if(own())qFlush()});
var st=document.createElement('style');st.textContent='.ctBox{margin:12px 0 4px;padding:12px;border:1px solid var(--line);border-radius:14px;background:var(--card)}.ctH{font-weight:800;margin-bottom:8px}.ctOk{background:color-mix(in srgb,#16a34a 12%,transparent);border:1px solid color-mix(in srgb,#16a34a 40%,transparent);border-radius:10px;padding:8px 10px;margin-bottom:8px}.ctNo{color:var(--mut);font-size:13.5px;margin-bottom:6px}.ctBt{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}.ctBt button,.ctOr button{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;padding:7px 11px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}.ctBt button.rd{color:#b42318}.ctOf{margin-top:8px}.ctOt{font-weight:700;font-size:13.5px;margin-bottom:6px}.ctOr{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-top:1px dashed var(--line)}.ctOr small{display:block;color:var(--mut);font-size:12px}'+
 '#ctQ,#ctV{position:fixed;inset:0;z-index:10050;background:rgba(10,30,26,.5);display:flex;align-items:center;justify-content:center;padding:16px}.ctQb{background:var(--card);color:var(--ink);border-radius:18px;padding:18px;width:min(440px,100%);max-height:90vh;overflow:auto;box-shadow:0 18px 50px rgba(0,0,0,.3)}.ctQb h3{margin:0 0 10px;font-size:18px}.ctL{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px dashed var(--line);font-size:14px}.ctL span{color:var(--mut)}.ctW{margin-top:10px;background:#fff4e5;color:#7a4b00;border-radius:10px;padding:8px 10px;font-size:13.5px}.ctN{margin-top:10px;color:var(--mut);font-size:13px;line-height:1.7}.ctA{display:flex;gap:8px;justify-content:flex-end;margin-top:14px}'+
 '.ctVb{background:var(--card);border-radius:16px;width:min(900px,100%);max-height:92vh;overflow:auto;padding:12px}.ctVh{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}.ctVh span{display:flex;gap:6px;flex-wrap:wrap}.ctVp{background:#fff;overflow:auto}.invCtBar{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0;padding:8px 10px;border-radius:12px;background:#fff4e5;color:#7a4b00;font-size:13px;font-weight:700}.invCtBar button{border:1px solid #e0b25c;background:#fff;color:#7a4b00;border-radius:99px;padding:3px 10px;font:inherit;font-size:12.5px;cursor:pointer}';
document.head.appendChild(st);
})();

