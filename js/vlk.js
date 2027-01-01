/* 🏷️ لينك «المتاح بالأسعار والأنظمة» للبروكر
   البرنامج بيحسب كل وحدة متاحة بنفس حسبته (كاش / 3 / 5 / 8 / 10 سنين) وبيسجلها على السيرفر → v.html?i=ID
   الصفحة نفسها بتشيك لايف من الشيت وتخفي أي وحدة اتباعت بعد اللينك */
(function(){
const $=id=>document.getElementById(id);
const em=()=>{try{return (SES&&SES.email)||''}catch(e){return ''}},rn=()=>{try{return (SES&&SES.name)||''}catch(e){return ''}};
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const phK=()=>'pp-rep-ph:'+em();
const b64=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const mode=a=>{const m={};let b=a[0],c=0;a.forEach(x=>{x=Math.round(x);m[x]=(m[x]||0)+1;if(m[x]>c){c=m[x];b=x}});return b};
/* بيحسب كل الوحدات المتاحة بنفس حسبة البرنامج */
function build(){const keep=$('code').value,ctOn=typeof CT!=='undefined'&&CT.on,sk=typeof SKIP1!=='undefined'?SKIP1:false;
 try{if(ctOn)CT.on=false;try{SKIP1=false}catch(e){}}catch(e){}
 const out=[];
 try{const A=U.filter(u=>u.st==='Available'&&!u.bad&&!(typeof isHA==='function'&&isHA(u))&&!(typeof isBulk==='function'&&isBulk(u))&&!(typeof isContr==='function'&&isContr(u)));
  A.forEach(u=>{$('code').value=u.code;const I=unitInfo();if(!I||!(I.gross>0))return;const row=[u.code,String(u.spec||'').trim(),String(u.type||'').trim(),+u.ua||0,+(I.gArea||0),I.gross];
   const S=k=>{const net=k==='cash'?netOf(I.gross,.35):netSys(k,I.gross,0);const r=calc(k,net,0);const rows=r.rows.map(Math.round),q=mode(rows),reg=rows.filter(x=>Math.abs(x-q)<=q*.02).length,sp=rows.filter(x=>Math.abs(x-q)>q*.02);return[Math.round(net),Math.round(r.dp||0),q,reg,Math.round(r.del||0),sp.length?mode(sp):0,sp.length]};
   const c=S('cash');row.push(c[0]);['3','5','8','10'].forEach(k=>{try{row.push(S(k))}catch(e){row.push(null)}});out.push(row)})}
 finally{$('code').value=keep;try{if(ctOn)CT.on=true;SKIP1=sk}catch(e){}try{render()}catch(e){}}
 return out}
/* شكل كل نظام (مواعيد الأقساط والدفعات الخاصة) – بنسحبه من بيمنت حقيقي لوحدة واحدة علشان اللينك يعرض البيمنت كاملة */
async function templates(){const out={},keepSel=typeof sel!=='undefined'?sel:null,keepCode=$('code').value;const W=t=>new Promise(r=>setTimeout(r,t));
 try{const u=U.find(u=>u.st==='Available'&&!u.bad&&!(typeof isHA==='function'&&isHA(u))&&!(typeof isBulk==='function'&&isBulk(u)));if(!u)return out;
  $('code').value=u.code;try{sugPick(u.code)}catch(e){}await W(120);
  for(const k of ['3','5','8','10']){try{pick(k);render();await W(80);const P=window.PLAN_X;if(!P||!P.ent)continue;const c0=P.c0,mo=d=>(d.getUTCFullYear()-c0.getUTCFullYear())*12+d.getUTCMonth()-c0.getUTCMonth();
   const E=P.ent.filter(e=>/Installment/.test(String(e.l))),am=E.map(e=>Math.round(e.a)),q=mode(am);
   out[k]={m:E.map(e=>mo(e.d)),s:E.map((e,i)=>Math.abs(am[i]-q)>q*.02&&i<E.length-1?1:0),del:P.r.del>0?1:0}}catch(e){}}}
 finally{try{$('code').value=keepCode;if(keepCode)sugPick(keepCode);if(keepSel)pick(keepSel);else render()}catch(e){}}
 return out}
async function put(id,data,unit){const r=await Promise.race([apiCall({action:'linkNew',token:SES.token,id,unit,system:'المتاح للبروكر',rep:rn(),email:em(),data}),new Promise(z=>setTimeout(()=>z(null),12000))]);return !!(r&&r.ok)}
async function make(ph){if(!(typeof apiUrl==='function'&&apiUrl())||!(typeof sesOk==='function'&&sesOk()))throw new Error('offline');
 const tp=await templates();const rows=build();if(!rows.length)throw new Error('empty');const d=new Date();
 const R={...(typeof repPub==='function'?repPub(rn(),ph||''):{n:rn(),p:ph||''}),d:('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear()};
 const body=b64(JSON.stringify(rows)),CH=38000,parts=[];for(let i=0;i<body.length;i+=CH)parts.push(body.slice(i,i+CH));
 const id=lkNewId();for(let i=0;i<parts.length;i++){if(!await put(id+'c'+i,parts[i],'chunk'))throw new Error('chunk')}
 if(!await put(id,b64(JSON.stringify({v:2,ch:parts.length,r:R,n:rows.length,tp,...(()=>{try{const m={q:6,s:4};return{mq:m.q,ms:m.s,my:'2029'}}catch(e){return{}}})()})),'المتاح للبروكر'))throw new Error('head');
 try{sendLog({event:'avail-link',n:rows.length})}catch(e){}
 return location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'')+'v.html?i='+id}
const st=document.createElement('style');st.textContent=`#vlOv{position:fixed;inset:0;z-index:9500;background:#0009;display:flex;align-items:flex-end;justify-content:center;font-family:inherit;direction:rtl}
@media(min-width:760px){#vlOv{align-items:center}}
#vlOv .k{width:min(520px,100%);background:#fbfaf6;color:#14302b;border-radius:22px 22px 0 0;max-height:92vh;overflow:auto}@media(min-width:760px){#vlOv .k{border-radius:22px}}
#vlOv .hd{position:sticky;top:0;background:linear-gradient(135deg,#062a25,#0f5c52);color:#fff;padding:16px 18px;display:flex;gap:12px;align-items:center}
#vlOv .hd b{display:block;font-size:17px}#vlOv .hd small{color:#e9cf8e;font-size:12.5px;font-weight:700}
#vlOv .xx{margin-inline-start:auto;width:42px;height:42px;border-radius:50%;border:2px solid #fff;background:#ffffff1a;color:#fff;font-size:18px;cursor:pointer;flex:none}
#vlOv .bd{padding:16px}#vlOv label{display:block;font-weight:800;font-size:13px;color:#56655f;margin:8px 0 5px}
#vlOv input{width:100%;box-sizing:border-box;height:48px;border:1.5px solid #cfc6b2;border-radius:12px;padding:0 12px;font:700 16px inherit;color:#14302b;background:#fff}
#vlOv .lk{margin-top:12px;padding:12px;border-radius:12px;background:#eef5f2;font:700 13px monospace;direction:ltr;word-break:break-all;color:#0f5c52;min-height:20px}
#vlOv .bt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
#vlOv .bt>*{display:flex;align-items:center;justify-content:center;height:50px;border-radius:13px;border:1.5px solid #d8d0bf;background:#fff;color:#14302b;font:800 14.5px inherit;cursor:pointer;text-decoration:none}
#vlOv .bt .wa{background:#1fa855;border-color:#1fa855;color:#fff}#vlOv .bt .go{grid-column:1/-1;background:#0f5c52;border-color:#0f5c52;color:#fff}
#vlOv .dis{opacity:.45;pointer-events:none}#vlOv .nt{font-size:12.5px;color:#6b7a75;margin-top:10px;line-height:1.7}`;document.head.appendChild(st);
window.vlOpen=function(){if($('vlOv'))return;const o=document.createElement('div');o.id='vlOv';
 o.innerHTML=`<div class="k" role="dialog" aria-modal="true"><div class="hd"><span style="font-size:28px">🏷️</span><div><b>لينك المتاح بالأسعار والأنظمة</b><small>كل الوحدات المتاحة في كل العماير – بدل الـ PDF</small></div><button class="xx" type="button" aria-label="قفل">✕</button></div>
 <div class="bd"><label>رقمك (علشان البروكر يكلمك من اللينك)</label><input id="vlPh" type="tel" inputmode="tel" placeholder="01xxxxxxxxx" value="${(LS(phK())||'').replace(/"/g,'')}">
 <label>رقم البروكر (اختياري – علشان الواتساب يفتح على الشات بتاعه)</label><input id="vlTo" type="tel" inputmode="tel" placeholder="01xxxxxxxxx">
 <div class="bt"><button type="button" class="go" id="vlGo">⚡ اعمل اللينك</button></div>
 <div class="lk" id="vlLk">اللينك هيظهر هنا</div>
 <div class="bt"><a class="wa dis" id="vlWa" target="_blank" rel="noopener">💬 ابعته واتساب</a><button type="button" class="dis" id="vlCp">📋 انسخ</button><a class="dis" id="vlPv" target="_blank" rel="noopener" style="grid-column:1/-1">👁️ شوفه زي البروكر</a></div>
 <div class="nt">اللينك بيبقى فيه: شرح مختصر للمشروع، وكل الوحدات المتاحة عمارة عمارة، وسعر كل وحدة وأنظمتها (الكاش والمقدم والقسط لكل نظام). ولو وحدة اتباعت بعد ما بعته، بتختفي من اللينك لوحدها.</div></div></div>`;
 document.body.appendChild(o);const close=()=>o.remove();o.querySelector('.xx').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});
 let L='';const text=()=>'أهلًا 👋\nده لينك *الوحدات المتاحة في بالميرا ريزيدنس – العلمين الجديدة* 🌴\nفيه كل الوحدات المتاحة النهارده عمارة عمارة، بالأسعار وأنظمة السداد (كاش بخصم 35% لحد 10 سنين) 👇\n'+L;
 const paint=()=>{['vlWa','vlCp','vlPv'].forEach(i=>$(i).classList.toggle('dis',!L));$('vlLk').textContent=L||'اللينك هيظهر هنا';if(L){const t=String($('vlTo').value||'').replace(/[^\d]/g,''),n=t?(t.startsWith('0')?'2'+t:t):'';$('vlWa').href='https://wa.me/'+n+'?text='+encodeURIComponent(text());$('vlPv').href=L}};
 $('vlTo').oninput=paint;
 $('vlGo').onclick=async()=>{const b=$('vlGo');b.textContent='⏳ بحسب كل الوحدات وبعمل اللينك…';b.classList.add('dis');const p=$('vlPh').value.trim();if(p)LS(phK(),p);
  try{L=await make(p);b.textContent='✅ اللينك جاهز'}catch(e){b.textContent='⚠️ معرفتش أعمل اللينك – اتأكد من النت وجرّب تاني';b.classList.remove('dis')}paint()};
 $('vlCp').onclick=async()=>{try{await navigator.clipboard.writeText(text())}catch(e){}$('vlCp').textContent='✓ اتنسخ';setTimeout(()=>$('vlCp').textContent='📋 انسخ',1500)}};
window.vlBuildRows=build;
})();
