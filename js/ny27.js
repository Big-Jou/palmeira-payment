/* 🎆 2027 – مود السنة الجديدة
   - قبل نص الليل: عدّاد تنازلي حي، ولما يوصل صفر الرقم 6 بيقلب 7 قدامك
   - بعد نص الليل: أول ما البرنامج يفتح، عرض «2026 → 2027» بقلب الرقم وصواريخ وكونفيتي دهبي
   - شريط صغير فوق فيه 2027 وزرار تعيد بيه العرض أو تقفل المود
   شغال من 31/12 الساعة 6 المغرب لحد 10 يناير */
(function(){
const q=(location.search.match(/[?&]ny=(\w+)/)||[])[1];
const nowF=()=>{const t=(location.search.match(/[?&]nyt=(\d+)/)||[])[1];return t?new Date(+t+(Date.now()-T0)):new Date()},T0=Date.now();
const NYT=new Date(2027,0,1,0,0,0).getTime(),START=new Date(2026,11,31,18,0,0).getTime(),END=new Date(2027,0,11,0,0,0).getTime();
const active=()=>{const t=nowF().getTime();return q==='on'||q==='flip'||q==='cd'||(t>=START&&t<END)};
if(!active())return;
const pref=()=>{try{return localStorage.getItem('pp-ny27')!=='0'}catch(e){return true}};
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=document.createElement('style');css.textContent=`
#nyOv{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;overflow:hidden;font-family:Cairo,system-ui,sans-serif;color:#fff;
 background:radial-gradient(120% 90% at 50% 110%,#0f5c52 0%,#0a2f2a 38%,#06141f 72%,#03070d 100%);opacity:0;transition:opacity .6s}
#nyOv.on{opacity:1}#nyOv.out{opacity:0;transition:opacity .8s}
#nyOv canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#nyOv .sky{position:absolute;inset:0;background-image:radial-gradient(1.2px 1.2px at 12% 18%,#fff9,transparent),radial-gradient(1px 1px at 72% 12%,#fff8,transparent),radial-gradient(1.4px 1.4px at 38% 32%,#ffe9a8aa,transparent),radial-gradient(1px 1px at 88% 40%,#fff7,transparent),radial-gradient(1.2px 1.2px at 22% 58%,#fff6,transparent),radial-gradient(1px 1px at 58% 8%,#fff9,transparent),radial-gradient(1.3px 1.3px at 6% 42%,#ffe9a888,transparent),radial-gradient(1px 1px at 94% 22%,#fff8,transparent);animation:nyTw 4s ease-in-out infinite alternate}
@keyframes nyTw{to{opacity:.45}}
#nyOv .moon{position:absolute;top:7%;inset-inline-end:9%;width:64px;height:64px;border-radius:50%;box-shadow:-14px 6px 0 2px #f6dc93;filter:drop-shadow(0 0 18px #f6dc9366);transform:rotate(-18deg)}
#nyOv .pal{position:absolute;bottom:-6px;width:100%;height:150px;opacity:.55;pointer-events:none}
#nyOv .bx{position:relative;text-align:center;padding:24px;max-width:960px;width:100%}
#nyOv .lg{height:54px;opacity:0;transform:translateY(-14px);animation:nyIn .9s .2s forwards}
#nyOv .k{font-size:clamp(14px,2.2vw,18px);letter-spacing:.35em;color:#f6dc93;margin:14px 0 6px;font-weight:700;opacity:0;animation:nyIn .9s .45s forwards}
#nyOv .yr{display:flex;justify-content:center;gap:clamp(6px,1.4vw,14px);direction:ltr;margin:8px 0 6px;perspective:900px;opacity:0;animation:nyIn 1s .6s forwards}
#nyOv .dg{position:relative;width:clamp(62px,15vw,150px);height:clamp(92px,22vw,220px);font-weight:900;font-size:clamp(70px,17vw,172px);line-height:clamp(92px,22vw,220px)}
#nyOv .dg .h{position:absolute;left:0;right:0;height:50%;overflow:hidden;background:linear-gradient(180deg,#14261f,#0b1914);border:1px solid #f6dc9333;box-shadow:inset 0 1px 0 #ffffff14}
#nyOv .dg .h span{display:block;height:200%;background:linear-gradient(180deg,#fff6d8 0%,#f6dc93 35%,#c9a24a 70%,#f6dc93 100%);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:0 0 30px #f6dc9322}
#nyOv .dg .t{top:0;border-radius:14px 14px 0 0;border-bottom:0}
#nyOv .dg .b{bottom:0;border-radius:0 0 14px 14px;border-top:0}
#nyOv .dg .b span{transform:translateY(-50%)}
#nyOv .dg:after{content:'';position:absolute;left:-2px;right:-2px;top:50%;height:2px;background:#000c;box-shadow:0 1px 0 #ffffff12;z-index:6}
#nyOv .dg .f{z-index:5;transform-origin:50% 100%;backface-visibility:hidden}
#nyOv .dg .f.b{transform-origin:50% 0;transform:rotateX(90deg)}
#nyOv .dg.go .f.t{animation:nyFt .55s cubic-bezier(.55,0,.8,.4) forwards}
#nyOv .dg.go .f.b{animation:nyFb .55s .5s cubic-bezier(.2,.6,.3,1.4) forwards}
@keyframes nyFt{to{transform:rotateX(-90deg);filter:brightness(.4)}}
@keyframes nyFb{from{transform:rotateX(90deg);filter:brightness(1.8)}to{transform:rotateX(0)}}
#nyOv .dg.lit{animation:nyGl 1.6s ease-out}
@keyframes nyGl{0%{filter:drop-shadow(0 0 0 #f6dc93)}25%{filter:drop-shadow(0 0 38px #f6dc93) brightness(1.35)}100%{filter:drop-shadow(0 0 10px #f6dc9355)}}
#nyOv .dg.lit .h{border-color:#f6dc93aa}
#nyOv .cd{font-size:clamp(15px,2.4vw,20px);color:#cfe7df;margin-top:10px;min-height:30px}
#nyOv .cd b{font-variant-numeric:tabular-nums;color:#fff;font-size:1.25em;letter-spacing:.05em;direction:ltr;display:inline-block}
#nyOv .ms{opacity:0;transform:translateY(18px);transition:all .9s cubic-bezier(.2,.7,.2,1)}
#nyOv .ms.on{opacity:1;transform:none}
#nyOv .ms h2:before,#nyOv .ms h2:after{display:none!important;content:none!important}#nyOv .ms h2{display:block;margin:16px 0 4px;font-size:clamp(24px,4.4vw,44px);font-weight:900;background:linear-gradient(90deg,#fff,#f6dc93,#fff);-webkit-background-clip:text;background-clip:text;color:transparent;background-size:200% 100%;animation:nySh 3.5s linear infinite}
@keyframes nySh{to{background-position:-200% 0}}
#nyOv .ms p{margin:0 0 16px;color:#cfe7df;font-size:clamp(14px,2.2vw,18px)}
#nyOv .ch{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:18px}
#nyOv .ch span{border:1px solid #f6dc9355;background:#ffffff0d;border-radius:999px;padding:7px 14px;font-weight:700;font-size:14px;backdrop-filter:blur(4px)}
#nyOv .go2{border:0;border-radius:999px;padding:14px 30px;font:inherit;font-weight:900;font-size:17px;cursor:pointer;color:#14261f;background:linear-gradient(135deg,#fff6d8,#f6dc93 45%,#c9a24a);box-shadow:0 10px 30px -8px #f6dc93aa,0 0 0 4px #f6dc9322;transition:transform .2s}
#nyOv .go2:hover{transform:translateY(-2px) scale(1.03)}
#nyOv .x{position:absolute;top:14px;inset-inline-start:14px;border:1px solid #ffffff33;background:#ffffff12;color:#fff;border-radius:999px;width:40px;height:40px;font-size:18px;cursor:pointer;z-index:3}
#nyOv .jr{position:absolute;bottom:10px;inset-inline-end:14px;font-size:11px;color:#ffffff55;letter-spacing:.1em}
@keyframes nyIn{to{opacity:1;transform:none}}
#nyBar{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:9000;display:flex;align-items:center;gap:8px;padding:6px 8px 6px 14px;border-radius:999px;background:linear-gradient(135deg,#0b1f1b,#14332c);color:#fff;font:700 13px Cairo,system-ui,sans-serif;box-shadow:0 8px 24px -10px #000a,0 0 0 1px #f6dc9344;direction:rtl}
#nyBar b{background:linear-gradient(90deg,#fff6d8,#f6dc93,#c9a24a,#f6dc93);-webkit-background-clip:text;background-clip:text;color:transparent;font-size:15px;background-size:200% 100%;animation:nySh 3s linear infinite;direction:ltr}
#nyBar button{border:0;border-radius:999px;padding:5px 10px;font:inherit;font-size:12px;cursor:pointer;background:#f6dc93;color:#14261f;font-weight:900}
#nyBar button.o{background:#ffffff1a;color:#fff}
#nyBar .c{font-variant-numeric:tabular-nums;direction:ltr;color:#f6dc93}
@media (max-width:640px){#nyBar{top:auto;bottom:96px;left:10px;transform:none;font-size:11.5px;padding:4px 5px 4px 9px}#nyBar .tx{display:none}#nyBar button{padding:4px 8px;font-size:11px;white-space:nowrap}#nyOv .moon{width:44px;height:44px}}
@media print{#nyOv,#nyBar,#nyFx{display:none!important}}
#nyFx{position:fixed;inset:0;pointer-events:none;z-index:8999}`;
document.head.appendChild(css);
const left=()=>NYT-nowF().getTime();
const pad=n=>String(n).padStart(2,'0');
const hms=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return pad(Math.floor(s/3600))+':'+pad(Math.floor(s%3600/60))+':'+pad(s%60)};
const PALM='<svg class="pal" viewBox="0 0 1200 150" preserveAspectRatio="none"><g fill="#020a08">'+[60,210,420,640,860,1080].map((x,i)=>{const h=90+(i%3)*22;return `<path d="M${x} 150 C ${x+4} ${150-h*.5}, ${x-6} ${150-h*.8}, ${x+2} ${150-h} L ${x+8} ${150-h} C ${x+4} ${150-h*.8}, ${x+12} ${150-h*.5}, ${x+10} 150Z"/><g transform="translate(${x+5} ${150-h})">${[-150,-115,-75,-40,-10,20].map(a=>`<path transform="rotate(${a})" d="M0 0 C 18 -10, 40 -8, 58 6 C 40 0, 20 2, 0 3Z"/>`).join('')}</g>`}).join('')+'<rect y="138" width="1200" height="12"/></g></svg>';
/* صواريخ وكونفيتي */
function fx(cv,dur,dense){if(RM)return()=>{};const x=cv.getContext('2d');let W,H,dpr=Math.min(2,window.devicePixelRatio||1);const rs=()=>{W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
 const C=['#f6dc93','#fff6d8','#c9a24a','#3fd0b0','#9ff2dc','#ffffff','#ffb36b'],P=[],R=[],K=[];let t0=performance.now(),last=t0,next=0,raf=0;
 const FL=[];const boom=(px,py,col,n)=>{FL.push({x:px,y:py,l:1,c:col});const pal=Math.random()<.5;for(let i=0;i<n;i++){const a=Math.PI*2*i/n+Math.random()*.2,s=(pal?2.2:1.2)+Math.random()*(pal?3.4:4.2);P.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,d:.006+Math.random()*.008,c:Math.random()<.25?'#fff':col,px,py,g:Math.random()<.3})}};
 const launch=()=>{const tx=W*(.15+Math.random()*.7),ty=H*(.12+Math.random()*.33);R.push({x:tx+(Math.random()-.5)*80,y:H+10,tx,ty,v:7+Math.random()*3,c:C[Math.floor(Math.random()*C.length)]})};
 const confetti=n=>{for(let i=0;i<n;i++)K.push({x:Math.random()*W,y:-20-Math.random()*H*.5,vy:1.2+Math.random()*2.2,vx:(Math.random()-.5)*1.2,r:Math.random()*6.28,vr:(Math.random()-.5)*.2,w:5+Math.random()*6,h:8+Math.random()*8,c:C[Math.floor(Math.random()*4)]})};
 cv._burst=(n)=>{for(let i=0;i<(n||6);i++)setTimeout(launch,i*140);confetti(dense?160:60)};
 const step=now=>{const dt=Math.min(3,(now-last)/16.7);last=now;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);
  if(now-t0<dur&&now>next){launch();next=now+(dense?380:1400)+Math.random()*(dense?420:1600)}
  x.globalCompositeOperation='lighter';
  for(let i=R.length-1;i>=0;i--){const r=R[i],dx=r.tx-r.x,dy=r.ty-r.y,d=Math.hypot(dx,dy);if(d<r.v*dt*1.5){boom(r.tx,r.ty,r.c,dense?90:60);R.splice(i,1);continue}r.x+=dx/d*r.v*dt;r.y+=dy/d*r.v*dt;x.fillStyle=r.c;x.beginPath();x.arc(r.x,r.y,2,0,7);x.fill();x.fillStyle='#f6dc9355';x.beginPath();x.arc(r.x,r.y+6,1.4,0,7);x.fill()}
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.px=p.x;p.py=p.y;p.vx*=.985;p.vy=p.vy*.985+.045*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=p.d*dt;if(p.l<=0){P.splice(i,1);continue}
   x.strokeStyle=p.c;x.globalAlpha=Math.max(0,p.l)*(p.g&&Math.random()<.3?.3:1);x.lineWidth=2.6;x.beginPath();x.moveTo(p.px-(p.x-p.px)*2,p.py-(p.y-p.py)*2);x.lineTo(p.x,p.y);x.stroke();x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,1.6,0,7);x.fill()}
  for(let i=FL.length-1;i>=0;i--){const f=FL[i];f.l-=.05*dt;if(f.l<=0){FL.splice(i,1);continue}const g=x.createRadialGradient(f.x,f.y,0,f.x,f.y,120);g.addColorStop(0,'rgba(255,240,200,'+(.55*f.l)+')');g.addColorStop(1,'rgba(255,240,200,0)');x.globalAlpha=1;x.fillStyle=g;x.beginPath();x.arc(f.x,f.y,120,0,7);x.fill()}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';
  for(let i=K.length-1;i>=0;i--){const k=K[i];k.y+=k.vy*dt;k.x+=k.vx*dt+Math.sin(k.y/30)*.4;k.r+=k.vr*dt;if(k.y>H+20){K.splice(i,1);continue}x.save();x.translate(k.x,k.y);x.rotate(k.r);x.fillStyle=k.c;x.globalAlpha=.9;x.fillRect(-k.w/2,-k.h/2*Math.abs(Math.cos(k.r*2)),k.w,k.h*Math.abs(Math.cos(k.r*2))+1);x.restore()}
  if(now-t0<dur+4000||P.length||R.length||K.length)raf=requestAnimationFrame(step);else x.clearRect(0,0,W,H)};
 raf=requestAnimationFrame(step);return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rs)}}
