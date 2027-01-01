/* ===== PMB:brk – تاب «البروكر»: كل اللي السيلز محتاجه علشان يشرح بالميرا لبروكر =====
   المحتوى نفسه في js/bkdata.js (نفس كلام لينك البروكر b.html وملف الـ PDF). */
(function(){
const $=id=>document.getElementById(id),E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const em=()=>{try{return (SES&&SES.email)||''}catch(e){return ''}},rn=()=>{try{return (SES&&SES.name)||''}catch(e){return ''}};
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const phK=()=>'pp-rep-ph:'+em(),fmt=n=>Math.round(+n||0).toLocaleString('en-US');
const css=document.createElement('style');css.textContent=`
#bkOv{position:fixed;inset:0;z-index:8000;background:var(--bg,#f6f1e6);overflow:auto;-webkit-overflow-scrolling:touch;direction:rtl;font-family:Cairo,Tahoma,sans-serif;color:var(--ink,#14302b);padding-bottom:110px;animation:bkF .25s both}
@keyframes bkF{from{opacity:0;transform:translateY(12px)}}
#bkOv .bkW{max-width:760px;margin:0 auto;padding:0 14px}
#bkOv .bkH{position:relative;overflow:hidden;margin:0 -14px 14px;padding:calc(env(safe-area-inset-top,0px) + 22px) 18px 22px;color:#fff;background:linear-gradient(160deg,rgba(6,42,37,.55),rgba(6,42,37,.92)),url(media/aqua.jpg) center/cover;border-radius:0 0 28px 28px}
#bkOv .bkH .x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);left:12px;border:0;background:rgba(255,255,255,.16);color:#fff;border-radius:12px;padding:7px 12px;font:inherit;font-weight:700;cursor:pointer}
#bkOv .bkH small{display:inline-block;font-size:12px;font-weight:700;color:#e9cf8e;background:rgba(233,207,142,.15);border:1px solid rgba(233,207,142,.35);padding:4px 10px;border-radius:99px}
#bkOv .bkH .bkT1{margin:10px 0 6px;font-size:26px;font-weight:800;line-height:1.3}#bkOv .bkH .bkT1 b{color:#e9cf8e}
#bkOv .bkH p{margin:0;font-size:13.5px;opacity:.9;line-height:1.8}
#bkOv .bkA{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px}
#bkOv .bkA button{border:0;border-radius:18px;padding:14px 12px;text-align:right;font:inherit;cursor:pointer;color:#fff;background:#0f5c52;box-shadow:0 12px 24px -16px rgba(15,92,82,.9);line-height:1.4}
#bkOv .bkA button i{font-style:normal;font-size:24px;display:block;margin-bottom:4px}#bkOv .bkA button b{display:block;font-size:14.5px}#bkOv .bkA button small{font-size:11.5px;opacity:.8}
#bkOv .bkA button.g{background:linear-gradient(135deg,#e9cf8e,#c9a85f);color:#14302b}#bkOv .bkA button.w{background:#25a35a}#bkOv .bkA button.d{background:#17324d}
#bkOv .bkC{background:var(--card,#fff);border:1px solid var(--line,#e5dccb);border-radius:20px;padding:14px;margin-bottom:10px}
#bkOv .bkC h3{margin:0 0 10px;font-size:16px;display:flex;align-items:center;gap:8px}
#bkOv .bkP{font-size:14.5px;line-height:2;background:linear-gradient(135deg,rgba(233,207,142,.2),rgba(15,92,82,.08));border-radius:14px;padding:12px}
#bkOv .bkRow{display:flex;gap:8px;margin-top:10px}#bkOv .bkRow button{flex:1;border:1px solid var(--line,#e5dccb);background:var(--bg,#fff);color:inherit;border-radius:12px;padding:10px;font:inherit;font-weight:800;font-size:13px;cursor:pointer}
#bkOv .bkT{width:100%;border-collapse:collapse;font-size:13.5px}#bkOv .bkT th{font-size:11.5px;color:#fff;background:#0f5c52;padding:7px 6px;text-align:right}#bkOv .bkT th:first-child{border-radius:0 10px 0 0}#bkOv .bkT th:last-child{border-radius:10px 0 0 0}
#bkOv .bkT td{padding:9px 6px;border-bottom:1px solid var(--line,#eee)}#bkOv .bkT tr.gd td{background:rgba(47,122,61,.09)}#bkOv .bkT tr.gd b{color:#2f7a3d}#bkOv .bkT td.n{direction:ltr;text-align:right;font-weight:700}#bkOv .bkT b{color:#0f5c52}
#bkOv details{background:var(--card,#fff);border:1px solid var(--line,#e5dccb);border-radius:18px;margin-bottom:8px;padding:0 14px}
#bkOv summary{list-style:none;cursor:pointer;padding:14px 0;font-weight:800;font-size:15px;display:flex;align-items:center;gap:8px}#bkOv summary::-webkit-details-marker{display:none}
#bkOv summary:after{content:"▾";margin-inline-start:auto;color:#b8964e;transition:.2s}#bkOv details[open] summary:after{transform:rotate(180deg)}
#bkOv details>div{padding-bottom:14px;font-size:14px;line-height:1.9}
#bkOv .li{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-bottom:1px dashed var(--line,#eee)}#bkOv .li:last-child{border:0}#bkOv .li i{font-style:normal;font-size:20px;flex:0 0 26px;text-align:center}#bkOv .li b{display:block}#bkOv .li span{font-size:12.5px;opacity:.75}
#bkOv .bkMp{position:relative;aspect-ratio:1600/969;border-radius:14px;overflow:hidden;background:url(media/mp_clean.jpg) center/cover;cursor:zoom-in}#bkOv .bkMp em,#bkOv .bkMl em{font-style:normal;width:22px;height:22px;border-radius:50%;background:#e9cf8e;color:#14302b;border:2px solid #fff;display:inline-grid;place-items:center;font-weight:900;font-size:11px;box-shadow:0 2px 6px rgba(0,0,0,.5)}#bkOv .bkMp em{position:absolute;transform:translate(-50%,-50%)}#bkOv .bkMl{display:grid;grid-template-columns:1fr 1fr;gap:6px 10px;margin-top:10px;font-size:12.5px}#bkOv .bkMl span{display:flex;gap:6px;align-items:center}#bkOv .bkMl em{flex:0 0 auto}
#bkOv .num{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#bkOv .num div{text-align:center;background:rgba(15,92,82,.07);border-radius:12px;padding:8px 4px}#bkOv .num b{display:block;font-size:18px;color:#0f5c52;direction:ltr}#bkOv .num span{font-size:10.5px;line-height:1.4;display:block}
#bkOv .com{display:grid;grid-template-columns:1fr 1fr;gap:8px}#bkOv .com div{text-align:center;border-radius:16px;padding:14px 6px;background:linear-gradient(135deg,#e9cf8e,#c9a85f);color:#14302b}#bkOv .com b{display:block;font-size:34px;line-height:1.1}#bkOv .com span{font-size:12px;font-weight:800}
#bkOv .q b{display:block;color:#0f5c52}#bkOv .q{padding:8px 0;border-bottom:1px dashed var(--line,#eee)}
#bkSh{position:fixed;inset:0;z-index:9100;background:rgba(6,24,20,.55);display:flex;align-items:flex-end;justify-content:center;direction:rtl;font-family:Cairo,Tahoma,sans-serif}
#bkSh .b{width:100%;max-width:520px;background:var(--card,#fff);color:var(--ink,#14302b);border-radius:24px 24px 0 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 16px);animation:bkU .3s cubic-bezier(.2,1.2,.4,1) both}
@keyframes bkU{from{transform:translateY(40%)}}
#bkSh .utC{display:flex;flex-wrap:wrap;gap:6px}#bkSh .utC button{border:1.5px solid var(--line,#e5dccb);background:transparent;color:inherit;border-radius:99px;padding:7px 14px;font:inherit;font-size:13px;font-weight:800;cursor:pointer}#bkSh .utC button.on{background:#0f5c52;border-color:#0f5c52;color:#fff}
#bkSh h3{margin:0 0 4px}#bkSh p{margin:0 0 12px;font-size:13px;opacity:.8;line-height:1.7}
#bkSh label{display:block;font-size:12px;font-weight:800;margin:8px 0 4px}#bkSh input{width:100%;box-sizing:border-box;border:1.5px solid var(--line,#e5dccb);border-radius:12px;padding:11px;font:inherit;font-size:15px;background:var(--bg,#fff);color:inherit}
#bkSh .bt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}#bkSh .bt button{border:0;border-radius:13px;padding:13px 8px;font:inherit;font-weight:800;cursor:pointer}
#bkSh .lk{margin-top:10px;font-size:12px;direction:ltr;text-align:left;word-break:break-all;background:rgba(15,92,82,.07);border:1px dashed rgba(15,92,82,.35);border-radius:10px;padding:8px 10px;color:#0f5c52}
#bkSh .bt a{display:flex;align-items:center;justify-content:center;text-decoration:none;border-radius:13px;padding:13px 8px;font-weight:800}
#bkSh .dis{opacity:.45;pointer-events:none}#bkSh .sh{background:#17324d;color:#fff}
#bkSh .wa{background:#25a35a;color:#fff;grid-column:1/-1;font-size:15px}#bkSh .cp{background:#0f5c52;color:#fff}#bkSh .pv{background:rgba(15,92,82,.1);color:#0f5c52}
@media print{#bkOv,#bkSh{display:none!important}}`;
document.head.appendChild(css);

/* المتاح دلوقتي من الوحدات */
const GD=u=>/garden/i.test(u.type)||(u.fl==='ground'&&+u.ga>0);
const TY=[['استوديو',u=>(/studio/i.test(u.type)||/studio/i.test(u.spec))&&!((+u.ga||0)>0)],['غرفة',u=>/^1 BED$/i.test(String(u.spec).trim())&&!((+u.ra||0)>0)&&!((+u.ga||0)>0)],['غرفتين',u=>/^2 BED$/i.test(String(u.spec).trim())&&!((+u.ra||0)>0)&&!((+u.ga||0)>0)],['3 غرف',u=>/^3 BED$/i.test(String(u.spec).trim())&&!((+u.ra||0)>0)&&!((+u.ga||0)>0)],['بنتهاوس',u=>(+u.ra||0)>0],['🌿 أرضي بجاردن خاص',GD]];
function avail(){const out=[];try{const L=U.filter(u=>u.st==='Available'&&!(typeof isHA==='function'&&isHA(u))&&!(typeof isBulk==='function'&&isBulk(u)));
 TY.forEach(([t,f])=>{const a=L.filter(f);if(!a.length)return;const ar=a.map(u=>+u.ua||0),pr=a.map(u=>+u.price||0).filter(x=>x>0);out.push([t,a.length,Math.min(...ar),Math.max(...ar),pr.length?Math.min(...pr):0])})}catch(e){}return out}
const b64=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function bLink(ph){const d=new Date(),R={ut:UT.slice(),...(typeof repPub==='function'?repPub(rn(),ph||''):{n:rn(),p:ph||''}),d:('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear(),a:avail()};
 return location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'')+'b.html#r='+b64(JSON.stringify(R))}
/* لينك قصير: بيتسجل على السيرفر (زي لينك العميل) → b.html?i=ID – ولو السيرفر مش متاح بيرجع اللينك الطويل */
async function bShort(ph){const R={ut:UT.slice(),...(typeof repPub==='function'?repPub(rn(),ph||''):{n:rn(),p:ph||''}),d:new Date().toLocaleDateString('en-GB'),a:avail()},base=location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'');
 try{if(window.lkReg&&window.lkNewId){const id=lkNewId();const ok=await lkReg(id,'عرض البروكر','بالميرا للبروكرز',b64(JSON.stringify(R)));if(ok)return base+'b.html?i='+id}}catch(e){}
 return bLink(ph)}
let UT=[];const UTS=[['st','استوديو'],['1','غرفة'],['2','غرفتين'],['3','3 غرف'],['ph','بنتهاوس'],['stg','🌿 استوديو بجاردن'],['1g','🌿 غرفة بجاردن'],['2g','🌿 غرفتين بجاردن'],['3g','🌿 3 غرف بجاردن']];
function share(){UT=[];const ph=LS(phK())||'';const o=document.createElement('div');o.id='bkSh';o.setAttribute('data-noi18n','');
 o.innerHTML='<div class="b"><h3>📤 ابعت عرض بالميرا للبروكر</h3><p>لينك فيه المطور والموقع والماستر بلان والوحدات المتاحة النهارده وأنظمة السداد والعمولة – وبيانات تواصلك علشان يكلمك. ولما يفتحه هيجيلك إشعار 🔔</p><label>رقمك (البروكر يكلمك منه)</label><input id="bkPh" type="tel" inputmode="tel" placeholder="01xxxxxxxxx" value="'+E(ph)+'">'+(typeof ownIdentBox==='function'?ownIdentBox():'')+'<label>البروكر بيسأل على إيه؟ (اختياري – اللينك هيفتح على الوحدات دي بالمساحات وسعر المتر)</label><div class="utC">'+UTS.map(t=>'<button type="button" data-ut="'+t[0]+'">'+t[1]+'</button>').join('')+'</div>'+'<label>رقم البروكر (اختياري – علشان يفتح الشات على طول)</label><input id="bkTo" type="tel" inputmode="tel" placeholder="01xxxxxxxxx"><div class="lk" id="bkLk">⏳ بيتعمل اللينك…</div><div class="bt"><a class="wa dis" id="bkWa" target="_blank" rel="noopener">💬 ابعته واتساب</a><button type="button" class="cp dis" id="bkCp">📋 انسخ الرسالة</button><a class="pv" id="bkPv" target="_blank" rel="noopener">👁️ شوفه زي البروكر</a>'+(navigator.share?'<button type="button" class="sh dis" id="bkSs">📤 مشاركة</button>':'')+'</div></div>';
 document.body.appendChild(o);o.onclick=e=>{if(e.target===o)o.remove()};
 let L='',busy=0;
 const utN=()=>UT.map(k=>(UTS.find(t=>t[0]===k)||[,''])[1]).join(' و ');
 const text=()=>'أهلًا 👋\nده عرض مشروع *بالميرا ريزيدنس – العلمين الجديدة* من المعمرون العرب 🌴\n'+(UT.length?'🔎 فيه الوحدات المتاحة *'+utN()+'* بكل المساحات وأقل وأعلى سعر متر.\n':'')+'وفيه كل حاجة: المطور، الموقع، الماستر بلان، الوحدات المتاحة النهارده، أنظمة السداد لحد 10 سنين، و*عمولتك '+BK.com.main+' + '+BK.com.spot+' On-Spot* 💰\n'+L;
 const paint=()=>{const ready=!!L;o.querySelectorAll('.bt .dis,.bt [data-r]').forEach(x=>{x.classList.toggle('dis',!ready);x.setAttribute('data-r','1')});
  $('bkLk').textContent=L||'⏳ بيتعمل اللينك…';const to=String($('bkTo').value||'').replace(/[^\d]/g,''),n=to?(to.startsWith('0')?'2'+to:to):'';
  if(ready)$('bkWa').href='https://wa.me/'+n+'?text='+encodeURIComponent(text());$('bkPv').href=bLink($('bkPh').value.trim())+'&pv=1'};
 const build=async()=>{if(busy)return;busy=1;L='';paint();const p=$('bkPh').value.trim();if(p)LS(phK(),p);try{L=await bShort(p)}catch(e){L=bLink(p)}busy=0;paint()};
 $('bkPh').addEventListener('change',build);{const oi=o.querySelector('[data-oi]');if(oi)oi.addEventListener('change',()=>setTimeout(build,0))}$('bkTo').addEventListener('input',paint);
 o.querySelectorAll('.utC button').forEach(b=>b.onclick=()=>{const k=b.dataset.ut,i=UT.indexOf(k);if(i<0)UT.push(k);else UT.splice(i,1);b.classList.toggle('on',i<0);build()});
 $('bkWa').addEventListener('click',e=>{if(!L){e.preventDefault();return}try{sendLog({event:'broker-link'})}catch(x){}});
 $('bkCp').onclick=()=>{if(!L)return;const t=text();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{$('bkCp').textContent='✅ اتنسخت'}).catch(()=>{prompt('انسخ الرسالة',t)})};
 if($('bkSs'))$('bkSs').onclick=()=>{if(!L)return;navigator.share({text:text()}).catch(()=>{})};
 build()}
function pdf(){const u='docs/broker-palmeira.pdf';try{sendLog({event:'broker-pdf'})}catch(e){}window.open(u,'_blank')}
function open(){close();const B=window.BK;if(!B)return;const o=document.createElement('div');o.id='bkOv';o.setAttribute('data-noi18n','');const A=avail();
 const tot=A.reduce((s,a)=>s+a[1],0);
 o.innerHTML='<div class="bkW"><div class="bkH"><button class="x" type="button">✕</button><small>🤝 للبروكرز</small><div class="bkT1">اشرح <b>بالميرا</b> للبروكر</div><p>كل المعلومات والملفات اللي هتحتاجها – ابعت اللينك، أو افتح الـ PDF قدامه، أو اشرح من هنا.</p></div>'+
 '<div class="bkA"><button type="button" class="w" data-a="share"><i>📤</i><b>ابعت عرض البروكر</b><small>لينك بعرض بصري كامل</small></button><button type="button" class="g" data-a="pdf"><i>📄</i><b>Broker Kit PDF</b><small>تعرضه في الاجتماع</small></button><button type="button" data-a="av"><i>📣</i><b>صورة المتاح</b><small>المتاح النهارده كصورة</small></button><button type="button" class="d" data-a="inv"><i>🏢</i><b>كل الوحدات</b><small>شيت الوحدات</small></button><button type="button" class="g" data-a="vlk" style="grid-column:1/-1"><i>🏷️</i><b>لينك المتاح بالأسعار والأنظمة</b><small>كل الوحدات المتاحة عمارة عمارة بالمقدم والقسط – بدل الـ PDF</small></button></div>'+
 '<div class="bkC"><h3>⚡ بالميرا في 30 ثانية</h3><div class="bkP">'+E(B.pitch)+'</div><div class="bkRow"><button type="button" data-a="cpp">📋 انسخ الكلام</button><button type="button" data-a="wap">💬 ابعته واتساب</button></div></div>'+
 '<div class="bkC"><h3>🏢 المتاح دلوقتي <small style="font-weight:600;font-size:12px;opacity:.7">('+tot+' وحدة)</small></h3>'+(A.length?'<table class="bkT"><tr><th>النوع</th><th>متاح</th><th>المساحة م²</th><th>يبدأ من</th></tr>'+A.map(a=>'<tr'+(/أرضي/.test(a[0])?' class="gd"':'')+'><td><b>'+E(a[0])+'</b></td><td>'+a[1]+'</td><td class="n">'+(B.area&&B.area[a[0]]?B.area[a[0]]:a[2]+(a[3]!==a[2]?' – '+a[3]:''))+'</td><td class="n">'+(a[4]?fmt(a[4]):'—')+'</td></tr>').join('')+'</table><p style="margin:10px 0 0;font-size:13px;font-weight:700;color:#2f7a3d">'+E(B.garden)+'</p>':'<p style="margin:0;opacity:.7">مفيش بيانات وحدات دلوقتي</p>')+'</div>'+
 '<div class="bkC"><h3>📊 بالأرقام</h3><div class="num">'+B.nums.map(n=>'<div><b>'+(+n[0]).toLocaleString('en-US')+'</b><span>'+E(n[1]?n[1]+' ':'')+E(n[2])+'</span></div>').join('')+'</div></div>'+
 '<div class="bkC"><h3>🛰️ الموقع من فوق – اشرح المنطقة</h3><div id="bkAer"></div></div>'+
 '<div class="bkC"><h3>🗺️ الماستر بلان</h3><div class="bkMp" onclick="window.open(\'media/mp_clean.jpg\',\'_blank\')">'+B.mp.map(p=>'<em style="left:'+p.x+'%;top:'+p.y+'%">'+p.n+'</em>').join('')+'</div><div class="bkMl">'+B.mp.map(p=>'<span><em>'+p.n+'</em>'+E(p.t)+'</span>').join('')+'</div></div>'+
 '<div class="bkC"><h3>💰 العمولة</h3><div class="com"><div><b>'+E(B.com.main)+'</b><span>'+E(B.com.mainT)+'</span></div><div><b>'+E(B.com.spot)+'</b><span>'+E(B.com.spotT)+'</span></div></div><p style="margin:10px 0 0;font-size:13px;opacity:.8">'+E(B.com.note)+'</p></div>'+
 det('🔥','ليه بالميرا أسهل ديل',B.why.map(w=>'<div class="li"><i>'+w[0]+'</i><div><b>'+E(w[1])+'</b><span>'+E(w[2])+'</span></div></div>').join(''))+
 det('⚖️','اطمّن قانونيًا – وطمّن البروكر',B.legal.map(w=>'<div class="li"><i>'+w[0]+'</i><div><b>'+E(w[1])+'</b><span>'+E(w[2])+'</span></div></div>').join('')+'<div class="bkRow" style="flex-wrap:wrap">'+B.licenses.map(x=>'<button type="button" onclick="window.open(\''+x[1]+'\',\'_blank\')">📜 رخصة '+E(x[0])+'</button>').join('')+'</div>')+
 det('🏛️','المطور – '+B.dev.name,'<p style="margin:0 0 8px">'+E(B.dev.about)+'</p>'+B.dev.projects.map(p=>'<div class="li"><i>🏢</i><div><b>'+E(p[0])+'</b><span>'+E(p[1])+'</span></div></div>').join('')+B.dev.group.map(g=>'<div class="li"><i>'+g[0]+'</i><div><b>'+E(g[1])+'</b><span>'+E(g[2])+'</span></div></div>').join(''))+
 det('📍','الموقع',B.loc.map(l=>'<div class="li"><i>'+l[0]+'</i><div><b>'+E(l[1])+'</b><span>'+E(l[2])+'</span></div></div>').join(''))+
 det('🗺️','الماستر بلان نقطة نقطة',B.mp.map(p=>'<div class="li"><i>'+p.ic+'</i><div><b>'+p.n+'. '+E(p.t)+'</b><span>'+E(p.d)+'</span></div></div>').join('')+B.extra.map(x=>'<div class="li"><i>'+x[0]+'</i><div><b>'+E(x[1])+'</b><span>'+E(x[2])+'</span></div></div>').join(''))+
 det('💳','أنظمة السداد الرسمية – بالتفصيل',B.sys.map(s=>'<div class="li"><i>'+(s.k==='cash'?'💵':'📅')+'</i><div><b>'+E(s.t)+' – '+E(s.h)+'</b><span>'+s.st.map(x=>E(x[1])+(x[2]?' ('+E(x[2])+')':'')).join('<br>')+'</span></div></div>').join('')+'<p style="margin:8px 0 0">💡 '+E(B.dd)+'<br>🧾 '+E(B.maint)+'</p>')+
 det('🙋','العميل هيسأل… وانت ترد',B.obj.map(q=>'<div class="q"><b>'+E(q[0])+'</b>'+E(q[1])+'</div>').join(''))+
 det('🤝','إزاي نشتغل مع البروكر',B.steps.map(s=>'<div class="li"><i>'+s[0]+'</i><div><b>'+E(s[1])+'</b><span>'+E(s[2])+'</span></div></div>').join(''))+
 '</div>';
 document.body.appendChild(o);document.body.classList.add('acOpen');try{window.AER&&AER.mount(o.querySelector('#bkAer'))}catch(e){}
 o.querySelector('.x').onclick=close;
 o.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
  if(a==='share')share();else if(a==='pdf')pdf();else if(a==='av'){close();try{avOpen()}catch(e){}}else if(a==='inv'){close();try{invOpen()}catch(e){}}else if(a==='vlk'){close();try{vlOpen()}catch(e){}}
  else if(a==='cpp'){(navigator.clipboard?navigator.clipboard.writeText(B.pitch):Promise.reject()).then(()=>{b.textContent='✅ اتنسخ'}).catch(()=>{})}
  else if(a==='wap')window.open('https://wa.me/?text='+encodeURIComponent(B.pitch),'_blank')});
 try{sendLog({event:'broker-tab'})}catch(e){}}
function det(ic,t,body){return '<details><summary>'+ic+' '+E(t)+'</summary><div>'+body+'</div></details>'}
function close(){const o=$('bkOv');if(o)o.remove();const s=$('bkSh');if(s)s.remove();document.body.classList.remove('acOpen')}
window.brkOpen=open;window.brkClose=close;window.brkLink=bLink;
})();
