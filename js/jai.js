/* ===== PMB:jai – ✨ JORA AI: مساعد البيمنت =====
   السيلز يكتب أو يتكلم بالطلب (حتى لو معقد) → السيرفر (action:'ai') بيرجع "إعدادات" بس →
   البرنامج يطبّقها بـ applyState ويحسب البيمنت بنفس المحرك. الموديل مش بيحسب أي رقم. */
(function(){
const $=id=>document.getElementById(id);
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ses=()=>{try{return (typeof SES!=='undefined'&&SES)||null}catch(e){return null}};
const ready=()=>{try{return typeof apiUrl==='function'&&!!apiUrl()&&sesOk()&&!!ses().token}catch(e){return false}};
const jLogo=()=>{const i=document.querySelector('.prepLogo');return i?i.src:''};
let HIST=[];try{HIST=JSON.parse(sessionStorage.getItem('jai-h')||'[]')||[]}catch(e){}
const save=()=>{try{sessionStorage.setItem('jai-h',JSON.stringify(HIST.slice(-30)))}catch(e){}};

const css=document.createElement('style');css.textContent=`
.jaiCard{display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:12px 14px;border-radius:18px;cursor:pointer;color:#fff;position:relative;overflow:hidden;
 background:radial-gradient(120% 140% at 100% 0%,#1f7a6c 0%,#0f4a40 45%,#0a2f29 100%);border:1px solid rgba(233,207,142,.45);box-shadow:0 16px 30px -18px rgba(10,47,41,.9)}
.jaiCard::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.13) 50%,transparent 65%) 200% 0/250% 100% no-repeat;animation:jaiSh 4.5s linear infinite;pointer-events:none}
@keyframes jaiSh{to{background-position:-50% 0}}
.jaiCard .jaiI{width:44px;height:44px;border-radius:14px;flex:0 0 auto;display:grid;place-items:center;background:rgba(255,255,255,.95);box-shadow:0 0 0 3px rgba(233,207,142,.35)}
.jaiCard .jaiI img{width:30px;height:30px;object-fit:contain}
.jaiCard .jaiT{flex:1;min-width:0;line-height:1.35}
.jaiCard .jaiT b{display:block;font-size:15.5px;letter-spacing:.3px}.jaiCard .jaiT b i{font-style:normal;color:#e9cf8e}
.jaiCard .jaiT small{display:block;font-size:12.3px;opacity:.85}
.jaiCard .jaiGo{flex:0 0 auto;border:0;border-radius:12px;background:#e9cf8e;color:#14302b;font:800 13px Cairo,sans-serif;padding:9px 12px}
#jaiOv{position:fixed;inset:0;z-index:9500;background:rgba(6,24,20,.55);display:flex;align-items:flex-end;justify-content:center;animation:jaiF .25s both;font-family:Cairo,Tahoma,sans-serif;direction:rtl}
@keyframes jaiF{from{opacity:0}}
#jaiOv .jaiBox{width:100%;max-width:560px;height:min(88vh,760px);background:var(--bg,#f6f1e6);border-radius:24px 24px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -20px 50px -20px rgba(0,0,0,.6);animation:jaiU .35s cubic-bezier(.2,1.2,.4,1) both}
@keyframes jaiU{from{transform:translateY(40%)}}
@media (min-width:761px){#jaiOv{align-items:center}#jaiOv .jaiBox{border-radius:24px}}
.jaiH{display:flex;align-items:center;gap:10px;padding:14px 16px;background:linear-gradient(135deg,#0f5c52,#0a3a33);color:#fff}
.jaiH .jaiI{width:38px;height:38px;border-radius:12px;background:#fff;display:grid;place-items:center}.jaiH .jaiI img{width:26px;height:26px;object-fit:contain}
.jaiH div{flex:1;line-height:1.25}.jaiH b{font-size:16px;display:block}.jaiH b i{font-style:normal;color:#e9cf8e}.jaiH small{font-size:11.5px;opacity:.85}
.jaiH button{border:0;background:rgba(255,255,255,.14);color:#fff;width:34px;height:34px;border-radius:10px;font-size:16px;cursor:pointer}
.jaiL{flex:1;overflow:auto;padding:14px 12px 6px;display:flex;flex-direction:column;gap:10px;-webkit-overflow-scrolling:touch}
.jaiM{max-width:88%;padding:10px 13px;border-radius:16px;font-size:14.2px;line-height:1.65;white-space:pre-wrap;word-wrap:break-word}
.jaiM.u{align-self:flex-start;background:#0f5c52;color:#fff;border-bottom-right-radius:5px}
.jaiM.a{align-self:flex-end;background:var(--card,#fff);color:var(--ink,#14302b);border:1px solid var(--line,#e5dccb);border-bottom-left-radius:5px}
.jaiM.a .q{display:block;margin-top:6px;font-weight:800;color:#8a5a00}
.jaiM.e{align-self:center;background:#fdecea;color:#8a1f17;font-size:13px;text-align:center}
.jaiR{align-self:stretch;background:var(--card,#fff);border:1px solid rgba(217,189,128,.7);border-radius:16px;padding:12px;color:var(--ink,#14302b);box-shadow:0 10px 24px -18px rgba(0,0,0,.5)}
.jaiR .rh{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800;font-size:14px}.jaiR .rh span{font-size:12px;color:#0f5c52;background:rgba(15,92,82,.1);padding:3px 9px;border-radius:99px;white-space:nowrap}
.jaiR .rg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:10px 0}
.jaiR .rg div{background:rgba(15,92,82,.06);border-radius:11px;padding:7px 9px}.jaiR .rg small{display:block;font-size:11px;opacity:.7}.jaiR .rg b{font-size:14px;direction:ltr;display:inline-block}
.jaiR .rb{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.jaiR .rb button{border:0;border-radius:11px;padding:10px 6px;font:800 13px Cairo,sans-serif;cursor:pointer;background:#0f5c52;color:#fff}.jaiR .rb button.g{background:#25a35a}
.jaiTy{align-self:flex-end;display:flex;gap:4px;padding:12px 14px;background:var(--card,#fff);border-radius:16px;border:1px solid var(--line,#e5dccb)}
.jaiTy i{width:7px;height:7px;border-radius:50%;background:#0f5c52;animation:jaiD 1s infinite}.jaiTy i:nth-child(2){animation-delay:.15s}.jaiTy i:nth-child(3){animation-delay:.3s}
@keyframes jaiD{50%{transform:translateY(-5px);opacity:.4}}
.jaiS{display:flex;gap:6px;overflow-x:auto;padding:6px 12px;scrollbar-width:none}.jaiS::-webkit-scrollbar{display:none}
.jaiS button{flex:0 0 auto;border:1px solid rgba(15,92,82,.35);background:var(--card,#fff);color:#0f5c52;border-radius:99px;padding:7px 12px;font:700 12.5px Cairo,sans-serif;cursor:pointer;white-space:nowrap}
.jaiF{display:flex;gap:8px;align-items:flex-end;padding:8px 10px calc(env(safe-area-inset-bottom,0px) + 10px);border-top:1px solid var(--line,#e5dccb);background:var(--card,#fff)}
.jaiF textarea{flex:1;resize:none;border:1px solid var(--line,#e5dccb);border-radius:14px;padding:10px 12px;font:15px Cairo,sans-serif;max-height:120px;min-height:44px;background:var(--bg,#fff);color:var(--ink,#14302b);box-sizing:border-box}
.jaiF button{flex:0 0 auto;width:44px;height:44px;border-radius:14px;border:0;font-size:19px;cursor:pointer;background:#0f5c52;color:#fff}
.jaiF button.mic{background:rgba(15,92,82,.1);color:#0f5c52}.jaiF button.mic.on{background:#c0392b;color:#fff;animation:jaiP 1s infinite}
@keyframes jaiP{50%{box-shadow:0 0 0 7px rgba(192,57,43,.25)}}
.jaiNote{font-size:11px;opacity:.6;text-align:center;padding:0 12px 4px}
@media print{.jaiCard,#jaiOv{display:none!important}}
`;document.head.appendChild(css);

/* ---------- السياق اللي بيتبعت مع كل طلب ---------- */
function units(){try{const B={};U.forEach(u=>{const q=u.code.split('-'),b=q[0]+'-'+q[1];(B[b]=B[b]||{f:{},m:{}});(B[b].f[q[2]]=B[b].f[q[2]]||[]).push(q[3]);if(!B[b].m[q[3]])B[b].m[q[3]]=(u.spec||'')+' '+(u.ua||'')+'م'});
 return Object.keys(B).sort().map(b=>b+' | الأدوار: '+Object.keys(B[b].f).sort().map(f=>f+'['+B[b].f[f].join(',')+']').join(' ')+' | النماذج: '+Object.keys(B[b].m).map(m=>m+'='+B[b].m[m]).join('، ')).join('\n')}catch(e){return ''}}
function systems(){return [...document.querySelectorAll('#cards .card')].map(b=>{const k=((b.getAttribute('onclick')||'').match(/pick\('([^']+)'\)/)||[])[1];if(!k)return '';const S=SYS[k]||{};return k+' = '+(S.t||k)+(S.dp==='manual'?' (المقدم يدوي)':S.dp&&S.dp<1?' (مقدم '+Math.round(S.dp*100)+'%)':'')+' – '+(b.querySelector('.sub')||{}).textContent}).filter(Boolean).join('\n')}
function ctx(){let st=null;try{st=curState();delete st.name;delete st.t;delete st.ovr;if(st.v){delete st.v.name}}catch(e){}
 let snap=null;try{const p=planSnapshot();if(p)snap=p.payload;if(snap){delete snap.client;delete snap.clientTime}}catch(e){}
 let I=null;try{I=unitInfo()}catch(e){}
 return ['النهارده: '+new Date().toISOString().slice(0,10),
  'الأنظمة المتاحة للوحدة دي (sel):\n'+(systems()||'لسه مفيش وحدة متختارة – الأنظمة العادية: cash, 3, 5, 8, 10'),
  'بيمنت العقد متاح للمستخدم ده: '+(CT.ok?'أيوه':'لأ'),
  'الوحدة الحالية: '+(I&&I.u?I.u.code+' – '+(I.u.type||'')+' '+(I.u.spec||'')+' – '+(I.u.ua||'')+'م – السعر '+(I.gross||I.u.price):'مفيش'),
  'الإعدادات الحالية: '+JSON.stringify(st),
  'نتيجة البيمنت الحالي (من البرنامج): '+JSON.stringify(snap),
  'الوحدات (المبنى | الأدوار[النماذج] | النماذج):\n'+units()].join('\n\n')}

/* ---------- تطبيق الإعدادات ---------- */
const DATE=v=>/^\d{4}-\d{2}-\d{2}$/.test(String(v||''))?String(v):null;
const NUM=v=>{if(v===''||v===null||v===undefined)return '';const n=+String(v).replace(/[,\s]/g,'');return isFinite(n)?n:null};
function findUnit(c){c=String(c||'').trim().toUpperCase();if(BY[c])return c;
 const m=c.match(/([AB])?-?(\d{1,2})\D+(\d{1,2})\D+([A-Z]?\d{1,2})/);if(!m)return null;
 const bn=m[2].padStart(2,'0'),f=m[3].padStart(2,'0'),md=/^\d+$/.test(m[4])?m[4].padStart(2,'0'):m[4];
 const hit=Object.keys(BY).filter(k=>{const q=k.split('-');return q[1]===bn&&(!m[1]||q[0]===m[1])&&q[2]===f&&q[3]===md});return hit.length===1?hit[0]:null}
const SPF={spDp:NUM,spDdChk:Boolean,spFreq:v=>v==='m'?'m':'q',spQ:NUM,spStart:v=>String(Math.min(10,Math.max(0,parseInt(v)||0))),spYm:v=>['0','1','2'].includes(String(v))?String(v):null,spY:NUM,spYd:DATE,
 spYrs:v=>{const n=Math.round((+v||0)*2)/2;return n>=1&&n<=13?String(n):null},spKeep:v=>['1','9','12','h','0'].includes(String(v))?String(v):null,spExtra:v=>String(Math.min(8,Math.max(-8,parseInt(v)||0))),
 spMOn:Boolean,spMPct:NUM,spMN:v=>String(v)==='3'?'3':'2',spMD1:DATE,spMD2:DATE,spMD3:DATE};
function apply(set){const notes=[];if(!set||typeof set!=='object')return notes;
 const st=curState();st.v=st.v||{};let changed=false;
 if(set.unit){const c=findUnit(set.unit);if(c){if(typeof setUnitMode==='function')st.au=false;st.unit=c;st.v.code=c;changed=true}else notes.push('مالقتش الوحدة '+set.unit+' في البرنامج')}
 [['contract',DATE],['first',DATE],['disc',NUM],['netT',NUM],['dp',NUM]].forEach(([k,f])=>{if(set[k]!==undefined){const v=f(set[k]);if(v!==null){st.v[k]=v===''?'':String(v);changed=true;if(k==='first')st.ft=true}}});
 if(set.ddChk!==undefined){st.v.ddChk=!!set.ddChk;changed=true}
 if(set.m5Sel!==undefined&&['0','1','2'].includes(String(set.m5Sel))){st.v.m5Sel=String(set.m5Sel);changed=true}
 if(set.nx!==undefined){st.nx=Math.min(12,Math.max(-12,parseInt(set.nx)||0));changed=true}
 if(set.sk1!==undefined){st.sk1=!!set.sk1;changed=true}
 if(set.ct===true){if(CT.ok){st.ct=true;changed=true}else notes.push('بيمنت العقد مش متاح على حسابك')}
 if(set.ct===false&&CT.on){CT.on=false;try{ctLabel()}catch(e){}st.ct=false;changed=true}
 if(set.sp&&typeof set.sp==='object'){if(set.sp.on===false){st.v.spOn=false;st.sp=false}else{st.sp=true;st.v.spOn=true;Object.keys(SPF).forEach(k=>{if(set.sp[k]!==undefined){const v=SPF[k](set.sp[k]);if(v!==null)st.v[k]=v===''?'':v}})}changed=true}
 if(set.sel!==undefined&&set.sel!==null&&set.sel!==''){const k=String(set.sel);if(SYS[k]){st.sel=k;changed=true}else notes.push('النظام '+k+' مش موجود')}
 if(changed){applyState(st);try{if(st.v.spOn){const b=$('spBox');if(b)b.style.display='block'}}catch(e){}}
 if(set.sel&&SYS[String(set.sel)]&&String(sel)!==String(set.sel))notes.push('النظام ده مش متاح للوحدة دي');
 return notes}

function result(){let p=null;try{const s=planSnapshot();p=s&&s.payload}catch(e){}
 if(!p){if(typeof sel==='undefined'||!sel)return '';const pb=$('planBody');const w=pb?String(pb.innerText||'').replace(/\s+/g,' ').trim().slice(0,220):'';
  return '<div class="jaiR"><div class="rh">⚠️ البيمنت محتاج خطوة منك</div><div style="font-size:12.5px;margin:8px 0;line-height:1.6">'+E(w||'افتح البيمنت وكمّل')+'</div><div class="rb" style="grid-template-columns:1fr"><button type="button" data-a="see">📄 افتح البيمنت</button></div></div>'}
 const card=document.querySelector('#cards .card.sel'),amt=card?(card.querySelector('.amt')||{}).textContent:'';const f=n=>{try{return fmt(Math.round(+n))}catch(e){return n}};
 return '<div class="jaiR"><div class="rh">'+E(p.unit)+'<span>'+E(p.system)+(p.mode==='2MDY'?' • عقد':'')+'</span></div><div class="rg">'+
  '<div><small>السعر بعد الخصم</small><b>'+f(p.net)+'</b></div><div><small>المقدم</small><b>'+f(p.dp)+'</b></div>'+
  '<div><small>أول قسط</small><b>'+f(p.firstInst)+'</b></div><div><small>عدد الدفعات</small><b>'+E(p.installments)+'</b></div></div>'+
  (amt?'<div style="font-size:12.5px;margin:-2px 0 9px;opacity:.8">'+E(amt.trim())+'</div>':'')+
  '<div class="rb"><button type="button" data-a="see">📄 شوف البيمنت</button><button type="button" class="g" data-a="send">💬 ابعته للعميل</button></div></div>'}

/* ---------- الشاشة ---------- */
let ov=null,busy=false,rec=null;
const SUG=['عمارة 37 دور 4 نموذج 2 على 10 سنين','العميل معاه مليون مقدم والباقي على 8 سنين','خليه 5 سنين بمقدم 20%','أول سنتين قسط 100 ألف في الكوارتر والباقي عادي','أجّل دفعة الـ5% لبعد سنة','زوّد 4 كوارترات'];
function msgHTML(m){if(m.r==='u')return '<div class="jaiM u">'+E(m.t)+'</div>';if(m.r==='e')return '<div class="jaiM e">'+E(m.t)+'</div>';
 return '<div class="jaiM a">'+E(m.t)+(m.q?'<span class="q">'+E(m.q)+'</span>':'')+'</div>'+(m.res||'')}
function draw(){if(!ov)return;const L=ov.querySelector('.jaiL');
 L.innerHTML=(HIST.length?'':'<div class="jaiM a">أهلاً '+E((ses()&&ses().name||'').split(' ')[0])+' 👋 أنا JORA AI.\nقولي البيمنت اللي العميل عاوزه بكلامك – حتى لو معقد – وأنا أظبطهولك في البرنامج والحسابات بتطلع من البرنامج نفسه.</div>')+HIST.map(msgHTML).join('')+(busy?'<div class="jaiTy"><i></i><i></i><i></i></div>':'');
 L.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;close();setTimeout(()=>{if(a==='see'){const p=$('plan');p&&p.scrollIntoView({behavior:'smooth',block:'start'})}else{try{window.clientLink()}catch(e){}}},150)});
 L.scrollTop=L.scrollHeight}
function open(pre){if(ov)return;ov=document.createElement('div');ov.id='jaiOv';ov.setAttribute('data-noi18n','');const lg=jLogo();
 ov.innerHTML='<div class="jaiBox" role="dialog" aria-label="JORA AI"><div class="jaiH"><span class="jaiI">'+(lg?'<img src="'+lg+'" alt="">':'✨')+'</span><div><b>JORA <i>AI</i></b><small>مساعد البيمنت الذكي</small></div><button type="button" class="jaiN" title="محادثة جديدة">🗑️</button><button type="button" class="jaiX" aria-label="إغلاق">✕</button></div>'+
 '<div class="jaiL"></div><div class="jaiS">'+SUG.map(s=>'<button type="button">'+E(s)+'</button>').join('')+'</div><div class="jaiNote">متكتبش اسم العميل هنا – اكتبه في خانة الاسم</div>'+
 '<div class="jaiF"><button type="button" class="mic" title="اتكلم">🎙️</button><textarea rows="1" placeholder="اكتب طلب العميل…"></textarea><button type="button" class="snd" title="إرسال">➤</button></div></div>';
 document.body.appendChild(ov);const ta=ov.querySelector('textarea');
 ov.onclick=e=>{if(e.target===ov)close()};ov.querySelector('.jaiX').onclick=close;
 ov.querySelector('.jaiN').onclick=()=>{HIST=[];save();draw()};
 ov.querySelectorAll('.jaiS button').forEach(b=>b.onclick=()=>{ta.value=b.textContent;ta.focus()});
 ta.oninput=()=>{ta.style.height='auto';ta.style.height=Math.min(120,ta.scrollHeight)+'px'};
 ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&innerWidth>760){e.preventDefault();send(ta.value)}};
 ov.querySelector('.snd').onclick=()=>send(ta.value);
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition,mic=ov.querySelector('.mic');
 if(!SR)mic.style.display='none';else mic.onclick=()=>{if(rec){try{rec.stop()}catch(e){}return}rec=new SR();rec.lang='ar-EG';rec.interimResults=true;rec.continuous=false;const base=ta.value?ta.value+' ':'';
  rec.onresult=e=>{let t='';for(const r of e.results)t+=r[0].transcript;ta.value=base+t;ta.oninput()};rec.onend=()=>{rec=null;mic.classList.remove('on');if(ta.value.trim())send(ta.value)};rec.onerror=()=>{};mic.classList.add('on');try{rec.start()}catch(e){rec=null;mic.classList.remove('on')}};
 draw();chk();if(pre){ta.value=pre;send(pre)}else setTimeout(()=>{if(innerWidth>760)ta.focus()},200)}
function close(){if(rec){try{rec.stop()}catch(e){}}if(ov){ov.remove();ov=null}}
const ERR={nokey:'المساعد لسه مش متفعل – الأونر محتاج يحط مفتاح التشغيل.',limit:'خلصت عدد طلبات المساعد النهارده 🙏 كمّل بكرة أو اعمل البيمنت يدوي.',busy:'المساعد عليه ضغط دلوقتي – جرّب كمان دقيقة.',auth:'سجّل دخول تاني وجرّب.',parse:'ماقدرتش أفهم الرد – جرّب تكتب الطلب بشكل تاني.',empty:'اكتب الطلب الأول.'};
/* اتصال المساعد بالسيرفر: مهلة أطول + تفرقة بين أنواع المشاكل علشان الرسالة تبقى واضحة */
async function aiPost(body){const u=apiUrl();if(!u)throw{k:'noapi'};const ac=window.AbortController?new AbortController():null;const tm=setTimeout(()=>{try{ac&&ac.abort()}catch(e){}},90000);
 let res,txt;try{res=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),signal:ac?ac.signal:undefined});txt=await res.text()}
 catch(e){throw{k:e&&e.name==='AbortError'?'timeout':navigator.onLine===false?'offline':'net'}}finally{clearTimeout(tm)}
 try{return JSON.parse(txt)}catch(e){if(/authoriz|تفويض|التفويض|permission|إذن/i.test(txt))throw{k:'authz'};throw{k:'html',t:String(txt).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,160)}}}
