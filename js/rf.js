/* ===== PMB:rf – 🧾 طلب استرداد مبلغ الحجز (بيتكتب على ورقة الشركة الأصلية → PDF، ونسخة بتتحفظ عند الأونر) ===== */
(function(){
const BG='media/refund-form.70c1bffd.jpg',PW=1039,PH=1470,CW=2078,CH=2940,K=CW/1588; /* الإحداثيات مقاسة على صورة 1588×2246 */
const F={name:[1305,92,393],nid:[1278,805,441],phone:[662,92,441],email:[1342,92,490],addr:[1405,92,539],
 code:[1355,852,722],uno:[1360,852,771],type:[1365,852,820],area:[1335,852,869],bdate:[668,88,722],words:[600,88,771],amt:[305,190,817],meth:[575,88,886],
 benef:[1360,806,1604],bank:[578,90,1604],acct:[1218,90,1656],notes:[1278,90,1708],cname:[632,90,1955],cdate:[680,90,2048],rdate:[1268,834,1888],emp:[1298,834,1934]};
const st=document.createElement('style');st.textContent=`
#rqOv{position:fixed;inset:0;z-index:100005;background:#f4f1ea;display:flex;flex-direction:column;font-family:'Cairo',Tahoma,sans-serif;direction:rtl;color:#14302b}
#rqOv .hd{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 10px;background:#17324d;color:#fff}
#rqOv .hd b{font-size:17px;flex:1}#rqOv .hd button{border:0;background:rgba(255,255,255,.16);color:#fff;border-radius:10px;padding:7px 12px;font:inherit;font-weight:700;cursor:pointer}
#rqOv .bd{flex:1;overflow:auto;padding:12px 14px calc(env(safe-area-inset-bottom,0px) + 110px)}
#rqOv .in{max-width:720px;margin:0 auto}
#rqOv fieldset{border:1px solid #d9d2c0;border-radius:16px;background:#fff;margin:0 0 12px;padding:10px 12px 12px}
#rqOv legend{background:#17324d;color:#fff;border-radius:8px;padding:3px 12px;font-weight:800;font-size:13.5px}
#rqOv .g{display:grid;grid-template-columns:1fr 1fr;gap:8px 10px}
#rqOv .g .w{grid-column:span 2}
#rqOv label{display:block;font-size:12.5px;font-weight:700;color:#56655f;margin-bottom:3px}
#rqOv input,#rqOv select,#rqOv textarea{width:100%;box-sizing:border-box;height:42px;border:1px solid #d9d2c0;border-radius:11px;padding:0 10px;font:inherit;font-size:15px;background:#fbf9f4;color:#14302b}
#rqOv textarea{height:64px;padding:8px 10px;resize:vertical}
#rqOv input:focus,#rqOv select:focus,#rqOv textarea:focus{outline:2px solid #17324d;border-color:#17324d}
#rqOv .wd{font-size:12.5px;color:#8a6a2c;font-weight:700;margin-top:4px;min-height:16px}
#rqOv .ft{position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #e3dccb;padding:10px 14px calc(env(safe-area-inset-bottom,0px) + 10px);display:flex;gap:8px;box-shadow:0 -10px 24px -18px rgba(0,0,0,.4)}
#rqOv .ft button{flex:1;height:50px;border:0;border-radius:14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer}
#rqOv .go{background:#17324d;color:#fff}#rqOv .pv{background:#efe9dc;color:#14302b;flex:.6!important}
#rqOv .msg{font-size:13px;font-weight:700;text-align:center;margin:6px 0;min-height:18px}
#rqOv .done{background:#fff;border:1px solid #d9d2c0;border-radius:16px;padding:14px;text-align:center}
#rqOv .done img{max-width:100%;border:1px solid #e3dccb;border-radius:8px;margin:8px 0}
#rqOv .acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
#rqOv .acts a,#rqOv .acts button{height:48px;border-radius:13px;border:0;font:inherit;font-weight:800;font-size:14.5px;display:flex;align-items:center;justify-content:center;text-decoration:none;cursor:pointer}
#rqOv .a1{background:#17324d;color:#fff}#rqOv .a2{background:#1fa855;color:#fff}#rqOv .a3{background:#efe9dc;color:#14302b;grid-column:span 2}
#rqOv .lst a{display:flex;justify-content:space-between;gap:10px;background:#fff;border:1px solid #e3dccb;border-radius:12px;padding:10px 12px;margin-bottom:6px;color:inherit;text-decoration:none}
#rqOv .lst small{color:#6b7a75;display:block}
@media (max-width:520px){#rqOv .g{grid-template-columns:1fr}#rqOv .g .w{grid-column:auto}}
#rqFoot{padding:7px 18px;font-size:13px}`;document.head.appendChild(st);
const ONES=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'],
 TENS=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'],HUN=['','مائة','مائتان','ثلاثمائة','أربعمائة','خمسمائة','ستمائة','سبعمائة','ثمانمائة','تسعمائة'];
function h3(n){const h=Math.floor(n/100),r=n%100,p=[];if(h)p.push(HUN[h]);if(r){if(r<20)p.push(ONES[r]);else{const o=r%10,t=Math.floor(r/10);p.push(o?ONES[o]+' و'+TENS[t]:TENS[t])}}return p.join(' و')}
function scale(n,one,two,few,many){if(!n)return '';if(n===1)return one;if(n===2)return two;if(n<=10)return h3(n)+' '+few;return h3(n)+' '+many}
function words(v){let n=Math.floor(+String(v).replace(/[^\d.]/g,'')||0);if(!n)return '';const b=Math.floor(n/1e9),m=Math.floor(n%1e9/1e6),t=Math.floor(n%1e6/1e3),r=n%1e3;
 const p=[scale(b,'مليار','ملياران','مليارات','مليار'),scale(m,'مليون','مليونان','ملايين','مليون'),scale(t,'ألف','ألفان','آلاف','ألف'),h3(r)].filter(Boolean);return 'فقط '+p.join(' و')+' جنيه مصري لا غير'}
const nf=v=>{const n=+String(v).replace(/[^\d.]/g,'');return n?n.toLocaleString('en-US'):''};
const today=()=>{const d=new Date();return ('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear()};
const dmy=v=>{const m=String(v||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?m[3]+'/'+m[2]+'/'+m[1]:String(v||'')};
const rep=()=>{try{return (SES&&SES.name)||''}catch(e){return ''}};
let BGI=null;function bg(){if(BGI)return BGI;BGI=new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>{BGI=null;rej(new Error('bg'))};i.src=BG});return BGI}
function lib(){if(window.PDFLib)return Promise.resolve();return new Promise((res,rej)=>{const s=document.createElement('script');s.src='vendor/pdf-lib.min.js';s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
/* بنكتب على الورقة بالمتصفح نفسه (العربي بيطلع مظبوط) */
async function draw(V){const im=await bg();try{await document.fonts.load('700 30px Cairo')}catch(e){}const c=document.createElement('canvas');c.width=CW;c.height=CH;const g=c.getContext('2d');g.drawImage(im,0,0,CW,CH);
 g.fillStyle='#0f2a4a';g.textBaseline='alphabetic';
 Object.keys(F).forEach(k=>{let t=String(V[k]==null?'':V[k]).trim();if(!t)return;const [R,L,Y]=F[k],maxW=(R-L-6)*K;let fs=27;
  const ltr=/^[\x20-\x7E]+$/.test(t);g.direction=ltr?'ltr':'rtl';
  do{g.font='700 '+fs+'px Cairo, Tahoma, sans-serif';if(g.measureText(t).width<=maxW||fs<=15)break;fs--}while(true);
  while(g.measureText(t).width>maxW&&t.length>3)t=t.slice(0,-2)+'…';
  const y=(Y+1)*K;if(k==='amt'){g.textAlign='center';g.direction='ltr';g.fillText(t,((R+L)/2)*K,y)}else if(ltr){g.textAlign='right';g.direction='ltr';g.fillText(t,R*K,y)}else{g.textAlign='right';g.direction='rtl';g.fillText(t,R*K,y)}});
 return c}
async function toPdf(c){await lib();const P=window.PDFLib,doc=await P.PDFDocument.create();doc.setTitle('طلب استرداد مبلغ الحجز');doc.setCreator('Palmeira');
 const jpg=await new Promise(r=>c.toBlob(b=>b.arrayBuffer().then(r),'image/jpeg',.86)),img=await doc.embedJpg(jpg);const pg=doc.addPage([PW,PH]);pg.drawImage(img,{x:0,y:0,width:PW,height:PH});return await doc.save()}
function b64(u8){let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)}
window.refundOpen=function(){const old=document.getElementById('rqOv');if(old)old.remove();
 let I=null;try{I=unitInfo()}catch(e){}const u=I&&I.u,q=u?u.code.split('-'):[];let ty='';try{ty=u?typeAr(u):''}catch(e){}
 const cl=(document.getElementById('name')||{}).value||'';
 const o=document.createElement('div');o.id='rqOv';o.setAttribute('data-noi18n','');
 const f=(id,lab,val,typ,w,extra)=>'<div'+(w?' class="w"':'')+'><label for="rq_'+id+'">'+lab+'</label>'+(typ==='sel'?'<select id="rq_'+id+'">'+extra.map(x=>'<option'+(x===val?' selected':'')+'>'+x+'</option>').join('')+'</select>':typ==='ta'?'<textarea id="rq_'+id+'"></textarea>':'<input id="rq_'+id+'" type="'+(typ||'text')+'"'+(typ==='tel'||typ==='num'?' inputmode="'+(typ==='num'?'numeric':'tel')+'"':'')+' value="'+String(val||'').replace(/"/g,'&quot;')+'"'+(extra?' '+extra:'')+'>')+(id==='paid'?'<div class="wd" id="rqWd"></div>':'')+'</div>';
 o.innerHTML='<div class="hd"><b>🧾 طلب استرداد مبلغ الحجز</b>'+(function(){try{return isOwner()?'<button type="button" id="rqAll">📂 كل الطلبات</button>':''}catch(e){return ''}})()+'<button type="button" id="rqX">✕</button></div><div class="bd"><div class="in" id="rqIn">'+
  '<fieldset><legend>أولًا: بيانات العميل</legend><div class="g">'+f('name','اسم العميل بالكامل',cl,'text',1)+f('nid','رقم البطاقة / جواز السفر','','text')+f('phone','رقم الهاتف','','tel')+f('email','البريد الإلكتروني','','email',1)+f('addr','العنوان','','text',1)+'</div></fieldset>'+
  '<fieldset><legend>ثانيًا: بيانات الوحدة</legend><div class="g">'+f('code','كود الوحدة',u?u.code:'')+f('uno','رقم الوحدة',q[3]||'')+f('type','نوع الوحدة',ty)+f('area','مساحة الوحدة (م²)',u?u.ua:'')+f('bdate','تاريخ الحجز','','date')+f('paid','مبلغ الحجز المدفوع (جنيه)','','num')+f('meth','طريقة سداد مبلغ الحجز','كاش','sel',1,['كاش','تحويل بنكي','فيزا (POS)','إنستاباي','شيك','أخرى'])+'</div></fieldset>'+
  '<fieldset><legend>خامسًا: بيانات التحويل / الاسترداد</legend><div class="g">'+f('benef','اسم المستفيد',cl)+f('bank','البنك / وسيلة الاسترداد','')+f('acct','رقم الحساب / IBAN / رقم الهاتف','','text',1)+f('notes','ملاحظات خاصة بالاسترداد','','ta',1)+'</div></fieldset>'+
  '<fieldset><legend>للاستخدام الداخلي</legend><div class="g">'+f('rdate','تاريخ استلام الطلب',new Date().toISOString().slice(0,10),'date')+f('emp','اسم الموظف المختص',rep())+'</div></fieldset>'+
  '<p style="font-size:12px;color:#6b7a75;text-align:center">بيانات العميل مش بتتحفظ على الجهاز – بتتكتب على الورقة بس.</p></div></div>'+
  '<div class="ft"><button type="button" class="pv" id="rqPv">👁️ معاينة</button><button type="button" class="go" id="rqGo">⬇ اعمل الـ PDF</button></div>';
 document.body.appendChild(o);const $q=s=>o.querySelector(s),val=id=>{const e=$q('#rq_'+id);return e?e.value.trim():''};
 $q('#rqX').onclick=()=>o.remove();
 const nm=$q('#rq_name'),bf=$q('#rq_benef');nm.addEventListener('input',()=>{if(!bf.dataset.t)bf.value=nm.value});bf.addEventListener('input',()=>{bf.dataset.t=1});
 $q('#rq_paid').addEventListener('input',e=>{$q('#rqWd').textContent=words(e.target.value)});
 const V=()=>({name:val('name'),nid:val('nid'),phone:val('phone'),email:val('email'),addr:val('addr'),code:val('code'),uno:val('uno'),type:val('type'),area:val('area')?val('area')+' م²':'',bdate:dmy(val('bdate')),
  words:words(val('paid')),amt:nf(val('paid')),meth:val('meth'),benef:val('benef'),bank:val('bank'),acct:val('acct'),notes:val('notes'),cname:val('name'),cdate:today(),rdate:dmy(val('rdate')),emp:val('emp')});
 const need=()=>{const v=V();if(!v.name){alert('اكتب اسم العميل');return null}if(!v.code){alert('اكتب كود الوحدة');return null}if(!v.amt){alert('اكتب مبلغ الحجز المدفوع');return null}return v};
 $q('#rqPv').onclick=async()=>{const v=need();if(!v)return;const b=$q('#rqPv');b.textContent='⏳';try{const c=await draw(v);const w=document.createElement('div');w.className='done';w.innerHTML='<b>👁️ معاينة</b><img alt=""><button type="button" class="a3" style="width:100%;height:44px;border:0;border-radius:12px;font:inherit;font-weight:800;margin-top:6px">رجوع للتعديل</button>';
  w.querySelector('img').src=c.toDataURL('image/jpeg',.8);const inn=$q('#rqIn');inn.style.display='none';inn.parentNode.insertBefore(w,inn);w.querySelector('button').onclick=()=>{w.remove();inn.style.display=''};$q('.bd').scrollTop=0}catch(e){alert('تعذّر تحميل الورقة – اتأكد من النت')}b.textContent='👁️ معاينة'};
 $q('#rqGo').onclick=async()=>{const v=need();if(!v)return;const b=$q('#rqGo');b.disabled=true;b.textContent='⏳ بيتعمل…';
  try{const c=await draw(v),bytes=await toPdf(c),fn=('طلب استرداد - '+v.code+' - '+v.name).replace(/[\\\/:*?"<>|]+/g,'')+'.pdf',blob=new Blob([bytes],{type:'application/pdf'}),url=URL.createObjectURL(blob);
   const w=document.createElement('div');w.className='done';w.innerHTML='<b style="font-size:17px">✅ الطلب جاهز</b><div class="msg" id="rqSv">⏳ بنحفظ نسخة عند الإدارة…</div><img alt=""><div class="acts"><a class="a1" download="'+fn.replace(/"/g,'')+'">⬇ حمّل PDF</a><button type="button" class="a2" id="rqSh">📤 ابعته للعميل</button><button type="button" class="a3" id="rqBk">✏️ رجوع للتعديل</button></div>';
   w.querySelector('img').src=c.toDataURL('image/jpeg',.7);w.querySelector('a.a1').href=url;
   const inn=$q('#rqIn');inn.style.display='none';inn.parentNode.insertBefore(w,inn);$q('.bd').scrollTop=0;$q('.ft').style.display='none';
   w.querySelector('#rqBk').onclick=()=>{w.remove();inn.style.display='';$q('.ft').style.display=''};
   w.querySelector('#rqSh').onclick=async()=>{const file=new File([blob],fn,{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:fn})}catch(e){}}else{const a=document.createElement('a');a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove();alert('اتحمّل الملف – ابعته للعميل على الواتساب كملف')}};
   const sv=w.querySelector('#rqSv');
   try{if(!apiUrl()||!sesOk())throw new Error('nos');const r=await apiCall({action:'rfSave',token:SES.token,pdf:b64(new Uint8Array(bytes)),meta:{unit:v.code,client:v.name,amount:String(val('paid')).replace(/[^\d.]/g,''),method:v.meth,rep:rep()}});
    if(r&&r.ok){sv.textContent='✅ اتحفظت نسخة عند الإدارة';sv.style.color='#1d7a43'}else{sv.textContent=r&&r.error==='auth'?'⚠️ النسخة متحفظتش – سجّل دخول تاني':'⚠️ النسخة متحفظتش عند الإدارة (السيرفر لسه مش متجهز للطلبات)';sv.style.color='#9a5b00'}}
   catch(e){sv.textContent='⚠️ النسخة متحفظتش عند الإدارة – اتأكد من النت';sv.style.color='#9a5b00'}
   try{sendLog({event:'refund',clientTime:new Date().toISOString(),unit:v.code,system:'',client:'',note:''})}catch(e){}
  }catch(e){alert('حصلت مشكلة في عمل الـ PDF – جرّب تاني')}b.disabled=false;b.textContent='⬇ اعمل الـ PDF'};
 const all=$q('#rqAll');if(all)all.onclick=async()=>{const inn=$q('#rqIn');const w=document.createElement('div');w.className='lst';w.innerHTML='<div class="msg">⏳ بنجيب الطلبات…</div>';inn.style.display='none';$q('.ft').style.display='none';inn.parentNode.insertBefore(w,inn);
  const back=()=>{w.remove();inn.style.display='';$q('.ft').style.display=''};
  try{const r=await apiCall({action:'rfList',token:SES.token,owner:1});if(!r||!r.ok)throw new Error(r&&r.error||'x');const L=r.rows||[];
   w.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b>📂 كل طلبات الاسترداد ('+L.length+')</b><button type="button" id="rqLb" style="border:0;background:#efe9dc;border-radius:10px;padding:6px 12px;font:inherit;font-weight:700">رجوع</button></div>'+
    (L.length?L.map(x=>{const d=new Date(x.t);return '<a href="'+String(x.url||'#').replace(/"/g,'')+'" target="_blank" rel="noopener"><div><b>'+String(x.client||'').replace(/[<>&]/g,'')+'</b><small>'+String(x.unit||'').replace(/[<>&]/g,'')+' • '+(isNaN(d)?'':d.toLocaleDateString('en-GB'))+' • '+String(x.rep||'').replace(/[<>&]/g,'')+'</small></div><div style="text-align:left"><b>'+nf(x.amount)+'</b><small>📄 افتح PDF</small></div></a>'}).join(''):'<div class="msg">لسه مفيش طلبات</div>');
   w.querySelector('#rqLb').onclick=back}catch(e){w.innerHTML='<div class="msg">⚠️ مش قادر أجيب الطلبات – السيرفر لسه مش متجهز (Refunds.gs)</div><button type="button" class="pv" style="width:100%;height:44px;border:0;border-radius:12px;font:inherit;font-weight:800">رجوع</button>';w.querySelector('button').onclick=back}}};
/* مكان الزرار: تحت على الكمبيوتر جنب «تسجيل الخروج» */
function foot(){const l=document.getElementById('logoutBtn');if(!l)return;let b=document.getElementById('rqFoot');if(!b){b=document.createElement('button');b.type='button';b.id='rqFoot';b.className=l.className;b.textContent='🧾 طلب استرداد';b.onclick=()=>refundOpen();l.insertAdjacentElement('beforebegin',b);l.insertAdjacentText('beforebegin',' ')}b.style.display=l.style.display==='none'?'none':'inline-block'}
setInterval(foot,1500);setTimeout(foot,800);
})();
