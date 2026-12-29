/* ===== PMB:lnk – 🔗 لينك البيمنت للعميل + إشعار لما العميل يفتحه ===== */
(function(){
const st=document.createElement('style');st.textContent=`
#lkOv{position:fixed;inset:0;z-index:100003;background:rgba(5,25,22,.6);backdrop-filter:blur(4px);display:flex;align-items:flex-end;justify-content:center;font-family:'Cairo',Tahoma,sans-serif}
@media (min-width:700px){#lkOv{align-items:center}}
#lkOv .vo{display:flex;align-items:center;gap:10px;border:1.5px dashed #c9a85f;border-radius:16px;padding:10px 12px;margin:4px 0 10px;background:#fffaf0;flex-wrap:wrap}
#lkOv .vo .rec{border:0;width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#e0453a,#b3261e);color:#fff;font-size:22px;cursor:pointer;box-shadow:0 8px 18px -8px #b3261e;flex:0 0 auto}
#lkOv .vo .rec.on{animation:voP 1s ease-in-out infinite;background:#1b1b1b}@keyframes voP{50%{box-shadow:0 0 0 10px rgba(224,69,58,.18)}}
#lkOv .vo .vt{flex:1;min-width:150px;font-size:13px;line-height:1.6;color:#5a4a2a}#lkOv .vo .vt b{display:block;font-size:14.5px;color:#14302b}
#lkOv .vo canvas{width:100%;height:30px;display:block}
#lkOv .vo .va{display:flex;gap:6px;width:100%}#lkOv .vo .va button{flex:1;border:0;border-radius:11px;padding:8px;font:700 13px Cairo,Tahoma,sans-serif;cursor:pointer;background:#efe7d3;color:#3a2c10;min-height:40px}
#lkOv .bx{background:#fff;color:#14302b;width:min(460px,100%);border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));direction:rtl;animation:lkUp .28s cubic-bezier(.2,1.2,.35,1) both;max-height:92vh;overflow:auto;box-sizing:border-box}
@media (min-width:700px){#lkOv .bx{border-radius:22px}}
@keyframes lkUp{from{transform:translateY(40px);opacity:0}}
#lkOv h3{margin:0 0 2px;font-size:18px;color:#0f5c52}#lkOv p{margin:0 0 10px;font-size:13px;color:#6b7a75}
#lkOv label{display:block;font-size:13px;font-weight:700;margin:10px 0 5px}
#lkOv input{width:100%;box-sizing:border-box;height:44px;border:1px solid #d9d2c0;border-radius:12px;padding:0 12px;font:inherit;font-size:15px;direction:ltr;text-align:right;background:#fbf9f4;color:#14302b}
#lkOv .seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#f1ece0;border-radius:13px;padding:4px}
#lkOv .seg button{height:40px;border:0;border-radius:10px;background:transparent;font:inherit;font-weight:800;font-size:13.5px;color:#56655f;cursor:pointer}
#lkOv .shw{display:grid;grid-template-columns:1fr 1fr;gap:6px}#lkOv .shw label{margin:0;display:flex;align-items:center;gap:8px;justify-content:center;height:44px;border-radius:12px;background:#f1ece0;cursor:pointer;font-size:14px;font-weight:800;color:#56655f}#lkOv .shw label:has(input:checked){background:#e3f1ec;color:#0f5c52;box-shadow:inset 0 0 0 1.5px #0f5c52}#lkOv .shw input{width:18px;height:18px;accent-color:#0f5c52;margin:0}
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
 const bdNow=typeof bdOn==='function'&&bdOn(),haNow=typeof haOn==='function'&&haOn(),keys=(bdNow||haNow)?vis.filter(k=>OFFICIAL.includes(k)||(bdNow&&bdK(k))||(haNow&&SYS[k]&&SYS[k].ha)):OFFICIAL.filter(k=>vis.includes(k));if(!keys.length)return [cur];
 let stt=null;try{stt=window.curState()}catch(e){}const out=[],was=window.BDNOASK,ct0=CT.on;window.BDNOASK=true;const sel0=typeof sel!=='undefined'?sel:null;
 try{if(stt){const c=JSON.parse(JSON.stringify(stt));c.v=c.v||{};Object.assign(c.v,{disc:'0',netT:'',dp:haNow?(c.v.dp||''):'',ddChk:true,m5Sel:'0',spOn:false});c.nx=0;c.sk1=false;c.ct=false;c.sp=false;/* لو عرض (بالك ديل القضاء/الشرطة) متفعّل، اللينك يطلع بنفس العرض وخصمه */if(!(stt.bd&&typeof bdOn==='function'&&bdOn()))c.bd=null;c.ovr=null;
   CT.on=false;try{ctLabel()}catch(e){}window.applyState(c)}
  keys.forEach(k=>{try{/* الكاش في اللينك بخصم الكاش المعروف 35% – باقي الأنظمة من غير خصم */try{$('disc').value=k==='cash'?'35':'0';$('netT').value=''}catch(e){}/* بالك ديل الشرطة: الأنظمة اللي السيلز ماحددش تفاصيلها تاخد افتراضي علشان تظهر في اللينك */if(bdNow&&typeof polOn==='function'&&polOn()){const I=unitInfo(),net=I?netOf(I.gross,.25):0;if(k=='8'&&!BD.pf)BD.pf='q';if(k=='5'&&!(BD.pdp>=0&&BD.pdp!==null))BD.pdp=0;/* 5 سنين: المقدم = أول كوارتر */if(k=='p8'&&!(BD.pq>0)&&net)BD.pq=Math.floor(net*.85/32/100)*100}
   pick(k);const s=snap();if(!s.p.length)return;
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
 return {v:2,id,c:u.code,n:($('name')&&$('name').value.trim())||'',t,a:String(u.ua||''),b:'عمارة '+q[0]+'-'+q[1],f:isFinite(fl)?(fl===0?'الأرضي':'الدور '+fl):'',g:g>0?g+' م²':'',d,s:S.map(x=>x.c?{nm:x.nm,k:x.k,p:x.p,c:x.c}:{nm:x.nm,k:x.k,p:x.p}),si:ci,r:(()=>{const R=typeof repPub==='function'?repPub(rn(),LS(phK())||''):{n:rn(),p:LS(phK())||''};return {n:LS('pp-lk-shn')==='0'?'':R.n,p:LS('pp-lk-shp')==='0'?'':R.p}})(),ref:(S[ci]||S[0]).ref,dt:new Date().toLocaleDateString('en-GB')}}
const newId=()=>{const a=new Uint8Array(9);crypto.getRandomValues(a);return b64u(a)};
/* بيسجّل اللينك على السيرفر ويحفظ أرقامه هناك (من غير اسم العميل) – فاللينك بيبقى قصير. لو السيرفر مش جاهز بيرجع اللينك الطويل */
async function reg(id,unit,system,data){try{if(!apiUrl()||!sesOk())return false;const L=JSON.parse(LS('pp-lk-mine')||'[]');L.push({id,unit,t:Date.now()});LS('pp-lk-mine',JSON.stringify(L.slice(-200)));
 const r=await Promise.race([apiCall({action:'linkNew',token:SES.token,id,unit,system,rep:rn(),email:em(),data}),new Promise(z=>setTimeout(()=>z(null),8000))]);return !!(r&&r.ok&&r.short)}catch(e){return false}}
window.lkReg=reg;window.lkNewId=newId;
/* ===== 🎙️ رسالة صوتية جوه اللينك – لحد 30 ثانية، صوت مضغوط (Opus) علشان اللينك يفضل خفيف ===== */
const VO={b64:'',m:'',s:0,url:''};
function voUI(el,rebuild){if(!el)return;let RE=0;const can=!!(navigator.mediaDevices&&window.MediaRecorder);let mr=null,st=null,chunks=[],t0=0,tm=0,ac=null,an=null,raf=0;
 const paint=()=>{if(!can){el.innerHTML='<div class="vt">الموبايل ده مش بيدعم تسجيل الصوت من المتصفح – جرّب Chrome</div>';return}
  if(mr&&mr.state==='recording'){el.innerHTML='<button type="button" class="rec on" aria-label="وقف التسجيل">⏹</button><div class="vt"><b>🔴 بيسجّل… <span id="voS">0</span> / 30 ث</b><canvas id="voC"></canvas></div>';el.querySelector('.rec').onclick=stop;wave();return}
  if(VO.b64){el.innerHTML='<div class="vt"><b>✅ رسالتك جاهزة • '+VO.s+' ثانية</b><audio controls preload="metadata" src="'+VO.url+'" style="width:100%;height:36px;margin-top:4px"></audio></div><div class="va"><button type="button" data-a="re">🔁 سجّل تاني</button><button type="button" data-a="rm">🗑️ امسحها</button></div>';
   el.querySelector('[data-a=re]').onclick=()=>{RE=1;start()};el.querySelector('[data-a=rm]').onclick=()=>{clr();paint();rebuild('rm')};return}
  el.innerHTML='<button type="button" class="rec" aria-label="سجّل رسالة">🎙️</button><div class="vt"><b>سجّل للعميل بصوتك</b>«أستاذ أحمد، دي الشقة اللي اتكلمنا عليها… بص على نظام 8 سنين» – العميل هيسمعها أول ما يفتح اللينك</div>';el.querySelector('.rec').onclick=start};
 const clr=()=>{if(VO.url)URL.revokeObjectURL(VO.url);VO.b64='';VO.m='';VO.s=0;VO.url='';VO.ok=false};
 async function start(){try{st=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){el.innerHTML='<div class="vt"><b>⚠️ محتاج إذن الميكروفون</b>اسمح للمتصفح يستخدم الميكروفون وجرّب تاني</div>';setTimeout(paint,3500);return}
  /* AAC/MP4 الأول لأنه بيشتغل على أي موبايل (آيفون وأندرويد) – WebM بس لو مفيش غيره */const types=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/ogg;codecs=opus'],mt=types.find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||'';
  chunks=[];try{mr=new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:/opus|webm|ogg/.test(mt)?14000:24000}:{audioBitsPerSecond:16000})}catch(e){mr=new MediaRecorder(st)}
  mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};mr.onstop=done;mr.start(250);t0=Date.now();
  try{ac=new (window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();an.fftSize=256;ac.createMediaStreamSource(st).connect(an)}catch(e){an=null}
  rebuild('busy');tm=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000),x=document.getElementById('voS');if(x)x.textContent=s;if(s>=30)stop()},250);paint();try{navigator.vibrate&&navigator.vibrate(20)}catch(e){}}
 function wave(){const c=document.getElementById('voC');if(!c||!an){return}const x=c.getContext('2d'),W=c.width=c.clientWidth*2,H=c.height=60,d=new Uint8Array(an.frequencyBinCount);
  (function fr(){if(!mr||mr.state!=='recording')return;an.getByteFrequencyData(d);x.clearRect(0,0,W,H);const n=32,bw=W/n;for(let i=0;i<n;i++){const v=d[i*2]/255,h=Math.max(4,v*H);x.fillStyle='rgba(179,38,30,'+(.35+v*.65)+')';x.beginPath();x.roundRect(i*bw+2,(H-h)/2,bw-4,h,3);x.fill()}raf=requestAnimationFrame(fr)})()}
 function stop(){if(mr&&mr.state==='recording')mr.stop();clearInterval(tm)}
 async function done(){cancelAnimationFrame(raf);try{st.getTracks().forEach(t=>t.stop())}catch(e){}try{ac&&ac.close()}catch(e){}
  const secs=Math.max(1,Math.round((Date.now()-t0)/1000)),blob=new Blob(chunks,{type:(mr&&mr.mimeType)||'audio/webm'});if(secs<2||blob.size<800){paint();rebuild('idle');return}
  if(blob.size>240000){el.innerHTML='<div class="vt"><b>⚠️ الرسالة كبيرة</b>سجّل رسالة أقصر</div>';setTimeout(paint,3000);rebuild('idle');return}
  clr();const b=new Uint8Array(await blob.arrayBuffer());VO.b64=b64u(b);VO.m=(blob.type||'audio/webm').split(';')[0];VO.s=secs;VO.url=URL.createObjectURL(blob);paint();const k=RE||VO.at===null?'re':'new';RE=0;rebuild(k)}
 paint()}
window.clientLink=async function(){const I=unitInfo();if(!I){alert('اختار الوحدة الأول');return}
 const old=document.getElementById('lkOv');if(old)old.remove();
 const o=document.createElement('div');o.id='lkOv';o.setAttribute('data-noi18n','');
 const ph=LS(phK())||'';let scope=LS('pp-lk-scope')||'one';
 o.innerHTML='<div class="bx" role="dialog" aria-modal="true"><h3>🔗 لينك البيمنت للعميل</h3><p>العميل بيفتحه من أي موبايل: خطة السداد، رسمة الوحدة، صور المشروع، وزرار يكلّمك. وأول ما يفتحه هيجيلك إشعار 🔔</p>'+
  '<label>العميل يشوف إيه؟</label><div class="seg"><button type="button" data-s="one">النظام ده بس</button><button type="button" data-s="all">كل الأنظمة</button></div>'+
  '<label>بياناتك اللي تظهر للعميل</label><div class="shw"><label><input type="checkbox" id="lkShN"'+(LS('pp-lk-shn')==='0'?'':' checked')+'><span>👤 اسمي</span></label><label><input type="checkbox" id="lkShP"'+(LS('pp-lk-shp')==='0'?'':' checked')+'><span>📞 رقمي</span></label></div>'+'<label id="lkPhL">رقمك (علشان العميل يكلّمك من اللينك)</label><input id="lkPh" type="tel" inputmode="tel" placeholder="01xxxxxxxxx" value="'+String(ph).replace(/"/g,'')+'">'+(typeof ownIdentBox==='function'?ownIdentBox():'')+
  '<label>🎙️ رسالة صوتية للعميل (اختياري)</label><div class="vo" id="lkVo"></div>'+'<div class="lk" id="lkUrl">⏳ بيتعمل…</div><div class="ok" id="lkOk"></div>'+
  '<div class="bt"><a class="wa dis" id="lkWa" target="_blank" rel="noopener">💬 ابعته للعميل واتساب</a><button type="button" class="cp dis" id="lkCp">📋 انسخ اللينك</button><a class="pv dis" id="lkPv" target="_blank" rel="noopener">👁️ شوفه زي العميل</a>'+(navigator.share?'<button type="button" class="sh dis" id="lkSh">📤 مشاركة</button>':'')+'<button type="button" class="no" id="lkNo">قفل</button></div></div>';
 document.body.appendChild(o);const q=s=>o.querySelector(s),ok=q('#lkOk');let URL_='',ID='',SYS='',busy=0;
 const close=()=>o.remove();q('#lkNo').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});
 const msg=()=>{const n=($('name')&&$('name').value.trim())||'';return (n?'أهلًا '+n+' 👋\n':'أهلًا 👋\n')+(scope==='all'?'دي كل أنظمة السداد المتاحة':'ده عرض السعر وخطة السداد')+' لوحدة '+I.u.code+' في بالميرا – العلمين الجديدة 🌴\nكل التفاصيل والرسمة والصور هنا:\n'+URL_};
 const paint=()=>{o.querySelectorAll('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.s===scope));
  q('#lkUrl').textContent=URL_||'⏳ بيتعمل…';o.querySelectorAll('.bt .dis').forEach(x=>{if(URL_)x.classList.remove('dis')});
  if(URL_){q('#lkWa').href='https://wa.me/?text='+encodeURIComponent(msg());q('#lkPv').href=URL_.indexOf('p.html?i=')>0?URL_.replace('p.html?i=','p.html?pv=1&i='):URL_.replace('p.html#','p.html?pv=1#')}};
 const build=async()=>{const my=++busy;URL_='';paint();LS(phK(),q('#lkPh').value.trim());ID=newId();const P=await payload(scope,ID);if(my!==busy||!P)return;SYS=scope==='all'?'كل الأنظمة':((P.s[P.si]||{}).nm||'');
  const nm=P.n,root=location.origin+location.pathname.replace(/[^\/]*$/,'')+'p.html';P.n='';const V=VO.b64?VO:null;VO.at='';const data=await enc(P);if(my!==busy)return;
  const short=await reg(ID,I.u.code,SYS,data);if(my!==busy)return;SHORT=short;
  if(!short&&V&&V.b64.length<60000)P.vo={m:V.m,s:V.s,b:V.b64};
  if(short)URL_=root+'?i='+ID+(nm?'#n='+b64u(new TextEncoder().encode(nm)):'');else{P.n=nm;URL_=root+'#'+(await enc(P))}
  if(my!==busy)return;paint();if(short&&V)await upVoice(my);try{window.offSaveNow&&offSaveNow()}catch(e){}};
 /* الرسالة الصوتية بتترفع على نفس رقم اللينك (id+v0..) – فاللينك اللي اتنسخ قبل التسجيل برضه بيوصله الصوت */
 const lock=on=>{o.querySelectorAll('.bt a,.bt button:not(.no)').forEach(x=>x.classList.toggle('dis',!!on||!URL_))};
 const upVoice=async my=>{if(!VO.b64||!SHORT||VO.at===ID)return;const id0=ID,CH=36000,b=VO.b64,n=Math.ceil(b.length/CH);lock(1);ok.textContent='🎙️ بنضيف رسالتك الصوتية على اللينك… استنى ثانية';
  /* السيرفر بيشيل أي رمز غير حروف وأرقام و-_ ، فالهيدر ثابت الطول: PV2 + نوع(2) + ثواني(2) + عدد الأجزاء(2) */const hdr='PV2'+(/mp4|aac|m4a/.test(VO.m)?'m4':/ogg/.test(VO.m)?'og':'wb')+String(Math.min(99,VO.s)).padStart(2,'0')+String(n).padStart(2,'0');
  const ups=[];for(let k=0;k<n;k++)ups.push(apiCall({action:'linkNew',token:SES.token,id:id0+'v'+k,unit:I.u.code,system:'🎙️ صوت '+(k+1)+'/'+n,rep:rn(),email:em(),data:(k?'':hdr)+b.slice(k*CH,(k+1)*CH)}).catch(()=>null));
  const rr=await Promise.all(ups);if(id0!==ID)return;lock(0);VO.ok=rr.every(x=>x&&x.ok);if(VO.ok)VO.at=id0;
  ok.textContent=VO.ok?'✅ رسالتك الصوتية ('+VO.s+' ث) اتضافت على اللينك – ابعته':'⚠️ الرسالة الصوتية ماترفعتش – جرّب تاني'};
 let SHORT=false;

 o.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{if(scope===b.dataset.s)return;scope=b.dataset.s;LS('pp-lk-scope',scope);build()});
 q('#lkPh').addEventListener('change',build);{const shw=()=>{const on=q('#lkShP').checked;q('#lkPh').style.display=q('#lkPhL').style.display=on?'':'none'};shw();q('#lkShN').onchange=()=>{LS('pp-lk-shn',q('#lkShN').checked?'1':'0');build()};q('#lkShP').onchange=()=>{LS('pp-lk-shp',q('#lkShP').checked?'1':'0');shw();build()}}{const oi=o.querySelector('[data-oi]');if(oi)oi.addEventListener('change',()=>setTimeout(build,0))}
 const logIt=how=>{try{sendLog({event:'client_link',clientTime:new Date().toISOString(),unit:I.u.code,system:SYS,client:'',note:how})}catch(e){}};
 q('#lkWa').addEventListener('click',()=>logIt('whatsapp'));
 q('#lkCp').onclick=async()=>{let done=false;try{await navigator.clipboard.writeText(URL_);done=true}catch(e){}if(!done){const t=document.createElement('textarea');t.value=URL_;t.setAttribute('readonly','');t.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(t);t.select();t.setSelectionRange(0,99999);try{done=document.execCommand('copy')}catch(e){}t.remove()}ok.textContent=done?'✅ اللينك اتنسخ':'انسخه من فوق';logIt('copy')};
 const sh=q('#lkSh');if(sh)sh.onclick=()=>{logIt('share');navigator.share({title:'عرض سعر '+I.u.code,text:msg().replace(URL_,'').trim(),url:URL_}).catch(()=>{})};
 voUI(q('#lkVo'),async kind=>{if(kind==='busy'){lock(1);return}if(kind==='idle'){lock(0);return}
  if(kind==='new'&&SHORT&&URL_){await upVoice();return}/* أول تسجيل: نفس اللينك */
  await build();ok.textContent=kind==='rm'?'🔁 اتعمل لينك جديد من غير الصوت – ابعت ده':'🔁 اتعمل لينك جديد بالرسالة الجديدة – ابعت ده مش القديم'});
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
