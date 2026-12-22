/* ===== ☀️ الشمس في شقتك =====
   محاكاة حقيقية لمكان الشمس فوق بالميرا (العلمين الجديدة 30.83°N, 28.95°E) بالساعة والموسم،
   والماستر بلان الحقيقي متلفّ على الشمال الحقيقي، وضل العمارة بيتحرك، وواجهة الشقة بتنوّر لما الشمس تخبط فيها.
   الاتجاهات من الماستر بلان + صورة جوجل ماب: «فوق» الماستر بلان = اتجاه 210° (جنوب جنوب غرب) تقريبًا.
   حاليًا للأونر بس. */
(function(){
const LAT=30.83,LON=28.95,MAPROT=210,H_M=28;/* ارتفاع العمارة التقريبي بالمتر (أرضي + 8) */
/* مكان العمارة على الماستر بلان (% من الصورة 1600×969) ولفّتها على الصورة بالدرجات (موجب = مع عقارب الساعة) */
const BLD={'A-37':{p:[55.3,49.5],r:-43},'A-38':{p:[50.9,56.2],r:-43},'A-39':{p:[46.9,63.5],r:-43},'A-40':{p:[37.9,70.2],r:0},'A-41':{p:[32.5,70.2],r:0},'A-42':{p:[26.6,70.2],r:0},'A-43':{p:[20.6,70.2],r:0},'B-20':{p:[85.6,12.9],r:0},'B-31':{p:[86.9,20.1],r:0}};
const FACE=['u','r','d','l'],FIMG={u:0,r:90,d:180,l:270};
const DIRS=['شمال','شمال شرقي','شرق','جنوب شرقي','جنوب','جنوب غربي','غرب','شمال غربي'];
const dirN=b=>DIRS[Math.round(((b%360)+360)%360/45)%8];
const AR='↑↗→↘↓↙←↖',arr=b=>AR[Math.round(((b%360)+360)%360/45)%8];
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}},LSW=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
/* ---------- مكان الشمس (خوارزمية فلكية مبسطة – دقة أقل من درجة) ---------- */
function sunPos(ms){const n=ms/864e5+2440587.5-2451545,L=(280.46+.9856474*n)%360,g=rad((357.528+.9856003*n)%360),lam=rad(L+1.915*Math.sin(g)+.02*Math.sin(2*g)),eps=rad(23.439-4e-7*n);
 const ra=Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam)),dec=Math.asin(Math.sin(eps)*Math.sin(lam)),gmst=(18.697374558+24.06570982441908*n)%24,ha=rad(gmst*15+LON)-ra,ph=rad(LAT);
 const alt=Math.asin(Math.sin(ph)*Math.sin(dec)+Math.cos(ph)*Math.cos(dec)*Math.cos(ha)),az=Math.atan2(-Math.sin(ha),Math.tan(dec)*Math.cos(ph)-Math.sin(ph)*Math.cos(ha));
 return{alt:deg(alt),az:(deg(az)+360)%360}}
/* توقيت مصر: صيفي من آخر جمعة في أبريل لآخر خميس في أكتوبر */
function lastDow(y,m,dow){const d=new Date(Date.UTC(y,m+1,0));while(d.getUTCDay()!==dow)d.setUTCDate(d.getUTCDate()-1);return d.getUTCDate()}
function tzOff(y,m,d){const a=Date.UTC(y,3,lastDow(y,3,5)),b=Date.UTC(y,9,lastDow(y,9,4)),t=Date.UTC(y,m,d);return t>=a&&t<=b?3:2}
function msAt(D,min){const o=tzOff(D.y,D.m,D.d);return Date.UTC(D.y,D.m,D.d,0,0)+(min-o*60)*6e4}
const hm=min=>{min=Math.round(min);let h=Math.floor(min/60),m=min%60;const ap=h<12?'ص':'م';h=h%12||12;return h+':'+String(m).padStart(2,'0')+' '+ap};
const dur=min=>{min=Math.round(min);const h=Math.floor(min/60),m=min%60;return (h?h+' س':'')+(h&&m?' و':'')+(m?m+' د':'')||'0'};
/* الشمس بتخبط في الواجهة امتى (الواجهة اتجاهها n) */
function window_(D,n){let segs=[],cur=null,tot=0,rise=null,set=null;for(let t=240;t<=1260;t+=2){const s=sunPos(msAt(D,t));if(s.alt>0){if(rise===null)rise=t;set=t}
  const d=Math.abs(((s.az-n+540)%360)-180),hit=s.alt>2&&d<85;if(hit){tot+=2;if(!cur)cur=[t,t];cur[1]=t}else if(cur){segs.push(cur);cur=null}}if(cur)segs.push(cur);return{segs,tot,rise,set}}
