/* ===== 🛡️ منع الأخطاء قبل ما تحصل =====
   قبل أي حاجة بتطلع للعميل (PDF • طباعة • لينك • إعلان • إكسل): لو الوحدة Hold/Sold أو بيانات الحالات قديمة → تأكيد واضح.
   (في بيمنت العقد 2MDY مفيش سؤال – العقود أصلًا لوحدات متباعة) */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LBL={print:'تطبع البيمنت',pdf:'تطلّع PDF للعميل',link:'تبعت لينك للعميل',ad:'تعمل إعلان للوحدة',xls:'تنزّل الإكسل'};
let ASKED={};
function info(){try{const I=unitInfo();return I&&I.u?I.u:null}catch(e){return null}}
function stale(){try{const t=(JSON.parse(localStorage.getItem('pp-live-info')||'null')||{}).t||0;return t?Math.round((Date.now()-t)/3600000):-1}catch(e){return -1}}
function ask(kind,u,go){
 const st=u.st,h=stale(),old=document.getElementById('gdOv');if(old)old.remove();
 const o=document.createElement('div');o.id='gdOv';o.setAttribute('data-noi18n','');
 o.style.cssText='position:fixed;inset:0;z-index:9700;background:rgba(6,24,20,.6);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;font-family:Cairo,Tahoma,sans-serif';
 const sold=st==='Sold',col=sold?'#b3261e':'#a86a00';
 o.innerHTML='<div role="alertdialog" aria-modal="true" style="width:100%;max-width:400px;background:var(--card,#fff);color:var(--ink,#14302b);border-radius:22px;padding:20px 18px 16px;box-shadow:0 30px 60px -20px rgba(0,0,0,.6);border-top:6px solid '+col+'">'+
  '<div style="font-size:38px;text-align:center">'+(sold?'⛔':'⏸️')+'</div>'+
  '<h3 style="margin:4px 0 6px;text-align:center;font-size:19px">الوحدة دي '+(sold?'اتباعت (Sold)':'محجوزة (Hold)')+'</h3>'+
  '<p style="margin:0 0 10px;text-align:center;font-size:14px;line-height:1.8;opacity:.85"><b dir="ltr">'+E(u.code)+'</b> – متأكد إنك عاوز '+E(LBL[kind]||'تكمّل')+'؟<br>'+(sold?'الأفضل تختار وحدة متاحة شبهها.':'اتأكد من الإدارة إن الحجز اتلغى قبل ما تبعت للعميل.')+'</p>'+
  (h>2?'<p style="margin:0 0 10px;font-size:12.5px;background:#fff4d6;color:#6b4a00;border-radius:10px;padding:7px 10px">🕑 آخر تحديث للحالات من '+h+' ساعة – ممكن تكون اتغيرت.</p>':'')+
  '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-a="alt" style="flex:1 1 100%;border:0;border-radius:13px;padding:12px;background:#0f5c52;color:#fff;font:inherit;font-weight:800;font-size:14.5px;cursor:pointer">🔎 وريني وحدات متاحة شبهها</button>'+
  '<button type="button" data-a="go" style="flex:1;border:1.5px solid '+col+';background:transparent;color:'+col+';border-radius:13px;padding:10px;font:inherit;font-weight:800;cursor:pointer">كمّل برضه</button>'+
  '<button type="button" data-a="no" style="flex:1;border:0;background:#e9e4d8;color:#333;border-radius:13px;padding:10px;font:inherit;font-weight:800;cursor:pointer">رجوع</button></div></div>';
 document.body.appendChild(o);
 o.addEventListener('click',e=>{const a=e.target.dataset&&e.target.dataset.a;if(e.target===o||a==='no'){o.remove();log('cancel')}
  else if(a==='go'){o.remove();ASKED[kind+'|'+u.code]=1;log('continue');go()}
  else if(a==='alt'){o.remove();log('alt');try{window.srchOpen&&srchOpen(simQ(u))}catch(x){}}});
 function log(n){try{sendLog({event:'guard',clientTime:new Date().toISOString(),unit:u.code,system:kind,client:'',note:st+':'+n})}catch(x){}}}
