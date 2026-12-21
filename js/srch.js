/* ===== 🔎 البحث الذكي الموحّد =====
   خانة واحدة تفهم كلام عادي: «غرفتين بجاردن تحت 5 مليون» • «استوديو الدور الأرضي» • «عمارة 31 بنتهاوس» • كود وحدة • اسم عميل
   النتايج بتطلع وانت بتكتب. اختصار: Ctrl+K أو «/» */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const AR='٠١٢٣٤٥٦٧٨٩';
const norm=s=>String(s||'').replace(/[٠-٩]/g,d=>AR.indexOf(d)).replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْـ]/g,'').replace(/٫/g,'.').replace(/,/g,'').toLowerCase().trim();
const W={'واحد':1,'واحده':1,'اتنين':2,'اثنين':2,'تلاته':3,'ثلاثه':3,'تلات':3,'ثلاث':3,'اربعه':4,'خمسه':5,'سته':6,'سبعه':7,'تمانيه':8,'ثمانيه':8,'تسعه':9,'عشره':10,'نص':.5};
function money(txt){const m=txt.match(/^(\d+(?:\.\d+)?)\s*(مليون|مليونين|م\b|m|الف|ألف|k)?/);if(!m)return 0;let v=+m[1];const u=m[2]||'';if(/مليون|^م$|m/.test(u))v*=1e6;else if(/الف|ألف|k/.test(u))v*=1e3;else if(v<100)v*=1e6;else if(v<10000)v*=1e3;return v}
/* بيفهم الجملة ويطلّع فلاتر + كلام «فهمت إيه» */
function parse(q0){let q=' '+norm(q0)+' ';Object.keys(W).forEach(k=>{q=q.replace(new RegExp('(\\s)'+k+'(\\s)','g'),'$1'+W[k]+'$2')});q=q.replace(/مليونين/g,'2 مليون');
 const F={},L=[];let m;
 const qq=q0.toUpperCase().replace(/[٠-٩]/g,d=>AR.indexOf(d)).trim(),code=qq.match(/\b([AB])?[\s-]?(\d{2})[\s-](\d{2})[\s-](S?\d{1,2}|\w{1,3})\b/)||qq.match(/^([AB])?[\s-]?(\d{2})(?:[\s-](\d{2}))?(?:[\s-](\w{1,3}))?$/);
 if(code){F.code=[code[1],code[2],code[3],code[4]].filter(Boolean).join('-');L.push('كود '+F.code)}
 if(/استوديو|ستوديو|studio/.test(q)){F.t='st';L.push('استوديو')}
 else if(/غرفتين|2\s*غرف|اوضتين|2\s*bed|2br/.test(q)){F.t=2;L.push('غرفتين')}
 else if(/3\s*غرف|3\s*اوض|3\s*bed|3br/.test(q)){F.t=3;L.push('3 غرف')}
 else if(/غرفه\s*واحده|1\s*غرفه|غرفه\s*نوم|اوضه\s*واحده|(^|\s)غرفه(\s|$)|اوضه(\s|$)|1\s*bed|1br/.test(q)){F.t=1;L.push('غرفة واحدة')}
 if(/(من غير|بدون|مش)\s*(جاردن|جنين|حديق|garden)/.test(q)){F.g=0;L.push('من غير جاردن')}else if(/جاردن|جنين|حديق|garden/.test(q)){F.g=1;L.push('بجاردن')}
 if(/بنتهاوس|بينتهاوس|بنت هاوس|penthouse|روف|سطح|roof/.test(q)){F.ph=1;L.push('بنتهاوس بروف')}
 if((m=q.match(/(?:عماره|عمارة|مبني|bld|building)\s*([ab]?-?\d{2})/))){F.b=m[1].replace(/\D/g,'');L.push('عمارة '+F.b)}
 if(/ارضي|الارضي|ground/.test(q)){F.fl=0;L.push('الأرضي')}else if((m=q.match(/(?:الدور|دور|floor)\s*(\d{1,2})/))){F.fl=+m[1];L.push('الدور '+F.fl)}else if(/(اخر|الاخير)\s*دور|دور\s*اخير/.test(q)){F.top=1;L.push('آخر دور')}
 const mx=q.match(/(?:تحت|اقل من|لحد|بحد اقصي|max|under|<)\s*(\d+(?:\.\d+)?\s*(?:مليون|م\b|m|الف|k)?)/),mn=q.match(/(?:فوق|اكتر من|اكثر من|من اول|min|over|>)\s*(\d+(?:\.\d+)?\s*(?:مليون|م\b|m|الف|k)?)/),rg=q.match(/(?:من|بين)\s*(\d+(?:\.\d+)?)\s*(?:ل|الي|و|-)\s*(\d+(?:\.\d+)?)\s*(مليون|م\b|m|الف|k)?/);
 if(rg&&!/مساحه|متر/.test(q.slice(Math.max(0,rg.index-8),rg.index))){F.pmin=money(rg[1]+' '+(rg[3]||''));F.pmax=money(rg[2]+' '+(rg[3]||''))}
 else{if(mx)F.pmax=money(mx[1]);if(mn)F.pmin=money(mn[1])}
 if(F.pmax&&F.pmin)L.push('من '+fm(F.pmin)+' لـ '+fm(F.pmax));else if(F.pmax)L.push('تحت '+fm(F.pmax));else if(F.pmin)L.push('فوق '+fm(F.pmin));
 if((m=q.match(/(?:مساحه|مساحة|area)\s*(\d{2,3})/)||q.match(/(\d{2,3})\s*(?:م2|م²|متر|m2|sqm|م(?:\s|$))/))){const a=+m[1];if(a>=25&&a<=400){F.a=a;L.push('مساحة حوالي '+a+' م²')}}
 if(/محجوز|هولد|hold/.test(q)){F.st='Hold';L.push('محجوز Hold')}else if(/مباع|اتباع|sold/.test(q)){F.st='Sold';L.push('متباع Sold')}else if(/الكل|كل الحالات|all/.test(q)){F.st='*';L.push('كل الحالات')}else{F.st='Available';if(L.length&&!F.code)L.push('متاح')}
 if(/ارخص|الارخص|cheap/.test(q))F.sort='p';else if(/اغلي|الاغلي/.test(q))F.sort='-p';else if(/اكبر|الاكبر/.test(q))F.sort='-a';else if(/اصغر/.test(q))F.sort='a';
 F.any=L.length>0;F.L=L;F.raw=norm(q0);return F}