function digit(ch){return `<div class="dg"><div class="h t"><span>${ch}</span></div><div class="h b"><span>${ch}</span></div></div>`}
function flipD(){return `<div class="dg" id="nyL"><div class="h t"><span>7</span></div><div class="h b"><span>6</span></div><div class="h t f"><span>6</span></div><div class="h b f"><span>7</span></div></div>`}
let stop=null,cdT=null;
function show(mode){/* mode: 'cd' عدّاد | 'flip' */close(true);const o=document.createElement('div');o.id='nyOv';o.setAttribute('data-noi18n','');o.setAttribute('role','dialog');o.setAttribute('aria-label','سنة جديدة 2027');
 o.innerHTML=`<div class="sky"></div><div class="moon"></div>${PALM}<canvas></canvas><button class="x" type="button" aria-label="قفل">✕</button>
 <div class="bx"><img class="lg" src="media/logo_pal_white.png" alt="Palmeira" onerror="this.style.display='none'"><div class="k">PALMEIRA • NEW YEAR</div>
 <div class="yr">${digit('2')}${digit('0')}${digit('2')}${flipD()}</div>
 <div class="cd" id="nyCd"></div>
 <div class="ms" id="nyMs"><h2>أهلاً 2027 ✨</h2><p>كل سنة وانت طيب يا بطل – سنة جديدة، عملاء جداد، وبالميرا بتكبر كل يوم 🌴</p>
 <div class="ch"><span>🏆 تارجت أعلى</span><span>🤝 عملاء أكتر</span><span>💰 عمولات أكبر</span><span>🌴 بالميرا بتكبر</span></div>
 <button class="go2" type="button">يلا نبدأ 2027 🚀</button></div></div><div class="jr">DESIGNED BY JORA</div>`;
 document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'));
 const cv=o.querySelector('canvas');stop=fx(cv,mode==='flip'?9000:2500,true);
 o.querySelector('.x').onclick=()=>close();o.querySelector('.go2').onclick=()=>close();
 const doFlip=()=>{const L=o.querySelector('#nyL');if(!L||L.classList.contains('go'))return;L.classList.add('go');setTimeout(()=>{L.classList.add('lit');cv._burst&&cv._burst(8);const cd=o.querySelector('#nyCd');if(cd)cd.innerHTML='';setTimeout(()=>o.querySelector('#nyMs').classList.add('on'),500)},1050);try{localStorage.setItem('pp-ny27-seen','1')}catch(e){}};
 if(mode==='cd'&&left()>0){const cd=o.querySelector('#nyCd');const tick=()=>{const l=left();if(l<=0){clearInterval(cdT);doFlip();return}cd.innerHTML=l<=10000?`<b style="font-size:2.4em">${Math.ceil(l/1000)}</b>`:`باقي <b>${hms(l)}</b> على 2027`};tick();cdT=setInterval(tick,250)}
 else setTimeout(doFlip,1900)}
