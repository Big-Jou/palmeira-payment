/* ✨ 2027 – احتفال السنة الجديدة (من غير عدّاد)
   - أول فتحة في اليوم: شاشة فخمة، رقم السنة متملي بصور بالميرا بتتحرك جواه، والـ 6 بيلف ويطلع مكانه 7
   - لمسة بسيطة على البرنامج كله طول فترة الاحتفال (خط دهبي فوق)
   - مفعّل عند الكل، واللي عايز يقفله من «حسابي ← الإعدادات»
   شغال لحد 10 يناير 2027 */
(function(){
const q=(location.search.match(/[?&]ny=(\w+)/)||[])[1];
const now=new Date(),END=new Date(2027,0,11).getTime(),START=new Date(2026,11,31,12).getTime();
if(!(q||(now.getTime()>=START&&now.getTime()<END)))return;
window.ny27Active=true;
const CL=!!window.NY_CLIENT;/* لينك العميل */
const pref=()=>{if(CL)return true;try{return localStorage.getItem('pp-ny27b')!=='0'}catch(e){return true}};
const ESC2=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.ny27On=pref;
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const G='#e9c77b';
const css=document.createElement('style');css.textContent=`
#nyOv{position:fixed;inset:0;z-index:2147483000;overflow:hidden;font-family:Cairo,system-ui,sans-serif;color:#fff;background:#040908;opacity:0;transition:opacity .9s ease}
#nyOv.on{opacity:1}#nyOv.out{opacity:0;transition:opacity 1.3s ease}
#nyOv.zoom .yr{animation:none;opacity:1;transform:scale(30)!important;transition:transform 3.6s cubic-bezier(.55,0,.15,1)}
#nyOv.zoom .tg,#nyOv.zoom .nyLogo,#nyOv.zoom .ey,#nyOv.zoom .ln,#nyOv.zoom .x,#nyOv.zoom .jr{opacity:0!important;transition:opacity .7s}
#nyOv.zoom .bg{filter:blur(3px) brightness(.85);transition:filter 3s}
body.nyIn .hero,body.nyIn main,body.nyIn .wrap{animation:nyLand 1.4s cubic-bezier(.2,.7,.2,1)}
@keyframes nyLand{from{transform:scale(1.06);filter:blur(6px);opacity:.3}to{transform:none;filter:none;opacity:1}}
#nyOv .bg{position:absolute;inset:-6%;background:url(media/ny27_bg.jpg) center/cover;filter:blur(14px) saturate(1.1) brightness(.42);transform:scale(1.08);animation:nyKb 26s ease-in-out infinite alternate}
@keyframes nyKb{to{transform:scale(1.2) translate(-2%,-1%)}}
#nyOv .vg{position:absolute;inset:0;background:radial-gradient(70% 60% at 50% 45%,transparent 0,#040908cc 70%,#040908 100%)}
#nyOv canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#nyOv .ln{position:absolute;left:8%;right:8%;height:1px;background:linear-gradient(90deg,transparent,${G}88,transparent)}
#nyOv .ln.a{top:12%}#nyOv .ln.b{bottom:12%}
#nyOv .bx{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px}
#nyOv .nyLogo{height:46px;width:auto;background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0!important;opacity:0;animation:nyUp 1.2s .3s cubic-bezier(.2,.7,.2,1) forwards}
#nyOv .ey{margin:14px 0 0;font-size:clamp(10px,1.5vw,13px);letter-spacing:.55em;color:${G};opacity:0;animation:nyUp 1.2s .55s cubic-bezier(.2,.7,.2,1) forwards;text-indent:.55em}
#nyOv .yr{--fs:clamp(100px,27vw,300px);position:relative;display:flex;align-items:flex-start;direction:ltr;margin:clamp(6px,2vh,22px) 0 0;opacity:0;animation:nyUp 1.4s .7s cubic-bezier(.2,.7,.2,1) forwards}
#nyOv .ch,#nyOv .rl .in span{display:block;font-weight:900;font-size:var(--fs);line-height:1.05;letter-spacing:-.02em;
 background:url(media/ny27_strip.jpg) 0 50%/auto 125% repeat-x;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:1.2px ${G}cc;
 animation:nyPan 24s linear infinite}
#nyOv .ch:nth-child(2){animation-delay:-6s}#nyOv .ch:nth-child(3){animation-delay:-12s}#nyOv .rl .in span{animation-delay:-18s}
#nyOv .yr .gl{position:absolute;inset:0;pointer-events:none;filter:blur(30px);background:radial-gradient(50% 50% at 50% 55%,${G}22,transparent 70%)}
@keyframes nyPan{to{background-position:-4560px 50%}}
#nyOv .rl{position:relative;overflow:hidden;height:calc(var(--fs) * 1.05)}
#nyOv .rl .in{display:flex;flex-direction:column;transition:transform 1.6s cubic-bezier(.75,0,.2,1),filter 1.6s}
#nyOv .rl.go .in{transform:translateY(-50%)}
#nyOv .sw{position:absolute;inset:-10% -5%;pointer-events:none;background:linear-gradient(105deg,transparent 42%,#fff7 50%,transparent 58%);mix-blend-mode:overlay;transform:translateX(-120%)}
#nyOv .yr.lit .sw{animation:nySw 1.8s .1s ease-in-out}
@keyframes nySw{to{transform:translateX(120%)}}
#nyOv .tg{margin-top:clamp(10px,3vh,30px);opacity:0;transform:translateY(16px);transition:all 1.2s cubic-bezier(.2,.7,.2,1)}
#nyOv .tg.on{opacity:1;transform:none}
#nyOv .tg h2{margin:0;font-size:clamp(20px,3.4vw,34px);font-weight:800;color:#fff;display:block}
#nyOv .tg h2:before,#nyOv .tg h2:after{display:none!important;content:none!important}
#nyOv .tg h2 em{font-style:normal;color:${G}}
#nyOv .tg p{margin:10px 0 0;color:#d8e6e1;font-size:clamp(13px,1.9vw,16px);font-weight:500}
#nyOv .go2{margin-top:clamp(18px,3.5vh,34px);border:1px solid ${G};background:transparent;color:${G};border-radius:999px;padding:13px 34px;font:inherit;font-weight:800;font-size:15.5px;letter-spacing:.06em;cursor:pointer;transition:all .3s}
#nyOv .go2:hover{background:${G};color:#0a1a16}
#nyOv .x{position:absolute;top:16px;inset-inline-start:16px;width:40px;height:40px;border-radius:50%;border:1px solid #ffffff2a;background:#ffffff0d;color:#fff;font-size:16px;cursor:pointer;z-index:3}
#nyOv .jr{position:absolute;bottom:14px;left:0;right:0;text-align:center;font-size:10px;letter-spacing:.4em;color:#ffffff4d}
@keyframes nyUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
body.ny27:before{content:'';position:fixed;top:0;left:0;right:0;height:3px;z-index:9001;pointer-events:none;background:linear-gradient(90deg,transparent,${G},#fff6d8,${G},transparent);background-size:200% 100%;animation:nyHl 6s linear infinite}
@keyframes nyHl{to{background-position:-200% 0}}
body.ny27 .hero .nyEd{margin:12px auto 4px}
/* ✦ لمسات 2027 على البرنامج نفسه (على الشاشة بس – مش بتطلع في الطباعة) */
.nyEd{display:none}
body.ny27 .nyEd{display:inline-flex;align-items:center;gap:10px;margin:8px 0 2px;padding:5px 16px 5px 14px;border-radius:999px;background:linear-gradient(135deg,#0b2b25,#123d35);box-shadow:inset 0 0 0 1px #e9c77b88,0 8px 22px -12px #0b2b25;direction:ltr;position:relative;overflow:hidden}
body.ny27 .nyEd small{font:800 9.5px/1 Cairo,system-ui,sans-serif;letter-spacing:.32em;color:#e9c77b;opacity:.9}
body.ny27 .nyEd b{font:900 19px/1 'Cormorant Garamond',Georgia,serif;letter-spacing:.06em;background:linear-gradient(90deg,#fff6d8,#e9c77b 40%,#fff6d8 60%,#e9c77b);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:nyHl 4.5s linear infinite}
body.ny27 .nyEd i{font-style:normal;color:#e9c77b;font-size:10px}
body.ny27 .nyEd:after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,#ffffff40 50%,transparent 60%);transform:translateX(-120%);animation:nySw2 5s 1s ease-in-out infinite}
@keyframes nySw2{0%,70%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
body.ny27 #planBody .paper{position:relative}
.nyPx{display:none}
body.ny27 .nyPx{display:block;position:absolute;pointer-events:none;z-index:2}
body.ny27 .nyPx.c{width:34px;height:34px;border-color:#c9a24a;border-style:solid;border-width:0}
body.ny27 .nyPx.tl{top:7px;left:7px;border-top-width:2px;border-left-width:2px}body.ny27 .nyPx.tr{top:7px;right:7px;border-top-width:2px;border-right-width:2px}
body.ny27 .nyPx.bl{bottom:7px;left:7px;border-bottom-width:2px;border-left-width:2px}body.ny27 .nyPx.br{bottom:7px;right:7px;border-bottom-width:2px;border-right-width:2px}
body.ny27 .nyPx.c:after{content:'';position:absolute;width:5px;height:5px;background:#c9a24a;transform:rotate(45deg)}
body.ny27 .nyPx.tl:after{top:5px;left:5px}body.ny27 .nyPx.tr:after{top:5px;right:5px}body.ny27 .nyPx.bl:after{bottom:5px;left:5px}body.ny27 .nyPx.br:after{bottom:5px;right:5px}
body.ny27 .nyPx.sl{top:10px;left:50%;margin-left:-29px;width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#1d5a4f,#0b2b25 70%);box-shadow:0 0 0 2px #e9c77b,0 0 0 5px #0b2b25,0 0 0 6px #e9c77b88,0 10px 24px -8px #0008;transform:rotate(-8deg);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}
body.ny27 .nyPx.sl b{font:900 23px/1 'Cormorant Garamond',Georgia,serif;background:linear-gradient(180deg,#fff6d8,#e9c77b 60%,#b88a35);-webkit-background-clip:text;background-clip:text;color:transparent;margin-top:2px}
body.ny27 .nyPx.sl small{font:800 6.5px/1 Cairo,system-ui,sans-serif;letter-spacing:.28em;color:#e9c77b;margin-top:2px}
body.ny27 .nyPx.sl:after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,#ffffff55 50%,transparent 65%);transform:translateX(-130%);animation:nySw2 6s 2s ease-in-out infinite}
body.ny27 .card.sel{box-shadow:0 0 0 2px #e9c77b,0 14px 34px -14px #c9a24acc!important}
/* حبشتكانات 2027 الصغيرة */
body.ny27 #cards .card{position:relative}
body.ny27 #cards .card .big:before{content:'✦ 2027';display:block;font:800 10.5px/1 Cairo,system-ui,sans-serif;letter-spacing:.32em;margin:0 0 6px;background:linear-gradient(90deg,#fff6d8,#e9c77b,#c9a24a,#e9c77b);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:nyHl 5s linear infinite;direction:ltr;text-align:inherit}
body.ny27 #cards .card:after{content:'';position:absolute;top:0;left:14%;right:14%;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#e9c77b,transparent);opacity:.9;pointer-events:none}
body.ny27 .hbar{background:linear-gradient(90deg,#c9a24a,#fff1c9,#c9a24a)!important;background-size:200% 100%!important;animation:nyHl 4s linear infinite}
body.ny27 #tabBar{box-shadow:inset 0 2px 0 #e9c77b66,0 -10px 30px -18px #0005}
body.ny27 #tabBar button.on i{position:relative}
body.ny27 #tabBar button.on i:after{content:'✦';position:absolute;top:-6px;right:-9px;font-size:10px;color:#c9a24a;animation:nyTw2 2.4s ease-in-out infinite}
@keyframes nyTw2{50%{opacity:.25;transform:scale(.7) rotate(45deg)}}
body.ny27 #wzBar{box-shadow:inset 0 -2px 0 #e9c77b55}
body.ny27 #muSel{box-shadow:inset 0 2px 0 #e9c77b,0 -8px 24px -12px #0006!important}
body.ny27 #muSel:before{content:'✦ 2027';position:absolute;top:-9px;left:50%;transform:translateX(-50%);font:800 9.5px/1 Cairo,system-ui,sans-serif;letter-spacing:.28em;color:#14302b;background:linear-gradient(90deg,#fff1c9,#e9c77b);padding:4px 10px 3px;border-radius:999px;box-shadow:0 4px 10px -4px #0006;direction:ltr;z-index:2}
body.ny27 .tafqP h2:after{content:' ✦';color:#c9a24a}
@media (max-width:700px){body.ny27 .nyPx.sl{width:44px;height:44px;top:6px;margin-left:-22px}body.ny27 .nyPx.sl b{font-size:17px}body.ny27 .nyPx.sl small{font-size:5px}body.ny27 .nyPx.c{width:22px;height:22px}}
@media print{.nyEd,.nyPx{display:none!important}}
@media (max-aspect-ratio:4/5){
 #nyOv .yr{--fs:min(40vw,30vh);display:grid;grid-template-columns:auto auto;justify-content:center;column-gap:1vw;row-gap:0}
 #nyOv .yr .ch,#nyOv .yr .rl{justify-self:center}
 #nyOv .ln.a{top:9%}#nyOv .ln.b{bottom:9%}
 #nyOv.zoom .yr{transform:scale(12)!important;transition:transform 3.6s cubic-bezier(.55,0,.15,1)}
}
@media (max-width:700px){#nyOv .nyLogo{height:36px}#nyOv .ey{letter-spacing:.32em}}
@media print{#nyOv{display:none!important}body.ny27:before{display:none}}`;
document.head.appendChild(css);
/* شرارات دهبي هادية بتطلع لفوق + ألعاب نارية قليلة وفخمة */
function fx(cv){if(RM)return{stop(){},burst(){}};const x=cv.getContext('2d');let W,H,dpr=Math.min(2,devicePixelRatio||1);const rs=()=>{W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
 const S=[],P=[],R=[],FL=[];let raf=0,last=performance.now();
 for(let i=0;i<70;i++)S.push({x:Math.random(),y:Math.random(),r:.4+Math.random()*1.6,v:.0004+Math.random()*.0012,a:Math.random()*6.28});
 const boom=(px,py)=>{FL.push({x:px,y:py,l:1});const n=110;for(let i=0;i<n;i++){const a=6.283*i/n,s=1.4+Math.random()*3.6;P.push({x:px,y:py,px,py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,d:.006+Math.random()*.007,c:Math.random()<.2?'#ffffff':Math.random()<.5?'#e9c77b':'#fff1c9'})}};
 const launch=tx=>{const ty=H*(.14+Math.random()*.22);R.push({x:tx,y:H+10,ty,v:8+Math.random()*2})};
 const step=t=>{const dt=Math.min(3,(t-last)/16.7);last=t;x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
  S.forEach(s=>{s.y-=s.v*dt;s.a+=.03*dt;if(s.y<-.02){s.y=1.02;s.x=Math.random()}const al=.25+.35*Math.sin(s.a);x.fillStyle='rgba(233,199,123,'+Math.max(0,al)+')';x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,7);x.fill()});
  for(let i=R.length-1;i>=0;i--){const r=R[i];if(r.y-r.ty<r.v*dt*1.4){boom(r.x,r.ty);R.splice(i,1);continue}r.y-=r.v*dt;x.fillStyle='#fff1c9';x.beginPath();x.arc(r.x,r.y,1.8,0,7);x.fill();x.fillStyle='rgba(233,199,123,.35)';x.fillRect(r.x-.6,r.y,1.2,18)}
  for(let i=FL.length-1;i>=0;i--){const f=FL[i];f.l-=.04*dt;if(f.l<=0){FL.splice(i,1);continue}const g=x.createRadialGradient(f.x,f.y,0,f.x,f.y,150);g.addColorStop(0,'rgba(255,236,190,'+(.45*f.l)+')');g.addColorStop(1,'rgba(255,236,190,0)');x.fillStyle=g;x.beginPath();x.arc(f.x,f.y,150,0,7);x.fill()}
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.px=p.x;p.py=p.y;p.vx*=.982;p.vy=p.vy*.982+.035*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=p.d*dt;if(p.l<=0){P.splice(i,1);continue}x.globalAlpha=p.l;x.strokeStyle=p.c;x.lineWidth=2;x.beginPath();x.moveTo(p.px-(p.x-p.px)*2.5,p.py-(p.y-p.py)*2.5);x.lineTo(p.x,p.y);x.stroke()}
  x.globalAlpha=1;raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step);
 return{stop(){cancelAnimationFrame(raf);removeEventListener('resize',rs)},burst(){[.22,.5,.78,.35,.65].forEach((f,i)=>setTimeout(()=>launch(W*f),i*380))}}}
let F=null;
function show(){close(true);const o=document.createElement('div');o.id='nyOv';o.setAttribute('data-noi18n','');o.setAttribute('role','dialog');o.setAttribute('aria-label','سنة جديدة 2027');
 o.innerHTML=`<div class="bg"></div><div class="vg"></div><canvas></canvas><div class="ln a"></div><div class="ln b"></div><button class="x" type="button" aria-label="قفل">✕</button>
 <div class="bx"><img class="nyLogo" src="media/logo_pal_white.png" alt="Palmeira" onerror="this.style.display='none'"><div class="ey">PALMEIRA RESIDENCE • NEW ALAMEIN</div>
 <div class="yr" id="nyYr"><div class="gl"></div><span class="ch">2</span><span class="ch">0</span><span class="ch">2</span><span class="rl" id="nyRl"><span class="in"><span>6</span><span>7</span></span></span><div class="sw"></div></div>
 <div class="tg" id="nyTg">${CL?(()=>{const n=String((window.NY_CLIENT&&NY_CLIENT.n)||'').trim().split(/\s+/)[0];return NY_CLIENT.br?`<h2>كل سنة وانت طيب${n?' يا <em>'+ESC2(n)+'</em>':''} ✨</h2><p>شكرًا على شراكتك طول ٢٠٢٦… ونتمنالك في ٢٠٢٧ صفقات أكبر مع بالميرا – العلمين الجديدة 🤝</p><button class="go2" type="button">شوف المتاح بالأسعار</button>`:`<h2>كل سنة وانت طيب${n?' يا <em>'+ESC2(n)+'</em>':''} ✨</h2><p>فريق بالميرا بيتمنالك ٢٠٢٧ سنة كلها خير وبركة… وتبدأ فيها حكاية بيتك في بالميرا – العلمين الجديدة 🌴</p><button class="go2" type="button">شوف عرضك الخاص</button>`})():`<h2>سنة جديدة… <em>وحكاية جديدة</em> في بالميرا</h2><p>كل سنة وانت طيب – ٢٠٢٧ سنة الخير والصفقات الكبيرة إن شاء الله ✨</p><button class="go2" type="button">ادخل ٢٠٢٧</button>`}</div></div>
 <div class="jr">DESIGNED BY JORA</div>`;
 document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'));
 F=fx(o.querySelector('canvas'));o.querySelector('.x').onclick=()=>close();o.querySelector('.go2').onclick=()=>close();
 setTimeout(()=>{const r=o.querySelector('#nyRl');if(r)r.classList.add('go')},2300);
 setTimeout(()=>{const y=o.querySelector('#nyYr');if(y)y.classList.add('lit');if(F)F.burst()},3800);
 setTimeout(()=>{const t=o.querySelector('#nyTg');if(t)t.classList.add('on')},4300);autoT=setTimeout(()=>close(),11000);
 try{localStorage.setItem(CL?(NY_CLIENT.br?'pp-ny27-br':'pp-ny27-cl'):'pp-ny27-done','1')}catch(e){}}
window.ny27Hello=hello;
let autoT=null;
function close(now){clearTimeout(autoT);const o=document.getElementById('nyOv');if(!o||o.dataset.closing)return;if(now){if(F){F.stop();F=null}o.remove();return}o.dataset.closing='1';
 const y=o.querySelector('#nyYr'),z=y&&y.querySelectorAll('.ch')[1];
 if(y&&z&&!RM){const a=y.getBoundingClientRect(),b=z.getBoundingClientRect(),pt=innerHeight>innerWidth*1.25;y.style.transformOrigin=((b.left+b.width/2)-a.left)+'px '+((b.top+b.height*(pt?.5:.2))-a.top)+'px';y.style.animation='none';y.style.opacity='1';y.style.transform='scale(1)';void y.offsetWidth;y.style.transform='';o.classList.add('zoom')}
 setTimeout(()=>o.classList.add('out'),RM?0:2700);setTimeout(()=>{if(F){F.stop();F=null}o.remove();hello();try{document.body.classList.add('nyIn');setTimeout(()=>document.body.classList.remove('nyIn'),1600)}catch(e){}},RM?900:4100)}
window.ny27Show=show;
function paperDeco(){/* بيمنت العقد رسمي – من غير أي زينة */if(typeof CT!=='undefined'&&CT.on){document.querySelectorAll('#planBody .nyPx').forEach(e=>e.remove());return}document.querySelectorAll('#planBody .paper').forEach((p,i)=>{if(p.querySelector('.nyPx'))return;['tl','tr','bl','br'].forEach(c=>{const e=document.createElement('i');e.className='nyPx c '+c;e.setAttribute('aria-hidden','true');p.appendChild(e)});if(i===0){const s=document.createElement('i');s.className='nyPx sl';s.setAttribute('aria-hidden','true');s.innerHTML='<b>27</b><small>NEW YEAR</small>';p.appendChild(s)}})}
function heroDeco(){if(CL&&window.NY_CLIENT&&NY_CLIENT.br)return;if(CL){const h=document.querySelector('.hero h1');if(h&&!document.querySelector('.nyEd')){const e=document.createElement('div');e.className='nyEd';e.setAttribute('data-noi18n','');e.innerHTML='<small>NEW YEAR</small><i>✦</i><b>2027</b><i>✦</i>';h.insertAdjacentElement('afterend',e)}return}const r=document.querySelector('.hero .ttl .rule');if(r&&!document.querySelector('.nyEd')){const e=document.createElement('div');e.className='nyEd';e.setAttribute('data-noi18n','');e.innerHTML='<small>EDITION</small><i>✦</i><b>2027</b><i>✦</i>';r.insertAdjacentElement('afterend',e)}}
const deco=()=>{document.body.classList.toggle('ny27',pref());heroDeco();paperDeco();const pb=document.getElementById('planBody');if(pb&&!pb._nyMo){pb._nyMo=new MutationObserver(()=>paperDeco());pb._nyMo.observe(pb,{childList:true,subtree:true})}};
window.ny27Toggle=()=>{try{pref()?localStorage.setItem('pp-ny27b','0'):localStorage.removeItem('pp-ny27b')}catch(e){}deco();if(!pref())close(true)};
function blocked(){if(CL){const g=document.getElementById('whoG');return !document.querySelector('.hero')||!!(g&&g.offsetParent!==null)}return ['loginOv','welcome','lock','ryAsk'].some(id=>{const e=document.getElementById(id);return e&&e.offsetParent!==null})}
function hello(){if(CL)return;try{if(localStorage.getItem('pp-ny27-hi'))return;localStorage.setItem('pp-ny27-hi','1');const n=(window.SES&&(SES.name||'')).split(' ')[0];setTimeout(()=>{try{say('🎆 كل سنة وانت طيب'+(n?' يا '+n:'')+' – ٢٠٢٧ سنة الخير والتارجت المكسور ✨')}catch(e){}},2600)}catch(e){}}

/* 🎁 شنطة تهنئة البروكرز: بوست + ستوري + فيديو + رسالة جاهزة باسم السيلز */
const st3=document.createElement('style');st3.textContent=`#nyKit{position:fixed;inset:0;z-index:2147482500;background:#03080799;backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;font-family:Cairo,system-ui,sans-serif;direction:rtl}
@media (min-width:760px){#nyKit{align-items:center}}
#nyKit .k{width:min(560px,100%);max-height:92vh;overflow:auto;background:#fbfaf6;color:#14302b;border-radius:22px 22px 0 0;box-shadow:0 -10px 40px #0007;position:relative}
@media (min-width:760px){#nyKit .k{border-radius:22px}}
#nyKit .hd{position:sticky;top:0;z-index:2;background:linear-gradient(135deg,#0b2b25,#123d35);color:#fff;padding:16px 18px 14px;display:flex;align-items:center;gap:12px;box-shadow:inset 0 -2px 0 #e9c77b}
#nyKit .hd b{display:block;font-size:17px}#nyKit .hd small{display:block;color:#e9c77b;font-size:12.5px;font-weight:700}
#nyKit .hd .xx{margin-inline-start:auto;width:42px;height:42px;border-radius:50%;border:2px solid #fff;background:#ffffff1a;color:#fff;font-size:18px;cursor:pointer;flex:none}
#nyKit .bd{padding:14px 16px 18px}
#nyKit .pv{display:grid;grid-template-columns:1.25fr .9fr 1fr;gap:8px;margin-bottom:12px}
#nyKit .pv>div{border-radius:12px;overflow:hidden;background:#000;position:relative;aspect-ratio:4/5}
#nyKit .pv>div:nth-child(2),#nyKit .pv>div:nth-child(3){aspect-ratio:9/16}
#nyKit .pv img,#nyKit .pv video{width:100%;height:100%;object-fit:cover;display:block}
#nyKit .pv span{position:absolute;bottom:6px;right:6px;background:#000b;color:#fff;font-size:11px;font-weight:800;border-radius:999px;padding:2px 9px}
#nyKit textarea{width:100%;box-sizing:border-box;min-height:190px;border:1.5px solid #cfc6b2;border-radius:14px;padding:12px;font:600 15px/1.75 Cairo,system-ui,sans-serif;color:#14302b;background:#fff;resize:vertical}
#nyKit label.l{display:block;font-weight:800;font-size:13px;color:#56655f;margin:4px 0 6px}
#nyKit .row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
#nyKit button.b,#nyKit a.b{display:flex;align-items:center;justify-content:center;gap:6px;height:48px;border-radius:13px;border:1.5px solid #d8d0bf;background:#fff;color:#14302b;font:800 14.5px Cairo,system-ui,sans-serif;cursor:pointer;text-decoration:none}
#nyKit .b.wa{background:#1fa855;border-color:#1fa855;color:#fff}#nyKit .b.sh{background:#0f5c52;border-color:#0f5c52;color:#fff;grid-column:1/-1;height:54px;font-size:16px}
#nyKit .b.ok{grid-column:1/-1;background:#e3f1ec;border-color:#0f5c52;color:#0f5c52}
#nyKit .nt{font-size:12.5px;color:#6b7a75;margin-top:8px;line-height:1.6}`;document.head.appendChild(st3);
const kitMsg=()=>{let n='';try{n=(window.SES&&SES.name)||''}catch(e){}return `🎆 كل سنة وحضراتكم طيبين\n\nشركاءنا الأعزاء،\nبمناسبة العام الجديد ٢٠٢٧ بنتقدم لحضراتكم بخالص التهاني، وبنشكركم على ثقتكم وشراكتكم معانا طول ٢٠٢٦ في مشروع بالميرا ريزيدنس – العلمين الجديدة.\n\nنتمنى إن ٢٠٢٧ تكون سنة نجاح أكبر وصفقات أكتر لينا ولكم 🤝\nكل عام وأنتم بخير 🌴\n\n${n?n+'\n':''}المعمرون العرب للاستثمار العقاري والتنمية`};
const KF=[['post','media/ny27_greet_post.jpg','تهنئة-2027-بوست.jpg','image/jpeg'],['story','media/ny27_greet_story.jpg','تهنئة-2027-ستوري.jpg','image/jpeg'],['video','media/ny27_greet.mp4','تهنئة-2027-فيديو.mp4','video/mp4']];
const FC={};function pre(k){if(FC[k])return FC[k];const f=KF.find(x=>x[0]===k);FC[k]=fetch(f[1]).then(r=>r.blob()).then(bl=>{const F=new File([bl],f[2],{type:f[3]});FC[k+'_f']=F;return F});return FC[k]}
async function fileOf(k){return FC[k+'_f']||await pre(k)}
async function copyT(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(x){}a.remove();return ok}}
/* بنبعت الملف لوحده (واتساب بيسقط الصورة لو معاها كلام) – والرسالة بتتنسخ تلصقها */
async function sendFile(k,txt){const F=FC[k+'_f'];if(txt)await copyT(txt);
 if(F&&navigator.canShare&&navigator.canShare({files:[F]})){try{await navigator.share({files:[F]});if(txt)try{say('📋 الرسالة اتنسخت – الصقها في الشات بعد الصورة')}catch(e){}return}catch(e){if(e&&e.name==='AbortError')return}}
 dl(k);try{say(txt?'⬇ اتحمّل الملف والرسالة اتنسخت – ابعتهم من واتساب':'⬇ اتحمّل الملف')}catch(e){}}