function fm(v){return v>=1e6?(+(v/1e6).toFixed(2))+' مليون':v>=1e3?Math.round(v/1e3)+' ألف':String(v)}
const tyOf=u=>/studio/i.test(u.spec)?'st':+(String(u.spec).match(/\d/)||[0])[0];
const flOf=u=>/ground/i.test(u.fl)?0:+(String(u.fl).match(/\d+/)||[0])[0];
function units(){try{return (typeof U!=='undefined'?U:[]).filter(u=>!u.bad)}catch(e){return []}}
let TOPF=null;function topFl(){if(TOPF)return TOPF;TOPF={};units().forEach(u=>{const b=u.bld;TOPF[b]=Math.max(TOPF[b]||0,flOf(u))});return TOPF}
function match(F){let R=units();
 if(F.code){const c=F.code.replace(/-/g,'');R=R.filter(u=>u.code.replace(/-/g,'').indexOf(c)>=0);const ex=u=>u.code.replace(/-/g,'').endsWith(c)?0:1;R.sort((x,y)=>ex(x)-ex(y)||x.code.localeCompare(y.code));return R.slice(0,60)}
 R=R.filter(u=>{if(F.st!=='*'&&u.st!==F.st)return false;const t=tyOf(u);
  if(F.t!==undefined&&t!==F.t)return false;if(F.g===1&&!(+u.ga>0))return false;if(F.g===0&&+u.ga>0)return false;if(F.ph&&!(+u.ra>0))return false;
  if(F.b&&u.bld.replace(/\D/g,'')!==F.b)return false;if(F.fl!==undefined&&flOf(u)!==F.fl)return false;if(F.top&&flOf(u)!==topFl()[u.bld])return false;
  if(F.pmax&&u.price>F.pmax)return false;if(F.pmin&&u.price<F.pmin)return false;if(F.a&&Math.abs(u.ua-F.a)>6)return false;return true});
 const s=F.sort||(F.a?'da':'p');R.sort((x,y)=>s==='p'?x.price-y.price:s==='-p'?y.price-x.price:s==='-a'?y.ua-x.ua:s==='a'?x.ua-y.ua:Math.abs(x.ua-F.a)-Math.abs(y.ua-F.a)||x.price-y.price);return R}