function close(now){clearInterval(cdT);const o=document.getElementById('nyOv');if(!o)return;if(stop){stop();stop=null}if(now){o.remove();return}o.classList.add('out');setTimeout(()=>o.remove(),800)}
window.ny27Show=()=>show(left()>0?'cd':'flip');
/* الشريط اللي فوق */
let fxStop=null;
function bar(){let b=document.getElementById('nyBar');if(!pref()){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='nyBar';b.setAttribute('data-noi18n','');document.body.appendChild(b)}
 const l=left();b.innerHTML=l>0?`<span>🎆</span><span class="tx">باقي على</span><b>2027</b><span class="c" id="nyBc">${hms(l)}</span><button type="button" id="nyBo">شوف العدّاد</button><button type="button" class="o" id="nyBx" title="اقفل مود السنة الجديدة">✕</button>`
  :`<span>🎆</span><b>2027</b><span class="tx">سنة سعيدة على فريق بالميرا</span><button type="button" id="nyBo">✨ اتفرج تاني</button><button type="button" class="o" id="nyBx" title="اقفل مود السنة الجديدة">✕</button>`;
 b.querySelector('#nyBo').onclick=()=>window.ny27Show();b.querySelector('#nyBx').onclick=()=>{try{localStorage.setItem('pp-ny27','0')}catch(e){}b.remove();tb();try{say('اتقفل مود 2027 – ترجّعه من زرار «🎆 2027» في شريط الإعدادات تحت')}catch(e){}}}