function simQ(u){const a=String(u.ua||'');const k=/studio/i.test(u.spec)?'استوديو':/^2/.test(u.spec)?'غرفتين':/^3/.test(u.spec)?'3 غرف':/^1/.test(u.spec)?'غرفة':'';return (k+' '+(+u.ga>0?'بجاردن ':'')+'متاح '+(a?'مساحة '+a:'')).trim()}
function wrap(name,kind){const f=window[name];if(typeof f!=='function'||f.__gd)return;
 const g=function(){const args=arguments,self=this,u=info(),ct=(typeof CT!=='undefined'&&CT.on);
  let ack=false,own=false;try{ack=holdAck===u.code}catch(e){}try{own=isOwner()}catch(e){}
  if(u&&!ct&&!own&&!ack&&(u.st==='Sold'||u.st==='Hold')&&!ASKED[kind+'|'+u.code]){ask(kind,u,()=>f.apply(self,args));return}
  return f.apply(self,args)};g.__gd=1;window[name]=g}
function init(){[['printPlan','print'],['clientPdf','pdf'],['exportPdfPlan','pdf'],['clientLink','link'],['adOpen','ad'],['exportXlsx','xls']].forEach(x=>wrap(x[0],x[1]))}
if(document.readyState==='complete')setTimeout(init,0);else window.addEventListener('load',()=>setTimeout(init,0));
window.gdReset=()=>{ASKED={}};
})();
/* ===== ↩️ تراجع + ✏️ تعليم الأرقام المتعدلة يدوي + ⚠️ مقدم أقل من الرسمي ===== */
(function(){
function css(){if(document.getElementById('gdCss'))return;const s=document.createElement('style');s.id='gdCss';s.textContent=
 '#gdUndo{position:fixed;left:50%;bottom:22px;transform:translate(-50%,140%);z-index:9800;background:#14302b;color:#fff;border-radius:16px;padding:10px 12px 10px 16px;display:flex;gap:12px;align-items:center;font:700 14px Cairo,Tahoma,sans-serif;direction:rtl;box-shadow:0 14px 34px -10px rgba(0,0,0,.6);transition:transform .35s cubic-bezier(.2,1.3,.4,1);max-width:92vw;overflow:hidden}'+
 '#gdUndo.on{transform:translate(-50%,0)}#gdUndo button{border:0;border-radius:11px;background:#d9bd80;color:#2a1a00;font:inherit;font-weight:900;padding:7px 14px;cursor:pointer}'+
 '#gdUndo i{position:absolute;left:0;bottom:0;height:3px;background:#d9bd80;width:100%;transform-origin:left;animation:gdT 8s linear forwards}@keyframes gdT{to{transform:scaleX(0)}}'+
 'input.gdMan{background:#fff6e0!important;border-color:#c98a00!important;box-shadow:0 0 0 3px rgba(201,138,0,.18)!important}'+
 'body.dark input.gdMan,[data-theme=dark] input.gdMan{background:#3a2e10!important;color:#fff!important}'+
 '.gdTag{display:inline-block;margin-inline-start:6px;font-size:11px;font-weight:800;color:#8a5a00;background:#ffecb8;border-radius:8px;padding:1px 7px;vertical-align:middle}'+
 '#gdDp{margin-top:8px;border-radius:12px;background:#fff4d6;color:#6b4a00;border:1.5px solid #e0b44a;padding:9px 11px;font-size:13px;line-height:1.7}#gdDp button{margin-top:6px;border:0;border-radius:10px;background:#0f5c52;color:#fff;font:inherit;font-weight:800;padding:6px 12px;cursor:pointer}';
 document.head.appendChild(s)}
window.gdUndo=function(msg,fn){css();let b=document.getElementById('gdUndo');if(b)b.remove();b=document.createElement('div');b.id='gdUndo';b.setAttribute('data-noi18n','');b.setAttribute('role','status');
 b.innerHTML='<span></span><button type="button">↩️ تراجع</button><i></i>';b.querySelector('span').textContent=msg;document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('on'));
 const kill=()=>{b.classList.remove('on');setTimeout(()=>b.remove(),400)},t=setTimeout(kill,8000);
 b.querySelector('button').onclick=()=>{clearTimeout(t);kill();try{fn()}catch(e){}try{sendLog({event:'undo',clientTime:new Date().toISOString(),note:msg})}catch(e){}}};
/* «ابدأ بيمنت جديد» → يتعمل وبعدها زرار تراجع يرجّع كل حاجة زي ما كانت */
function hookReset(){const f=window.recReset;if(typeof f!=='function'||f.__gd)return;const g=function(){let st=null;try{st=window.curState&&curState()}catch(e){}const r=f.apply(this,arguments);
  if(st&&st.v&&(st.v.code||st.v.name))gdUndo('🔄 بدأت بيمنت جديد',()=>{try{applyState(st)}catch(e){}});return r};g.__gd=1;window.recReset=g}
/* تعليم أي رقم متعدل بإيد المستخدم عن الأصل */
const OVF=[['ovUa','ua'],['ovPm','pm'],['ovGa','ga'],['ovGp','gp'],['ovRa','ra'],['ovRp','rp']];
function mark(){try{css();const c=(document.getElementById('code')||{}).value||'',u0=(typeof BY!=='undefined'&&BY[c.trim().toUpperCase()])||null;let n=0;
 OVF.forEach(([id,k])=>{const e=document.getElementById(id);if(!e)return;const on=!!(u0&&e.value!==''&&Math.abs((+e.value||0)-(+u0[k]||0))>.001);e.classList.toggle('gdMan',on);if(on)n++});
 const h=document.querySelector('#ovBox .ovh b');if(h){let t=h.querySelector('.gdTag');if(n&&!t){t=document.createElement('span');t.className='gdTag';h.appendChild(t)}if(t){if(n)t.textContent='✏️ '+n+' متعدل يدوي';else t.remove()}}
 const d=document.getElementById('disc');if(d)d.classList.toggle('gdMan',(+d.value||0)>0);
 dpCheck()}catch(e){}}
/* مقدم أقل من المقدم الرسمي للنظام → تنبيه + زرار يرجّعه */
function dpCheck(){const inp=document.getElementById('dp'),box=document.getElementById('dpBox');if(!inp||!box)return;let w=document.getElementById('gdDp');
 let show=false,std=0;try{const S=(typeof sel!=='undefined'&&sel)?SYS[sel]:null,v=+inp.value||0,ct=(typeof CT!=='undefined'&&CT.on);
  if(S&&!ct&&typeof S.dp==='number'&&S.dp>0&&v>0&&box.style.display!=='none'){const P=planSnapshot&&planSnapshot();const net=P&&P.payload?+P.payload.net:0;std=Math.ceil(net*S.dp/100)*100;show=net>0&&v<std-1}}catch(e){}
 inp.classList.toggle('gdMan',show||(+inp.value||0)>0&&inp.classList.contains('gdMan')&&false);
 if(!show){if(w)w.remove();return}
 if(!w){w=document.createElement('div');w.id='gdDp';w.setAttribute('data-noi18n','');inp.insertAdjacentElement('afterend',w)}
 w.innerHTML='⚠️ المقدم ده أقل من المقدم الرسمي للنظام (<b dir="ltr">'+std.toLocaleString('en-US')+'</b>). اتأكد إنه متوافق عليه قبل ما تبعته للعميل.<br><button type="button">↩️ رجّعه للرسمي</button>';
 inp.classList.add('gdMan');w.querySelector('button').onclick=()=>{const old=inp.value;inp.value=0;inp.dispatchEvent(new Event('input',{bubbles:true}));try{render()}catch(e){}gdUndo('رجّعت المقدم للرسمي',()=>{inp.value=old;inp.dispatchEvent(new Event('input',{bubbles:true}));try{render()}catch(e){}})}}
function hookRender(){const f=window.render;if(typeof f!=='function'||f.__gd)return;const g=function(){const r=f.apply(this,arguments);clearTimeout(g.t);g.t=setTimeout(mark,60);return r};g.__gd=1;window.render=g}
function init(){hookReset();hookRender();mark()}
if(document.readyState==='complete')setTimeout(init,0);else window.addEventListener('load',()=>setTimeout(init,0));
})();