/* أسماء العملاء: من آخر البيمنتات والمتابعات على الجهاز ده */
function people(raw){if(!raw||raw.length<2||/\d/.test(raw))return [];const out=[];
 try{(recGet()||[]).forEach((x,i)=>{if(x.name&&norm(x.name).indexOf(raw)>=0)out.push({k:'rec',i,n:x.name,s:x.unit+' • '+x.sys})})}catch(e){}
 try{const em=((SES&&SES.email)||'').trim().toLowerCase()||'local';JSON.parse(localStorage.getItem('pp-fu:'+em)||'[]').forEach(x=>{if(x.name&&norm(x.name).indexOf(raw)>=0)out.push({k:'fu',n:x.name,s:(x.unit||'')+(x.phone?' • '+x.phone:'')+' • متابعة'})})}catch(e){}
 return out.slice(0,6)}
const stC={Available:['متاح','#0f7a4a','#e3f6ec'],Hold:['Hold','#8a5a00','#fff0cc'],Sold:['Sold','#a12a22','#fde4e1']};
function css(){if(document.getElementById('srCss'))return;const s=document.createElement('style');s.id='srCss';s.textContent=
 '#srOv{position:fixed;inset:0;z-index:9600;background:rgba(6,24,20,.55);backdrop-filter:blur(4px);display:flex;justify-content:center;align-items:flex-start;padding:6vh 12px 12px;direction:rtl;font-family:Cairo,Tahoma,sans-serif;animation:srF .18s ease}@keyframes srF{from{opacity:0}}'+
 '#srOv .bx{width:100%;max-width:640px;max-height:86vh;display:flex;flex-direction:column;background:var(--card,#fff);color:var(--ink,#14302b);border-radius:22px;box-shadow:0 30px 70px -20px rgba(0,0,0,.65);overflow:hidden;animation:srU .25s cubic-bezier(.2,1.2,.4,1)}@keyframes srU{from{transform:translateY(-14px) scale(.98)}}'+
 '#srOv .hd{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(0,0,0,.08)}#srOv .hd span{font-size:22px}'+
 '#srOv input{flex:1;border:0;outline:0;background:transparent;font:800 18px Cairo,Tahoma,sans-serif;color:inherit;min-width:0}#srOv .x{border:0;background:#eee6d6;color:#333;border-radius:10px;padding:5px 10px;font:inherit;font-weight:800;cursor:pointer}'+
 '#srOv .un{display:flex;flex-wrap:wrap;gap:6px;padding:8px 16px 0;min-height:6px}#srOv .un b{font-size:12px;color:#6b6b6b;font-weight:700;margin-inline-end:2px;align-self:center}#srOv .un i{font-style:normal;font-size:12.5px;font-weight:800;background:#0f5c52;color:#fff;border-radius:999px;padding:3px 10px;animation:srP .25s cubic-bezier(.2,1.4,.4,1)}@keyframes srP{from{transform:scale(.6);opacity:0}}'+
 '#srOv .hi{padding:8px 16px;font-size:12.5px;color:#777}#srOv .ls{overflow:auto;padding:6px 10px 12px}'+
 '#srOv .it{display:flex;align-items:center;gap:10px;width:100%;text-align:right;border:0;background:transparent;border-radius:14px;padding:10px;cursor:pointer;font:inherit;color:inherit}#srOv .it:hover,#srOv .it.on{background:rgba(15,92,82,.09)}'+
 '#srOv .ic{flex:0 0 42px;height:42px;border-radius:12px;background:linear-gradient(135deg,#0f5c52,#0b4a42);color:#d9bd80;display:flex;align-items:center;justify-content:center;font-size:19px}'+
 '#srOv .tx{flex:1;min-width:0}#srOv .tx b{display:block;font-size:15px}#srOv .tx small{display:block;font-size:12.5px;opacity:.72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '#srOv .pr{text-align:left;font-weight:900;font-size:14px;white-space:nowrap}#srOv .pr em{display:inline-block;font-style:normal;font-size:11px;font-weight:800;border-radius:8px;padding:1px 7px;margin-top:3px}'+
 '#srOv .gh{font-size:12px;font-weight:800;color:#8a6d2f;padding:10px 10px 4px}#srOv .em{padding:26px 16px;text-align:center;opacity:.75;font-size:14px;line-height:1.9}'+
 '#srOv .ex{display:flex;flex-wrap:wrap;gap:7px;padding:4px 16px 16px}#srOv .ex button{border:1.5px solid rgba(15,92,82,.3);background:transparent;color:inherit;border-radius:999px;padding:5px 12px;font:700 13px Cairo,Tahoma,sans-serif;cursor:pointer}#srOv .ex button:hover{background:rgba(15,92,82,.08)}'+
 '#srOv .ft{display:flex;justify-content:space-between;padding:8px 16px;border-top:1px solid rgba(0,0,0,.07);font-size:11.5px;opacity:.65}'+
 '@media(max-width:560px){#srOv{padding:0}#srOv .bx{max-width:none;max-height:100vh;height:100%;border-radius:0}}';document.head.appendChild(s)}
