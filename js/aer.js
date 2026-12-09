/* AER – «بالميرا من فوق»: صورة الموقع من بعيد ونقط تفاعلية بتشرح المنطقة حوالين المشروع
   AER.mount(el) – بيرسم الكارت جوه العنصر. نفس الكود بيشتغل في عرض البروكر (b.html) وتاب البروكر. */
(function(){
const P={x:40,y:53};// مكان بالميرا على الصورة
const PTS=[
 {ic:'📍',t:'بالميرا ريزيدنس',s:'إحنا هنا – الماستر بلان الحقيقي',d:'الجزء اللي عليه الإطار الدهبي ده بالميرا: الماستر بلان الحقيقي على أرض المشروع، على محور C4 مباشرة في قلب العلمين الجديدة – وكل اللي حوالينا مناطق شغالة ومسكونة.',x:40,y:53,me:1},
 {ic:'🛣️',t:'محور C4',s:'عرض 90 متر – واجهة المشروع',d:'محور C4 بعرض 90 متر، والمشروع واجهته عليه مباشرة – الطريق الرئيسي اللي بيوصّلك للمدينة التراثية والكورنيش والساحل على طول من غير لف.',x:56.6,y:72},
 {ic:'🎓',t:'الأكاديمية العربية للعلوم والتكنولوجيا',s:'على نفس المحور – جنبنا',d:'الأكاديمية العربية ومستشفى الأكاديمية على نفس محور C4 جنب المشروع – آلاف الطلبة والأساتذة طول السنة = طلب إيجار ثابت مش موسمي.',x:71.9,y:93},
 {ic:'🏛️',t:'المدينة التراثية',s:'على نفس المحور',d:'من أكتر مناطق العلمين الجديدة حيوية – مطاعم وكافيهات ومحلات وحركة ناس طول اليوم، وتوصلها من C4 على طول.',x:50,y:36.5},
 {ic:'🏘️',t:'الحي اللاتيني',s:'جيرة سكنية جاهزة',d:'منطقة سكنية مبنية ومسكونة جنبنا – يعني المكان عامر مش صحرا، وسعر المتر حوالينا بيعلى.',x:26.3,y:38},
 {ic:'🏙️',t:'الأبراج الشاطئية',s:'أيقونة العلمين',d:'واجهة العلمين الجديدة على البحر – الأبراج الأيقونية اللي الناس بتيجي تشوفها.',x:49.4,y:4.5},
 {ic:'🌊',t:'البحر والكورنيش',s:'1.7 كم بس',d:'كورنيش العلمين على بُعد 1.7 كم بس من المشروع – البحر جنبك من غير ما تدفع سعر الصف الأول.',x:12.5,y:8}
];
const WHY=['🎓 طلب إيجار طول السنة','🛣️ على C4 مباشرة','🌊 1.7 كم من البحر','🏛️ قريبة من المدينة التراثية','📈 منطقة بتكبر وسعرها بيعلى'];
const CSS=`
.aer{--ag:#e9cf8e;font-family:inherit}
.aer .aW{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:1600/1000;background:#0d4a41 url(media/aerial7.jpg) center/cover;box-shadow:0 20px 40px -24px rgba(0,0,0,.8)}
.aer svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.aer svg .c4a{fill:none;stroke:rgba(255,200,60,.34);stroke-width:11;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round;animation:c4p 2.4s ease-in-out infinite}
.aer svg .c4b{fill:none;stroke:#ffd76a;stroke-width:2.5;vector-effect:non-scaling-stroke;stroke-dasharray:14 10;stroke-linecap:round;filter:drop-shadow(0 0 3px rgba(0,0,0,.8));animation:aD 1.4s linear infinite}
@keyframes c4p{50%{stroke:rgba(255,200,60,.6)}}
.aer.c4on svg .c4a{stroke:rgba(255,200,60,.62);stroke-width:16}
.aer .c4L{position:absolute;z-index:2;transform:translate(0,-50%);background:linear-gradient(135deg,#ffd76a,#e9b949);color:#14302b;font-size:12px;font-weight:900;padding:4px 10px;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,.45);pointer-events:none;white-space:nowrap;line-height:1.35}
.aer .c4L small{display:block;font-size:10.5px;font-weight:800;opacity:.85}
@media(max-width:520px){.aer .c4L{font-size:10.5px;padding:3px 7px}.aer .c4L small{font-size:9.5px}}
.aer svg .rt{fill:none;stroke:#ffd76a;stroke-width:3.5;vector-effect:non-scaling-stroke;stroke-dasharray:9 7;stroke-linecap:round;filter:drop-shadow(0 0 2px rgba(0,0,0,.9));animation:aD 1s linear infinite}
@keyframes aD{to{stroke-dashoffset:-32}}
.aer .ap{position:absolute;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #fff;background:var(--ag);color:#14302b;font-size:11px;line-height:1;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.6);display:grid;place-items:center;padding:0;z-index:2}
@media(min-width:640px){.aer .ap{width:38px;height:38px;font-size:18px}}
.aer .ap:after{content:"";position:absolute;inset:-5px;border-radius:50%;border:2px solid var(--ag);animation:aP 2s infinite}
@keyframes aP{to{transform:scale(1.8);opacity:0}}
.aer .aCr{position:absolute;bottom:4px;right:6px;z-index:2;font-size:9px;color:rgba(255,255,255,.85);text-shadow:0 1px 2px #000;pointer-events:none;direction:ltr}
.aer .aMe{position:absolute;transform:translate(-50%,-100%);margin-top:-20px;z-index:2;background:#e53935;color:#fff;font-size:11.5px;font-weight:900;padding:2px 9px;border-radius:99px;box-shadow:0 3px 8px rgba(0,0,0,.5);pointer-events:none;white-space:nowrap}
.aer .ap.me{background:#e53935;border-color:#fff;width:26px;height:26px}@media(min-width:640px){.aer .ap.me{width:38px;height:38px}}.aer .ap.me:after{border-color:#ff5a52}
.aer .ap.me.on{background:#e53935}
.aer .ap.on{background:#fff;transform:translate(-50%,-50%) scale(1.15);z-index:3}
.aer .aT{position:absolute;bottom:8px;left:8px;z-index:2;background:rgba(6,42,37,.82);color:#fff;font-size:12px;font-weight:800;padding:5px 11px;border-radius:99px;pointer-events:none}
.aer .aC{margin-top:10px;border-radius:18px;padding:14px;display:flex;gap:12px;align-items:flex-start;min-height:92px;background:linear-gradient(135deg,#0f5c52,#0a3f38);color:#fff;border:1px solid rgba(233,207,142,.35)}
.aer .aC>i{font-style:normal;font-size:30px;width:52px;height:52px;border-radius:15px;display:grid;place-items:center;background:rgba(233,207,142,.16);flex:0 0 auto}
.aer .aC b{display:block;font-size:16px}.aer .aC em{font-style:normal;display:inline-block;font-size:11.5px;font-weight:800;color:#14302b;background:var(--ag);padding:2px 9px;border-radius:99px;margin:3px 0 5px}
.aer .aC span{display:block;font-size:13.5px;line-height:1.75;opacity:.92}
.aer .aL{display:flex;gap:6px;overflow-x:auto;padding:10px 0 2px;scrollbar-width:none}.aer .aL::-webkit-scrollbar{display:none}
.aer .aL button{flex:0 0 auto;border:1px solid rgba(201,168,95,.55);background:transparent;color:inherit;border-radius:99px;padding:7px 12px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}
.aer .aL button.on{background:var(--ag);color:#14302b;border-color:var(--ag)}
.aer .aY{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.aer .aY span{font-size:12px;font-weight:700;padding:5px 10px;border-radius:99px;background:rgba(233,207,142,.16);border:1px solid rgba(233,207,142,.35)}
`;
function css(){if(document.getElementById('aerCss'))return;const s=document.createElement('style');s.id='aerCss';s.textContent=CSS;document.head.appendChild(s)}
function mount(el){if(!el)return;css();
 el.classList.add('aer');
 el.innerHTML='<div class="aW"><div class="aT">👆 دوس على أي نقطة</div><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="c4a" d="M64.6 100 L60.4 82.7 L55.8 66.7 L50.8 53.3 L46.2 42.7 L42.5 34 L38.6 26.7 L36 21.3"/><path class="c4b" d="M64.6 100 L60.4 82.7 L55.8 66.7 L50.8 53.3 L46.2 42.7 L42.5 34 L38.6 26.7 L36 21.3"/><path class="rt" d=""/></svg><div class="c4L" style="left:61%;top:79%">🛣️ محور C4<small>عرض 90 متر</small></div>'+
  PTS.map((p,i)=>'<button type="button" class="ap'+(p.me?' me':'')+'" data-i="'+i+'" style="left:'+p.x+'%;top:'+p.y+'%" aria-label="'+p.t+'">'+p.ic+'</button>').join('')+'<span class="aMe" style="left:'+P.x+'%;top:'+P.y+'%">بالميرا</span></div>'+
  '<div class="aC"></div><div class="aL">'+PTS.map((p,i)=>'<button type="button" data-i="'+i+'">'+p.ic+' '+p.t.split(' للعلوم')[0]+'</button>').join('')+'</div>'+
  '<div class="aY">'+WHY.map(w=>'<span>'+w+'</span>').join('')+'</div>';
 const path=el.querySelector('path.rt'),card=el.querySelector('.aC');
 const sel=i=>{const p=PTS[i];el.classList.toggle('c4on',p.t==='محور C4');el.querySelectorAll('[data-i]').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
  card.innerHTML='<i>'+p.ic+'</i><div><b>'+p.t+'</b><em>'+p.s+'</em><span>'+p.d+'</span></div>';
  if(p.me){path.setAttribute('d','')}else{const mx=(P.x+p.x)/2,my=Math.min(P.y,p.y)-10;path.setAttribute('d','M'+P.x+' '+P.y+' Q'+mx+' '+my+' '+p.x+' '+p.y)}
  const lb=el.querySelector('.aL button.on');if(lb&&lb.scrollIntoView&&el.dataset.seen)try{lb.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}catch(e){}};
 let n=0,auto=setInterval(()=>{if(!el.isConnected){clearInterval(auto);return}n=(n+1)%PTS.length;sel(n)},4000);
 el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{clearInterval(auto);el.dataset.seen=1;sel(+b.dataset.i)});
 sel(0)}
window.AER={mount,PTS};
})();
