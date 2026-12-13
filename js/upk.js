/* ===== 🗺️ اختار وحدتك بنفسك – ماستر بلان لايف من شيت المتاح =====
   UPK.open({ctx:'app'|'client'|'broker', units:[...]|null, price:bool, sales:'', client:'', onPlan:fn(code)})
   الحجز مش بيقفل الوحدة – بيفتح واتساب الإدارة برسالة جاهزة فيها الكود والعميل والسيلز */
(function(){
const RES_WA='201044425321';
const LIVE_ID='1ggym9zId0hcWslyb3kFkxzSmQeQIyVyTn6dL7ggacZM',LIVE_GID='870853918';
// أماكن العمارات المعروضة على الماستر بلان (نسبة من عرض/طول الصورة 1600×969)
const POS={'A-37':[55.3,49.5,'r'],'A-38':[50.9,56.2,'l'],'A-39':[46.9,63.5,'r'],'A-41':[32.5,70.2,'r'],'A-42':[26.6,70.2,'l'],'B-20':[85.6,12.9,'l'],'B-31':[86.9,20.1,'l']};
const ST={Available:['av','متاح'],Hold:['ho','محجوز'],Sold:['so','مباع']};
const FIL=[['all','الكل'],['st','استوديو'],['1','غرفة'],['2','غرفتين'],['3','3 غرف'],['ph','بنتهاوس'],['gd','بجاردن']];
const S={o:null,U:[],T:{},f:'all',b:null,live:0};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=v=>(+v||0).toLocaleString('en-US',{maximumFractionDigits:2});
const lnum=v=>{if(typeof v==='number')return v;if(v==null)return 0;let t=String(v).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/,|\s/g,'');t=t.replace(/[^0-9.\-]/g,'');const n=parseFloat(t);return isNaN(n)?0:n};
const flN=u=>+String(u.code).split('-')[2]||0;
const flT=f=>f===0?'الأرضي':'الدور '+f;
const spAr=u=>{const s=String(u.spec||'');if(/studio/i.test(s))return 'استوديو';const m=s.match(/(\d+)\s*BED(?:\s*\+\s*(\d+))?/i);if(!m)return s;const n=+m[1];return (n===1?'غرفة':n===2?'غرفتين':n+' غرف')+(m[2]?' + '+m[2]:'')};
const spS=u=>{const s=String(u.spec||'');if(/studio/i.test(s))return 'ST';const m=s.match(/(\d+)\s*BED(?:\s*\+\s*(\d+))?/i);return m?(m[2]?m[1]+'+'+m[2]:m[1]+'BR'):''};
const kind=u=>/pent/i.test(u.type)?'بنتهاوس':/garden/i.test(u.type)||+u.ga>0?'أرضي بجاردن':'شقة';
function match(u){const f=S.f,s=String(u.spec||'');if(f==='all')return true;if(f==='st')return /studio/i.test(s);if(f==='ph')return /pent/i.test(u.type);if(f==='gd')return +u.ga>0;const m=s.match(/(\d+)\s*BED/i);return !!m&&!/studio/i.test(s)&&m[1]===f&&!/pent/i.test(u.type)}
function build(list){S.U=list.filter(u=>u&&/^[A-Z]-\d{2}-\d{2}-[A-Z0-9]+$/i.test(u.code)&&ST[u.st]);S.T={};S.U.forEach(u=>{const b=u.code.split('-').slice(0,2).join('-').toUpperCase();(S.T[b]=S.T[b]||[]).push(u)})}
function jsonp(){return new Promise((res,rej)=>{const cb='upkL'+Date.now()+Math.floor(Math.random()*1e4);let done=false;const sc=document.createElement('script');const fin=()=>{done=true;try{delete window[cb]}catch(e){window[cb]=undefined}sc.remove()};window[cb]=d=>{if(done)return;fin();res(d)};sc.onerror=()=>{if(done)return;fin();rej(new Error('net'))};setTimeout(()=>{if(!done){fin();rej(new Error('timeout'))}},9000);sc.src='https://docs.google.com/spreadsheets/d/'+LIVE_ID+'/gviz/tq?gid='+LIVE_GID+'&tqx=out:json;responseHandler:'+cb+'&_='+Date.now();document.head.appendChild(sc)})}
function parse(d){const out=[];((d.table&&d.table.rows)||[]).forEach(r=>{const c=r.c||[],g=i=>c[i]?((c[i].v!==null&&c[i].v!==undefined)?c[i].v:c[i].f):null,code=String(g(1)||'').trim().toUpperCase();if(!/^[A-Z]-\d{2}-\d{2}-[A-Z0-9]+$/.test(code))return;let st=String(g(3)||'').trim();st=st?st[0].toUpperCase()+st.slice(1).toLowerCase():'';const ua=lnum(g(11)),pm=lnum(g(12)),ga=lnum(g(13)),gp=lnum(g(14)),ra=lnum(g(15)),rp=lnum(g(16));out.push({code,st,type:String(g(5)||'').trim(),spec:String(g(6)||'').trim(),ua,ga,ra,price:ua*pm+ga*gp+ra*rp})});return out}

function css(){if(document.getElementById('upkCss'))return;const s=document.createElement('style');s.id='upkCss';s.textContent=`
#upkOv{position:fixed;inset:0;z-index:9500;background:#071f1b;color:#eef5f2;overflow:auto;font-family:Cairo,Tahoma,sans-serif;direction:rtl;-webkit-overflow-scrolling:touch}
#upkOv *{box-sizing:border-box}
#upkOv .uH{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:10px;padding:12px 16px;background:linear-gradient(180deg,#0b3d35,#0a342e);border-bottom:1px solid rgba(201,168,95,.35)}
#upkOv .uH h2{margin:0;font-size:19px;font-weight:900;flex:1;color:#fff;display:block;border:0;padding:0;background:none}#upkOv .uH h2:before,#upkOv .uH h2:after{display:none!important;content:none!important}@media(max-width:600px){#upkOv .uH h2{font-size:17px}#upkOv .uC{flex-basis:54px;padding:5px 2px}#upkOv .uC b{font-size:12px}#upkOv .uC span{font-size:9.5px}#upkOv .uR>span{flex-basis:48px;font-size:11px}}#upkOv .uH h2 small{display:block;font-size:12px;color:#c9e3d8;font-weight:600}
#upkOv .uX{border:0;background:rgba(255,255,255,.12);color:#fff;width:40px;height:40px;border-radius:12px;font-size:20px;cursor:pointer}
#upkOv .uW{max-width:1100px;margin:0 auto;padding:14px 16px 90px}
#upkOv .uLg{display:flex;gap:12px;flex-wrap:wrap;font-size:13px;font-weight:700;margin:2px 0 10px;color:#c9e3d8}#upkOv .uLg i{display:inline-block;width:12px;height:12px;border-radius:4px;margin-left:5px;vertical-align:-1px}
.upk-av{background:#1faa6b}.upk-ho{background:#e0a92e}.upk-so{background:#c94a44}
#upkOv .uF{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:10px;scrollbar-width:none}#upkOv .uF::-webkit-scrollbar{display:none}
#upkOv .uF button{flex:0 0 auto;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#eef5f2;border-radius:30px;padding:7px 14px;font:700 13px Cairo,sans-serif;cursor:pointer}
#upkOv .uF button.on{background:#c9a85f;color:#1b1406;border-color:#c9a85f}
#upkOv .uM{position:relative;aspect-ratio:1600/969;border-radius:18px;overflow:hidden;background:#0d4a41 url(media/mp_clean.jpg) center/100% 100% no-repeat;box-shadow:0 14px 40px rgba(0,0,0,.45)}
#upkOv .uM:after{content:'';position:absolute;inset:0;background:rgba(4,20,17,.28);pointer-events:none}
#upkOv .uP{position:absolute;z-index:2;display:flex;align-items:center;gap:4px;direction:ltr;transform:translate(-13px,-13px);border:0;cursor:pointer;background:none;padding:0;font-family:inherit}
#upkOv .uP.l{flex-direction:row-reverse;transform:translate(calc(-100% + 13px),-13px)}
#upkOv .uP i{position:relative;font-style:normal;width:26px;height:26px;border-radius:50%;background:#1faa6b;color:#fff;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 0 0 0 rgba(31,170,107,.7),0 3px 10px rgba(0,0,0,.45);animation:upkPulse 1.8s infinite}
#upkOv .uP b{background:#fff;color:#0b3d35;border-radius:8px;padding:2px 6px;font-size:11.5px;font-weight:900;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,.4)}
#upkOv .uP.z i{background:#8a8f8d;animation:none}#upkOv .uP.z{opacity:.8}
#upkOv .uP.sel i{background:#c9a85f;color:#1b1406}#upkOv .uP.sel b{background:#c9a85f;color:#1b1406}
@keyframes upkPulse{0%{box-shadow:0 0 0 0 rgba(31,170,107,.7),0 3px 10px rgba(0,0,0,.45)}70%{box-shadow:0 0 0 12px rgba(31,170,107,0),0 3px 10px rgba(0,0,0,.45)}100%{box-shadow:0 0 0 0 rgba(31,170,107,0),0 3px 10px rgba(0,0,0,.45)}}
@media(max-width:600px){#upkOv .uP{transform:translate(-10px,-10px)}#upkOv .uP.l{transform:translate(calc(-100% + 10px),-10px)}#upkOv .uP i{width:20px;height:20px;font-size:10px;border-width:1.5px}#upkOv .uP b{font-size:9.5px;padding:1px 4px}}
#upkOv .uBs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:12px 0}
#upkOv .uBs button{border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;border-radius:14px;padding:10px 12px;text-align:right;cursor:pointer;font-family:inherit}
#upkOv .uBs button b{display:block;font-size:16px;font-weight:900}#upkOv .uBs button span{font-size:12.5px;color:#9fd8bd;font-weight:700}
#upkOv .uBs button.sel{border-color:#c9a85f;background:rgba(201,168,95,.16)}#upkOv .uBs button.z span{color:#9aa5a2}
#upkOv .uG{margin-top:6px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:14px}
#upkOv .uG h3{margin:0 0 10px;font-size:18px;font-weight:900}#upkOv .uG h3 small{font-size:13px;color:#9fd8bd;font-weight:700;margin-right:8px}
#upkOv .uGs{overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:4px}#upkOv .uR{display:flex;gap:6px;align-items:stretch;margin-bottom:6px;width:max-content;min-width:100%}
#upkOv .uR>span{flex:0 0 64px;display:flex;align-items:center;font-size:12px;font-weight:800;color:#c9e3d8;position:sticky;right:0;z-index:1;background:#0c2925;padding-left:4px}
#upkOv .uR>div{flex:1;display:flex;gap:5px;flex-wrap:nowrap}
#upkOv .uC{flex:0 0 62px;border:0;border-radius:10px;padding:6px 4px;color:#fff;cursor:pointer;font-family:inherit;line-height:1.25;text-align:center}
#upkOv .uC b{display:block;font-size:13px;font-weight:900}#upkOv .uC span{display:block;font-size:10.5px;font-weight:700;opacity:.92}
#upkOv .uC.upk-so{opacity:.55}#upkOv .uC.off{opacity:.18}
#upkOv .uE{text-align:center;padding:40px 10px;color:#c9e3d8;font-weight:700}
#upkMd{position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;font-family:Cairo,Tahoma,sans-serif;direction:rtl}
#upkMd .uK{width:min(520px,100%);max-height:92vh;overflow:auto;background:#fff;color:#14302b;border-radius:22px 22px 0 0;padding:18px 18px 22px;animation:upkUp .25s ease}
@media(min-width:700px){#upkMd{align-items:center}#upkMd .uK{border-radius:22px}}
@keyframes upkUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
#upkMd .uKh{display:flex;align-items:center;gap:10px;margin-bottom:10px}#upkMd .uKh h3{margin:0;flex:1;font-size:21px;font-weight:900;direction:ltr;text-align:right}
#upkMd .uTag{display:inline-block;border-radius:20px;padding:3px 12px;font-size:12.5px;font-weight:900;color:#fff}
#upkMd .uKx{border:0;background:#eef2f1;width:36px;height:36px;border-radius:10px;font-size:18px;cursor:pointer}
#upkMd .uKg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 12px}
#upkMd .uKg div{background:#f3f7f6;border-radius:12px;padding:8px 12px}#upkMd .uKg span{display:block;font-size:12px;color:#5b6b67;font-weight:700}#upkMd .uKg b{font-size:16px;font-weight:900}
#upkMd .uKp{background:linear-gradient(135deg,#0f5c52,#0b4a42);color:#fff;border-radius:14px;padding:10px 14px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center}#upkMd .uKp b{font-size:20px;font-weight:900}
#upkMd label{display:block;font-size:13px;font-weight:800;margin:8px 0 4px}
#upkMd input{width:100%;border:1.5px solid #d6dfdc;border-radius:12px;padding:11px 12px;font:700 15px Cairo,sans-serif;background:#fff;color:#14302b}
#upkMd .uBt{display:flex;flex-direction:column;gap:8px;margin-top:14px}
#upkMd .uBt button{border:0;border-radius:14px;padding:13px;font:900 16px Cairo,sans-serif;cursor:pointer}
#upkMd .uWa{background:#1faa6b;color:#fff}#upkMd .uPl{background:#0f5c52;color:#fff}#upkMd .uNo{background:#eef2f1;color:#5b6b67}
#upkMd .uHint{font-size:12px;color:#5b6b67;font-weight:600;margin-top:8px;text-align:center;line-height:1.6}
#upkMd .uErr{color:#c62828;font-size:12.5px;font-weight:800;min-height:16px;margin-top:4px}`;document.head.appendChild(s)}

function avCnt(b){return (S.T[b]||[]).filter(u=>u.st==='Available'&&match(u)).length}
function blds(){return Object.keys(S.T).sort()}
function draw(){const o=S.o;if(!o)return;const bs=blds();
 const tot=S.U.filter(u=>u.st==='Available'&&match(u)).length;
 let h='<div class="uLg"><span><i class="upk-av"></i>متاح</span><span><i class="upk-ho"></i>محجوز</span><span><i class="upk-so"></i>مباع</span><span style="margin-right:auto;color:#e9cf8e">'+(S.live?'🟢 لايف من شيت المتاح':'')+'</span></div>';
 h+='<div class="uF">'+FIL.map(f=>'<button type="button" data-f="'+f[0]+'" class="'+(S.f===f[0]?'on':'')+'">'+f[1]+'</button>').join('')+'</div>';
 h+='<div class="uM">'+bs.filter(b=>POS[b]).map(b=>{const n=avCnt(b);return '<button type="button" class="uP '+POS[b][2]+(n?'':' z')+(S.b===b?' sel':'')+'" data-b="'+b+'" style="left:'+POS[b][0]+'%;top:'+POS[b][1]+'%"><i>'+n+'</i><b>'+b+'</b></button>'}).join('')+'</div>';
 h+='<div class="uBs">'+bs.map(b=>{const n=avCnt(b);return '<button type="button" data-b="'+b+'" class="'+(n?'':'z')+(S.b===b?' sel':'')+'"><b>عمارة '+b+'</b><span>'+(n?n+' وحدة متاحة':'مفيش متاح بالفلتر ده')+'</span></button>'}).join('')+'</div>';
 if(S.b&&S.T[S.b]){const us=S.T[S.b],F={};us.forEach(u=>{(F[flN(u)]=F[flN(u)]||[]).push(u)});
  h+='<div class="uG" id="upkG"><h3>عمارة <bdi dir="ltr">'+S.b+'</bdi><small style="display:inline-block;margin-inline-start:10px">'+avCnt(S.b)+' متاح من '+us.length+'</small></h3><div class="uGs">'+Object.keys(F).map(Number).sort((a,b)=>b-a).map(f=>'<div class="uR"><span>'+flT(f)+'</span><div>'+F[f].sort((a,b)=>String(a.code).localeCompare(String(b.code),'en',{numeric:true})).map(u=>{const k=ST[u.st][0];return '<button type="button" class="uC upk-'+k+(match(u)?'':' off')+'" data-c="'+E(u.code)+'"><b>'+E(u.code.split('-')[3])+'</b><span dir="ltr">'+spS(u)+'</span><span>'+N(u.ua)+' م²</span></button>'}).join('')+'</div></div>').join('')+'</div><div style="font-size:11.5px;color:#9fb8ae;margin-top:6px">↔️ اسحب يمين وشمال لو الدور فيه وحدات كتير</div></div>'}
 else h+='<div class="uE">👆 اختار عمارة من الخريطة أو من القايمة – وهتظهرلك كل وحداتها بالألوان</div>';
 o.querySelector('.uW').innerHTML=h;
 o.querySelector('.uH small').textContent=tot+' وحدة متاحة'+(S.f!=='all'?' بالفلتر ده':'')+' • '+bs.length+' عمارات';
}
function pickB(b){S.b=b;draw();setTimeout(()=>{const g=document.getElementById('upkG');if(g)g.scrollIntoView({behavior:'smooth',block:'start'})},60)}
function msg(u,cl,brk){const o=S.opt,L=['السلام عليكم 👋','طلب حجز وحدة – بالميرا ريزيدنس','','🏢 كود الوحدة: '+u.code,'📐 '+spAr(u)+' • '+N(u.ua)+' م²'+(+u.ga>0?' + جاردن '+N(u.ga)+' م²':'')+(+u.ra>0?' + روف '+N(u.ra)+' م²':'')+' • '+flT(flN(u)),'👤 اسم العميل: '+cl];
 if(o.ctx==='broker'){L.push('🤝 البروكر: '+brk);if(o.sales)L.push('🧑‍💼 عن طريق السيلز: '+o.sales)}
 else L.push('🧑‍💼 السيلز: '+(o.sales||'—'));
 L.push('','📍 الطلب جاي من: '+(o.ctx==='app'?'برنامج بالميرا':o.ctx==='broker'?'لينك البروكر':'لينك العرض بتاع العميل'),'برجاء تأكيد الحجز ✅');return L.join('\n')}
function card(code){const u=S.U.find(x=>x.code===code);if(!u)return;const o=S.opt,k=ST[u.st],col={av:'#1faa6b',ho:'#e0a92e',so:'#c94a44'}[k[0]];
 const md=document.createElement('div');md.id='upkMd';
 let h='<div class="uK"><div class="uKh"><span class="uTag" style="background:'+col+'">'+k[1]+'</span><h3>'+E(u.code)+'</h3><button class="uKx" type="button">✕</button></div>';
 h+='<div class="uKg"><div><span>النوع</span><b>'+spAr(u)+'</b></div><div><span>الدور</span><b>'+flT(flN(u))+'</b></div><div><span>المساحة</span><b>'+N(u.ua)+' م²</b></div><div><span>'+(+u.ga>0?'الجاردن':+u.ra>0?'الروف':'الوحدة')+'</span><b>'+(+u.ga>0?N(u.ga)+' م²':+u.ra>0?N(u.ra)+' م²':kind(u))+'</b></div></div>';
 if(o.price&&+u.price>0)h+='<div class="uKp"><span>السعر الإجمالي</span><b>'+N(Math.round(u.price))+' ج</b></div>';
 if(u.st==='Available'){
  if(o.ctx==='broker')h+='<label>اسمك / اسم شركة البروكر</label><input id="upkBr" maxlength="60" placeholder="مثال: أحمد – شركة النخبة">';
  h+='<label>اسم العميل</label><input id="upkCl" maxlength="60" placeholder="اسم العميل بالكامل" value="'+E(o.client||'')+'"><div class="uErr" id="upkEr"></div>';
  h+='<div class="uBt"><button type="button" class="uWa">🔒 اطلب حجز الوحدة دي</button>'+(o.onPlan?'<button type="button" class="uPl">📄 اعمل البيمنت للوحدة دي</button>':'')+'<button type="button" class="uNo">رجوع</button></div><div class="uHint">الحجز مش بيتأكد أوتوماتيك – هيتفتح واتساب الإدارة برسالة جاهزة فيها كود الوحدة واسم العميل'+(o.ctx==='broker'?' واسمك':' والسيلز')+'، وهيتأكد معاك.</div>'}
 else h+='<div class="uHint" style="font-size:14px;margin:6px 0 4px">'+(u.st==='Hold'?'⏳ الوحدة دي محجوزة دلوقتي – ممكن تتاح تاني، اختار وحدة متاحة 🟢 أو اسأل عنها.':'الوحدة دي اتباعت ✕ – اختار وحدة متاحة 🟢')+'</div><div class="uBt">'+(o.onPlan?'<button type="button" class="uPl">📄 اعمل البيمنت للوحدة دي</button>':'')+'<button type="button" class="uNo">رجوع</button></div>';
 md.innerHTML=h+'</div>';document.body.appendChild(md);
 const close=()=>md.remove();md.addEventListener('click',e=>{if(e.target===md)close()});md.querySelector('.uKx').onclick=close;md.querySelector('.uNo').onclick=close;
 const pl=md.querySelector('.uPl');if(pl)pl.onclick=()=>{close();UPK.close();try{o.onPlan(u.code)}catch(e){}};
 const wa=md.querySelector('.uWa');if(wa)wa.onclick=()=>{const cl=(md.querySelector('#upkCl').value||'').trim(),be=md.querySelector('#upkBr'),br=be?(be.value||'').trim():'',er=md.querySelector('#upkEr');
  if(cl.length<3){er.textContent='اكتب اسم العميل الأول';md.querySelector('#upkCl').focus();return}
  if(be&&br.length<2){er.textContent='اكتب اسمك أو اسم شركتك';be.focus();return}
  try{if(o.ctx!=='client')localStorage.setItem('pp-upk-cl',cl);if(be)localStorage.setItem('pp-upk-br',br)}catch(e){}
  window.open('https://wa.me/'+RES_WA+'?text='+encodeURIComponent(msg(u,cl,br)),'_blank');er.textContent=''};
 const be=md.querySelector('#upkBr');if(be)try{be.value=localStorage.getItem('pp-upk-br')||''}catch(e){}
}
async function load(){const o=S.opt;if(Array.isArray(o.units)&&o.units.length){build(o.units);S.live=!!o.live;return}
 S.o.querySelector('.uW').innerHTML='<div class="uE">⏳ بنجيب الوحدات المتاحة لايف…</div>';
 try{const d=await jsonp();const rows=parse(d);if(rows.length<20)throw new Error('few');build(rows);S.live=1;try{localStorage.setItem('pp-upk-cache',JSON.stringify({t:Date.now(),r:rows}))}catch(e){}}
 catch(e){let c=null;try{c=JSON.parse(localStorage.getItem('pp-upk-cache')||'null')}catch(x){}if(c&&c.r){build(c.r);S.live=0}else{S.o.querySelector('.uW').innerHTML='<div class="uE">مش قادرين نجيب الوحدات دلوقتي – اتأكد من النت وجرّب تاني</div>';return false}}
 return true}
const UPK=window.UPK={
 async open(opt){css();S.opt=opt||{};S.b=null;S.f='all';if(S.o)S.o.remove();
  const o=S.o=document.createElement('div');o.id='upkOv';o.innerHTML='<div class="uH"><h2>🗺️ اختار وحدتك بنفسك<small></small></h2><button class="uX" type="button" aria-label="قفل">✕</button></div><div class="uW"></div>';
  document.body.appendChild(o);document.documentElement.style.overflow='hidden';
  o.querySelector('.uX').onclick=()=>UPK.close();
  o.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){S.f=f.dataset.f;draw();return}const c=e.target.closest('[data-c]');if(c){card(c.dataset.c);return}const b=e.target.closest('[data-b]');if(b)pickB(b.dataset.b)});
  if(await load()!==false)draw()},
 close(){if(S.o){S.o.remove();S.o=null}const m=document.getElementById('upkMd');if(m)m.remove();document.documentElement.style.overflow=''}
};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.o){const m=document.getElementById('upkMd');if(m)m.remove();else UPK.close()}});
})();