const EX=['غرفتين بجاردن تحت 6 مليون','استوديو الأرخص','3 غرف آخر دور','عمارة 31 بنتهاوس','مساحة 95 الدور 3','من 4 لـ 5 مليون'];
let T0=0,LASTQ='';
window.srchOpen=function(q){css();let o=document.getElementById('srOv');if(o)o.remove();T0=Date.now();
 o=document.createElement('div');o.id='srOv';o.setAttribute('data-noi18n','');
 o.innerHTML='<div class="bx" role="dialog" aria-modal="true" aria-label="بحث"><div class="hd"><span>🔎</span><input id="srIn" autocomplete="off" placeholder="اكتب اللي العميل عاوزه… «غرفتين بجاردن تحت 5 مليون»"><button type="button" class="x">Esc</button></div><div class="un" id="srUn"></div><div class="ls" id="srLs"></div><div class="ft"><span>↑↓ للتنقل • Enter للفتح</span><span>Ctrl+K من أي مكان</span></div></div>';
 document.body.appendChild(o);const inp=o.querySelector('#srIn'),ls=o.querySelector('#srLs'),un=o.querySelector('#srUn');let sel=0,items=[];
 const close=()=>{o.remove();document.removeEventListener('keydown',key,true)};
 o.addEventListener('click',e=>{if(e.target===o||e.target.classList.contains('x'))close()});
 function go(it){if(!it)return;close();try{sendLog({event:'search',clientTime:new Date().toISOString(),unit:it.code||'',system:it.k||'unit',client:'',note:LASTQ.slice(0,80)+' | '+Math.round((Date.now()-T0)/1000)+'s'})}catch(e){}
  if(it.k==='rec'){try{recOpen(it.i)}catch(e){}return}if(it.k==='fu'){try{fuList()}catch(e){}return}
  try{if(typeof upkView==='function'&&false)return;sugPick(it.code)}catch(e){try{$('code').value=it.code;syncSel();render()}catch(x){}}}
 function draw(){const q=inp.value;LASTQ=q;sel=0;items=[];
  if(!q.trim()){un.innerHTML='';ls.innerHTML='<div class="hi">جرّب تكتب زي ما العميل بيتكلم:</div><div class="ex">'+EX.map(x=>'<button type="button">'+E(x)+'</button>').join('')+'</div>';ls.querySelectorAll('.ex button').forEach(b=>b.onclick=()=>{inp.value=b.textContent;draw();inp.focus()});return}
  const F=parse(q),P=people(F.raw),R=F.any?match(F):[];
  un.innerHTML=F.L.length?'<b>فهمت:</b>'+F.L.map(x=>'<i>'+E(x)+'</i>').join(''):'';
  let h='';
  if(P.length){h+='<div class="gh">👤 عملاء</div>';P.forEach(p=>{items.push(p);h+='<button type="button" class="it" data-i="'+(items.length-1)+'"><span class="ic">👤</span><span class="tx"><b>'+E(p.n)+'</b><small>'+E(p.s)+'</small></span></button>'})}
  if(R.length){const lo=R.reduce((a,u)=>Math.min(a,u.price),1e12),hi=R.reduce((a,u)=>Math.max(a,u.price),0);
   h+='<div class="gh">🏢 '+R.length+' وحدة'+(R.length>1?' • من '+fm(lo)+' لـ '+fm(hi):'')+'</div>';
   R.slice(0,60).forEach(u=>{items.push({code:u.code});const c=stC[u.st]||stC.Hold,t=(typeof typeAr==='function'?typeAr(u):u.spec);
    h+='<button type="button" class="it" data-i="'+(items.length-1)+'"><span class="ic">'+(+u.ra>0?'🌇':+u.ga>0?'🌿':tyOf(u)==='st'?'🛋️':'🏠')+'</span><span class="tx"><b dir="ltr" style="text-align:right">'+E(u.code)+'</b><small>'+E(t)+' • '+E(u.ua)+' م²'+(+u.ga>0?' • جاردن '+E(u.ga)+' م²':'')+(+u.ra>0?' • روف '+E(u.ra)+' م²':'')+' • '+(flOf(u)===0?'الأرضي':'الدور '+flOf(u))+'</small></span><span class="pr">'+fm(u.price)+'<br><em style="color:'+c[1]+';background:'+c[2]+'">'+c[0]+'</em></span></button>'})}
  if(!h&&F.any&&F.st==='Available'&&!F.code){const o=match(Object.assign({},F,{st:'*'}));if(o.length){const h_=o.filter(u=>u.st==='Hold').length,s_=o.length-h_;h='<div class="em">مفيش وحدة <b>متاحة</b> بالمواصفات دي 😕<br>بس فيه '+(h_?h_+' محجوزة Hold':'')+(h_&&s_?' و':'')+(s_?s_+' متباعة':'')+' – <button type="button" class="x" id="srAll" style="background:#0f5c52;color:#fff">وريهم</button><br><small>أو شيل شرط زي السعر أو الدور</small></div>'}}
  if(!h)h='<div class="em">مفيش نتيجة 😕<br>'+(F.any?'جرّب تشيل شرط – مثلاً السعر أو الدور':'اكتب نوع الوحدة أو الميزانية أو كود أو اسم عميل')+'</div>';
  ls.innerHTML=h;const sa=ls.querySelector('#srAll');if(sa)sa.onclick=e=>{e.stopPropagation();inp.value=inp.value+' الكل';draw()};ls.querySelectorAll('.it').forEach(b=>b.onclick=()=>go(items[+b.dataset.i]));hl()}
 function hl(){ls.querySelectorAll('.it').forEach((b,i)=>{b.classList.toggle('on',i===sel);if(i===sel)b.scrollIntoView({block:'nearest'})})}
 function key(e){if(!document.getElementById('srOv'))return;if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(items.length-1,sel+1);hl()}else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(0,sel-1);hl()}else if(e.key==='Enter'&&e.target===inp){e.preventDefault();go(items[sel])}}
 document.addEventListener('keydown',key,true);let tm;inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(draw,90)};
 inp.value=q||'';draw();setTimeout(()=>inp.focus(),30)};