function dl(k){const f=KF.find(x=>x[0]===k);const a=document.createElement('a');a.href=f[1];a.download=f[2];document.body.appendChild(a);a.click();a.remove()}
window.nyKit=function(){if(document.getElementById('nyKit'))return;const o=document.createElement('div');o.id='nyKit';o.setAttribute('data-noi18n','');
 o.innerHTML=`<div class="k" role="dialog" aria-modal="true"><div class="hd"><span style="font-size:28px">🎁</span><div><b>برجاء إرسال تهنئة العام الجديد لشركات البروكر</b><small>الصورة والفيديو والرسالة جاهزين – ابعتهم من هنا</small></div><button class="xx" type="button" aria-label="قفل">✕</button></div>
 <div class="bd"><div class="pv"><div><img src="media/ny27_greet_post.jpg" alt=""><span>بوست</span></div><div><img src="media/ny27_greet_story.jpg" alt=""><span>ستوري</span></div><div><video src="media/ny27_greet.mp4" poster="media/ny27_greet_story.jpg" muted playsinline loop preload="none"></video><span>▶ فيديو</span></div></div>
 <label class="l">✍️ الرسالة (تقدر تعدّل فيها وتكتب اسم الشركة)</label><textarea id="nyKm"></textarea>
 <div class="row"><button class="b sh" type="button" data-a="share">📤 ابعت البوست (والرسالة بتتنسخ تلصقها)</button>
 <a class="b wa" id="nyKw" target="_blank" rel="noopener">🟢 الرسالة على واتساب</a><button class="b" type="button" data-a="copy">📋 انسخ الرسالة</button>
 <button class="b" type="button" data-a="post">🖼️ ابعت / احفظ البوست</button><button class="b" type="button" data-a="story">📱 ابعت / احفظ الستوري</button>
 <button class="b" type="button" data-a="video" style="grid-column:1/-1">🎬 ابعت / احفظ الفيديو (14 ثانية بالمزيكا)</button>
 <button class="b ok" type="button" data-a="done">✅ بعتها للبروكرز – متفكرنيش تاني</button></div>
 <div class="nt">💡 أي زرار «ابعت» بيفتحلك قايمة المشاركة: اختار واتساب وابعت الصورة أو الفيديو، وبعدها الصق الرسالة (بتتنسخ لوحدها). ولو عايز تحفظه اختار «حفظ الصورة/الفيديو».</div></div></div>`;
 document.body.appendChild(o);['post','story','video'].forEach(k=>pre(k).catch(()=>{}));const q=x=>o.querySelector(x),ta=q('#nyKm');ta.value=kitMsg();const wa=()=>{q('#nyKw').href='https://wa.me/?text='+encodeURIComponent(ta.value)};wa();ta.oninput=wa;
 const close=()=>{o.remove();try{sessionStorage.setItem('pp-nykit-s','1')}catch(e){}};q('.xx').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});
 const v=q('video');v&&v.parentNode.addEventListener('click',()=>{v.muted=false;v.controls=true;v.play().catch(()=>{})});
 o.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{const a=b.dataset.a;
  if(a==='copy'){try{await navigator.clipboard.writeText(ta.value)}catch(e){const t=document.createElement('textarea');t.value=ta.value;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(x){}t.remove()}b.textContent='✓ اتنسخت';setTimeout(()=>b.textContent='📋 انسخ الرسالة',1600)}
  else if(a==='share')sendFile('post',ta.value);
  else if(a==='done'){try{localStorage.setItem('pp-nykit-done','1')}catch(e){}o.remove();try{say('🙏 شكرًا! كل سنة وانت طيب')}catch(e){}}
  else sendFile(a,'')})};
