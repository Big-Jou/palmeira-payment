/* ===== PMB:mui – شكل الموبايل كتطبيق (الرئيسية): هيدر صغير، اختيارات في صف، كروت الأنظمة 2×2، أزرار مرتبة، وشريط البيمنت المختار =====
   كله جوه body.hasTabs (يعني الموبايل بس) – الكمبيوتر والطباعة مش بيتأثروا. */
(function(){
const css=document.createElement('style');css.id='muiCss';css.textContent=`
@media (max-width:760px){
/* المؤثرات (المطر/الزينة) ورا الكروت مش فوق الكلام */
body.hasTabs #mdFx{z-index:0!important;opacity:.55}
body.hasTabs .wrap{position:relative;z-index:1}

/* ---------- الهيدر: شريط صغير بدل الكارت الكبير ---------- */
html:not(.pm) body.hasTabs .hero{display:grid!important;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px 8px;padding:12px 14px 12px!important;border-radius:18px;margin-bottom:10px}
html:not(.pm) body.hasTabs .hero::after{inset:4px;border-radius:14px}
body.hasTabs .hero .logo{height:30px!important;max-width:100%!important;translate:none!important}
body.hasTabs .hero .logo.mo{grid-column:3;grid-row:1;justify-self:start}
body.hasTabs .hero .logo.pal{grid-column:1;grid-row:1;justify-self:end}
body.hasTabs .hero .ttl{order:0!important;width:auto!important;grid-column:1/-1;grid-row:2;text-align:center;translate:none!important}
body.hasTabs .hero .eyebrow,body.hasTabs .hero .ttl>p,body.hasTabs .hero .prep{display:none!important}
body.hasTabs .hero h1{font-size:25px!important;margin:2px 0 0!important;line-height:1.15}
body.hasTabs .hero h1::after{display:none!important}
body.hasTabs .hero .mdGreet{margin:6px auto 0!important;padding:5px 14px!important;font-size:12.5px!important}
body.hasTabs .hero .whoami{margin-top:4px;font-size:11.5px;opacity:.75}

/* الملحوظة: سطر صغير */
body.hasTabs .wrap>.appr{font-size:12.5px;padding:8px 12px;border-radius:12px;margin-bottom:10px;line-height:1.5}

/* ---------- لوحة الإدخال ---------- */
body.hasTabs .panel{padding:16px 14px!important;border-radius:18px}
body.hasTabs .panel>h2{font-size:17px}
body.hasTabs .recBar{display:grid;grid-template-columns:1fr 1fr;gap:8px}
body.hasTabs .recBar .recB{justify-content:center;padding:10px 8px;font-size:13px;min-height:42px}
/* سكني / إداري: سويتش في صف واحد */
body.hasTabs #unitTabs{display:grid;grid-template-columns:1fr 1fr;gap:0;padding:4px;border-radius:14px;background:rgba(15,92,82,.08);border:1px solid var(--line)}
body.hasTabs #unitTabs .tab{border:0;border-radius:11px;padding:10px 4px;font-size:13px;line-height:1.25;background:transparent}
body.hasTabs #unitTabs .tab.on{background:#0f5c52;color:#fff;box-shadow:0 6px 14px -8px rgba(15,92,82,.8)}
/* العمارة / الدور / النموذج في صف واحد */
body.hasTabs #resPick{padding:12px!important}
body.hasTabs #resPick .grid{grid-template-columns:1fr 1fr 1fr!important;gap:8px!important}
body.hasTabs #resPick .grid label{font-size:11.5px;white-space:nowrap}
body.hasTabs #resPick select{padding-inline:8px!important;font-size:13.5px!important;min-width:0}
body.hasTabs #resPick .hint{font-size:11.5px;line-height:1.55}
body.hasTabs .pkHead{flex-wrap:wrap;gap:6px}
/* باقي الخانات: التواريخ والخصم جنب بعض */
body.hasTabs #resPick~.grid{grid-template-columns:1fr 1fr!important;gap:10px!important}
body.hasTabs #resPick~.grid>div:first-child,body.hasTabs #resPick~.grid>#dpBox{grid-column:1/-1}
body.hasTabs #resPick~.grid label{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
body.hasTabs #resPick~.grid input{min-width:0;width:100%;box-sizing:border-box}
body.hasTabs #chips{gap:6px}
body.hasTabs #chips .chip{font-size:12px;padding:5px 10px}
/* بيمنت العقد / اسبشيل جنب بعض */
body.hasTabs .muPay{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
body.hasTabs .muPay>div{margin:0!important}
body.hasTabs .muPay .btn{width:100%;margin:0!important;min-height:46px}

/* ---------- كروت الأنظمة: كاش بعرض الشاشة والباقي 2×2 ---------- */
html:not(.pm) body.hasTabs #cards{grid-template-columns:1fr 1fr!important;gap:10px!important}
html:not(.pm) body.hasTabs #cards .card{padding:13px 13px 12px!important;border-radius:16px;min-width:0}
html:not(.pm) body.hasTabs #cards .card.cc,html:not(.pm) body.hasTabs #cards .card:only-child{grid-column:1/-1}
html:not(.pm) body.hasTabs #cards .card .big{font-size:40px!important}
html:not(.pm) body.hasTabs #cards .card.cc .big{font-size:34px!important}
html:not(.pm) body.hasTabs #cards .card .big small{font-size:12px}
html:not(.pm) body.hasTabs #cards .card .sub{font-size:11.5px;margin-top:5px;line-height:1.45}
html:not(.pm) body.hasTabs #cards .card .amt{font-size:12.5px;margin-top:8px;padding-top:7px;line-height:1.4}
html:not(.pm) body.hasTabs #cards .card.sel{outline-offset:2px;transform:none!important;scale:none!important}
html:not(.pm) body.hasTabs #cards .card.sel::after{content:"✓";position:absolute;top:9px;left:10px;width:22px;height:22px;border-radius:50%;background:var(--gold2,#e9cf8e);color:#14302b;font:800 13px/22px Cairo,sans-serif;text-align:center}

body.hasTabs .sk1W{font-size:12.5px!important;line-height:1.6;padding:10px 12px!important}
body.hasTabs .sk1W b{font-size:13px}
body.hasTabs #nxBox{padding:12px!important}

/* ---------- أزرار البيمنت: شبكة مرتبة ---------- */
body.hasTabs #planBody>.bar{display:grid!important;grid-template-columns:1fr 1fr;gap:8px!important}
body.hasTabs #planBody>.bar>.btn{width:100%;margin:0!important;min-height:46px;padding:10px 8px!important;font-size:13.5px!important;justify-content:center;display:flex;align-items:center;gap:6px;border-radius:13px!important;box-sizing:border-box;white-space:normal;line-height:1.3}
body.hasTabs #planBody>.bar>.btn.pmHero,body.hasTabs #planBody>.bar>.drawck{grid-column:1/-1}
body.hasTabs #planBody>.bar>.drawck{font-size:12.5px;padding:8px 10px;border:1px dashed var(--line);border-radius:12px}

/* ---------- التذييل ---------- */
body.hasTabs .foot>.btn{display:none!important}

/* ---------- شريط البيمنت المختار (فوق شريط التنقل) ---------- */
#muSel{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 76px);z-index:59;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;border-radius:16px;background:linear-gradient(135deg,#0f5c52,#0a4038);color:#fff;box-shadow:0 14px 30px -14px rgba(0,0,0,.6);direction:rtl;font-family:Cairo,Tahoma,sans-serif;transform:translateY(140%);opacity:0;transition:transform .35s cubic-bezier(.2,1.3,.4,1),opacity .25s;pointer-events:none}
#muSel.on{transform:none;opacity:1;pointer-events:auto}
#muSel .muT{flex:1;min-width:0;line-height:1.3}
#muSel .muT b{display:block;font-size:14px;color:#ffe3a0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#muSel .muT small{display:block;font-size:12px;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#muSel button{border:0;border-radius:12px;background:#e9cf8e;color:#14302b;font:800 13.5px Cairo,sans-serif;padding:10px 14px;cursor:pointer;white-space:nowrap}
}
@media print{#muSel{display:none!important}}
`;document.head.appendChild(css);

const $=id=>document.getElementById(id);
/* بيمنت العقد + اسبشيل في صف */
function pay(){const a=$('ctBtn'),b=$('spBtn');if(!a||!b)return;const da=a.parentElement,db=b.parentElement;if(da.parentElement.classList.contains('muPay'))return;
 const w=document.createElement('div');w.className='muPay';da.parentElement.insertBefore(w,da);w.appendChild(da);w.appendChild(db)}

/* شريط البيمنت المختار */
let bar,planVis=false;
function mk(){if(bar)return;bar=document.createElement('div');bar.id='muSel';bar.setAttribute('data-noi18n','');
 bar.innerHTML='<div class="muT"><b></b><small></small></div><button type="button">عرض البيمنت ⬇</button>';document.body.appendChild(bar);
 bar.querySelector('button').onclick=()=>{const p=$('plan');if(p)p.scrollIntoView({behavior:'smooth',block:'start'})}}
function upd(){if(!document.body.classList.contains('hasTabs')||innerWidth>760){bar&&bar.classList.remove('on');return}mk();
 const s=document.querySelector('#cards .card.sel'),home=(document.querySelector('#tabBar button.on')||{dataset:{}}).dataset.t==='home';
 const ov=document.querySelector('#dmOv,#acOv,.fuOv,#avOv,#dshOv,#invOv.on,#pmOv,#wnOv,#jaiOv');
 const show=!!s&&home&&!planVis&&!ov&&!document.documentElement.classList.contains('pm');
 if(s){const big=s.querySelector('.big'),amt=s.querySelector('.amt'),code=($('code')||{}).value||'';
  const t=(big?big.textContent.replace(/\s+/g,' ').trim():'');bar.querySelector('b').textContent=(/^\d/.test(t)?'نظام '+t:t)+(code?' · '+code:'');
  bar.querySelector('small').textContent=amt?amt.textContent.trim():''}
 bar.classList.toggle('on',show)}
function watch(){const p=$('plan');if(p&&'IntersectionObserver' in window){new IntersectionObserver(e=>{planVis=e[0].isIntersecting;upd()},{rootMargin:'0px 0px -35% 0px'}).observe(p)}
 const c=$('cards');if(c)new MutationObserver(upd).observe(c,{subtree:true,attributes:true,attributeFilter:['class'],childList:true});
 const tb=()=>{const t=$('tabBar');if(t)new MutationObserver(upd).observe(t,{subtree:true,attributes:true,attributeFilter:['class']});else setTimeout(tb,500)};tb();
 new MutationObserver(upd).observe(document.body,{childList:true});addEventListener('resize',upd);setInterval(upd,1500)}
function init(){pay();watch();upd()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