function failMsg(e,own){const k=e&&e.k;
 if(k==='offline')return 'الموبايل مش متصل بالنت – اتأكد من النت وجرّب تاني.';
 if(k==='timeout')return 'المساعد أخد وقت طويل – جرّب تاني أو اكتب الطلب أقصر.';
 if(k==='authz')return own?'السيرفر محتاج إذن تشغيل المساعد (مرة واحدة): افتح مشروع Apps Script ← اختار الدالة aiTest ← تشغيل ← وافق على الأذونات.':'المساعد مش متاح دلوقتي – بلّغ الأونر.';
 if(k==='html')return own?'السيرفر رجّع صفحة خطأ بدل الرد: '+(e.t||''):'المساعد مش متاح دلوقتي – جرّب كمان شوية.';
 return 'مفيش اتصال بالسيرفر – اتأكد من النت وجرّب تاني.'}
function srvMsg(r,own){const d=String(r.detail||'');
 if(r.error==='server'&&/UrlFetchApp|permission|authoriz|إذن/i.test(d))return failMsg({k:'authz'},own);
 if(r.error==='model'){if(/API key not valid|API_KEY_INVALID/i.test(d))return own?'مفتاح AI_KEY اللي في السيرفر غلط – اعمل مفتاح جديد من aistudio.google.com وحطه مكانه.':'المساعد مش متاح دلوقتي – بلّغ الأونر.';
  if(/PERMISSION_DENIED|SERVICE_DISABLED|has not been used/i.test(d))return own?'المفتاح محتاج تفعيل Gemini API في مشروعه على جوجل (من aistudio.google.com اعمل المفتاح من جديد).':'المساعد مش متاح دلوقتي – بلّغ الأونر.';
  if(/location is not supported|FAILED_PRECONDITION/i.test(d))return own?'المفتاح ده مش شغال في المنطقة دي – فعّل الدفع على المفتاح أو استخدم مفتاح تاني.':'المساعد مش متاح دلوقتي – بلّغ الأونر.'}
 return (ERR[r.error]||'حصلت مشكلة – جرّب تاني.')+(own&&d?'\n('+d.slice(0,160)+')':'')}
