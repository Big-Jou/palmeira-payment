/* ===== PMB:docs – رقم مسلسل لكل بيمنت + ملفات العميل (رخصة العمارة / مواصفات التشطيب) قبل الطباعة ===== */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LIC={'A-20':1,'B-20':1,'A-37':1,'A-39':1,'A-42':1};
const bnum=b=>String(parseInt(String(b||'').split('-')[1],10)||'');
function licUrl(u){if(!u)return '';const b=String(u.bld||'');return LIC[b]?'docs/license-'+bnum(b)+'.pdf':''}
const FIN='docs/finishing-1p.pdf';

/* ---------- الرقم المسلسل: 4 أرقام للوحدة + 4 أرقام من بيانات البيمنت ---------- */
function h32(t){let h=2166136261;for(const c of String(t)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function curSerial(){try{const I=unitInfo();if(!I||typeof sel==='undefined'||!sel)return '';let ix=-1;try{ix=DATA.findIndex(r=>r[0]===I.u.code)}catch(e){}
 let o=null;try{o=window.curState?window.curState():null}catch(e){}if(o){delete o.t}const st=o?JSON.stringify(o):I.u.code+sel;const em=String((typeof SES!=='undefined'&&SES&&SES.email)||'');
 return String(ix<0?9999:ix).padStart(4,'0')+'-'+String(h32(st+'|'+em)%10000).padStart(4,'0')}catch(e){return ''}}
window.curSerial=curSerial;
/* كود صاحب البيمنت (حرفين) جنب الرقم المرجعي – متخزن متشفر علشان الإيميلات ماتظهرش في الكود */
const WHO={2010373723:"YA",4052773066:"AA",3861710616:"NH",1019106524:"AO",2217939707:"NM",2501191307:"AH",2516513278:"RY",618802934:"MS",360431575:"DK",597085535:"DA",937036069:"MR",872249443:"MV",2243203355:"AK",3141850288:"MH",1122736373:"ID",638044965:"WF",2560037268:"WF",1777127548:"ES",4109017746:"AS",672372164:"MN",113335453:"BE",1820233721:"HS",4052327695:"AR",1667586954:"EG"};
function whoCode(){try{const em=String((typeof SES!=='undefined'&&SES&&SES.email)||'').trim().toLowerCase();if(!em)return '';const c=WHO[h32('pmb|'+em)];if(c)return c;
 const w=String((SES&&SES.name)||'').replace(/[^A-Za-z ]/g,' ').trim().split(/\s+/).filter(Boolean);if(w.length>=2)return (w[0][0]+w[1][0]).toUpperCase();if(w.length===1)return w[0].slice(0,2).toUpperCase();
 const e=em.replace(/@.*/,'').replace(/[^a-z]/g,'');return e.slice(0,2).toUpperCase()}catch(e){return ''}}
window.whoCode=whoCode;
window.refHTML=function(){const s=curSerial();if(!s)return '';const w=whoCode();return '<small class="refNo">Ref. No. '+s+(w?'-'+w:'')+'</small>'};
if(typeof window.planSnapshot==='function'){const ps=window.planSnapshot;window.planSnapshot=function(){const r=ps.apply(this,arguments);try{if(r&&r.payload){r.payload.serial=curSerial();r.payload.who=whoCode()}}catch(e){}return r}}
const st=document.createElement('style');st.textContent=`.paper h3 .refNo{display:block;font-size:10.5px;font-weight:700;letter-spacing:.6px;color:#6a6a6a;margin-top:3px;direction:ltr}
#dcOv{position:fixed;inset:0;z-index:9998;background:rgba(6,24,20,.55);display:flex;align-items:center;justify-content:center;padding:14px;font-family:'Cairo',Tahoma,sans-serif;direction:rtl;color:#14302b}
#dcOv .bx{background:#fffdf8;border:1px solid #d9bd80;border-radius:20px;max-width:430px;width:100%;padding:18px;box-shadow:0 30px 70px -24px rgba(0,0,0,.6)}
#dcOv h3{margin:0 0 4px;font-size:18px}#dcOv p{margin:0 0 12px;font-size:13px;color:#5c6b66}
#dcOv label{display:flex;align-items:center;gap:10px;border:1px solid #e8dfcb;border-radius:14px;padding:12px;margin-bottom:8px;font-weight:700;font-size:14.5px;cursor:pointer;background:#fff}
#dcOv label input{width:20px;height:20px;accent-color:#0f5c52}#dcOv label small{display:block;font-weight:500;color:#8a978f;font-size:12px}
#dcOv label.off{opacity:.55;cursor:default}
#dcOv .bt{display:flex;gap:8px;margin-top:12px}#dcOv .bt button{flex:1;border:0;border-radius:13px;padding:12px;font:inherit;font-weight:800;cursor:pointer}
#dcOv .go{background:#0f5c52;color:#fff}#dcOv .no{background:#efe8d8;color:#14302b}
#dcOv .fl{display:flex;align-items:center;gap:10px;border:1px solid #e8dfcb;border-radius:14px;padding:10px 12px;margin-bottom:8px;background:#fff}
#dcOv .fl b{flex:1;font-size:14px}#dcOv .fl a,#dcOv .fl button{border:0;border-radius:10px;padding:8px 12px;font:inherit;font-size:13px;font-weight:800;cursor:pointer;text-decoration:none;background:#0f5c52;color:#fff}
#dcOv .fl .sh{background:#25D366}
button.pmHero{position:relative;overflow:hidden;border:0!important;color:#241800!important;font-weight:900!important;background:linear-gradient(135deg,#f7e7bb,#d9bd80 45%,#b8975a)!important;box-shadow:0 10px 24px -10px rgba(185,140,60,.9),0 0 0 2px rgba(217,189,128,.35);animation:heroPulseX 2.6s ease-in-out infinite}
button.pmHero span{display:inline-block;animation:heroWobX 2.6s ease-in-out infinite}
button.pmHero::after{content:"";position:absolute;top:0;bottom:0;width:38%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.7),transparent);transform:skewX(-20deg);animation:heroShineX 3s ease-in-out infinite 1s}
@keyframes heroShineX{0%{left:-60%}40%,100%{left:130%}}@keyframes heroPulseX{0%,100%{box-shadow:0 10px 24px -10px rgba(185,140,60,.9),0 0 0 2px rgba(217,189,128,.35)}50%{box-shadow:0 12px 28px -8px rgba(185,140,60,1),0 0 0 6px rgba(217,189,128,.18)}}@keyframes heroWobX{0%,100%{transform:rotate(0)}50%{transform:rotate(-10deg) scale(1.12)}}
@media print{button.pmHero{display:none!important}}
#srOv input{width:100%;box-sizing:border-box;border:1px solid #d8d0bf;border-radius:12px;padding:12px;font:inherit;font-size:20px;font-weight:800;text-align:center;letter-spacing:2px;direction:ltr}`;document.head.appendChild(st);

/* ---------- سؤال قبل الطباعة ---------- */
function ask(go,pdf){let u=null;try{const I=unitInfo();u=I&&I.u}catch(e){}const lic=licUrl(u);
 const o=document.createElement('div');o.id='dcOv';o.setAttribute('data-noi18n','');
 o.innerHTML='<div class="bx" role="dialog" aria-modal="true"><h3>📎 محتاج تبعت للعميل حاجة مع البيمنت؟</h3><p>'+(pdf?'علّم على اللي العميل محتاجه، وهيتحط مع البيمنت في ملف PDF واحد تبعته على طول.':'علّم على اللي العميل محتاجه، وهيتطبع ورا البيمنت في نفس الملف (اختار «حفظ كـ PDF»).')+'</p>'+
  '<label class="'+(lic?'':'off')+'"><input type="checkbox" id="dcL"'+(lic?'':' disabled')+'><span>📜 رخصة العمارة'+(u?' '+E(bnum(u.bld)):'')+'<small>'+(lic?'ترخيص البناء الرسمي للعمارة':'رخصة العمارة دي لسه مش متاحة في البرنامج')+'</small></span></label>'+
  '<label><input type="checkbox" id="dcF"><span>🏠 مواصفات التشطيب<small>ملحق التشطيب (ألترا سوبر لوكس)</small></span></label>'+
  (window.ctwOK&&ctwOK()?'<label><input type="checkbox" id="dcW"><span>📝 ورقة كاتب العقود<small>جدول الأقساط بالأرقام والحروف زي العقد – ليك بس</small></span></label>':'')+
  '<div class="bt"><button type="button" class="go">'+(pdf?'📄 جهّز ملف PDF':'🖨️ كمّل الطباعة')+'</button><button type="button" class="no">مش محتاج</button></div></div>';
 document.body.appendChild(o);const q=s=>o.querySelector(s);
 const run=(want)=>{o.remove();if(pdf){buildPdf(want);return}addPrintPages(want).then(()=>{try{go()}catch(e){}})};
 q('.go').onclick=()=>{const w=[];if(lic&&q('#dcL').checked)w.push(['📜 رخصة العمارة '+bnum(u.bld),lic,'رخصة-عمارة-'+bnum(u.bld)+'.pdf']);if(q('#dcF').checked)w.push(['🏠 مواصفات التشطيب',FIN,'مواصفات-التشطيب.pdf']);if(q('#dcW')&&q('#dcW').checked&&window.ctwOK&&ctwOK())w.push(['📝 ورقة كاتب العقود','__ctw','ورقة-كاتب-العقود']);run(w)};
 q('.no').onclick=()=>run([]);o.addEventListener('click',e=>{if(e.target===o)o.remove()})}
function files(L,u){const o=document.createElement('div');o.id='dcOv';o.setAttribute('data-noi18n','');
 o.innerHTML='<div class="bx"><h3>📎 ملفات العميل جاهزة</h3><p>'+(u?'الوحدة '+E(u.code)+' – ':'')+'نزّلها أو ابعتها واتساب مع البيمنت.</p>'+L.map((f,i)=>'<div class="fl"><b>'+E(f[0])+'</b><a href="'+E(f[1])+'" download="'+E(f[2])+'" target="_blank" rel="noopener">⬇ تحميل</a>'+(navigator.canShare?'<button type="button" class="sh" data-i="'+i+'">📤 مشاركة</button>':'')+'</div>').join('')+
  '<div class="bt"><button type="button" class="no">تمام</button></div></div>';document.body.appendChild(o);
 o.querySelector('.no').onclick=()=>o.remove();o.addEventListener('click',e=>{if(e.target===o)o.remove()});
 o.querySelectorAll('.sh').forEach(b=>b.onclick=async()=>{const f=L[+b.dataset.i];b.textContent='...';try{const r=await fetch(f[1]);const bl=await r.blob();const file=new File([bl],f[2],{type:'application/pdf'});if(navigator.canShare({files:[file]}))await navigator.share({files:[file],title:f[0]});else window.open(f[1],'_blank')}catch(e){}b.textContent='📤 مشاركة'});
 try{sendLog&&sendLog({event:'docs',clientTime:new Date().toISOString(),unit:u?u.code:'',system:L.map(f=>f[2]).join(' + '),client:'',note:''})}catch(e){}}
/* الصفحات الإضافية (رخصة/تشطيبات) بتتطبع مع البيمنت في نفس نافذة الطباعة – ورقة البيمنت نفسها زي ما هي */
const IMGS={'docs/license-20.pdf':2,'docs/license-37.pdf':2,'docs/license-39.pdf':2,'docs/license-42.pdf':2,'docs/finishing-1p.pdf':1};
const pst=document.createElement('style');pst.textContent='.dcPg{display:none}@media print{.dcPg{display:block!important;break-before:page;page-break-before:always;text-align:center;margin:0}.dcPg img{display:block;margin:0 auto;max-width:100%;max-height:270mm;object-fit:contain}}';document.head.appendChild(pst);
function clearPrintPages(){document.querySelectorAll('.dcPg').forEach(e=>e.remove())}
window.addEventListener('afterprint',()=>setTimeout(clearPrintPages,500));
function addPrintPages(want){clearPrintPages();if(!want||!want.length)return Promise.resolve();const host=document.getElementById('planBody');if(!host)return Promise.resolve();const ps=[];
 want.forEach(f=>{if(f[1]==='__ctw'){const d=document.createElement('div');d.className='dcPg';d.innerHTML='<style>'+ctwCSS+'</style><div class="ctwP" style="text-align:right">'+ctwInner(window.PLAN_X,ctwMeta())+'</div>';host.appendChild(d);return}const n=IMGS[f[1]]||0,b=f[1].replace(/^docs\//,'docs/img/').replace(/\.pdf$/,'');for(let i=1;i<=n;i++){const d=document.createElement('div');d.className='dcPg';const im=new Image();im.alt='';im.src=b+'-'+i+'.jpg';d.appendChild(im);host.appendChild(d);ps.push(new Promise(r=>{if(im.complete)r();im.onload=r;im.onerror=r;setTimeout(r,8000)}))}});
 try{sendLog&&sendLog({event:'docs',clientTime:new Date().toISOString(),unit:(()=>{try{return unitInfo().u.code}catch(e){return ''}})(),system:'print + '+want.map(f=>f[2]).join(' + '),client:'',note:''})}catch(e){}
 return Promise.all(ps)}
/* ---------- PDF واحد: البيمنت + الرخصة + التشطيبات (شغال على الموبايل من غير نافذة الطباعة) ---------- */
const libs={};function lib(src,g){if(window[g])return Promise.resolve(window[g]);if(!libs[src])libs[src]=new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=src;sc.onload=()=>ok(window[g]);sc.onerror=no;document.head.appendChild(sc)});return libs[src]}
function busyOv(t){let o=document.getElementById('dcOv');if(o)o.remove();o=document.createElement('div');o.id='dcOv';o.setAttribute('data-noi18n','');o.innerHTML='<div class="bx" style="text-align:center"><div style="font-size:38px">⏳</div><h3 id="dcT">'+E(t)+'</h3><p id="dcP">ثواني وجاهز…</p></div>';document.body.appendChild(o);return o}
function fname(){let n='';try{n=(document.getElementById('name').value||'').trim()}catch(e){}let u='';try{u=unitInfo().u.code}catch(e){}return ('بيمنت '+(n?n+' ':'')+u).replace(/[\\\/:*?"<>|]+/g,'').replace(/\s+/g,'-')+'.pdf'}
/* html2canvas بيبوّظ ترتيب الكلام العربي اللي متلخبط مع أرقام/إنجليزي – بنرسمه بالمتصفح نفسه كصورة صغيرة مكانه */
function arFix(doc){const W=doc.defaultView,AR=/[؀-ۿ]/,MX=/[0-9A-Za-z()\[\]]/;const tw=doc.createTreeWalker(doc.body,4),L=[];let n;while(n=tw.nextNode()){const t=n.nodeValue;if(t&&AR.test(t)&&MX.test(t)&&n.parentElement&&n.parentElement.closest('.paper,.ctwP'))L.push(n)}
 L.forEach(n=>{try{const el=n.parentElement,cs=W.getComputedStyle(el),fs=parseFloat(cs.fontSize)||14,txt=n.nodeValue.replace(/\s+/g,' ');if(!txt.trim())return;
  const k=3,c=doc.createElement('canvas'),x=c.getContext('2d'),font=cs.fontStyle+' '+cs.fontWeight+' '+fs+'px '+cs.fontFamily;x.font=font;const w=Math.ceil(x.measureText(txt).width)+2,h=Math.ceil(fs*1.35);
  c.width=w*k;c.height=h*k;x.scale(k,k);x.font=font;x.fillStyle=cs.color;x.textBaseline='middle';x.direction=(cs.direction==='rtl'||/^[^A-Za-z0-9]*[؀-ۿ]/.test(txt.trim()))?'rtl':'ltr';x.textAlign=x.direction==='rtl'?'right':'left';x.fillText((x.direction==='rtl'?'\u202B':'\u202A')+txt+'\u202C',x.direction==='rtl'?w-1:1,h/2+fs*.06);
  const im=doc.createElement('img');im.src=c.toDataURL('image/png');im.style.cssText='display:inline-block;width:'+w+'px;height:'+h+'px;vertical-align:middle;margin:0;border:0;max-width:none';n.replaceWith(im)}catch(e){}})}
async function buildPdf(want){const ov=busyOv('بجهز ملف PDF للعميل');const P=t=>{const e=document.getElementById('dcP');if(e)e.textContent=t};
 try{const [h2c,PL]=await Promise.all([lib('vendor/html2canvas.min.js','html2canvas'),lib('vendor/pdf-lib.min.js','PDFLib')]);
  try{logPrint()}catch(e){}
  try{window.ppUnfit&&ppUnfit()}catch(e){}let fitted=false;try{doFit();fitted=true}catch(e){}
  const pages=[...document.querySelectorAll('#planBody .paper')];const dw=document.querySelector('#planBody .drawwrap');if(dw){const im=dw.querySelector('img');if(im&&im.offsetWidth&&!(im.complete&&!im.naturalWidth)){if(!im.complete)await new Promise(r=>{im.addEventListener('load',r,{once:true});im.addEventListener('error',r,{once:true});setTimeout(r,8000)});if(im.naturalWidth)pages.push(dw)}}const doc=await PL.PDFDocument.create();const A4=[595.28,841.89];
  for(let i=0;i<pages.length;i++){P((pages[i].classList.contains('drawwrap')?'رسمة الوحدة':'صفحة البيمنت')+' '+(i+1)+' من '+pages.length);const cv=await h2c(pages[i],{scale:2,backgroundColor:'#ffffff',useCORS:true,logging:false,onclone:d=>{try{const st=d.createElement('style');st.textContent='*,*::before,*::after{animation:none!important;transition:none!important}.fxr,.paper tr,.paper{opacity:1!important;transform:none!important}';d.head.appendChild(st)}catch(e){}arFix(d)},ignoreElements:e=>e.classList&&(e.classList.contains('noprint')||e.classList.contains('dsegs'))});
   const jb=await new Promise(r=>cv.toBlob(r,'image/jpeg',.9));const img=await doc.embedJpg(await jb.arrayBuffer());const pg=doc.addPage(A4);const M=28,sc=Math.min((A4[0]-2*M)/img.width,(A4[1]-2*M)/img.height);const w=img.width*sc,h=img.height*sc;pg.drawImage(img,{x:(A4[0]-w)/2,y:A4[1]-M-h,width:w,height:h})}
  if(fitted)try{undoFit()}catch(e){}try{window.ppFit&&setTimeout(ppFit,200)}catch(e){}
  for(const f of want){P('بضيف '+f[0]);if(f[1]==='__ctw'){const box=document.createElement('div');box.style.cssText='position:fixed;left:-12000px;top:0;width:794px;background:#fff;padding:24px';box.innerHTML='<style>'+ctwCSS+'</style><div class="ctwP">'+ctwInner(window.PLAN_X,ctwMeta())+'</div>';document.body.appendChild(box);try{await Promise.all([...box.querySelectorAll('img')].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,5000)})));try{await document.fonts.ready}catch(e){}
    const cv=await h2c(box,{scale:2,backgroundColor:'#ffffff',useCORS:true,logging:false,onclone:d=>arFix(d)});const jb=await new Promise(r=>cv.toBlob(r,'image/jpeg',.92));const img=await doc.embedJpg(await jb.arrayBuffer());const pg=doc.addPage(A4);const M=20,sc=Math.min((A4[0]-2*M)/img.width,(A4[1]-2*M)/img.height);const w=img.width*sc,h=img.height*sc;pg.drawImage(img,{x:(A4[0]-w)/2,y:A4[1]-M-h,width:w,height:h})}finally{box.remove()}continue}
   const b=await (await fetch(f[1])).arrayBuffer();const src=await PL.PDFDocument.load(b,{ignoreEncryption:true});const cp=await doc.copyPages(src,src.getPageIndices());cp.forEach(x=>doc.addPage(x))}
  const bytes=await doc.save();const blob=new Blob([bytes],{type:'application/pdf'});done(blob,want)}
 catch(e){console.error(e);const t=document.getElementById('dcT');if(t)t.textContent='معرفتش أجهز الملف 😕';const pp=document.getElementById('dcP');if(pp)pp.innerHTML='اتأكد إن النت شغال وجرّب تاني.<br><button type="button" style="margin-top:10px;border:0;border-radius:10px;padding:8px 14px;background:#0f5c52;color:#fff;font:inherit;font-weight:800" onclick="this.closest(\'#dcOv\').remove()">تمام</button>'}}
function done(blob,want){const nm=fname(),file=new File([blob],nm,{type:'application/pdf'}),url=URL.createObjectURL(blob);let o=document.getElementById('dcOv');if(o)o.remove();o=document.createElement('div');o.id='dcOv';o.setAttribute('data-noi18n','');
 const can=!!(navigator.canShare&&navigator.canShare({files:[file]}));const kb=Math.round(blob.size/1024);
 o.innerHTML='<div class="bx" style="text-align:center"><div style="font-size:40px">📄</div><h3>الملف جاهز</h3><p>البيمنت'+(want.length?' + '+want.map(f=>f[0].replace(/^\S+\s/,'')).join(' + '):'')+' في ملف واحد • '+(kb>1024?(kb/1024).toFixed(1)+' MB':kb+' KB')+'</p>'+
  (can?'<button type="button" class="go" id="dcSh" style="width:100%;border:0;border-radius:13px;padding:13px;font:inherit;font-weight:800;background:#25D366;color:#fff;margin-bottom:8px">📤 ابعته للعميل (واتساب وغيره)</button>':'')+
  '<a href="'+url+'" download="'+E(nm)+'" target="_blank" rel="noopener" style="display:block;border-radius:13px;padding:12px;font-weight:800;background:#0f5c52;color:#fff;text-decoration:none;margin-bottom:8px">⬇ تحميل الملف</a><a href="'+url+'" target="_blank" rel="noopener" style="display:block;border-radius:13px;padding:11px;font-weight:800;background:#efe8d8;color:#14302b;text-decoration:none;margin-bottom:8px">👁 افتحه</a><div class="bt"><button type="button" class="no">قفل</button></div></div>';
 document.body.appendChild(o);o.querySelector('.no').onclick=()=>{o.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)};
 const sh=o.querySelector('#dcSh');if(sh)sh.onclick=async()=>{try{await navigator.share({files:[file],title:nm})}catch(e){}};
 try{sendLog&&sendLog({event:'docs',clientTime:new Date().toISOString(),unit:(()=>{try{return unitInfo().u.code}catch(e){return ''}})(),system:'pdf'+(want.length?' + '+want.map(f=>f[2]).join(' + '):''),client:'',note:''})}catch(e){}}
window.clientPdf=buildPdf;
/* الطباعة: نفس السؤال + طباعة عادية. تحميل PDF: السؤال وبعدين ملف واحد مدمج */
{const f=window.printPlan;window.__rawPrint=f;if(typeof f==='function')window.printPlan=function(){if(window.__noAsk){return f.apply(this,arguments)}const a=arguments,t=this;const app=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;if(app){ask(null,true);return}ask(()=>f.apply(t,a))}}
{const ex=window.exportPdfPlan;window.exportPdfPlan=function(){const app=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;if(app||typeof ex!=='function'){ask(null,true);return}ask(()=>{window.__noAsk=true;try{ex()}finally{setTimeout(()=>{window.__noAsk=false},1500)}})}}

/* ---------- فتح بيمنت بالرقم (للأونر) ---------- */
window.serialOpen=function(){const o=document.createElement('div');o.id='dcOv';o.setAttribute('data-noi18n','');
 o.innerHTML='<div class="bx" id="srOv"><h3>🔢 افتح بيمنت بالرقم</h3><p>اكتب رقم البيمنت اللي مكتوب تحت العنوان في الورقة (Ref. No.)</p><input id="srN" inputmode="numeric" placeholder="0123-4567" maxlength="9"><p id="srM" style="margin:10px 0 0;min-height:18px"></p><div class="bt"><button type="button" class="go">افتح</button><button type="button" class="no">إلغاء</button></div></div>';
 document.body.appendChild(o);const q=s=>o.querySelector(s),inp=q('#srN'),M=t=>{q('#srM').textContent=t};setTimeout(()=>inp.focus(),80);
 inp.oninput=()=>{let d=inp.value.replace(/\D/g,'').slice(0,8);inp.value=d.length>4?d.slice(0,4)+'-'+d.slice(4):d};
 q('.no').onclick=()=>o.remove();inp.onkeydown=e=>{if(e.key==='Enter')q('.go').click()};
 q('.go').onclick=async()=>{const sr=inp.value;if(!/^\d{4}-\d{4}$/.test(sr)){M('الرقم 8 أرقام زي 0123-4567');return}const ix=+sr.slice(0,4),code=ix<9999&&DATA[ix]?DATA[ix][0]:'';
  M('⏳ بدوّر على البيمنت…');const go=b=>q('.go');go().disabled=true;
  const call=b=>apiCall(Object.assign({token:SES&&SES.token},b));
  const openD=D=>{o.remove();try{const iv=document.getElementById('invOv');if(iv&&typeof invClose==='function')invClose()}catch(e){}window.applyState(D.st);setTimeout(()=>{try{document.getElementById('plan').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}},300)};
  try{
   if(!apiUrl()||!sesOk()){M('لازم تكون مسجّل دخول والنت شغال');return}
   /* 1) بحث سريع على السيرفر بالرقم نفسه (Links.gs) */
   let r=null;try{r=await call({action:'serialFind',serial:sr})}catch(e){r=null}
   if(r&&r.ok&&r.found){let D=null;try{D=JSON.parse(r.data)}catch(e){}if(D&&D.st){openD(D);return}}
   if(r&&r.ok&&!r.found){M('❌ ملقيتش بيمنت بالرقم ده (اتدوّر في '+(r.total||0)+' بيمنت محفوظة). البيمنت بتتسجل بس لما تتطبع أو تتحمل PDF/Excel.');return}
   if(r&&r.error==='auth'){M('السيرفر مش متعرف على حسابك كأونر – اعمل تسجيل خروج وادخل تاني');return}
   if(r&&r.error==='nooffers'){M('لسه مفيش ولا بيمنت متسجلة على السيرفر – بتتسجل لما تتطبع أو تتحمل');return}
   /* 2) الطريقة القديمة (لو Links.gs لسه مش متركب) */
   let ping=null;try{ping=await apiCall({action:'ping',ctr:1})}catch(e){}
   if(!(ping&&ping.ctr)){M('⚠️ ملف العقود (Contracts.gs) مش شغال على السيرفر، فالبيمنتات مش بتتحفظ أصلًا. ركّب Links.gs + Contracts.gs واعمل Deploy جديد.');return}
   const units=[code].filter(Boolean);const all=await call({action:'offList'});if(!all||!all.ok){M('السيرفر رفض الطلب: '+((all&&all.error)||'مش معروف'));return}
   const rows=(all.rows||[]).slice().sort((x,y)=>(String(y.t)>String(x.t)?1:-1));const pri=rows.filter(x=>units.includes(String(x.unit).toUpperCase())),rest=rows.filter(x=>!units.includes(String(x.unit).toUpperCase()));
   let n=0;for(const x of pri.concat(rest).slice(0,80)){n++;if(n%5===0)M('⏳ بدوّر… ('+n+')');const g=await call({action:'offGet',id:x.id});if(!g||!g.ok)continue;let D=null;try{D=JSON.parse(g.data)}catch(e){}if(D&&D.sum&&D.sum.serial===sr&&D.st){openD(D);return}}
   M('❌ ملقيتش بيمنت بالرقم ده. البيمنت بتتسجل بس لما تتطبع أو تتحمل.')
  }catch(e){M('تعذّر الوصول للسيرفر – اتأكد من النت وجرّب تاني')}finally{try{go().disabled=false}catch(e){}}}};
function ownBtn(){try{if(!isOwner())return}catch(e){return}const w=document.querySelector('.pkBtns');if(!w||document.getElementById('srBtn'))return;const b=document.createElement('button');b.type='button';b.className='invBtn';b.id='srBtn';b.setAttribute('data-noi18n','');b.textContent='🔢 بيمنت بالرقم';b.onclick=()=>serialOpen();w.appendChild(b)}
setInterval(ownBtn,3000);setTimeout(ownBtn,1500);
})();