function kitAuto(){if(CL)return;try{if(localStorage.getItem('pp-nykit-done')||sessionStorage.getItem('pp-nykit-s'))return}catch(e){}
 let n=0;const w=()=>{if(++n>80)return;if(document.getElementById('nyOv')||document.getElementById('wnOv')||blocked()){setTimeout(w,1500);return}setTimeout(()=>{if(!document.getElementById('nyOv')&&!document.getElementById('wnOv'))nyKit();else setTimeout(w,1500)},1800)};w()}
function boot(){deco();try{if(pref()&&!/^✦/.test(document.title))document.title='✦ '+document.title}catch(e){}if(CL){let k=0;const t=setInterval(()=>{heroDeco();if(document.querySelector('.nyEd')||++k>40)clearInterval(t)},400)}let done=false;try{done=localStorage.getItem(CL?(NY_CLIENT.br?'pp-ny27-br':'pp-ny27-cl'):'pp-ny27-done')==='1'}catch(e){}
 const want=q==='show'||(pref()&&(CL?!done:true));/* البرنامج: كل ما يتفتح • لينك العميل: مرة واحدة */const go=n=>{if(blocked()&&n<60){setTimeout(()=>go(n+1),1500);return}if(want)show()};setTimeout(()=>go(0),900)}
if(document.readyState==='complete'){boot();kitAuto()}else addEventListener('load',()=>{boot();kitAuto()});
})();