let CHK=null;
async function chk(){if(CHK==='ok'||!ready())return;const own=(()=>{try{return isOwner()}catch(e){return false}})();let m='';
 try{const r=await aiPost({action:'ai',token:ses().token,check:true});if(r&&r.ok&&r.ready){CHK='ok';return}
  if(r&&r.ok&&!r.ready)m=own?'المساعد لسه مش متفعل: حط مفتاح جيميناي في السيرفر (إعدادات المشروع ← خصائص النص البرمجي ← AI_KEY) وبعدين شغّل aiTest مرة.':'المساعد لسه مش متفعل – قريب إن شاء الله.';
  else if(r&&r.error==='unknown_action')m=own?'السيرفر لسه على النسخة القديمة – انشر آخر إصدار (نشر ← إدارة عمليات النشر ← إصدار جديد).':'المساعد مش متاح دلوقتي.';
  else if(r&&!r.ok)m=srvMsg(r,own)}catch(e){m=failMsg(e,own)}
 if(m&&ov&&!HIST.some(h=>h.t===m)){HIST.push({r:'e',t:m});save();draw()}}
async function send(t){t=String(t||'').trim();if(!t||busy)return;const ta=ov&&ov.querySelector('textarea');if(ta){ta.value='';ta.oninput()}
 if(!ready()){HIST.push({r:'u',t},{r:'e',t:'المساعد محتاج نت وتسجيل دخول.'});draw();return}
 HIST.push({r:'u',t});busy=true;draw();
 const own=(()=>{try{return isOwner()}catch(e){return false}})();
 try{const msgs=HIST.filter(m=>m.r==='u'||m.r==='a').slice(-8).map(m=>({r:m.r,t:m.r==='a'?(m.raw||m.t):m.t}));
  let r=null,fail=null;
  for(let i=0;i<2&&!r;i++){try{r=await aiPost({action:'ai',token:ses().token,msgs,ctx:ctx()})}catch(e){fail=e;if(e&&(e.k==='authz'||e.k==='html'))break;await new Promise(z=>setTimeout(z,1200))}}
  const pe=m=>{if(!HIST.slice(-3).some(h=>h.r==='e'&&h.t===m))HIST.push({r:'e',t:m})};
  if(!r){pe(failMsg(fail,own))}
  else if(!r.ok){pe(r.error==='unknown_action'?(own?'السيرفر لسه على النسخة القديمة – انشر آخر إصدار.':'المساعد مش متاح دلوقتي.'):srvMsg(r,own))}
  else{const o=r.out||{};let notes=[];
   try{notes=apply(o.set)}catch(e){notes=['حصلت مشكلة وأنا بطبّق الإعدادات ('+String(e&&e.message||e).slice(0,80)+') – راجع البيمنت']}
   await new Promise(z=>setTimeout(z,350));
   const did=o.set&&Object.keys(o.set).length;let res='';try{res=did&&sel?result():''}catch(e){}
   HIST.push({r:'a',t:String(o.reply||'تمام').trim()+(notes.length?'\n⚠️ '+notes.join('\n⚠️ '):''),q:String(o.need||'').trim(),raw:JSON.stringify(o).slice(0,1800),res});
   try{sendLog({event:'ai',note:t.slice(0,300)})}catch(e){}}
 }catch(e){HIST.push({r:'e',t:'حصلت مشكلة: '+String(e&&e.message||e).slice(0,120)})}
 busy=false;save();draw()}
window.joraAI=open;

/* ---------- كارت الدخول في الصفحة ---------- */
function card(){if($('jaiCard'))return;const p=document.querySelector('.recBar');if(!p)return;const lg=jLogo();const c=document.createElement('div');c.id='jaiCard';c.className='jaiCard noprint';c.setAttribute('data-noi18n','');
 c.innerHTML='<span class="jaiI">'+(lg?'<img src="'+lg+'" alt="">':'✨')+'</span><span class="jaiT"><b>JORA <i>AI</i> ✨</b><small>قولي البيمنت اللي العميل عاوزه وأنا أعمله – حتى لو معقد</small></span><button type="button" class="jaiGo">اسأل 🎙️</button>';
 c.onclick=()=>open();p.parentElement.insertBefore(c,p)}
function init(){card()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
