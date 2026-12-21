/* ===== 🎨 Palmeira Design System (طبقة موحّدة) =====
   Tokens (ألوان • خطوط • مسافات • زوايا • ظلال) + قواعد سهولة استخدام (WCAG 2.2 AA):
   تباين ≥ 4.5 • خط ≥ 12px • زراير ≥ 40px على اللمس • حلقة فوكس واضحة • احترام «تقليل الحركة» • وضع الخط الكبير.
   الصفحة التوضيحية: docs/design-system.html – والفحص الآلي: tests/a11y.js */
(function(){
const BIG='pp-big';
const css=`
:root{
 --ds-g1:#0f5c52;--ds-g2:#0a4038;--ds-gold:#b8975a;--ds-gold-ink:#7a5c2b;--ds-gold-soft:#d9bd80;
 --ds-ok:#1d7a3c;--ds-warn:#8a5a00;--ds-bad:#b3261e;--ds-wa1:#157a41;--ds-wa2:#0f6635;
 --ds-f-xs:12px;--ds-f-sm:13.5px;--ds-f-md:15px;--ds-f-lg:18px;--ds-f-xl:22px;--ds-f-2xl:28px;
 --ds-s1:4px;--ds-s2:8px;--ds-s3:12px;--ds-s4:16px;--ds-s5:24px;--ds-s6:32px;
 --ds-r-sm:10px;--ds-r-md:14px;--ds-r-lg:20px;--ds-r-pill:999px;
 --ds-sh-1:0 6px 18px -12px rgba(0,0,0,.4);--ds-sh-2:0 18px 40px -20px rgba(0,0,0,.55);
 --ds-focus:#c98a00;--ds-touch:40px;
 --mut:#56645f}
:root[data-theme="dark"]{--mut:#a9bab4;--ds-gold-ink:var(--ds-gold-soft);--ds-ok:#7fd69a;--ds-bad:#ff8a80}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]):not([data-theme="fun"]){--mut:#a9bab4;--ds-gold-ink:var(--ds-gold-soft);--ds-ok:#7fd69a;--ds-bad:#ff8a80}}
@media screen{
 .btn.gold{color:var(--ds-gold-ink)}
 .wa,#wzWa{background:linear-gradient(135deg,var(--ds-wa1),var(--ds-wa2))!important;color:#fff!important}
 .chip.ok{color:var(--ds-ok)}.hint.bad{color:var(--ds-bad)}
 .whoami{font-size:var(--ds-f-xs)!important;opacity:1!important;color:var(--mut)}
 #resPick label,.sub{font-size:var(--ds-f-xs)}
 html body #tabBar button{font-size:var(--ds-f-xs)!important}html body #tabBar button:not(.on){color:var(--mut)!important}
 summary small,.invTab small{font-size:var(--ds-f-xs)}
 :root[data-theme=dark] .fbT button.on,:root[data-theme=dark] .rkN{color:#06201b}
 .nxr{padding:6px 4px}.ovh{min-height:28px;align-items:center}
 :focus-visible{outline:3px solid var(--ds-focus)!important;outline-offset:2px!important;border-radius:6px}
 input:focus-visible,select:focus-visible,textarea:focus-visible{outline-offset:0!important}
}
@media screen and (pointer:coarse){
 .invBtn,.tab,.nxb,.nxr,.jaiGo,.chip.pmChip,.theme button,#srBtn,.recGo{min-height:var(--ds-touch)}
 body.wz #wzBar button,.fbT button,.jb{min-height:var(--ds-touch)}
 #liveStat a,a[onclick*=invLive]{display:inline-block;padding-block:8px}
 h2[onclick]{padding-block:10px}
 .nxb{min-width:var(--ds-touch)}.ovh{padding-block:10px}
 input[type=checkbox],input[type=radio]{min-width:22px;min-height:22px}
}
@media (prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
/* 🔠 وضع الخط الكبير – للناس اللي بتحب الخط أوضح */
@media screen{html.ds-big body{zoom:1.15}}
#dsBig[aria-pressed=true]{background:var(--ds-g1);color:#fff}`;
function inject(){let s=document.getElementById('dsCss');if(!s){s=document.createElement('style');s.id='dsCss';s.textContent=css}(document.body||document.head||document.documentElement).appendChild(s)}
function apply(on){document.documentElement.classList.toggle('ds-big',on);const b=document.getElementById('dsBig');if(b)b.setAttribute('aria-pressed',String(on))}
window.dsBigToggle=function(){let on=false;try{on=localStorage.getItem(BIG)!=='1';localStorage.setItem(BIG,on?'1':'0')}catch(e){}apply(on);try{sendLog({event:'ux',clientTime:new Date().toISOString(),system:'big-text',note:JSON.stringify({big:on})})}catch(e){}};
function btn(){const bar=document.getElementById('themeBar');if(!bar||document.getElementById('dsBig'))return;const b=document.createElement('button');b.type='button';b.id='dsBig';b.setAttribute('data-noi18n','');b.title='خط كبير';b.setAttribute('aria-label','خط كبير');b.textContent='🔠 خط كبير';b.onclick=dsBigToggle;
 const dk=bar.querySelector('[data-t=dark]');if(dk)dk.insertAdjacentElement('afterend',b);else bar.prepend(b);apply(document.documentElement.classList.contains('ds-big'))}
inject();try{if(localStorage.getItem(BIG)==='1')apply(true)}catch(e){}
const go=()=>{inject();btn()};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