function feel(n){n=((n%360)+360)%360;
 if(n>=315||n<45)return['🌬️ واجهة بحري','هوا البحر جاي ناحيتك، والشمس المباشرة قليلة جدًا – البلكونة ضل ومنعشة في عز الصيف.'];
 if(n<135)return['🌅 شمس الصبح','شمس الصبح الهادية بتصحّيك، وبعد الضهر الواجهة بتبقى ضل ورطبة.'];
 if(n<225)return['☀️ شمس الشتا الدافية','في الشتا الشمس واطية وبتدخل البيت تدفّيه، وفي الصيف بتبقى عالية فوق فالبلكونة بتفضل ضل.'];
 return['🌇 شمس العصر والغروب','شمس العصر الدافية ومنظر الغروب من البلكونة كل يوم.']}
/* ---------- الحالة ---------- */
const S={u:null,b:null,D:null,min:600,play:0,face:null,img:null,cv:null};
const cfg=()=>LS('pp-sun-cfg',{}),faces=()=>LS('pp-sun-face',{});
const bRot=b=>{const c=cfg();return c[b]!=null?c[b]:(BLD[b]||{r:0}).r};
const modelKey=u=>{const p=String(u.code).split('-');return p[0]+'|'+p[3]};
const faceN=f=>(FIMG[f]+bRot(S.b)+MAPROT+360*3)%360;
function today(){const n=new Date(Date.now()+2*36e5);return{y:n.getUTCFullYear(),m:n.getUTCMonth(),d:n.getUTCDate()}}
const SEAS=[['now','النهارده'],['sum','الصيف • 21 يونيو',5,21],['eq','الربيع • 21 مارس',2,21],['aut','الخريف • 23 سبتمبر',8,23],['win','الشتا • 21 ديسمبر',11,21]];
function css(){if(document.getElementById('sunCss'))return;const s=document.createElement('style');s.id='sunCss';s.textContent=`
#sunOv{position:fixed;inset:0;z-index:9650;background:radial-gradient(120% 80% at 50% 0%,#123f37,#061a16 70%);color:#eef5f2;overflow:auto;font-family:Cairo,Tahoma,sans-serif;direction:rtl}
#sunOv *{box-sizing:border-box}#sunOv .in{max-width:980px;margin:0 auto;padding:12px 14px 30px}
#sunOv .hd{display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:4;background:linear-gradient(180deg,#0b3530,rgba(11,53,48,.92));margin:-12px -14px 10px;padding:12px 14px;border-bottom:1px solid rgba(217,189,128,.3)}
#sunOv .hd h2{margin:0;flex:1;font-size:19px;font-weight:900;color:#fff;border:0;padding:0;background:none}#sunOv .hd h2:before,#sunOv .hd h2:after{display:none!important;content:none!important}#sunOv .hd small{display:block;font-size:12.5px;color:#cfe5dc;font-weight:700}
#sunOv .x{border:0;background:rgba(255,255,255,.12);color:#fff;width:42px;height:42px;border-radius:12px;font-size:20px;cursor:pointer}
#sunOv .gr{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:start}@media(max-width:760px){#sunOv .gr{grid-template-columns:1fr}}
#sunOv .cvw{position:relative;border-radius:24px;overflow:hidden;background:#0a2a25;box-shadow:0 24px 50px -24px #000;aspect-ratio:1}
#sunOv canvas{display:block;width:100%;height:100%;touch-action:none;cursor:pointer}
#sunOv .tip{position:absolute;inset:auto 10px 10px 10px;background:rgba(6,26,22,.82);backdrop-filter:blur(6px);border-radius:14px;padding:8px 12px;font-size:13px;font-weight:700;text-align:center;pointer-events:none;transition:opacity .3s}
#sunOv .clk{display:flex;align-items:center;gap:10px;margin:12px 0 6px}#sunOv .clk b{font-size:26px;font-weight:900;color:#ffd77a;min-width:120px;font-variant-numeric:tabular-nums}
#sunOv .pl{border:0;width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#ffd77a,#e08a1f);color:#2a1300;font-size:18px;cursor:pointer;box-shadow:0 8px 20px -8px #e08a1f}
#sunOv input[type=range]{width:100%;accent-color:#f6b73c;height:30px;direction:ltr}
#sunOv .tk{display:flex;justify-content:space-between;direction:ltr;font-size:11.5px;opacity:.75;margin-top:-4px}
#sunOv .ss{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}#sunOv .ss button{border:1.5px solid rgba(217,189,128,.45);background:transparent;color:#eef5f2;border-radius:999px;padding:6px 12px;font:700 13px Cairo,Tahoma,sans-serif;cursor:pointer;min-height:38px}#sunOv .ss button.on{background:#d9bd80;color:#2a1a00;border-color:#d9bd80}
#sunOv .cd{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:12px 14px;margin-bottom:10px}
#sunOv .cd h3{margin:0 0 6px;font-size:16px;color:#ffd77a;border:0;padding:0;background:none}#sunOv .cd h3:before,#sunOv .cd h3:after{display:none!important;content:none!important}#sunOv .cd p{margin:0;font-size:14px;line-height:1.85}
#sunOv .big{font-size:22px;font-weight:900;color:#fff}#sunOv .ln{display:flex;justify-content:space-between;gap:8px;font-size:13.5px;padding:5px 0;border-bottom:1px dashed rgba(255,255,255,.12)}#sunOv .ln:last-child{border:0}#sunOv .ln b{color:#ffd77a;font-weight:800}
#sunOv .bar{position:relative;height:16px;border-radius:8px;background:linear-gradient(90deg,#0d2b4a,#2b4f6e 25%,#2b4f6e 75%,#0d2b4a);overflow:hidden;margin:8px 0 2px;direction:ltr}#sunOv .bar i{position:absolute;top:0;bottom:0;background:linear-gradient(180deg,#ffe39a,#f2a93b);border-radius:6px}#sunOv .bar s{position:absolute;top:-2px;bottom:-2px;width:3px;background:#fff;border-radius:2px;text-decoration:none}
#sunOv .ask{background:linear-gradient(135deg,#f6b73c,#e07a1f);color:#2a1300;border-radius:16px;padding:10px 14px;font-weight:800;font-size:14px;margin-bottom:10px;animation:sunP 1.6s ease-in-out infinite}@keyframes sunP{50%{transform:scale(1.02)}}
#sunOv details{font-size:13px;opacity:.9}#sunOv details summary{cursor:pointer;font-weight:800;color:#d9bd80;padding:6px 0}
#sunOv .own button{border:0;border-radius:10px;background:#d9bd80;color:#2a1a00;font:800 13px Cairo,Tahoma,sans-serif;padding:7px 12px;cursor:pointer;margin-top:6px}
#sunOv .nt{font-size:12px;opacity:.7;line-height:1.7;margin-top:8px}`;document.head.appendChild(s)}
/* ---------- الرسم ---------- */
function draw(){const cv=S.cv;if(!cv)return;const dpr=Math.min(2,window.devicePixelRatio||1),W=cv.clientWidth;if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(W*dpr)}
 const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);const c=W/2,R=W*.42,sp=sunPos(msAt(S.D,S.min)),day=sp.alt>0;
 x.clearRect(0,0,W,W);
 /* الأرض: الماستر بلان الحقيقي ملفوف على الشمال الحقيقي ومتمركز على العمارة */
 x.save();x.beginPath();x.arc(c,c,R,0,7);x.clip();x.fillStyle='#0b2c26';x.fillRect(0,0,W,W);
 const B=BLD[S.b];if(S.img&&S.img.complete&&B){const iw=S.img.naturalWidth,ih=S.img.naturalHeight,k=W/420*1.15;x.save();x.translate(c,c);x.rotate(rad(MAPROT));x.scale(k,k);x.translate(-B.p[0]/100*iw,-B.p[1]/100*ih);x.globalAlpha=.92;x.drawImage(S.img,0,0);x.restore()}
 /* إضاءة النهار/الليل */
 const L=Math.max(0,Math.min(1,(sp.alt+4)/18));x.fillStyle='rgba(4,12,30,'+(.62*(1-L))+')';x.fillRect(0,0,W,W);
 if(day){const g=x.createRadialGradient(c+Math.sin(rad(sp.az))*R,c-Math.cos(rad(sp.az))*R,10,c,c,R*1.6);g.addColorStop(0,'rgba(255,214,120,'+(.28*L)+')');g.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=g;x.fillRect(0,0,W,W)}
 /* العمارة: مربع ملفوف بنفس اتجاهها + ضلها */
 const fw=W*.1,ang=rad(bRot(S.b)+MAPROT),pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const px=a*fw/2,py=b*fw/2;return[c+px*Math.cos(ang)-py*Math.sin(ang),c+px*Math.sin(ang)+py*Math.cos(ang)]});
 if(sp.alt>1){const len=Math.min(R*1.4,(H_M/Math.tan(rad(sp.alt)))*(fw/32)),dx=-Math.sin(rad(sp.az))*len,dy=Math.cos(rad(sp.az))*len;x.fillStyle='rgba(0,10,8,.42)';
  for(let i=0;i<4;i++){const a=pts[i],b=pts[(i+1)%4];x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(b[0]+dx,b[1]+dy);x.lineTo(a[0]+dx,a[1]+dy);x.closePath();x.fill()}}
 x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fillStyle='rgba(245,240,228,.28)';x.fill();
 /* الواجهات */
 const sel=S.face;FACE.forEach((f,i)=>{const a=pts[[0,1,2,3][i]],b=pts[[1,2,3,0][i]],n=faceN(f),d=Math.abs(((sp.az-n+540)%360)-180),hit=sp.alt>2&&d<85,I=hit?Math.cos(rad(d))*Math.min(1,sp.alt/25+.35):0;
  x.lineCap='round';x.lineWidth=f===sel?9:6;x.strokeStyle=hit?'rgba(255,'+Math.round(170+60*I)+','+Math.round(60+40*I)+','+(.55+.45*I)+')':'rgba(120,150,190,.85)';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();
  if(f===sel){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,ox=(mx-c),oy=(my-c),l=Math.hypot(ox,oy)||1;x.font='900 '+Math.round(W*.036)+'px Cairo,Tahoma';x.textAlign='center';x.textBaseline='middle';
   const tx=mx+ox/l*W*.07,ty=my+oy/l*W*.07;x.fillStyle='rgba(6,26,22,.85)';const tw=x.measureText('🏠 شقتك').width+16;x.beginPath();x.roundRect(tx-tw/2,ty-W*.028,tw,W*.056,10);x.fill();x.fillStyle='#ffd77a';x.fillText('🏠 شقتك',tx,ty+1)}});
 x.restore();
 /* البحر شمال + الهوا */
 x.save();x.beginPath();x.arc(c,c,R,0,7);x.lineWidth=2;x.strokeStyle='rgba(217,189,128,.5)';x.stroke();
 x.font='800 '+Math.round(W*.032)+'px Cairo,Tahoma';x.textAlign='center';x.textBaseline='middle';
 [['ش',0],['شرق',90],['ج',180],['غرب',270]].forEach(([t,b])=>{const r=R+W*.028;x.fillStyle=b===0?'#7fd1ff':'#d9bd80';x.fillText(t,c+Math.sin(rad(b))*r,c-Math.cos(rad(b))*r)});
 x.fillStyle='rgba(127,209,255,.9)';x.font='800 '+Math.round(W*.028)+'px Cairo,Tahoma';x.fillText('🌊 ناحية البحر',c,c-R+W*.05);
 const wa=rad(315);x.strokeStyle='rgba(180,230,255,.75)';x.lineWidth=3;x.setLineDash([7,6]);x.lineDashOffset=-(performance.now()/40%26);const w0=[c+Math.sin(wa)*R*.92,c-Math.cos(wa)*R*.92],w1=[c+Math.sin(wa)*R*.45,c-Math.cos(wa)*R*.45];
 x.beginPath();x.moveTo(w0[0],w0[1]);x.lineTo(w1[0],w1[1]);x.stroke();x.setLineDash([]);x.fillStyle='rgba(180,230,255,.95)';x.font='700 '+Math.round(W*.026)+'px Cairo,Tahoma';x.fillText('🌬️ هوا بحري',w0[0]+W*.05,w0[1]-W*.02);
 /* مسار الشمس طول اليوم */
 x.setLineDash([2,6]);x.strokeStyle='rgba(255,215,120,.55)';x.lineWidth=2;x.beginPath();let first=true;
 for(let t=240;t<=1260;t+=10){const s=sunPos(msAt(S.D,t));if(s.alt<0){first=true;continue}const r=R*(1-s.alt/95),px=c+Math.sin(rad(s.az))*r,py=c-Math.cos(rad(s.az))*r;first?x.moveTo(px,py):x.lineTo(px,py);first=false}x.stroke();x.setLineDash([]);
 for(let h=6;h<=19;h+=3){const s=sunPos(msAt(S.D,h*60));if(s.alt<0)continue;const r=R*(1-s.alt/95),px=c+Math.sin(rad(s.az))*r,py=c-Math.cos(rad(s.az))*r;x.fillStyle='rgba(255,215,120,.85)';x.beginPath();x.arc(px,py,3,0,7);x.fill();x.font='700 '+Math.round(W*.024)+'px Cairo,Tahoma';x.fillText(String(h>12?h-12:h),px,py-W*.025)}
 /* الشمس */
 if(day){const r=R*(1-sp.alt/95),px=c+Math.sin(rad(sp.az))*r,py=c-Math.cos(rad(sp.az))*r,sz=W*.035+W*.012*Math.sin(performance.now()/300);const g=x.createRadialGradient(px,py,2,px,py,sz*3);g.addColorStop(0,'rgba(255,240,180,1)');g.addColorStop(.3,'rgba(255,200,80,.9)');g.addColorStop(1,'rgba(255,170,40,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,sz*3,0,7);x.fill();x.fillStyle='#fff6d6';x.beginPath();x.arc(px,py,sz*.8,0,7);x.fill()}
 else{x.fillStyle='rgba(230,235,255,.9)';x.font=Math.round(W*.06)+'px serif';x.fillText('🌙',c+R*.62,c-R*.62)}
 x.restore();
 const tip=document.getElementById('sunTip');if(tip)tip.textContent=day?('☀️ الشمس '+dirN(sp.az)+' '+arr(sp.az)+' • ارتفاعها '+Math.round(sp.alt)+'°'):'🌙 الشمس غابت'}
function info(){const el=document.getElementById('sunInfo');if(!el)return;const u=S.u,f=S.face;
 if(!f){el.innerHTML='<div class="ask">👆 دوس على ضلع العمارة اللي فيه بلكونة الشقة دي – وأنا أحسبلك الشمس عليها</div>'+common();return}
 const n=faceN(f),fl=feel(n),W0=window_(S.D,n),Dsum={y:S.D.y,m:5,d:21},Dwin={y:S.D.y,m:11,d:21},ws=window_(Dsum,n),ww=window_(Dwin,n);
 const seg=w=>w.segs.length?w.segs.map(s=>'من '+hm(s[0])+' لـ '+hm(s[1])).join(' • '):'مفيش شمس مباشرة';
 const bar=w=>{const a=240,b=1260,p=t=>((t-a)/(b-a)*100).toFixed(2)+'%';return '<div class="bar">'+w.segs.map(s=>'<i style="left:'+p(s[0])+';width:calc('+p(s[1])+' - '+p(s[0])+')"></i>').join('')+'<s style="left:'+p(S.min)+'"></s></div><div class="tk"><span>4 ص</span><span>8</span><span>12 ظ</span><span>4</span><span>9 م</span></div>'};
 el.innerHTML='<div class="cd"><h3>واجهة شقتك</h3><div class="big">'+arr(n)+' '+dirN(n)+'</div><p style="margin-top:4px"><b>'+fl[0]+'</b> – '+fl[1]+'</p></div>'+
  '<div class="cd"><h3>☀️ الشمس على البلكونة في اليوم ده</h3><p>'+seg(W0)+'</p>'+bar(W0)+'<p style="font-size:13px;opacity:.85">إجمالي: <b>'+dur(W0.tot)+'</b> شمس مباشرة • الشروق '+hm(W0.rise)+' • الغروب '+hm(W0.set)+'</p></div>'+
  '<div class="cd"><h3>📅 الصيف والشتا</h3><div class="ln"><span>🔥 الصيف (21 يونيو)</span><b>'+dur(ws.tot)+'</b></div><div class="ln" style="font-size:12.5px;opacity:.85"><span>'+seg(ws)+'</span></div><div class="ln"><span>❄️ الشتا (21 ديسمبر)</span><b>'+dur(ww.tot)+'</b></div><div class="ln" style="font-size:12.5px;opacity:.85"><span>'+seg(ww)+'</span></div></div>'+common()}
function common(){const o=(typeof isOwner==='function'&&isOwner());return (o?'<details class="own"'+(S.ownOpen?' open':'')+'><summary>⚙️ ظبط الاتجاه (للأونر)</summary><p class="nt">لو مربع العمارة مش راكب على صورتها في الماستر بلان، لفّه لحد ما يركب:</p><input type="range" id="sunRot" min="-90" max="90" step="1" value="'+bRot(S.b)+'"><div class="tk"><span>-90°</span><span id="sunRotV">'+bRot(S.b)+'°</span><span>90°</span></div><button type="button" id="sunSave">💾 احفظ الواجهة للنموذج ده في كل العماير '+E(S.u.code.split('-')[0])+'</button></details>':'')+
 '<p class="nt">📍 العلمين الجديدة • الحسبة فلكية حقيقية لمكان الشمس، واتجاهات العماير تقريبية من الماستر بلان. الضل بيفترض عمارة أرضي + 8 أدوار من غير مباني حواليها.</p>'}
function setFace(f,save){S.face=f;info();draw();if(save){const F=faces();F[modelKey(S.u)]=f;LSW('pp-sun-face',F)}}
function hit(ev){const cv=S.cv,r=cv.getBoundingClientRect(),W=r.width,c=W/2,px=ev.clientX-r.left-c,py=ev.clientY-r.top-c;if(Math.hypot(px,py)>W*.25)return;
 const ang=rad(bRot(S.b)+MAPROT),lx=px*Math.cos(-ang)-py*Math.sin(-ang),ly=px*Math.sin(-ang)+py*Math.cos(-ang);const f=Math.abs(lx)>Math.abs(ly)?(lx>0?'r':'l'):(ly>0?'d':'u');setFace(f,false);try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}
let loop=0;function anim(){if(!document.getElementById('sunOv')){loop=0;return}if(S.play){S.min+=3;if(S.min>1230)S.min=270;const r=document.getElementById('sunT');if(r)r.value=S.min;clk()}draw();loop=requestAnimationFrame(anim)}
function clk(){const b=document.getElementById('sunClk');if(b)b.textContent=hm(S.min);if(S.face&&S.play){const s=document.querySelector('#sunInfo .bar s');if(s)s.style.left=((S.min-240)/1020*100).toFixed(2)+'%'}}
window.sunOpen=function(){if(!(typeof isOwner==='function'&&isOwner()))return;let I=null;try{I=unitInfo()}catch(e){}if(!I||!I.u){say&&say('اختار الوحدة الأول');return}
 const u=I.u,b=String(u.code).split('-').slice(0,2).join('-');if(!BLD[b]){say&&say('العمارة دي لسه مش متحددة على الماستر بلان');return}
 css();S.u=u;S.b=b;S.D=today();S.min=Math.max(420,Math.min(1080,new Date(Date.now()+tzOff(S.D.y,S.D.m,S.D.d)*36e5).getUTCHours()*60));S.face=faces()[modelKey(u)]||null;S.play=0;
 if(!S.img){S.img=new Image();S.img.onload=()=>draw();S.img.src='media/masterplan.jpg'}
 const o=document.createElement('div');o.id='sunOv';o.setAttribute('data-noi18n','');
 o.innerHTML='<div class="in"><div class="hd"><button type="button" class="x" aria-label="رجوع">✕</button><h2>☀️ الشمس في شقتك<small dir="ltr" style="text-align:right">'+E(u.code)+' • '+(String(u.fl).match(/ground/i)?'الأرضي':'الدور '+E(String(u.code).split('-')[2]))+'</small></h2></div>'+
  '<div class="gr"><div><div class="cvw"><canvas id="sunCv" aria-label="محاكاة الشمس"></canvas><div class="tip" id="sunTip"></div></div>'+
  '<div class="clk"><button type="button" class="pl" id="sunPl" aria-label="تشغيل">▶</button><b id="sunClk"></b><span style="flex:1;font-size:12.5px;opacity:.75">حرّك الساعة وشوف الشمس والضل</span></div>'+
  '<input type="range" id="sunT" min="270" max="1230" step="5" value="'+S.min+'" aria-label="الساعة"><div class="tk"><span>4:30 ص</span><span>9</span><span>12 ظ</span><span>3</span><span>8:30 م</span></div>'+
  '<div class="ss" id="sunSs">'+SEAS.map(x=>'<button type="button" data-k="'+x[0]+'"'+(x[0]==='now'?' class="on"':'')+'>'+x[1]+'</button>').join('')+'</div></div>'+
  '<div id="sunInfo"></div></div></div>';
 document.body.appendChild(o);S.cv=o.querySelector('#sunCv');
 o.querySelector('.x').onclick=()=>{S.play=0;o.remove()};
 o.querySelector('#sunT').oninput=e=>{S.min=+e.target.value;S.play=0;o.querySelector('#sunPl').textContent='▶';clk();info()};
 o.querySelector('#sunPl').onclick=e=>{S.play=!S.play;e.target.textContent=S.play?'⏸':'▶';if(!S.play)info()};
 o.querySelector('#sunSs').onclick=e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;o.querySelectorAll('#sunSs button').forEach(x=>x.classList.toggle('on',x===e.target));const z=SEAS.find(x=>x[0]===k);S.D=k==='now'?today():{y:S.D.y,m:z[2],d:z[3]};info()};
 S.cv.addEventListener('pointerdown',hit);
 o.addEventListener('input',e=>{if(e.target.id==='sunRot'){const c=cfg();c[S.b]=+e.target.value;LSW('pp-sun-cfg',c);const v=document.getElementById('sunRotV');if(v)v.textContent=e.target.value+'°'}});
 o.addEventListener('change',e=>{if(e.target.id==='sunRot')info()});
 o.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('own'))S.ownOpen=e.target.open},true);
 o.addEventListener('click',e=>{if(e.target.id==='sunSave'&&S.face){setFace(S.face,true);say&&say('اتحفظت واجهة النموذج ده ✅')}});
 clk();info();if(!loop)loop=requestAnimationFrame(anim);
 try{sendLog({event:'ux',clientTime:new Date().toISOString(),unit:u.code,system:'sun',note:'open'})}catch(e){}};
})();