window.ny27On=()=>{try{localStorage.removeItem('pp-ny27')}catch(e){}bar();tb()};
/* زرار في شريط الإعدادات (جنب Light/Dark) – مفعّل عند الكل، واللي عايز يقفله من هنا */
function tb(){const t=document.getElementById('themeBar');if(!t)return;let b=document.getElementById('nyTb');if(!b){b=document.createElement('button');b.type='button';b.id='nyTb';b.onclick=()=>{if(pref()){try{localStorage.setItem('pp-ny27','0')}catch(e){}}else{try{localStorage.removeItem('pp-ny27')}catch(e){}}bar();tb()};const sep=t.querySelector('.tsep');t.insertBefore(b,sep||null)}b.textContent='🎆 2027'+(pref()?': On':': Off')}
setInterval(tb,3000);
let wasPre=left()>0;
setInterval(()=>{const l=left(),c=document.getElementById('nyBc');if(c&&l>0)c.textContent=hms(l);
 if(wasPre&&l<=0){wasPre=false;bar();/* لحظة نص الليل: لو العرض مش مفتوح افتحه */if(pref()&&!document.getElementById('nyOv'))show('flip')}
 if(l>0&&l<=60000&&pref()&&!document.getElementById('nyOv')&&!window.__nyAuto){window.__nyAuto=1;show('cd')}},500);
/* احتفال صغير في الخلفية أول ما الصفحة تفتح */
function bgFx(){if(RM||!pref())return;const c=document.createElement('canvas');c.id='nyFx';document.body.appendChild(c);const s=fx(c,3500,false);setTimeout(()=>{s();c.remove()},9000)}
function blocked(){return ['loginOv','welcome','lock'].some(id=>{const e=document.getElementById(id);return e&&e.offsetParent!==null})}
function boot(){bar();tb();let seen=false;try{seen=localStorage.getItem('pp-ny27-seen')==='1'}catch(e){}
 const want=q==='flip'||q==='cd'||(pref()&&!seen);
 const tryShow=(n)=>{if(blocked()&&n<40){setTimeout(()=>tryShow(n+1),1500);return}if(want)show(q==='cd'||left()>0?'cd':'flip');else bgFx()};setTimeout(()=>tryShow(0),1200)}
if(document.readyState==='complete')boot();else addEventListener('load',boot);
})();