window.srchParse=parse;window.srchMatch=match;
document.addEventListener('keydown',e=>{const t=e.target,typing=t&&(/INPUT|TEXTAREA|SELECT/.test(t.tagName)||t.isContentEditable);
 if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K'||e.key==='ك')){e.preventDefault();srchOpen()}else if(e.key==='/'&&!typing&&!document.getElementById('srOv')){e.preventDefault();srchOpen()}});
function btn(){const b=document.getElementById('resPick');if(!b||document.getElementById('srBtn'))return;
 const x=document.createElement('button');x.type='button';x.id='srBtn';x.setAttribute('data-noi18n','');
 x.style.cssText='display:flex;align-items:center;gap:10px;width:100%;margin:10px 0 4px;border:1.5px solid rgba(201,168,95,.55);background:var(--card,#fff);color:inherit;border-radius:16px;padding:12px 14px;font:700 15px Cairo,Tahoma,sans-serif;cursor:text;text-align:right;box-shadow:0 6px 18px -12px rgba(0,0,0,.4)';
 x.innerHTML='<span style="font-size:19px">🔎</span><span style="flex:1;opacity:.6">دوّر بكلامك… «غرفتين بجاردن تحت 5 مليون» أو كود أو اسم عميل</span><kbd style="font:700 11px monospace;background:rgba(0,0,0,.07);border-radius:6px;padding:2px 6px">Ctrl K</kbd>';
 x.onclick=()=>srchOpen();const h=b.querySelector('.pkHead');if(h)h.insertAdjacentElement('afterend',x);else b.prepend(x)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',btn);else btn();
})();
