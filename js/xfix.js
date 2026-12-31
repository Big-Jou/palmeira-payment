/* ✕ دايمًا قدامك: أي شاشة منبثقة طويلة (لوحة/نافذة) زرار القفل بتاعها بيفضل ثابت فوق مهما تنزل
   + زرار Esc بيقفل آخر نافذة مفتوحة. مش بنقفل أي حاجة بإيدينا – بندوس على زرار القفل الأصلي بتاعها */
(function(){
const SKIP=/^(nyOv|loginOv|welcome|lock|ryAsk|dcOv|pmLoad)$/;
const isX=b=>{if(!b||b.tagName!=='BUTTON'&&b.tagName!=='A'&&b.getAttribute('role')!=='button')return false;const t=(b.textContent||'').trim(),a=(b.getAttribute('aria-label')||'')+' '+(b.title||''),c=String(b.className||'');
 return /^(✕|×|✖|x|X|⨯)$/.test(t)||/(^|\s)(قفل|إغلاق|اغلاق|close)(\s|$)/i.test(a)||/(^|[\s-])(x|close|cls|acX|dX)([\s-]|$)/.test(c)||/^(✕|×)\s*(قفل|إغلاق)?$/.test(t)};
const st=document.createElement('style');st.textContent=`
.xfB{position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);inset-inline-start:12px;z-index:2147482990;width:46px;height:46px;border-radius:50%;border:2px solid #fff;background:#14302b;color:#fff;font:900 20px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px -6px #000a;display:flex;align-items:center;justify-content:center;opacity:0;transform:scale(.8);transition:opacity .25s,transform .25s}
.xfB.on{opacity:1;transform:none}
.xfB:focus-visible{outline:3px solid #e9c77b;outline-offset:3px}
@media print{.xfB{display:none!important}}`;document.head.appendChild(st);
const L=[];/* {ov,btn,x} */
function big(el){try{const cs=getComputedStyle(el);if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden')return false;const r=el.getBoundingClientRect();return r.width>=innerWidth*.8&&r.height>=innerHeight*.7}catch(e){return false}}
function findX(ov){const c=[...ov.querySelectorAll('button,a,[role=button]')].filter(isX);return c[0]||null}
function attach(ov){if(!ov||ov.nodeType!==1||ov._xf||SKIP.test(ov.id||''))return;if(!big(ov))return;const x=findX(ov);if(!x)return;ov._xf=1;
 const b=document.createElement('button');b.type='button';b.className='xfB';b.setAttribute('aria-label','قفل');b.textContent='✕';
 b.onclick=e=>{e.stopPropagation();try{x.click()}catch(er){}setTimeout(sync,50)};document.body.appendChild(b);L.push({ov,b,x});sync();
 const sc=ov.matches('[style*=overflow],[class]')?ov:null;const upd=()=>sync();ov.addEventListener('scroll',upd,{passive:true,capture:true});}
/* الزرار العايم بيظهر بس لما زرار القفل الأصلي يختفي من الشاشة (نزلت تحت) */
function vis(x){if(!x.isConnected)return false;const r=x.getBoundingClientRect();if(!r.width&&!r.height)return false;return r.bottom>4&&r.top<innerHeight-4}
function sync(){for(let i=L.length-1;i>=0;i--){const o=L[i];if(!o.ov.isConnected||getComputedStyle(o.ov).display==='none'){o.b.remove();o.ov._xf=0;L.splice(i,1);continue}if(!o.x.isConnected){const nx=findX(o.ov);if(nx)o.x=nx}
 const top=i===L.length-1;o.b.classList.toggle('on',top&&!vis(o.x))}}
new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.parentNode===document.body)setTimeout(()=>attach(n),60)}));if(L.length)setTimeout(sync,80)}).observe(document.body,{childList:true});
addEventListener('scroll',()=>{if(L.length)sync()},{passive:true,capture:true});addEventListener('resize',()=>{if(L.length)sync()});
setInterval(()=>{if(L.length)sync()},1200);
/* Esc = اقفل آخر نافذة */
addEventListener('keydown',e=>{if(e.key!=='Escape'||e.defaultPrevented)return;const o=L[L.length-1];if(o&&o.ov.isConnected){try{o.x.click()}catch(er){}setTimeout(sync,50)}});
})();
