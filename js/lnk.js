/* ===== PMB:lnk – 🔗 لينك البيمنت للعميل + إشعار لما العميل يفتحه ===== */
(function(){
const st=document.createElement('style');st.textContent=`
#lkOv{position:fixed;inset:0;z-index:100003;background:rgba(5,25,22,.6);backdrop-filter:blur(4px);display:flex;align-items:flex-end;justify-content:center;font-family:'Cairo',Tahoma,sans-serif}
@media (min-width:700px){#lkOv{align-items:center}}
#lkOv .bx{background:#fff;color:#14302b;width:min(460px,100%);border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));direction:rtl;animation:lkUp .28s cubic-bezier(.2,1.2,.35,1) both;max-height:92vh;overflow:auto;box-sizing:border-box}
@media (min-width:700px){#lkOv .bx{border-radius:22px}}
@keyframes lkUp{from{transform:translateY(40px);opacity:0}}
#lkOv h3{margin:0 0 2px;font-size:18px;color:#0f5c52}#lkOv p{margin:0 0 10px;font-size:13px;color:#6b7a75}
#lkOv label{display:block;font-size:13px;font-weight:700;margin:10px 0 5px}
#lkOv input{width:100%;box-sizing:border-box;height:44px;border:1px solid #d9d2c0;border-radius:12px;padding:0 12px;font:inherit;font-size:15px;direction:ltr;text-align:right;background:#fbf9f4;color:#14302b}
#lkOv .seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#f1ece0;border-radius:13px;padding:4px}
#lkOv .seg button{height:40px;border:0;border-radius:10px;background:transparent;font:inherit;font-weight:800;font-size:13.5px;color:#56655f;cursor:pointer}
#lkOv .seg button.on{background:#fff;color:#0f5c52;box-shadow:0 2px 8px -3px rgba(0,0,0,.25)}
#lkOv .lk{direction:ltr;font-size:12px;color:#0f5c52;background:#f2f7f5;border:1px dashed #9cc4ba;border-radius:12px;padding:8px 10px;word-break:break-all;max-height:44px;overflow:hidden;margin-top:12px}
#lkOv .bt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
#lkOv .bt a,#lkOv .bt button{height:48px;border-radius:13px;border:0;font:inherit;font-weight:800;font-size:14.5px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;text-decoration:none;box-sizing:border-box}
#lkOv .wa{background:#1fa855;color:#fff;grid-column:span 2;height:54px!important;font-size:16px!important}
#lkOv .cp{background:#0f5c52;color:#fff}#lkOv .pv{background:#efe9dc;color:#14302b}#lkOv .sh{background:#14243d;color:#fff;grid-column:span 2}#lkOv .no{background:transparent;color:#6b7a75;grid-column:span 2;height:40px!important}
#lkOv .bt .dis{opacity:.45;pointer-events:none}
#lkOv .ok{color:#1d7a43;font-weight:800;font-size:13px;text-align:center;min-height:18px;margin-top:8px}
#lkOv .nt{font-size:12px;color:#6b7a75;background:#fbf6e8;border-radius:10px;padding:8px 10px;margin-top:10px}
#lkToast{position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top,0px));transform:translate(-50%,-140%);z-index:100004;background:#0f5c52;color:#fff;border-radius:16px;padding:12px 16px;font-family:'Cairo',Tahoma,sans-serif;direction:rtl;box-shadow:0 18px 40px -14px rgba(0,0,0,.55);display:flex;gap:10px;align-items:center;width:min(420px,calc(100vw - 24px));box-sizing:border-box;transition:transform .45s cubic-bezier(.2,1.3,.35,1)}
#lkToast.on{transform:translate(-50%,0)}#lkToast b{display:block;font-size:15px}#lkToast small{display:block;font-size:12.5px;opacity:.85}#lkToast i{font-style:normal;font-size:26px}
#lkToast button{margin-inline-start:auto;border:0;background:rgba(255,255,255,.18);color:#fff;border-radius:10px;padding:6px 10px;font:inherit;font-weight:700;cursor:pointer}`;document.head.appendChild(st);
const em=()=>{try{return (SES&&SES.email)||''}catch(e){return ''}},rn=()=>{try{return (SES&&SES.name)||''}catch(e){return ''}};
const phK=()=>'pp-rep-ph:'+em(),LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
function b64u(u){let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function enc(o){const j=new TextEncoder().encode(JSON.stringify(o));if(typeof CompressionStream!=='undefined'){try{const s=new Blob([j]).stream().pipeThrough(new CompressionStream('deflate-raw'));return 'z'+b64u(new Uint8Array(await new Response(s).arrayBuffer()))}catch(e){}}return 'j'+b64u(j)}
const fmt=n=>(Math.round(+n||0)).toLocaleString('en-US')+' EGP';
function papers(){return [...document.querySelectorAll('#planBody .paper')].map(p=>{const c=p.cloneNode(true);c.querySelectorAll('img,.plogos,.sig,script,style,button,.noprint').forEach(x=>x.remove());c.querySelectorAll('[style]').forEach(x=>x.removeAttribute('style'));return c.innerHTML.replace(/\s{2,}/g,' ')}).filter(Boolean)}
function snap(){let S={};try{S=planSnapshot().payload||{}}catch(e){}const sys=String(S.system||''),y=sys.match(/^(\d+)\s*year/i);
 const card=document.querySelector('button.card.sel .big');const nm=card?card.textContent.replace(/\s+/g,' ').trim():sys;
 const cash=/cash/i.test(sys);return {nm,k:{tot:S.net?fmt(S.net):'',dp:!cash&&S.dp?fmt(S.dp):'',ins:!cash&&S.firstInst?fmt(S.firstInst):'',yrs:/cash/i.test(sys)?'كاش':(y?y[1]+(+y[1]>10?' سنة':' سنين'):''),cnt:!cash&&S.installments?String(S.installments):''},p:papers(),sys,ref:S.serial||''}}
/* كل الأنظمة: الأنظمة الرسمية بس (كاش • 3 • 5 • 8 • 10 – والإداري للوحدات الإدارية) بالشكل العادي من غير أي استثناءات
   (من غير خصم إضافي، كوارترات زيادة، شيل كوارتر، تأجيل الـ5%، اسبشيل أو بيمنت عقد) – وبعدين نرجّع البيمنت زي ما كانت بالظبط */
const OFFICIAL=['cash','3','5','8','10','adm'];
function allSystems(){const cur=snap(),vis=[...document.querySelectorAll('button.card[onclick^="pick("]')].map(b=>(b.getAttribute('onclick').match(/pick\('([^']+)'\)/)||[])[1]).filter(Boolean);
 const keys=OFFICIAL.filter(k=>vis.includes(k));if(!keys.length)return [cur];
 let stt=null;try{stt=window.curState()}catch(e){}const out=[],was=window.BDNOASK,ct0=CT.on;window.BDNOASK=true;const sel0=typeof sel!=='undefined'?sel:null;
 try{if(stt){const c=JSON.parse(JSON.stringify(stt));c.v=c.v||{};Object.assign(c.v,{disc:'0',netT:'',dp:'',ddChk:true,m5Sel:'0',spOn:false});c.nx=0;c.sk1=false;c.ct=false;c.sp=false;c.bd=null;c.ovr=null;
   CT.on=false;try{ctLabel()}catch(e){}window.applyState(c)}
  keys.forEach(k=>{try{pick(k);const s=snap();if(!s.p.length)return;
   if(SYS[k]&&SYS[k].dp==='manual'){let P={};try{P=planSnapshot().payload||{}}catch(e){}const fv=id=>($(id)&&$(id).value)||'';
    s.c={net:Math.round(+P.net||0),cnt:SYS[k].cnt,ct:fv('contract'),f1:fv('first'),y:SYS[k].n}}
   out.push(Object.assign(s,{cur:k===sel0}))}catch(e){}})}
 finally{window.BDNOASK=was;try{CT.on=ct0;try{ctLabel()}catch(e){}if(stt)window.applyState(stt);else if(sel0)pick(sel0)}catch(e){}}
 if(out.length&&!out.some(x=>x.cur))out[0].cur=true;
 return out.length?out:[cur]}
async function payload(scope,id){const I=unitInfo();if(!I)return null;const u=I.u,q=u.code.split('-');
 let d='';try{const b=drawBase(u);if(typeof b==='string'&&(/^media\//.test(b)||/^https:\/\/drive\.google\.com\/thumbnail/.test(b)))d=b}catch(e){}
 let t='';try{t=typeAr(u)}catch(e){}const fl=parseInt(q[2],10),g=(+u.ga||0)+(+u.ra||0);
 const S=scope==='all'?allSystems():[snap()],ci=Math.max(0,S.findIndex(x=>x.cur));
 return {v:2,id,c:u.code,n:($('name')&&$('name').value.trim())||'',t,a:String(u.ua||''),b:'عمارة '+q[0]+'-'+q[1],f:isFinite(fl)?(fl===0?'الأرضي':'الدور '+fl):'',g:g>0?g+' م²':'',d,s:S.map(x=>x.c?{nm:x.nm,k:x.k,p:x.p,c:x.c}:{nm:x.nm,k:x.k,p:x.p}),si:ci,r:(typeof repPub==='function'?repPub(rn(),LS(phK())||''):{n:rn(),p:LS(phK())||''}),ref:(S[ci]||S[0]).ref,dt:new Date().toLocaleDateString('en-GB')}}
const newId=()=>{const a=new Uint8Array(9);crypto.getRandomValues(a);return b64u(a)};
/* بيسجّل اللينك على السيرفر ويحفظ أرقامه هناك (من غير اسم العميل) – فاللينك بيبقى قصير. لو السيرفر مش جاهز بيرجع اللينك الطويل */
async function reg(id,unit,system,data){try{if(!apiUrl()||!sesOk())return false;const L=JSON.parse(LS('pp-lk-mine')||'[]');L.push({id,unit,t:Date.now()});LS('pp-lk-mine',JSON.stringify(L.slice(-200)));
 const r=await Promise.race([apiCall({action:'linkNew',token:SES.token,id,unit,system,rep:rn(),email:em(),data}),new Promise(z=>setTimeout(()=>z(null),8000))]);return !!(r&&r.ok&&r.short)}catch(e){return false}}
window.lkReg=reg;window.lkNewId=newId;
window.clientLink=async function(){const I=unitInfo();if(!I){alert('اختار الوحدة الأول');return}
 const old=document.getElementById('lkOv');if(old)old.remove();
 const o=document.createElement('div');o.id='lkOv';o.setAttribute('data-noi18n','');
 const ph=LS(phK())||'';let scope=LS('pp-lk-scope')||'one';
 o.innerHTML='<div class="bx" role="dialog" aria-modal="true"><h3>🔗 لينك البيمنت للعميل</h3><p>العميل بيفتحه من أي موبايل: خطة السداد، رسمة الوحدة، صور المشروع، وزرار يكلّمك. وأول ما يفتحه هيجيلك إشعار 🔔</p>'+
  '<label>العميل يشوف إيه؟</label><div class="seg"><button type="button" data-s="one">النظام ده بس</button><button type="button" data-s="all">كل الأنظمة</button></div>'+
  '<label>رقمك (علشان العميل يكلّمك من اللينك)</label><input id="lkPh" type="tel" inputmode="tel" placeholder="01xxxxxxxxx" value="'+String(ph).replace(/"/g,'')+'">'+(typeof ownIdentBox==='function'?ownIdentBox():'')+
  '<div class="lk" id="lkUrl">⏳ بيتعمل…</div><div class="ok" id="lkOk"></div>'+
  '<div class="bt"><a class="wa dis" id="lkWa" target="_blank" rel="noopener">💬 ابعته للعميل واتساب</a><button type="button" class="cp dis" id="lkCp">📋 انسخ اللينك</button><a class="pv dis" id="lkPv" target="_blank" rel="noopener">👁️ شوفه زي العميل</a>'+(navigator.share?'<button type="button" class="sh dis" id="lkSh">📤 مشاركة</button>':'')+'<button type="button" class="no" id="lkNo">قفل</button></div></div>';
 document.body.appendChild(o);const q=s=>o.querySelector(s),ok=q('#lkOk');let URL_='',ID='',SYS='',busy=0;
 const close=()=>o.remove();q('#lkNo').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});
 const msg=()=>{const n=($('name')&&$('name').value.trim())||'';return (n?'أهلًا '+n+' 👋\n':'أهلًا 👋\n')+(scope==='all'?'دي كل أنظمة السداد المتاحة':'ده عرض السعر وخطة السداد')+' لوحدة '+I.u.code+' في بالميرا – العلمين الجديدة 🌴\nكل التفاصيل والرسمة والصور هنا:\n'+URL_};
 const paint=()=>{o.querySelectorAll('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.s===scope));
  q('#lkUrl').textContent=URL_||'⏳ بيتعمل…';o.querySelectorAll('.bt .dis').forEach(x=>{if(URL_)x.classList.remove('dis')});
  if(URL_){q('#lkWa').href='https://wa.me/?text='+encodeURIComponent(msg());q('#lkPv').href=URL_.indexOf('p.html?i=')>0?URL_.replace('p.html?i=','p.html?pv=1&i='):URL_.replace('p.html#','p.html?pv=1#')}};
 const build=async()=>{const my=++busy;URL_='';paint();LS(phK(),q('#lkPh').value.trim());ID=newId();const P=await payload(scope,ID);if(my!==busy||!P)return;SYS=scope==='all'?'كل الأنظمة':((P.s[P.si]||{}).nm||'');
  const nm=P.n,root=location.origin+location.pathname.replace(/[^\/]*$/,'')+'p.html';P.n='';const data=await enc(P);if(my!==busy)return;
  const short=await reg(ID,I.u.code,SYS,data);if(my!==busy)return;
  if(short)URL_=root+'?i='+ID+(nm?'#n='+b64u(new TextEncoder().encode(nm)):'');else{P.n=nm;URL_=root+'#'+(await enc(P))}
  if(my!==busy)return;paint();try{window.offSaveNow&&offSaveNow()}catch(e){}};
 o.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{if(scope===b.dataset.s)return;scope=b.dataset.s;LS('pp-lk-scope',scope);build()});
 q('#lkPh').addEventListener('change',build);{const oi=o.querySelector('[data-oi]');if(oi)oi.addEventListener('change',()=>setTimeout(build,0))}
 const logIt=how=>{try{sendLog({event:'client_link',clientTime:new Date().toISOString(),unit:I.u.code,system:SYS,client:'',note:how})}catch(e){}};
 q('#lkWa').addEventListener('click',()=>logIt('whatsapp'));
 q('#lkCp').onclick=async()=>{let done=false;try{await navigator.clipboard.writeText(URL_);done=true}catch(e){}if(!done){const t=document.createElement('textarea');t.value=URL_;t.setAttribute('readonly','');t.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(t);t.select();t.setSelectionRange(0,99999);try{done=document.execCommand('copy')}catch(e){}t.remove()}ok.textContent=done?'✅ اللينك اتنسخ':'انسخه من فوق';logIt('copy')};
 const sh=q('#lkSh');if(sh)sh.onclick=()=>{logIt('share');navigator.share({title:'عرض سعر '+I.u.code,text:msg().replace(URL_,'').trim(),url:URL_}).catch(()=>{})};
 await build()};
/* 🔔 إشعار لما العميل يفتح اللينك – بيشيّك كل دقيقة والبرنامج مفتوح (ولما OneSignal يتفعّل هيوصل والبرنامج مقفول كمان) */
const E2=x=>String(x).replace(/[<>&"']/g,'');
function toast(r){const who=String(r.who||'').replace(/[<>&"]/g,'').trim(),bk=/بروكر/.test(String(r.unit||'')),ttl=who?'👀 '+who+' فتح العرض دلوقتي':bk?'🤝 البروكر فتح عرض بالميرا دلوقتي':'👀 العميل فتح العرض دلوقتي';let t=document.getElementById('lkToast');if(!t){t=document.createElement('div');t.id='lkToast';t.setAttribute('data-noi18n','');document.body.appendChild(t)}
 t.innerHTML='<i>👀</i><div><b>'+(who?E2(who)+' فتح العرض دلوقتي':'العميل فتح العرض دلوقتي')+'</b><small>وحدة '+String(r.unit).replace(/[<>&"]/g,'')+(r.n>1?' – للمرة '+r.n:'')+' • كلّمه وهو لسه فاكرها</small></div><button type="button">تمام</button>';
 t.querySelector('button').onclick=()=>t.classList.remove('on');requestAnimationFrame(()=>t.classList.add('on'));clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),12000);
 try{snd('ok')}catch(e){}try{navigator.vibrate&&navigator.vibrate([120,60,120])}catch(e){}
 try{if(window.Notification&&Notification.permission==='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(g=>g.showNotification(ttl,{body:'وحدة '+r.unit+(r.n>1?' – للمرة '+r.n:'')+' • كلّمه وهو لسه فاكرها',icon:'media/icon-192.png',badge:'media/icon-192.png',tag:'lk-'+r.id,lang:'ar',dir:'rtl'}))}catch(e){}}
let LKB=0;async function poll(){if(LKB||!sesOk()||!apiUrl()||!LS('pp-lk-mine'))return;LKB=1;try{const k='pp-lk-since:'+em(),since=+(LS(k)||0)||Date.now()-6*36e5;
 const r=await apiCall({action:'linkSeen',token:SES.token,since});if(r&&r.ok&&Array.isArray(r.rows)){const seen=JSON.parse(LS('pp-lk-seen')||'{}');let mx=since;
  r.rows.sort((a,b)=>a.t-b.t).forEach(x=>{mx=Math.max(mx,x.t);const key=x.id+':'+x.n;if(seen[key])return;seen[key]=1;toast(x)});LS(k,String(mx));const ks=Object.keys(seen);LS('pp-lk-seen',JSON.stringify(Object.fromEntries(ks.slice(-300).map(z=>[z,1]))))}}catch(e){}LKB=0}
setInterval(poll,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll()});setTimeout(poll,8000);
function addBtn(){document.querySelectorAll('button[onclick="offerOpen()"]').forEach(b=>{if(b.nextElementSibling&&b.nextElementSibling.classList.contains('lkBtn'))return;const n=document.createElement('button');n.type='button';n.className='btn lkBtn';n.style.cssText='background:#1fa855;color:#fff;border-color:#1fa855';n.textContent='🔗 لينك للعميل';n.onclick=()=>clientLink();b.insertAdjacentElement('afterend',n);b.insertAdjacentText('afterend',' ')})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addBtn);else addBtn();setInterval(addBtn,2000);
})();
