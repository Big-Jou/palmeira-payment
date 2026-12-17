/* ===== الصورة الإعلانية للوحدة (5 تصميمات) + نصوص جاهزة (جروب البروكرز / بوست فيسبوك) ===== */
(function(){
const W=1080,H=1350,BR='#1F5C4F',DEEP='#0C2C25',NIGHT='#05241E',GOLD='#C9A24A',GOLD2='#DDBB62',CREAM='#F7F3EA',MUT='#6B7773',LINE='#E4D7B4';
const AR='Alexandria',SER='"Playfair Display"',SCR='"Ms Madi"',CIN='Cinzel',AMI='Amiri';
const MED=k=>'media/'+k;
const PLANBOX={"A_ground_01": [0.04, 0.0924, 0.87, 0.4716], "A_ground_02": [0.0267, 0.0976, 0.92, 0.4357], "A_ground_03": [0.0333, 0.0743, 0.8133, 0.446], "A_ground_04": [0.0233, 0.1048, 0.92, 0.431], "A_ground_05": [0.0767, 0.0815, 0.97, 0.6451], "A_ground_06": [0.0433, 0.0815, 0.93, 0.4125], "A_ground_07": [0.13, 0.0959, 0.7833, 0.4053], "A_ground_08": [0.05, 0.1066, 0.9033, 0.4028], "A_loft_01": [0.0033, 0.0995, 0.72, 0.782], "A_loft_02": [0.0133, 0.0929, 0.7, 0.9], "A_loft_03": [0.0, 0.131, 0.67, 0.4786], "A_loft_04": [0.02, 0.0976, 0.65, 0.5833], "A_loft_05": [0.0, 0.1167, 0.6433, 0.6071], "A_loft_06": [0.0333, 0.0911, 0.71, 0.7914], "A_loft_07": [0.0133, 0.1002, 0.68, 0.8687], "A_loft_08": [0.01, 0.1286, 0.6533, 0.4667], "A_loft_09": [0.0033, 0.1286, 0.6367, 0.6143], "A_loft_10": [0.0033, 0.1048, 0.6567, 0.5976], "A_rep_01": [0.0, 0.1157, 0.6233, 0.6386], "A_rep_02": [0.0133, 0.0647, 0.5667, 0.6715], "A_rep_03": [0.0033, 0.1439, 0.6533, 0.4844], "A_rep_04": [0.03, 0.0988, 0.6433, 0.5807], "A_rep_05": [0.0, 0.1223, 0.63, 0.6091], "A_rep_06": [0.03, 0.0983, 0.5833, 0.6619], "A_rep_07": [0.01, 0.1127, 0.63, 0.6978], "A_rep_08": [0.0, 0.0959, 0.65, 0.458], "A_rep_09": [0.0, 0.1253, 0.6433, 0.4675], "A_rep_10": [0.0, 0.1077, 0.6433, 0.6029], "A_rep_11": [0.0, 0.1415, 0.64, 0.6307], "B_even_F1": [0.0, 0.0828, 0.5567, 0.5521], "B_even_F2": [0.0, 0.1069, 0.6, 0.4969], "B_even_F5": [0.0, 0.0557, 0.73, 0.4897], "B_even_F6": [0.0, 0.0376, 0.5533, 0.5266], "B_even_S1": [0.01, 0.0, 0.5, 0.7906], "B_even_S10": [0.0, 0.2485, 0.62, 0.5058], "B_even_S10_room": [0.0, 0.2485, 0.62, 0.5058], "B_even_S11": [0.0, 0.1561, 0.6067, 0.4013], "B_even_S11_room": [0.0, 0.1561, 0.6067, 0.4045], "B_even_S12": [0.0133, 0.0, 0.48, 0.6921], "B_even_S12_room": [0.0133, 0.0, 0.48, 0.6921], "B_even_S1_room": [0.01, 0.0, 0.5, 0.7906], "B_even_S2": [0.0, 0.2244, 0.64, 0.4808], "B_even_S2_room": [0.0, 0.2244, 0.64, 0.4808], "B_even_S3": [0.0, 0.1647, 0.6633, 0.4461], "B_even_S3_room": [0.0, 0.1647, 0.6633, 0.4461], "B_even_S4": [0.0, 0.137, 0.63, 0.3673], "B_even_S4_room": [0.0, 0.137, 0.63, 0.3673], "B_even_S5": [0.0, 0.0029, 0.7167, 0.3276], "B_even_S5_room": [0.0, 0.0029, 0.7167, 0.3276], "B_even_S8": [0.0, 0.0, 0.7867, 0.3629], "B_even_S8_room": [0.0, 0.0, 0.7867, 0.3629], "B_even_S9": [0.0, 0.2733, 0.6567, 0.5087], "B_even_S9_room": [0.0, 0.2733, 0.6567, 0.5087], "B_ground_F2": [0.0033, 0.1823, 0.55, 0.5899], "B_ground_F5": [0.0133, 0.1823, 0.5667, 0.6115], "B_ground_S2": [0.0933, 0.1319, 0.95, 0.3285], "B_ground_S2_room": [0.0933, 0.1319, 0.95, 0.3285], "B_ground_S3": [0.0633, 0.1271, 0.9067, 0.3285], "B_ground_S3_room": [0.0633, 0.1271, 0.9067, 0.3285], "B_ground_S6": [0.03, 0.1535, 0.9633, 0.3741], "B_ground_S6_room": [0.03, 0.1535, 0.9633, 0.3741], "B_ground_S7": [0.06, 0.1607, 0.9667, 0.3453], "B_ground_S7_room": [0.06, 0.1607, 0.9667, 0.3453], "B_ground_S8": [0.0367, 0.1199, 0.97, 0.3453], "B_ground_S8_room": [0.0333, 0.1199, 0.97, 0.3453], "B_ground_S9": [0.0667, 0.1463, 0.9333, 0.3501], "B_ground_S9_room": [0.0667, 0.1463, 0.9333, 0.3501], "B_odd_F1": [0.0, 0.0321, 0.4833, 0.4647], "B_odd_F2": [0.0, 0.1107, 0.6133, 0.5363], "B_odd_F3": [0.0, 0.0082, 0.5667, 0.5978], "B_odd_F4": [0.01, 0.0393, 0.5133, 0.5758], "B_odd_F5": [0.0, 0.0952, 0.64, 0.5111], "B_odd_F6": [0.0, 0.0762, 0.52, 0.5238], "B_odd_S1": [0.03, 0.0, 0.4433, 0.6156], "B_odd_S10": [0.0233, 0.0266, 0.43, 0.6479], "B_odd_S10_room": [0.0233, 0.0266, 0.43, 0.6479], "B_odd_S1_room": [0.03, 0.0, 0.4433, 0.6156], "B_odd_S2": [0.0, 0.1508, 0.5867, 0.3603], "B_odd_S2_room": [0.0, 0.1508, 0.5867, 0.3603], "B_odd_S3": [0.0, 0.1519, 0.5867, 0.4452], "B_odd_S3_room": [0.0, 0.1519, 0.5867, 0.4452], "B_odd_S4": [0.01, 0.1812, 0.6, 0.4355], "B_odd_S4_room": [0.01, 0.1812, 0.6, 0.4425], "B_odd_S5": [0.06, 0.0442, 0.4267, 0.7286], "B_odd_S5_room": [0.06, 0.0442, 0.4267, 0.7286], "B_odd_S6": [0.0733, 0.0427, 0.4133, 0.6553], "B_odd_S6_room": [0.0733, 0.0427, 0.4133, 0.6553], "B_odd_S7": [0.0, 0.2068, 0.55, 0.4228], "B_odd_S7_room": [0.0, 0.2068, 0.55, 0.4228], "B_odd_S8": [0.0, 0.1066, 0.5433, 0.3934], "B_odd_S8_room": [0.0, 0.1066, 0.5367, 0.3934], "B_odd_S9": [0.0, 0.0877, 0.8367, 0.414], "B_odd_S9_room": [0.0, 0.0877, 0.8367, 0.414], "B_even_F3": [0.0141, 0.1638, 0.5764, 0.6133], "B_even_F4": [0.0601, 0.2369, 0.587, 0.6586]};
const COVERS={beach:['c_beach.jpg','اللاجون والشاطئ',.5,.55],aqua:['aqua.jpg','الأكوا بارك',.5,.55],aerial:['c_aerial.jpg','المشروع من فوق',.5,.5],gateroad:['c_gateroad.jpg','البوابة والطريق',.5,.45],gate:['c_gate.jpg','البوابة',.5,.5],pool:['pool_wide.jpg','الحمام والعمارات',.5,.5],bank:['c_bank.jpg','البنك',.5,.4],gym:['c_gym.jpg','الجيم',.5,.5],night:['c_night.jpg','السهرة',.5,.5],ev:['ev.jpg','محطة الشحن',.5,.5],club:['club.jpg','النادي',.5,.6]};
const TPL=[['t1','لايف ستايل','beach'],['t2','المسقط والتفاصيل','aerial'],['t3','عنوان عربي','gateroad'],['t4','عرض وسعر','aqua'],['t5','فاخر غامق','night'],['t6','الحلم والواقع','gateroad'],['t7','تذكرة','beach'],['t8','بالأرقام','aqua'],['t9','بلوبرينت','aerial'],['t10','بولارويد','beach']];
/* أنظمة السداد اللي تظهر على الصورة – مش مربوطة بالنظام المختار في البيمنت */
const PAYS={p10:[10,10,'10% مقدم – 10 سنين',1],p8:[5,8,'5% مقدم – 8 سنين'],custom:[0,0,'مخصص'],none:[0,0,'من غير سداد']};
const INTERIORS=[['in_living.jpg','الريسبشن'],['in_kitchen.jpg','المطبخ'],['in_bed.jpg','غرفة النوم'],['in_bath.jpg','الحمام']];
const AD={st:'s1',t:'t1',cv:{},plan:'plan',pay:'p10',cdp:10,cy:10,dpAmt:false,price:false,qr:false,size:'post',bv:0,fv:0};
try{const o=JSON.parse(localStorage.getItem('pp-ad2')||'{}');if(o.t)AD.t=o.t;if(o.cv)AD.cv=o.cv;if(o.pay)AD.pay=o.pay;if(o.plan2)AD.plan=o.plan2;if(!PAYS[AD.pay])AD.pay='p10';if(+o.cdp>0)AD.cdp=+o.cdp;if(+o.cy>0)AD.cy=+o.cy;AD.price=!!o.price;AD.dpAmt=!!o.dpAmt;AD.qr=o.qr2===true;if(o.size==='story')AD.size='story';if(/^s\d$/.test(o.st||''))AD.st=o.st}catch(e){}
const saveAD=()=>{try{localStorage.setItem('pp-ad2',JSON.stringify({st:AD.st,t:AD.t,cv:AD.cv,plan2:AD.plan,pay:AD.pay,cdp:AD.cdp,cy:AD.cy,dpAmt:AD.dpAmt,price:AD.price,qr2:AD.qr,size:AD.size}))}catch(e){}};
const covOf=t=>AD.cv[t]||(TPL.find(x=>x[0]===t)||TPL[0])[2];
const n0=x=>Math.round(+x||0).toLocaleString('en-US');
/* المساحة بالظبط من غير تقريب (112.5 تفضل 112.5) */
const fA=x=>(Math.round((+x||0)*100)/100).toLocaleString('en-US',{maximumFractionDigits:2});
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IMC={};
function img(src){if(!IMC[src]){IMC[src]=new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('img'));i.src=src});IMC[src].catch(()=>{delete IMC[src]})}return IMC[src]}
let FP=null;
function fonts(){if(FP)return FP;FP=(async()=>{try{if(!document.getElementById('pmFonts')){const l=document.createElement('link');l.id='pmFonts';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;600;700;800;900&family=Amiri:wght@400;700&family=Cinzel:wght@400;500;600&family=Ms+Madi&family=Playfair+Display:wght@400;500&display=swap';
  await new Promise(r=>{l.onload=r;l.onerror=r;setTimeout(r,2500);document.head.appendChild(l)})}
  await Promise.race([new Promise(r=>setTimeout(r,3500)),Promise.all(['900 60px Alexandria','800 60px Alexandria','700 30px Alexandria','600 30px Alexandria','500 24px Alexandria','400 24px Alexandria','700 60px Amiri','400 60px Cinzel','600 20px Cinzel','400 80px "Ms Madi"','400 50px "Playfair Display"'].map(f=>document.fonts.load(f,'ابت Abc 123').catch(()=>{})))])}catch(e){}})();return FP}
const ORD=['الأرضي','الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع'];
const flN=u=>parseInt(u.code.split('-')[2],10);
function flAr(u){const f=flN(u);return f===0?'الدور الأرضي':'الدور '+(ORD[f]||f)}
function bldN(u){return String(parseInt(u.code.split('-')[1],10))}
function modelN(u){return u.code.split('-')[3]}
function isPH(u){return (+u.ra||0)>0}/* بنتهاوس = الدور الأخير ومعاه روف بس */
function kindAr(u){const t=String(u.type||''),ta=typeAr(u);if(ta==='استوديو')return 'استوديو';const r=ta==='غرفة واحدة'?'غرفة نوم':ta;if(isPH(u))return 'بنتهاوس '+r;if(/garden/i.test(t))return 'شقة '+r+' بجاردن';return 'شقة '+r}
function extra(u){return u.ga>0?['جاردن',u.ga]:u.ra>0?['روف',u.ra]:null}
function payInfo(gross){const k=AD.pay;if(k==='none')return{none:1,t:''};
 let dp,y,up=0;if(k==='custom'){dp=Math.max(0,Math.min(100,+AD.cdp||0));y=Math.max(1,Math.min(15,Math.round(+AD.cy||1)))}else{const p=PAYS[k]||PAYS.p10;dp=p[0];y=p[1];up=p[3]?1:0}
 const ds=fA(dp)+'%',amt=AD.dpAmt&&gross?fA(Math.round(gross*dp)/100):null;
 const t=(up?ds+' مقدم وتقسيط يصل إلى '+y+' سنين':'مقدم '+ds+' وتقسيط على '+y+' سنين')+(amt?' (المقدم '+amt+' جنيه)':'');
 return{dp:ds,y:String(y),up,amt,t}}
function vClean(v){return String(v||'').split(' + ').map(x=>x.replace(/^فيو\s+/,'').trim()).filter(Boolean).join(' + ')}
function rep(){let ph='',nm='';try{ph=localStorage.getItem('pp-ad-phone')||'';nm=localStorage.getItem('pp-ad-name')||''}catch(e){}if(!nm&&typeof SES!=='undefined'&&SES&&SES.name)nm=SES.name;return{ph:ph.trim(),nm:nm.trim()}}
function engLine(u){const t=String(u.type||''),ta=typeAr(u);if(isPH(u))return['LIVE ABOVE','It All'];if(u.ga>0)return['YOUR OWN PRIVATE','Garden'];if(ta==='استوديو')return['SMART SPACE, BIG','Lifestyle'];return['YOUR SPACE, YOUR','Lifestyle']}
function D(I,view){try{const __r=rep();window.__nc=!__r.ph&&!(typeof hotOn==='function'&&hotOn()?'16339':'')}catch(e){}const u=I.u,ex=extra(u);return{u,kind:kindAr(u),ta:typeAr(u),area:fA(u.ua),ex:ex?[ex[0],fA(ex[1])]:null,bld:bldN(u),fl:flAr(u),fln:flN(u),view:vClean(view),code:u.code,model:modelN(u),pay:payInfo(I.gross),gross:n0(I.gross),pm:n0(u.pm),R:rep(),en:engLine(u)}}

/* ---------- drawing helpers ---------- */
function T(g,t,x,y,font,col,align,dir,ls){g.font=font;g.fillStyle=col;g.textAlign=align||'right';g.direction=dir||'rtl';try{g.letterSpacing=ls||'0px'}catch(e){}g.fillText(t,x,y);try{g.letterSpacing='0px'}catch(e){}}
function M(g,t,font,dir,ls){g.font=font;g.direction=dir||'rtl';try{g.letterSpacing=ls||'0px'}catch(e){}const w=g.measureText(t).width;try{g.letterSpacing='0px'}catch(e){}return w}
function cover(g,im,x,y,w,h,fx,fy){const iw=im.width||im.naturalWidth,ih=im.height||im.naturalHeight,s=Math.max(w/iw,h/ih),sw=w/s,sh=h/s;g.drawImage(im,(iw-sw)*(fx==null?.5:fx),(ih-sh)*(fy==null?.5:fy),sw,sh,x,y,w,h)}
function contain(g,im,x,y,w,h){const iw=im.width||im.naturalWidth,ih=im.height||im.naturalHeight,s=Math.min(w/iw,h/ih),dw=iw*s,dh=ih*s;g.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh)}
function fit(g,t,max,size,tpl,dir,min){let s=size;while(s>(min||14)&&M(g,t,tpl.replace('#',s),dir)>max)s-=2;return tpl.replace('#',s)}
function ell(g,t,font,max){g.font=font;g.direction='rtl';if(g.measureText(t).width<=max)return t;while(t.length>1&&g.measureText(t+'…').width>max)t=t.slice(0,-1);return t.trim()+'…'}
function vgrad(g,x,y0,w,y1,stops){const gr=g.createLinearGradient(0,y0,0,y1);stops.forEach(s=>gr.addColorStop(s[0],s[1]));g.fillStyle=gr;g.fillRect(x,y0,w,y1-y0)}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function logo(g,im,x,y,h,alignRight){if(!im)return 0;const w=h*im.naturalWidth/im.naturalHeight;g.drawImage(im,alignRight?x-w:x,y,w,h);return w}
function shadow(g,on,b,c){if(on){g.shadowColor=c||'rgba(0,0,0,.55)';g.shadowBlur=b||14;g.shadowOffsetY=2}else{g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0}}
/* بلوك السداد بنفس شكل إعلانات الشركة: 10% مقدم | 10 يصل إلى سنوات تقسيط */
function payBlock(g,d,xr,y,col,sc,col2){sc=sc||1;const P=d.pay;if(P.none)return 0;const nf=(800)+' '+Math.round(86*sc)+'px '+AR,lf='700 '+Math.round(26*sc)+'px '+AR,sf='600 '+Math.round(20*sc)+'px '+AR;
 let x=xr;const w1=M(g,P.dp,nf,'ltr');T(g,P.dp,x,y,nf,col,'right','ltr');T(g,'مقدم',x-w1/2,y+Math.round(36*sc),lf,col,'center');x-=w1+Math.round(30*sc);
 g.fillStyle=col2||col;g.globalAlpha=.7;g.fillRect(x,y-Math.round(70*sc),Math.max(2,2*sc),Math.round(104*sc));g.globalAlpha=1;x-=Math.round(30*sc);
 const w2=M(g,P.y,nf,'ltr');T(g,P.y,x,y,nf,col,'right','ltr');const lx=x-w2-Math.round(10*sc);
 if(P.up)T(g,'يصل إلى',lx,y-Math.round(42*sc),sf,col,'right');T(g,'سنوات',lx,y-Math.round(12*sc),sf,col,'right');T(g,'تقسيط',lx,y+Math.round(22*sc),lf,col,'right');
 return xr-(lx-Math.max(M(g,'يصل إلى',sf),M(g,'تقسيط',lf)))}
function contactTxt(d){return d.R.ph?d.R.ph:(typeof hotOn==='function'&&hotOn()?'16339':'')}
const PHP='M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z';
function phoneIcon(g,x,y,s,col){if(window.__nc)return;try{g.save();g.translate(x-s/2,y-s/2);g.scale(s/24,s/24);g.fillStyle=col;g.fill(new Path2D(PHP));g.restore()}catch(e){g.restore()}}

/* QR للتواصل: واتساب المندوب لو كاتب رقمه، وإلا الخط الساخن */
function waNum(ph){let d=String(ph||'').replace(/[^\d]/g,'');if(!d)return '';if(d.startsWith('00'))d=d.slice(2);if(d.startsWith('0'))d='20'+d.slice(1);else if(d.length===10&&d[0]==='1')d='20'+d;return d.length>=11?d:''}
function qrTarget(d){const n=waNum(d.R.ph);if(n)return{url:'https://wa.me/'+n+'?text='+encodeURIComponent('Palmeira unit '+d.code),lb:'امسح وكلمنا واتساب'};if(!(typeof hotOn==='function'&&hotOn()?'16339':''))return null;return{url:'tel:16339',lb:'امسح واتصل بينا'}}
function drawQR(g,d,x,y,s){if(!AD.qr||typeof qrcode!=='function')return false;try{const Q=qrTarget(d);if(!Q)return false;const q=qrcode(0,'M');q.addData(Q.url);q.make();const n=q.getModuleCount(),pad=Math.round(s*.07),lbH=Math.round(s*.21),cs=(s-2*pad)/n;
 g.save();shadow(g,1,16,'rgba(0,0,0,.28)');rr(g,x,y,s,s+lbH,Math.round(s*.08));g.fillStyle='#fff';g.fill();shadow(g,0);g.fillStyle='#0C2C25';
 for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c)){const x0=Math.round(x+pad+c*cs),y0=Math.round(y+pad+r*cs);g.fillRect(x0,y0,Math.round(x+pad+(c+1)*cs)-x0,Math.round(y+pad+(r+1)*cs)-y0)}
 T(g,Q.lb,x+s/2,y+s+lbH*.58,'700 '+Math.round(s*.1)+'px '+AR,'#0C2C25','center');g.restore();return true}catch(e){g.restore();return false}}

const PLC={};
function planImg(u){const k=[u.code,AD.plan,(typeof DRAWUP!=='undefined'&&DRAWUP[u.code]||'').length,u.ua,u.ga,u.ra].join('|');if(!PLC[k]){PLC[k]=planImg0(u);PLC[k].then(r=>{if(!r)delete PLC[k]})}return PLC[k]}
async function planImg0(u){const want=AD.plan==='open'&&rAvail(u)&&!DRAWUP[u.code]?'open':'plan';
 const tryR=async()=>{if(!rAvail(u))throw new Error('nor');const r=await fetch(rUrl(u,'open'));if(!r.ok)throw new Error('http');const bm=await createImageBitmap(await r.blob());const b=PLANBOX[rKey(u)];return{im:bm,box:b||null}};
 const tryP=async()=>({im:await createImageBitmap(await planBlob(u)),box:(DRAWUP[u.code]?null:PLANBOX[rKey(u)])||null});
 try{return await (want==='open'?tryR().catch(tryP):tryP().catch(tryR))}catch(e){return null}}
async function noPlan(g,x,y,w,h,r){const tw=await img(MED('tower.jpg')).catch(()=>null);g.save();rr(g,x,y,w,h,r||10);g.clip();if(tw)cover(g,tw,x,y,w,h,.5,.45);vgrad(g,x,y+h-110,w,y+h,[[0,'rgba(12,44,37,0)'],[1,'rgba(12,44,37,.85)']]);g.restore();T(g,'المسقط التفصيلي عند مسؤول المبيعات',x+w/2,y+h-28,'700 22px '+AR,'#fff','center')}
function drawPlan(g,P,x,y,w,h){if(!P)return false;const im=P.im,b=P.box||[0,0,1,1],sx=b[0]*im.width,sy=b[1]*im.height,sw=(b[2]-b[0])*im.width,sh=(b[3]-b[1])*im.height,s=Math.min(w/sw,h/sh),dw=sw*s,dh=sh*s;g.drawImage(im,sx,sy,sw,sh,x+(w-dw)/2,y+(h-dh)/2,dw,dh);return true}

async function assets(t,u,needPlan){const C=COVERS[covOf(t)]||COVERS.beach;
 const L=['logo_pal_white.png','logo_pal_green.png','logo_pal_gold.png','logo_ma_white.png','logo_ma_green.png'];
 const [cov,...ls]=await Promise.all([img(MED(C[0])).catch(()=>null)].concat(L.map(k=>img(MED(k)).catch(()=>null))));
 const ins=needPlan?await Promise.all(INTERIORS.map(x=>img(MED(x[0])).catch(()=>null))):[];
 return{C,cov,lw:ls[0],lg:ls[1],lgo:ls[2],maw:ls[3],mag:ls[4],ins,plan:needPlan?await planImg(u):null}}

/* ================= 1) لايف ستايل (نفس روح بوستات الشركة) ================= */
async function t1(g,d){const A=await assets('t1',d.u,false),PH=860;
 g.fillStyle=DEEP;g.fillRect(0,0,W,H);if(A.cov)cover(g,A.cov,0,0,W,PH,A.C[2],A.C[3]);
 vgrad(g,0,0,W,260,[[0,'rgba(12,44,37,.75)'],[1,'rgba(12,44,37,0)']]);vgrad(g,0,PH-420,W,PH,[[0,'rgba(12,44,37,0)'],[.55,'rgba(12,44,37,.72)'],[1,DEEP]]);
 logo(g,A.lw,60,52,96,false);
 shadow(g,1);T(g,contactTxt(d),W-60,104,'800 54px '+AR,'#fff','right','ltr');T(g,d.R.ph?(d.R.nm||'للحجز والتواصل'):'ALMOAMERON-ALARAB.COM',W-60,138,(d.R.ph?'600 22px '+AR:'600 18px '+AR),'#fff','right',d.R.ph?'rtl':'ltr');shadow(g,0);
 /* English headline + script */
 const e1=d.en[0],e2=d.en[1],ef='400 66px '+SER;shadow(g,1,18);T(g,e1,64,PH-150,ef,'#fff','left','ltr','1px');
 const sf='400 150px '+SCR,sw=M(g,e2,sf,'ltr');T(g,e2,Math.min(W-60-sw,64+M(g,e1,ef,'ltr')*.42),PH-40,sf,'#fff','left','ltr');shadow(g,0);
 /* unit info */
 const kf=fit(g,d.kind+'  •  '+d.area+' م²',W-120,58,'800 #px '+AR);T(g,d.kind+'  •  '+d.area+' م²',W-60,PH+80,kf,'#fff');
 const l2=['عمارة '+d.bld,d.fl,d.view?'فيو '+d.view:null,d.ex?d.ex[0]+' '+d.ex[1]+' م²':null].filter(Boolean).join('  •  ');
 T(g,ell(g,l2,'500 28px '+AR,W-120),W-60,PH+130,'500 28px '+AR,'rgba(255,255,255,.85)');
 g.fillStyle=GOLD;g.fillRect(W-60-120,PH+158,120,3);
 if(AD.price){T(g,'السعر',W-60,PH+214,'600 26px '+AR,'rgba(255,255,255,.8)');const pw=M(g,'السعر  ','600 26px '+AR);T(g,d.gross+' جنيه',W-60-pw,PH+216,'800 40px '+AR,GOLD2)}
 const P1=d.pay;if(P1.amt){const at='المقدم '+P1.amt+' جنيه',af='700 26px '+AR,aw=M(g,at,af)+40;rr(g,W-60-aw,H-252,aw,52,26);g.fillStyle='rgba(201,162,74,.95)';g.fill();T(g,at,W-60-20,H-216,af,'#fff');T(g,'استلام الوحدات ألترا سوبر لوكس',60,H-216,'500 24px '+AR,'rgba(255,255,255,.9)','left')}
 else T(g,'استلام الوحدات ألترا سوبر لوكس',W/2,H-212,'500 26px '+AR,'rgba(255,255,255,.9)','center');
 if(P1.none){T(g,'للحجز والمعاينة',W-60,H-120,'700 30px '+AR,GOLD2);T(g,contactTxt(d),W-60,H-60,'800 54px '+AR,'#fff','right','ltr')}const pw1=P1.none?Math.max(M(g,'للحجز والمعاينة','700 30px '+AR),M(g,contactTxt(d),'800 54px '+AR,'ltr')):payBlock(g,d,W-60,H-92,'#fff',1);
 const maw1=A.maw?86*A.maw.naturalWidth/A.maw.naturalHeight:300;logo(g,A.maw,56,H-150,86,false);
 {const L=56+maw1+24,Rr=W-60-pw1-24,s=Math.min(140,Rr-L);if(s>=104)drawQR(g,d,Math.round((L+Rr-s)/2),H-30-Math.round(s*1.21),s);else drawQR(g,d,W-60-118,PH+150,118)}
 T(g,'كود '+d.code,56,H-38,'600 20px '+AR,'rgba(255,255,255,.65)','left');
}

/* ================= 2) المسقط والتفاصيل (فاتح) ================= */
async function t2(g,d){const A=await assets('t2',d.u,true),HH=470;
 g.fillStyle=CREAM;g.fillRect(0,0,W,H);if(A.cov)cover(g,A.cov,0,0,W,HH,A.C[2],A.C[3]);
 vgrad(g,0,0,W,230,[[0,'rgba(12,44,37,.85)'],[1,'rgba(12,44,37,0)']]);vgrad(g,0,HH-260,W,HH,[[0,'rgba(12,44,37,0)'],[1,'rgba(12,44,37,.9)']]);
 logo(g,A.lw,W-60,44,84,true);shadow(g,1,12);T(g,'YOUR SPACE',60,92,'500 40px '+SER,'#fff','left','ltr','3px');T(g,'YOUR LIFESTYLE',60,134,'400 26px '+SER,'#fff','left','ltr','5px');shadow(g,0);
 shadow(g,1);const kf=fit(g,d.kind,W-120-300,70,'800 #px '+AR);T(g,d.kind,W-60,HH-48,kf,'#fff');shadow(g,0);
 const at=d.area+' م²',af='800 56px '+AR;rr(g,60,HH-112,M(g,at,af)+56,84,42);g.fillStyle=GOLD;g.fill();T(g,at,60+28,HH-52,af,'#fff','left');
 /* plan card */
 const PX=50,PY=HH+26,PW=640,PHh=560;g.fillStyle='#fff';rr(g,PX,PY,PW,PHh,22);g.fill();g.strokeStyle=LINE;g.lineWidth=2;g.stroke();
 T(g,'FLOOR PLAN',PX+28,PY+48,'600 20px '+CIN,BR,'left','ltr','4px');T(g,'نموذج '+d.model,PX+PW-28,PY+50,'800 26px '+AR,BR);
 if(!drawPlan(g,A.plan,PX+18,PY+68,PW-36,PHh-84))await noPlan(g,PX+14,PY+66,PW-28,PHh-80,14);
 /* specs */
 const SX=W-50,SL=PX+PW+30,sp=[['المساحة',d.area+' م²'],d.ex?[d.ex[0],d.ex[1]+' م²']:null,['الغرف',d.ta],['العمارة',d.bld],['الدور',d.fl.replace('الدور ','')],d.view?['الفيو',d.view]:null,['التشطيب','Ultra Super Lux'],AD.price?['السعر',d.gross+' ج']:null,d.pay.amt?['المقدم ('+d.pay.dp+')',d.pay.amt+' ج']:null].filter(Boolean);
 const st=PY+6,sh=Math.min(74,PHh/sp.length);
 sp.forEach((r,i)=>{const y=st+i*sh;g.fillStyle=BR;g.beginPath();g.arc(SX-16,y+sh/2,16,0,7);g.fill();T(g,String(i+1),SX-16,y+sh/2+7,'700 17px '+AR,'#fff','center','ltr');
  T(g,r[0],SX-44,y+sh/2-8,'500 19px '+AR,MUT);const vf=fit(g,r[1],SX-44-SL,26,'800 #px '+AR,'rtl',16);T(g,ell(g,r[1],vf,SX-44-SL),SX-44,y+sh/2+24,vf,/^(السعر|المقدم)/.test(r[0])?'#9A7426':BR);
  if(i<sp.length-1){g.fillStyle=LINE;g.fillRect(SL,y+sh,SX-SL-44,1)}});
 /* interiors */
 /* صور الداخل حسب نوع الوحدة: الاستوديو مفيهوش غرفة نوم منفصلة */
 const isSt=d.ta==='استوديو',nb=(String(d.u.spec||'').match(/\d+/)||[1])[0]*1,IL=isSt?[[0,'المعيشة والنوم'],[1,'المطبخ'],[3,'الحمام']]:[[0,'الريسبشن'],[1,'المطبخ'],[2,nb>=2?'غرف النوم':'غرفة النوم'],[3,'الحمام']];
 const IY=PY+PHh+22,gap=12,n=IL.length,iw=(W-100-gap*(n-1))/n,ih=118;
 IL.forEach(([k,lb],i)=>{const im=A.ins[k];const x=W-50-(i+1)*iw-i*gap;g.save();rr(g,x,IY,iw,ih,14);g.clip();g.fillStyle='#ddd';g.fillRect(x,IY,iw,ih);if(im)cover(g,im,x,IY,iw,ih);g.restore();
  T(g,lb,x+iw/2,IY+ih+30,'600 20px '+AR,BR,'center')});
 /* footer */
 const FY=H-118;g.fillStyle=BR;g.fillRect(0,FY,W,118);
 if(d.pay.none)T(g,'استلام ألترا سوبر لوكس',W-50,FY+70,'700 24px '+AR,'#fff');else payBlock(g,d,W-50,FY+76,'#fff',.62);
 T(g,contactTxt(d),50,FY+66,'800 44px '+AR,'#fff','left','ltr');T(g,d.R.ph?(d.R.nm||''):'ALMOAMERON-ALARAB.COM',50,FY+98,'500 18px '+AR,'rgba(255,255,255,.8)','left',d.R.ph?'rtl':'ltr');
 logo(g,A.maw,W/2-90,FY+22,70,false);
 drawQR(g,d,60,168,128);
}

/* ================= 3) عنوان عربي كبير (سماء فاتحة + شريط أخضر) ================= */
async function t3(g,d){const A=await assets('t3',d.u,false),PY=560+(AD.price?46:0);
 const sky=g.createLinearGradient(0,0,0,PY+140);sky.addColorStop(0,'#BFDDF2');sky.addColorStop(.6,'#E9F3F8');sky.addColorStop(1,'#F4F1E8');g.fillStyle=sky;g.fillRect(0,0,W,H);
 if(A.cov){cover(g,A.cov,0,PY,W,H-PY,A.C[2],A.C[3]);vgrad(g,0,PY,W,PY+170,[[0,'#F1F2EC'],[1,'rgba(241,242,236,0)']])}
 vgrad(g,0,H-230,W,H,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.6)']]);
 if(A.lg){const h=96,w=h*A.lg.naturalWidth/A.lg.naturalHeight;g.drawImage(A.lg,(W-w)/2,52,w,h)}
 const k=d.kind,kf=fit(g,k,W-120,104,'900 #px '+AR);T(g,k,W/2,268,kf,BR,'center');
 const rib=d.area+' م²  •  عمارة '+d.bld+'  •  '+d.fl,rf=fit(g,rib,W-200,40,'700 #px '+AR),rw=M(g,rib,rf)+64;g.fillStyle=BR;g.fillRect((W-rw)/2,300,rw,70);T(g,rib,W/2,349,rf,'#fff','center');
 if(d.view){const vf=fit(g,'بفيو '+d.view,W-160,34,'600 #px '+AR);T(g,'بفيو '+d.view,W/2,420,vf,BR,'center')}
 if(AD.price){const pt='السعر '+d.gross+' جنيه';T(g,pt,W/2,472,fit(g,pt,W-200,40,'800 #px '+AR),'#9A7426','center')}
 /* big years like the aerial post */
 const P=d.pay;if(P.none){T(g,'متاحة دلوقتي في بالميرا',W/2,PY-10,'900 64px '+AR,BR,'center')}else{const nf='900 150px '+AR,nw=M(g,P.y,nf,'ltr'),l1=P.up?'بأنظمة سداد حتى':'تقسيط على',l1f='700 34px '+AR,l2f='900 58px '+AR,lw=Math.max(M(g,l1,l1f),M(g,'سنوات',l2f)),tot=nw+18+lw,x0=(W+tot)/2;
 T(g,l1,x0,PY-50,l1f,BR);T(g,'سنوات',x0,PY+8,l2f,BR);T(g,P.y,x0-lw-18,PY+20,nf,BR,'right','ltr');
 T(g,'مقدم '+P.dp,W/2,PY+78,'800 34px '+AR,'#9A7426','center');if(P.amt)T(g,'قيمة المقدم '+P.amt+' جنيه',W/2,PY+122,'700 28px '+AR,BR,'center')}
 logo(g,A.maw,56,H-128,80,false);
 drawQR(g,d,56,H-330,150);
 shadow(g,1,10);const ct=contactTxt(d),cf='900 64px '+AR,cw=M(g,ct,cf,'ltr');T(g,ct,W-60,H-70,cf,'#fff','right','ltr');phoneIcon(g,W-60-cw-34,H-92,40,'#fff');
 T(g,d.R.ph?(d.R.nm||''):'almoameron-alarab.com',W-60,H-34,'600 22px '+AR,'#fff','right',d.R.ph?'rtl':'ltr');shadow(g,0);
}

/* ================= 4) عرض وسعر (زي بوست الموقع) ================= */
async function t4(g,d){const A=await assets('t4',d.u,false),PH=700;
 g.fillStyle=BR;g.fillRect(0,0,W,H);if(A.cov)cover(g,A.cov,0,0,W,PH,A.C[2],A.C[3]);
 vgrad(g,0,0,W,430,[[0,'rgba(10,40,34,.82)'],[.7,'rgba(10,40,34,.35)'],[1,'rgba(10,40,34,0)']]);
 if(A.lw){const h=88,w=h*A.lw.naturalWidth/A.lw.naturalHeight;g.drawImage(A.lw,(W-w)/2,40,w,h)}
 shadow(g,1);
 if(AD.price){T(g,d.kind+' '+d.area+' م² بسعر',W/2,210,fit(g,d.kind+' '+d.area+' م² بسعر',W-120,46,'800 #px '+AR),'#fff','center');
  const pf=fit(g,d.gross,W-260,128,'900 #px '+AR,'ltr');const pw=M(g,d.gross,pf,'ltr');T(g,d.gross,W/2+60+pw/2,350,pf,'#F4C542','right','ltr');T(g,'جنيه',W/2+40-pw/2,350,'800 40px '+AR,'#fff','right')}
 else{T(g,'متاحة دلوقتي في بالميرا',W/2,206,'800 50px '+AR,'#fff','center');
  const kf=fit(g,d.kind,W-120,96,'900 #px '+AR);T(g,d.kind,W/2,320,kf,'#F4C542','center');T(g,d.area+' م²'+(d.ex?'  +  '+d.ex[0]+' '+d.ex[1]+' م²':''),W/2,388,'800 46px '+AR,'#fff','center')}
 shadow(g,0);
 const rb='في قلب العلمين الجديدة',rbf='800 36px '+AR,rbw=M(g,rb,rbf)+70;g.fillStyle='#C62828';g.fillRect((W-rbw)/2,PH-34,rbw,68);T(g,rb,W/2,PH+12,rbf,'#fff','center');
 /* details strip */
 const det=['كود '+d.code,'عمارة '+d.bld,d.fl,d.view?'فيو '+d.view:null].filter(Boolean).join('   |   ');
 T(g,ell(g,det,'600 26px '+AR,W-100),W/2,PH+92,'600 26px '+AR,'#fff','center');
 g.fillStyle='rgba(255,255,255,.25)';g.fillRect(60,PH+122,W-120,1);
 /* three columns like the company post */
 const Pp=d.pay,cols=Pp.none?[['المساحة','',d.area+' م²'],['الدور','',d.fln===0?'الأرضي':d.fl.replace('الدور ','')],['استلام','كامل التشطيب','3 سنوات']]:[['مقدم',Pp.amt?Pp.amt+' جنيه':(Pp.up?'يبدأ من':''),Pp.dp],['تقسيط',Pp.up?'يصل إلى':'',Pp.y+' سنوات'],['استلام','كامل التشطيب','3 سنوات']],cw=(W-120)/3,cy=PH+200;
 cols.forEach((c,i)=>{const cx=W-60-cw*i-cw/2;T(g,c[0],cx,cy,'800 40px '+AR,'#F4C542','center');T(g,c[2],cx,cy+92,fit(g,c[2],cw-30,76,'900 #px '+AR,'rtl'),'#fff','center');if(c[1])T(g,c[1],cx,cy+140,'600 26px '+AR,'rgba(255,255,255,.85)','center');
  if(i<2){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(W-60-cw*(i+1),cy-40,2,200)}});
 g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,H-130,W,130);
 logo(g,A.maw,50,H-112,78,false);
 drawQR(g,d,40,40,130);
 const ct=contactTxt(d),cf='900 56px '+AR,cw2=M(g,ct,cf,'ltr');T(g,ct,W-56,H-58,cf,'#fff','right','ltr');phoneIcon(g,W-56-cw2-30,H-78,36,'#fff');
 T(g,d.R.ph?(d.R.nm||''):'almoameron-alarab.com',W-56,H-24,'600 20px '+AR,'rgba(255,255,255,.85)','right',d.R.ph?'rtl':'ltr');
}

/* ================= 5) فاخر غامق (أخضر ودهبي) ================= */
async function t5(g,d){const A=await assets('t5',d.u,true);
 g.fillStyle=NIGHT;g.fillRect(0,0,W,H);
 const FX=50,FY=50,FW=W-100,FH=470;g.save();rr(g,FX,FY,FW,FH,6);g.clip();if(A.cov)cover(g,A.cov,FX,FY,FW,FH,A.C[2],A.C[3]);vgrad(g,FX,FY,FW,FY+170,[[0,'rgba(5,36,30,.7)'],[1,'rgba(5,36,30,0)']]);vgrad(g,FX,FY+FH-160,FW,FY+FH,[[0,'rgba(5,36,30,0)'],[1,'rgba(5,36,30,.85)']]);g.restore();
 g.strokeStyle='rgba(233,207,142,.8)';g.lineWidth=1.5;g.strokeRect(FX+10,FY+10,FW-20,FH-20);
 logo(g,A.lgo,FX+FW-34,FY+34,70,true);T(g,'NEW ALAMEIN · KM 110',FX+34,FY+76,'600 18px '+CIN,GOLD2,'left','ltr','5px');
 T(g,d.en[0]+' ',FX+34,FY+FH-46,'400 30px '+SER,'#fff','left','ltr','3px');T(g,d.en[1],FX+40+M(g,d.en[0]+' ',('400 30px '+SER),'ltr','3px'),FY+FH-40,'400 70px '+SCR,GOLD2,'left','ltr');
 const kf=fit(g,d.kind,W-120,64,'700 #px '+AMI);T(g,d.kind,W/2,FY+FH+96,kf,'#fff','center');
 const kick='PALMEIRA RESIDENCE  ·  UNIT '+d.code;T(g,kick,W/2,FY+FH+138,'500 17px '+CIN,GOLD2,'center','ltr','4px');
 /* stats */
 const S=[[d.area,'المساحة م²'],[d.bld,'العمارة'],[d.fln===0?'G':String(d.fln),'الدور'],[d.model,'النموذج']],sy=FY+FH+170,sw=(W-100)/4;
 g.fillStyle='rgba(201,162,74,.5)';g.fillRect(50,sy,W-100,1);g.fillRect(50,sy+118,W-100,1);
 S.forEach((s,i)=>{const cx=W-50-sw*i-sw/2;T(g,s[0],cx,sy+70,fit(g,s[0],sw-20,54,'400 #px '+CIN,'ltr'),GOLD2,'center','ltr');T(g,s[1],cx,sy+102,'500 20px '+AR,'#CFE0D9','center');if(i)g.fillRect(W-50-sw*i,sy+18,1,82)});
 /* plan + side */
 const PY=sy+142,PW=560,PHh=H-PY-110;g.fillStyle='#FBF8F1';rr(g,50,PY,PW,PHh,8);g.fill();
 if(!drawPlan(g,A.plan,62,PY+12,PW-24,PHh-24))await noPlan(g,50,PY,PW,PHh,8);
 const RX=W-50,RL=50+PW+36,rows=[];
 if(d.view)rows.push(['الفيو',d.view,'700 # '+AMI,'#fff',32]);
 if(d.ex)rows.push([d.ex[0],d.ex[1]+' م²','700 # '+AMI,'#fff',32]);
 rows.push(['التشطيب','Ultra Super Lux','500 # '+CIN,GOLD2,24,'ltr']);
 if(AD.price)rows.push(['السعر',d.gross+' ج','700 # '+AR,GOLD2,32]);
 if(d.pay.amt)rows.push(['المقدم ('+d.pay.dp+')',d.pay.amt+' ج','700 # '+AR,GOLD2,32]);
 const payH=d.pay.none?0:120,avail=PHh-payH-14,step=Math.min(84,avail/Math.max(1,rows.length)),sc=Math.min(1,step/84);let y=PY+6;
 rows.forEach(r=>{T(g,r[0],RX,y+Math.round(26*sc),'500 '+Math.round(20*Math.max(.85,sc))+'px '+AR,'#9FB8AF');const sz=Math.round(r[4]*Math.max(.8,sc)),vf=fit(g,r[1],RX-RL,sz,r[2].replace('#','#px'),r[5]||'rtl',16);T(g,r[5]?r[1]:ell(g,r[1],vf,RX-RL),RX,y+Math.round(66*sc),vf,r[3],'right',r[5]||'rtl');y+=step});
 if(!d.pay.none){g.fillStyle='rgba(201,162,74,.45)';g.fillRect(RL,y+4,RX-RL,1);payBlock(g,d,RX,PY+PHh-34,GOLD2,.78,'#C9A24A')}
 /* footer */
 g.fillStyle='rgba(201,162,74,.5)';g.fillRect(50,H-84,W-100,1);
 phoneIcon(g,68,H-44,30,GOLD2);T(g,contactTxt(d),96,H-30,'500 40px '+CIN,'#fff','left','ltr');const cx2=96+M(g,contactTxt(d),'500 40px '+CIN,'ltr')+20;if(d.R.ph){if(d.R.nm)T(g,d.R.nm,cx2,H-34,'500 22px '+AR,'#CFE0D9','left')}else T(g,'ALMOAMERON-ALARAB.COM',cx2,H-36,'500 15px '+CIN,GOLD2,'left','ltr','3px');
 logo(g,A.maw,W-50,H-74,58,true);
 drawQR(g,d,W-50-34-118,50+470-34-143,118);
}
/* ================= تصميمات جديدة (6–10) ================= */
const BRD='#9A7426';
function chip(g,t,x,y,font,bg,fg,align,dir,ls){const w=M(g,t,font,dir,ls)+40,h=Math.round(parseInt(font.match(/(\d+)px/)[1],10)*1.9),x0=align==='left'?x:x-w;rr(g,x0,y,w,h,h/2);g.fillStyle=bg;g.fill();T(g,t,x0+w/2,y+h*.68,font,fg,'center',dir,ls);return w}
function contactRow(g,d,xr,y,col,sub,sz){sz=sz||44;const ct=contactTxt(d),cf='800 '+sz+'px '+AR,cw=M(g,ct,cf,'ltr');T(g,ct,xr,y,cf,col,'right','ltr');phoneIcon(g,xr-cw-sz*.55,y-sz*.36,sz*.68,col);
 T(g,d.R.ph?(d.R.nm||'للحجز والتواصل'):'ALMOAMERON-ALARAB.COM',xr,y+sz*.62,d.R.ph?'600 '+Math.round(sz*.46)+'px '+AR:'600 '+Math.round(sz*.38)+'px '+AR,sub,'right',d.R.ph?'rtl':'ltr')}
function planWhite(P,w,h,col){if(!P)return null;const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');drawPlan(x,P,0,0,w,h);
 try{const id=x.getImageData(0,0,w,h),a=id.data,[r,gg,b]=col;for(let i=0;i<a.length;i+=4){const L=(a[i]*.3+a[i+1]*.59+a[i+2]*.11),al=a[i+3]/255,k=Math.max(0,Math.min(1,(235-L)/150))*al;a[i]=r;a[i+1]=gg;a[i+2]=b;a[i+3]=Math.round(k*255)}x.putImageData(id,0,0)}catch(e){}return c}
function bars(g,code,x,y,w,h,col){let s=0;for(const ch of code)s=(s*31+ch.charCodeAt(0))>>>0;const R=()=>{s=(s*1103515245+12345)>>>0;return s/4294967296};g.fillStyle=col;let cx=x;while(cx<x+w-4){const bw=1+Math.floor(R()*4);if(R()>.38)g.fillRect(cx,y,Math.min(bw,x+w-cx),h);cx+=bw+1+Math.floor(R()*2)}}
const shortFl=d=>d.fln===0?'الأرضي':d.fl.replace('الدور ','');

/* ================= 6) الحلم والواقع – التصميم فوق والموقع النهارده تحت ================= */
async function t6(g,d){const A=await assets('t6',d.u,false),R=await img(MED('cons_d1.jpg')).catch(()=>null);
 g.fillStyle=CREAM;g.fillRect(0,0,W,H);
 const y1=600,y2=516,yb=980;
 g.save();g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,y2);g.lineTo(0,y1);g.closePath();g.clip();if(A.cov)cover(g,A.cov,0,0,W,y1,A.C[2],A.C[3]);
 vgrad(g,0,0,W,230,[[0,'rgba(12,44,37,.7)'],[1,'rgba(12,44,37,0)']]);vgrad(g,0,y2-200,W,y1,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.35)']]);g.restore();
 g.save();g.beginPath();g.moveTo(0,y1);g.lineTo(W,y2);g.lineTo(W,yb);g.lineTo(0,yb);g.closePath();g.clip();if(R)cover(g,R,0,y2-10,W,yb-y2+10,.5,.62);
 vgrad(g,0,yb-220,W,yb,[[0,'rgba(12,44,37,0)'],[1,'rgba(12,44,37,.55)']]);g.restore();
 /* الشفرة الدهبي */
 g.save();g.strokeStyle=GOLD;g.lineWidth=12;g.beginPath();g.moveTo(0,y1);g.lineTo(W,y2);g.stroke();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(0,y1-11);g.lineTo(W,y2-11);g.stroke();g.beginPath();g.moveTo(0,y1+11);g.lineTo(W,y2+11);g.stroke();g.restore();
 const bx=W/2,by=(y1+y2)/2;g.save();shadow(g,1,18,'rgba(0,0,0,.35)');g.beginPath();g.arc(bx,by,58,0,7);g.fillStyle=BR;g.fill();shadow(g,0);g.strokeStyle=GOLD2;g.lineWidth=3;g.stroke();g.restore();
 T(g,'2026',bx,by-6,'600 22px '+CIN,GOLD2,'center','ltr','2px');T(g,'بنبني',bx,by+26,'800 24px '+AR,'#fff','center');
 logo(g,A.lw,W-56,44,84,true);
 shadow(g,1,12);T(g,'THE VISION',60,y2-70,'500 44px '+SER,'#fff','left','ltr','6px');shadow(g,0);
 chip(g,'التصميم 3D',60,y2-50,'700 22px '+AR,'rgba(255,255,255,.92)',BR,'left');
 chip(g,'●  الموقع النهارده · ديسمبر 2026',W-60,yb-78,'700 22px '+AR,'rgba(12,44,37,.88)','#fff','right');
 shadow(g,1,12);T(g,'THE PROGRESS',W-60,yb-98,'500 44px '+SER,'#fff','right','ltr','6px');shadow(g,0);
 drawQR(g,d,60,150,128);
 /* الجزء الكريمي */
 T(g,'اللي شفته في التصميم..',W-60,yb+66,fit(g,'اللي شفته في التصميم..',W-120,50,'800 #px '+AR),BR);
 T(g,'بيتبني دلوقتي على الأرض',W-60,yb+126,fit(g,'بيتبني دلوقتي على الأرض',W-120,50,'800 #px '+AR),BRD);
 const l=[d.kind,d.area+' م²','عمارة '+d.bld,d.fl].join('  •  ');T(g,ell(g,l,'600 26px '+AR,W-120),W-60,yb+178,'600 26px '+AR,MUT);
 const FB=H-92;g.fillStyle=BR;g.fillRect(0,FB,W,92);
 if(d.pay.none)T(g,'استلام 3 سنين · كامل التشطيب',W-60,FB-40,'800 34px '+AR,BR);else payBlock(g,d,W-60,FB-34,BR,.62,GOLD);
 if(AD.price){T(g,'السعر',60,FB-86,'600 22px '+AR,MUT,'left');T(g,d.gross+' ج',60,FB-36,'800 40px '+AR,BRD,'left')}else{T(g,'استلام 3 سنين',60,FB-74,'800 30px '+AR,BR,'left');T(g,'كامل التشطيب · Ultra Super Lux',60,FB-36,'500 20px '+AR,MUT,'left')}
 contactRow(g,d,W-60,FB+50,'#fff','rgba(255,255,255,.8)',38);logo(g,A.maw,60,FB+16,60,false);
}

/* ================= 7) تذكرة – بطاقة صعود لبيتك ================= */
const PLANE='M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z';
async function t7(g,d){const A=await assets('t7',d.u,false);
 const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#0F4A40');bg.addColorStop(1,NIGHT);g.fillStyle=bg;g.fillRect(0,0,W,H);
 g.save();g.globalAlpha=.06;g.strokeStyle=GOLD2;g.lineWidth=2;for(let i=-H;i<W;i+=46){g.beginPath();g.moveTo(i,0);g.lineTo(i+H,H);g.stroke()}g.restore();
 if(A.lw){const h=70,w=h*A.lw.naturalWidth/A.lw.naturalHeight;g.drawImage(A.lw,(W-w)/2,34,w,h)}
 const X=60,Y=134,TW=W-120,TH=1136,PY=Y+850,nr=26;
 /* شكل التذكرة بالنص دايرة */
 g.save();shadow(g,1,40,'rgba(0,0,0,.45)');g.beginPath();g.moveTo(X+30,Y);g.lineTo(X+TW-30,Y);g.arcTo(X+TW,Y,X+TW,Y+30,30);g.lineTo(X+TW,PY-nr);g.arc(X+TW,PY,nr,-Math.PI/2,Math.PI/2,true);g.lineTo(X+TW,Y+TH-30);g.arcTo(X+TW,Y+TH,X+TW-30,Y+TH,30);g.lineTo(X+30,Y+TH);g.arcTo(X,Y+TH,X,Y+TH-30,30);g.lineTo(X,PY+nr);g.arc(X,PY,nr,Math.PI/2,-Math.PI/2,true);g.lineTo(X,Y+30);g.arcTo(X,Y,X+30,Y,30);g.closePath();g.fillStyle='#FFFDF6';g.fill();shadow(g,0);g.restore();
 /* الصورة */
 const IH=380;g.save();g.beginPath();g.moveTo(X+30,Y);g.lineTo(X+TW-30,Y);g.arcTo(X+TW,Y,X+TW,Y+30,30);g.lineTo(X+TW,Y+IH);g.lineTo(X,Y+IH);g.lineTo(X,Y+30);g.arcTo(X,Y,X+30,Y,30);g.closePath();g.clip();if(A.cov)cover(g,A.cov,X,Y,TW,IH,A.C[2],A.C[3]);
 vgrad(g,X,Y,TW,Y+140,[[0,'rgba(5,36,30,.65)'],[1,'rgba(5,36,30,0)']]);g.restore();
 T(g,'BOARDING PASS',X+34,Y+60,'600 26px '+CIN,'#fff','left','ltr','6px');T(g,'بطاقة صعود لبيتك',X+TW-34,Y+60,'800 28px '+AR,'#fff','right');
 drawQR(g,d,X+TW-34-118,Y+IH-34-143,118);
 /* المسار */
 const ry=Y+IH+100;T(g,'TODAY',X+50,ry,'700 64px '+CIN,BR,'left','ltr','2px');T(g,'النهارده',X+50,ry+40,'600 24px '+AR,MUT,'left');
 T(g,'ALAMEIN',X+TW-50,ry,'700 64px '+CIN,BR,'right','ltr','2px');T(g,'بيتك في العلمين الجديدة',X+TW-50,ry+40,'600 24px '+AR,MUT,'right');
 const l0=X+50+M(g,'TODAY','700 64px '+CIN,'ltr','2px')+30,l1=X+TW-50-M(g,'ALAMEIN','700 64px '+CIN,'ltr','2px')-30,mx=(l0+l1)/2;
 g.save();g.strokeStyle=GOLD;g.lineWidth=3;g.setLineDash([8,10]);g.beginPath();g.moveTo(l0,ry-22);g.lineTo(l1,ry-22);g.stroke();g.restore();
 g.save();g.fillStyle='#FFFDF6';g.fillRect(mx-34,ry-56,68,68);g.translate(mx-26,ry-48);g.rotate(Math.PI/2);g.translate(0,-52);g.scale(52/24,52/24);g.fillStyle=GOLD;g.fill(new Path2D(PLANE));g.restore();
 /* الخانات */
 const F=[['الوحدة',d.code,'ltr'],['النوع',d.kind],[d.ex?'المساحة + '+d.ex[0]:'المساحة',d.area+(d.ex?' + '+d.ex[1]:'')+' م²'],['العمارة',d.bld],['الدور',shortFl(d)],['الاستلام','3 سنين']],cw=(TW-100)/3,fy=ry+110;
 F.forEach((f,i)=>{const c=i%3,r=Math.floor(i/3),xr=X+TW-50-c*cw,yy=fy+r*118;T(g,f[0],xr,yy,'600 22px '+AR,MUT);const vf=fit(g,f[1],cw-24,38,'800 #px '+AR,f[2]||'rtl',22);T(g,f[2]?f[1]:ell(g,f[1],vf,cw-24),xr,yy+50,vf,BR,'right',f[2]||'rtl')});
 /* خط التقطيع */
 g.save();g.strokeStyle='#CDBF9C';g.lineWidth=3;g.setLineDash([12,12]);g.beginPath();g.moveTo(X+nr+14,PY);g.lineTo(X+TW-nr-14,PY);g.stroke();g.restore();
 /* الكعب */
 if(d.pay.none)T(g,'كامل التشطيب · Ultra Super Lux',X+TW-50,PY+100,'800 32px '+AR,BR);else payBlock(g,d,X+TW-50,PY+110,BR,.66,GOLD);
 bars(g,d.code+d.area,X+50,PY+38,330,82,'#1d2b28');T(g,d.code,X+50+165,PY+148,'600 22px '+CIN,'#1d2b28','center','ltr','6px');
 if(AD.price)T(g,'السعر '+d.gross+' جنيه',X+50,PY+190,'800 28px '+AR,BRD,'left');
 g.fillStyle='#E9E1CC';g.fillRect(X+40,PY+206,TW-80,2);
 contactRow(g,d,X+TW-50,PY+258,BR,MUT,36);logo(g,A.mag,X+50,PY+222,54,false);
 T(g,'احجز مكانك.. الوحدات المتاحة محدودة',W/2,H-30,'700 26px '+AR,GOLD2,'center');
}

/* ================= 8) بالأرقام – بينتو ================= */
async function t8(g,d){const A=await assets('t8',d.u,false),P2=await img(MED('c_night.jpg')).catch(()=>null);
 g.fillStyle='#F4F0E6';g.fillRect(0,0,W,H);
 logo(g,A.lg,W-56,46,82,true);T(g,'BY THE NUMBERS',56,92,'600 24px '+CIN,GOLD,'left','ltr','6px');
 T(g,'بيتك في بالميرا.. بالأرقام',W-56,206,fit(g,'بيتك في بالميرا.. بالأرقام',W-112,60,'900 #px '+AR),BR);
 const X=50,G=16,TW=W-100,y0=246,tile=(x,y,w,h,f)=>{g.save();rr(g,x,y,w,h,28);if(f.img){g.clip();cover(g,f.img,x,y,w,h,f.fx||.5,f.fy||.5);if(f.cap){vgrad(g,x,y+h-110,w,y+h,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.55)']]);T(g,f.cap,x+w-24,y+h-24,'700 24px '+AR,'#fff')}}else{g.fillStyle=f.bg;g.fill();if(f.line){g.strokeStyle=f.line;g.lineWidth=2;g.stroke()}}g.restore()};
 const P=d.pay,hA=300,hB=250,hC=300,wL=(TW-G)/2,w3=(TW-2*G)/3;
 /* صف 1 */
 let y=y0;tile(X+TW-wL,y,wL,hA,{bg:BR});tile(X,y,wL,hA,{img:A.cov,cap:A.C[1]});
 {const xr=X+TW-36;if(P.none){T(g,'متاحة',xr,y+120,'900 72px '+AR,'#fff');T(g,'دلوقتي في بالميرا',xr,y+180,'700 32px '+AR,GOLD2)}else{T(g,'مقدم',xr,y+70,'700 34px '+AR,GOLD2);T(g,P.dp,xr,y+206,'900 140px '+AR,'#fff','right','ltr');if(P.amt)T(g,P.amt+' جنيه',xr,y+262,'700 26px '+AR,'rgba(255,255,255,.85)')}}
 /* صف 2 */
 y+=hA+G;const c=[X+TW-w3,X+TW-2*w3-G,X];tile(c[0],y,w3,hB,{bg:GOLD});tile(c[1],y,w3,hB,{bg:'#fff',line:'#E4D7B4'});tile(c[2],y,w3,hB,{bg:NIGHT});
 {const xr=c[0]+w3-30;if(P.none){T(g,'نموذج',xr,y+64,'700 30px '+AR,'#fff');T(g,d.model,xr,y+186,'900 120px '+AR,'#fff','right','ltr')}else{T(g,P.up?'تقسيط يصل إلى':'تقسيط على',xr,y+62,'700 28px '+AR,'#fff');T(g,P.y,xr,y+190,'900 130px '+AR,'#fff','right','ltr');T(g,'سنين',xr-M(g,P.y,'900 130px '+AR,'ltr')-14,y+186,'800 36px '+AR,'#fff')}}
 {const xr=c[1]+w3-30;T(g,'المساحة',xr,y+62,'700 28px '+AR,MUT);const af=fit(g,d.area,w3-110,110,'900 #px '+AR,'ltr',40);T(g,d.area,xr,y+180,af,BR,'right','ltr');T(g,'م²',xr-M(g,d.area,af,'ltr')-12,y+176,'800 34px '+AR,BR);T(g,ell(g,d.kind,'700 24px '+AR,w3-60),xr,y+222,'700 24px '+AR,BRD)}
 {const xr=c[2]+w3-30;T(g,'عمارة',xr,y+62,'700 28px '+AR,GOLD2);T(g,d.bld,xr,y+180,'900 110px '+AR,'#fff','right','ltr');T(g,d.fl,xr,y+222,'700 24px '+AR,'#CFE0D9')}
 /* صف 3 */
 y+=hB+G;tile(X+TW-wL,y,wL,hC,{img:P2,cap:'السهرة في بالميرا'});tile(X,y,wL,hC,{bg:'#fff',line:'#E4D7B4'});
 {const xl=X+36,xr=X+wL-36;if(AD.price){T(g,'إجمالي السعر',xr,y+70,'700 28px '+AR,MUT);T(g,d.gross,xr,y+160,fit(g,d.gross,wL-80,78,'900 #px '+AR,'ltr'),BR,'right','ltr');T(g,'جنيه · سعر المتر '+d.pm,xr,y+206,'600 22px '+AR,BRD)}
  else{T(g,'استلام',xr,y+70,'700 28px '+AR,MUT);T(g,'3',xr,y+190,'900 130px '+AR,BR,'right','ltr');T(g,'سنين',xr-M(g,'3','900 130px '+AR,'ltr')-14,y+186,'800 36px '+AR,BR)}
  T(g,'كامل التشطيب · Ultra Super Lux',xr,y+hC-34,'600 22px '+AR,BRD)}
 drawQR(g,d,X+18,y0+18,110);
 /* الفوتر */
 const fy=y+hC+30;g.fillStyle='#E4D7B4';g.fillRect(56,fy,W-112,2);
 contactRow(g,d,W-56,fy+74,BR,MUT,46);logo(g,A.mag,56,fy+24,72,false);
}

/* ================= 9) بلوبرينت – مسقط هندسي ================= */
async function t9(g,d){const A=await assets('t9',d.u,true),BG='#0B3B33',LN='rgba(180,230,210,';
 g.fillStyle=BG;g.fillRect(0,0,W,H);
 g.save();for(let x=0;x<=W;x+=30){g.fillStyle=LN+(x%150?'.06)':'.13)');g.fillRect(x,0,1,H)}for(let y=0;y<=H;y+=30){g.fillStyle=LN+(y%150?'.06)':'.13)');g.fillRect(0,y,W,1)}g.restore();
 logo(g,A.lw,W-56,44,76,true);
 T(g,'شوف بيتك قبل ما يتبني',W-56,196,fit(g,'شوف بيتك قبل ما يتبني',W-112,56,'800 #px '+AR),'#fff');
 const PX=80,PY=236,PW=W-160,PH=600;
 g.strokeStyle=LN+'.5)';g.lineWidth=2;[[PX,PY,1,1],[PX+PW,PY,-1,1],[PX,PY+PH,1,-1],[PX+PW,PY+PH,-1,-1]].forEach(([x,y,a,b])=>{g.beginPath();g.moveTo(x+a*40,y);g.lineTo(x,y);g.lineTo(x,y+b*40);g.stroke()});
 const pw=planWhite(A.plan,PW-60,PH-60,[234,246,240]);if(pw)g.drawImage(pw,PX+30,PY+30);else await noPlan(g,PX+20,PY+20,PW-40,PH-40,10);
 /* خط الأبعاد */
 const dy=PY+PH+40;g.strokeStyle=GOLD2;g.fillStyle=GOLD2;g.lineWidth=2;g.beginPath();g.moveTo(PX,dy);g.lineTo(PX+PW,dy);g.stroke();[PX,PX+PW].forEach((x,i)=>{g.beginPath();g.moveTo(x,dy-12);g.lineTo(x,dy+12);g.stroke();g.beginPath();const s=i?-1:1;g.moveTo(x,dy);g.lineTo(x+s*16,dy-7);g.lineTo(x+s*16,dy+7);g.closePath();g.fill()});
 const dl='  المساحة '+d.area+' م²'+(d.ex?'  +  '+d.ex[0]+' '+d.ex[1]+' م²':'')+'  ',dw=M(g,dl,'800 28px '+AR);g.fillStyle=BG;g.fillRect(W/2-dw/2,dy-20,dw,40);T(g,dl,W/2,dy+10,'800 28px '+AR,GOLD2,'center');
 /* ختم */
 g.save();g.translate(150,132);g.rotate(-.24);g.scale(.86,.86);g.globalAlpha=.92;g.strokeStyle=GOLD2;g.lineWidth=4;g.beginPath();g.arc(0,0,86,0,7);g.stroke();g.lineWidth=2;g.beginPath();g.arc(0,0,74,0,7);g.stroke();
 T(g,'متاحة',0,14,'900 40px '+AR,GOLD2,'center');T(g,'AVAILABLE',0,-30,'700 15px '+CIN,GOLD2,'center','ltr','3px');T(g,'PALMEIRA',0,46,'700 15px '+CIN,GOLD2,'center','ltr','3px');g.restore();
 drawQR(g,d,PX+16,PY+16,118);
 /* جدول العنوان زي اللوحات الهندسية */
 const TX=56,TY=dy+44,TWd=W-112,rh=74,cells=[['PROJECT','PALMEIRA RESIDENCE','ltr'],['UNIT',d.code,'ltr'],['TYPE',d.kind],['BUILDING / FLOOR',d.bld+' · '+shortFl(d)],['MODEL',d.model,'ltr'],['FINISH','Ultra Super Lux','ltr']],cw=TWd/3;
 g.strokeStyle=LN+'.45)';g.lineWidth=2;g.strokeRect(TX,TY,TWd,rh*2+150);for(let i=1;i<3;i++){g.beginPath();g.moveTo(TX+cw*i,TY);g.lineTo(TX+cw*i,TY+rh*2);g.stroke()}[1,2].forEach(r=>{g.beginPath();g.moveTo(TX,TY+rh*r);g.lineTo(TX+TWd,TY+rh*r);g.stroke()});
 cells.forEach((c,i)=>{const col=i%3,row=Math.floor(i/3),xr=TX+TWd-col*cw-16,yy=TY+row*rh;T(g,c[0],xr,yy+24,'600 14px '+CIN,LN+'.7)','right','ltr','2px');const vf=fit(g,c[1],cw-32,28,(c[2]?'600 #px '+CIN:'800 #px '+AR),c[2]||'rtl',16);T(g,c[1],xr,yy+60,vf,'#fff','right',c[2]||'rtl')});
 const by=TY+rh*2;if(d.pay.none)T(g,'للحجز والمعاينة',TX+TWd-20,by+90,'800 34px '+AR,GOLD2);else payBlock(g,d,TX+TWd-20,by+96,GOLD2,.62,'#fff');
 if(AD.price)T(g,'السعر '+d.gross+' ج',TX+20,by+48,'800 26px '+AR,GOLD2,'left');
 const ct=contactTxt(d),cf='800 38px '+AR;T(g,ct,TX+20,by+(AD.price?102:84),cf,'#fff','left','ltr');T(g,d.R.ph?(d.R.nm||''):'ALMOAMERON-ALARAB.COM',TX+20,by+(AD.price?134:118),'600 18px '+AR,LN+'.8)','left',d.R.ph?'rtl':'ltr');
 logo(g,A.maw,W/2-70,H-70,50,false);
}

/* ================= 10) بولارويد – ذكريات الصيف الجاي ================= */
async function t10(g,d){const A=await assets('t10',d.u,false),[P2,P3]=await Promise.all([img(MED('aqua.jpg')).catch(()=>null),img(MED('c_night.jpg')).catch(()=>null)]);
 g.fillStyle='#F2EADB';g.fillRect(0,0,W,H);let s=7;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};g.fillStyle='rgba(120,90,40,.05)';for(let i=0;i<5000;i++)g.fillRect(R()*W,R()*H,1.4,1.4);
 const vg=g.createRadialGradient(W/2,H/2,300,W/2,H/2,900);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(90,60,20,.16)');g.fillStyle=vg;g.fillRect(0,0,W,H);
 T(g,'أول صيف في بيتك الجديد',W-60,118,fit(g,'أول صيف في بيتك الجديد',W-260,66,'700 #px '+AMI),BR);T(g,'ذكريات العمر بتبدأ بقرار النهارده',W-60,170,'500 28px '+AR,MUT);
 drawQR(g,d,60,40,112);
 const pol=(im,cx,cy,w,h,rot,cap,fx,fy)=>{const pad=20,bh=74,FW=w+pad*2,FH=h+pad+bh;g.save();g.translate(cx,cy);g.rotate(rot);shadow(g,1,26,'rgba(60,40,10,.35)');g.fillStyle='#FFFEFA';g.fillRect(-FW/2,-FH/2,FW,FH);shadow(g,0);
  g.save();g.beginPath();g.rect(-FW/2+pad,-FH/2+pad,w,h);g.clip();g.fillStyle='#ccc';g.fillRect(-FW/2+pad,-FH/2+pad,w,h);if(im)cover(g,im,-FW/2+pad,-FH/2+pad,w,h,fx==null?.5:fx,fy==null?.5:fy);g.restore();
  T(g,cap,0,FH/2-22,'400 48px '+SCR,'#3a3a3a','center','ltr');
  g.globalAlpha=.55;g.fillStyle='#E8D9A8';g.save();g.translate(0,-FH/2);g.rotate(-rot*.6+.05);g.fillRect(-70,-16,140,34);g.restore();g.globalAlpha=1;g.restore()};
 pol(P2,290,690,370,290,.12,'pool day',.5,.6);pol(P3,800,720,370,290,-.1,'family nights',.5,.5);pol(A.cov,560,450,560,390,-.05,'first summer',A.C[2],A.C[3]);
 /* كارت الوحدة */
 const CX=60,CY=948,CW=W-120,CH=300;g.save();g.translate(CX+CW/2,CY+CH/2);g.rotate(-.012);shadow(g,1,22,'rgba(60,40,10,.25)');g.fillStyle='#FFFDF7';g.fillRect(-CW/2,-CH/2,CW,CH);shadow(g,0);g.restore();
 g.fillStyle=GOLD;g.fillRect(CX+CW-12,CY+4,8,CH-8);
 const xr=CX+CW-44;T(g,d.kind+'  •  '+d.area+' م²',xr,CY+66,fit(g,d.kind+'  •  '+d.area+' م²',CW-90,42,'800 #px '+AR),BR);
 T(g,ell(g,['عمارة '+d.bld,d.fl,d.view?'فيو '+d.view:null,d.ex?d.ex[0]+' '+d.ex[1]+' م²':null].filter(Boolean).join('  •  '),'600 24px '+AR,CW-90),xr,CY+110,'600 24px '+AR,MUT);
 g.fillStyle='#EADFC4';g.fillRect(CX+34,CY+134,CW-80,2);
 if(d.pay.none)T(g,'استلام 3 سنين · كامل التشطيب',xr,CY+214,'800 32px '+AR,BR);else payBlock(g,d,xr,CY+226,BR,.62,GOLD);
 if(AD.price){T(g,'السعر',CX+40,CY+186,'600 22px '+AR,MUT,'left');T(g,d.gross+' ج',CX+40,CY+232,'800 38px '+AR,BRD,'left')}else{const ct=contactTxt(d);T(g,ct,CX+40,CY+214,'800 40px '+AR,BR,'left','ltr');T(g,d.R.ph?(d.R.nm||''):'ALMOAMERON-ALARAB.COM',CX+40,CY+250,'600 18px '+AR,MUT,'left',d.R.ph?'rtl':'ltr')}
 logo(g,A.mag,60,H-82,54,false);if(AD.price)contactRow(g,d,W-60,H-46,BR,MUT,34);else T(g,'كود '+d.code,W-60,H-40,'600 22px '+AR,MUT,'right');
}
const DRAW={t1,t2,t3,t4,t5,t6,t7,t8,t9,t10};
async function drawPost(cv,I,view,t){const g=cv.getContext('2d');cv.width=W;cv.height=H;await fonts();g.save();await DRAW[t||AD.t](g,D(I,view));g.restore()}
/* ================= 📱 ستوري 2.0 – تصميمات 9:16 أصلية (مش بوست متصغّر) ================= */
const STPL=[['s1','سينما','beach'],['s2','المسقط البطل','aerial'],['s3','كولاج لايف ستايل','pool'],['s4','بالأرقام','night'],['s5','بيتك بيتبني','cons']];
const SW=1080,SHH=1920;
const stCov=t=>AD.cv[t]||(STPL.find(x=>x[0]===t)||STPL[0])[2];
async function stImg(k){if(k==='cons')return{C:[0,'',.5,.5],im:await img(MED('cons_d1.jpg')).catch(()=>null)};const C=COVERS[k]||COVERS.beach;return{C,im:await img(MED(C[0])).catch(()=>null)}}
async function stLogos(){const L=['logo_pal_white.png','logo_pal_green.png','logo_ma_white.png','logo_ma_green.png'];const r=await Promise.all(L.map(k=>img(MED(k)).catch(()=>null)));return{lw:r[0],lg:r[1],maw:r[2],mag:r[3]}}
/* شارة بخلفية */
function pill(g,t,x,y,f,bg,fg,align,bd){const w=M(g,t,f)+60,h=parseInt(f.match(/(\d+)px/)[1],10)*1.9;let x0=align==='center'?x-w/2:align==='left'?x:x-w;rr(g,x0,y-h/2,w,h,h/2);g.fillStyle=bg;g.fill();if(bd){g.strokeStyle=bd;g.lineWidth=2;g.stroke()}T(g,t,x0+w/2,y+h*.18,f,fg,'center');return w}
/* المساحة الكبيرة: رقم + م² */
function bigArea(g,d,x,y,size,col,ucol,align){const f='900 '+size+'px '+AR,uf='800 '+Math.round(size*.32)+'px '+AR,nw=M(g,d.area,f,'ltr'),uw=M(g,'م²',uf),gap=size*.08,tw=nw+gap+uw;
 let xr=align==='center'?x+tw/2:align==='left'?x+tw:x;T(g,d.area,xr,y,f,col,'right','ltr');T(g,'م²',xr-nw-gap,y-size*.42,uf,ucol,'right');return tw}
/* فوتر التواصل */
function stFoot(g,d,y,dark,A){const ct=contactTxt(d),col=dark?'#fff':DEEP,sub=dark?'rgba(255,255,255,.75)':MUT;
 const qs=AD.qr?170:0;let qx=0;if(qs){const ok=drawQR(g,d,70,y-qs*.92,qs);if(ok)qx=qs+40}
 if(ct){const cf='900 76px '+AR,cw=M(g,ct,cf,'ltr');const xr=SW-70;T(g,'للحجز والتفاصيل',xr,y-92,'700 32px '+AR,GOLD2,'right');shadow(g,dark,14);T(g,ct,xr,y,cf,col,'right','ltr');shadow(g,0);phoneIcon(g,xr-cw-44,y-28,52,GOLD2);
  if(d.R.ph&&d.R.nm)T(g,d.R.nm,xr,y+50,'600 30px '+AR,sub,'right')}
 else{T(g,'ابعتلنا رسالة دلوقتي',SW-70,y-40,'800 52px '+AR,col,'right');T(g,'وهنبعتلك المسقط والسعر وأنظمة السداد',SW-70,y+14,'600 30px '+AR,sub,'right')}
 const ml=dark?A.maw:A.mag;if(ml&&!qx){const h=70,w=h*ml.naturalWidth/ml.naturalHeight;g.drawImage(ml,70,y-h+10,w,h)}}
/* بلوك السداد الكبير */
function stPay(g,d,xr,y,col,sc){const P=d.pay;if(P.none){T(g,'تشطيب Ultra Super Lux',xr,y,'800 54px '+AR,col,'right');return 0}return payBlock(g,d,xr,y,col,sc,GOLD2)}
/* خطوط زخرفية */
function goldRule(g,x,y,w){const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'rgba(221,187,98,0)');gr.addColorStop(.5,'rgba(221,187,98,1)');gr.addColorStop(1,'rgba(221,187,98,0)');g.fillStyle=gr;g.fillRect(x,y,w,2)}
function grain(g,a){try{const n=document.createElement('canvas');n.width=n.height=160;const x=n.getContext('2d'),id=x.createImageData(160,160);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}x.putImageData(id,0,0);g.save();g.globalAlpha=a||.05;g.globalCompositeOperation='overlay';g.fillStyle=g.createPattern(n,'repeat');g.fillRect(0,0,SW,SHH);g.restore()}catch(e){}}
function topBar(g,A,dark){const lg=dark?A.lw:A.lg;if(lg){const h=104,w=h*lg.naturalWidth/lg.naturalHeight;g.drawImage(lg,(SW-w)/2,96,w,h)}T(g,'NEW ALAMEIN  ·  KM 110',SW/2,250,'600 26px '+CIN,dark?'rgba(255,255,255,.8)':MUT,'center','ltr','6px')}
function specs(d){return[['الدور',d.fln===0?'الأرضي':String(d.fln)],['العمارة',d.bld],['النموذج',d.model],d.view?['الفيو',d.view]:['التشطيب','ألترا لوكس']]}

/* ---------- s1 سينما ---------- */
async function s1(g,d){const [S,A]=await Promise.all([stImg(stCov('s1')),stLogos()]);g.fillStyle=DEEP;g.fillRect(0,0,SW,SHH);
 if(S.im)cover(g,S.im,0,0,SW,1260,S.C[2],S.C[3]);
 vgrad(g,0,0,SW,420,[[0,'rgba(5,36,30,.85)'],[1,'rgba(5,36,30,0)']]);vgrad(g,0,620,SW,1300,[[0,'rgba(12,44,37,0)'],[.6,'rgba(12,44,37,.85)'],[1,DEEP]]);
 topBar(g,A,true);
 /* العنوان */
 let y=1010;pill(g,'●  متاحة دلوقتي',SW-70,y-120,'700 34px '+AR,'rgba(201,162,74,.95)','#fff','right');
 shadow(g,1,24);T(g,d.kind,SW-70,y,fit(g,d.kind,SW-140,104,'900 #px '+AR),'#fff','right');shadow(g,0);
 const aw=bigArea(g,d,SW-70,y+250,230,'#fff',GOLD2,'right');
 if(d.ex)pill(g,'+ '+d.ex[0]+' '+d.ex[1]+' م²',SW-70-aw-40,y+165,'800 38px '+AR,'rgba(255,255,255,.14)','#fff','right','rgba(233,207,142,.8)');
 /* المواصفات */
 y=1350;const sp=specs(d),cw=(SW-140-36)/4;sp.forEach((s,i)=>{const x=SW-70-i*(cw+12)-cw;rr(g,x,y,cw,150,22);g.fillStyle='rgba(255,255,255,.07)';g.fill();g.strokeStyle='rgba(233,207,142,.35)';g.lineWidth=1.5;g.stroke();
  T(g,s[0],x+cw/2,y+48,'600 26px '+AR,'rgba(255,255,255,.7)','center');T(g,s[1],x+cw/2,y+112,fit(g,s[1],cw-24,46,'800 #px '+AR),'#fff','center')});
 /* السداد */
 y=1600;goldRule(g,70,y-70,SW-140);const pw=stPay(g,d,SW-70,y+20,'#fff',1.15);
 if(AD.price){T(g,'السعر',70,y-24,'600 28px '+AR,'rgba(255,255,255,.7)','left');T(g,d.gross+' ج',70,y+36,'900 54px '+AR,GOLD2,'left','ltr')}
 else if(d.pay.amt){T(g,'المقدم',70,y-24,'600 28px '+AR,'rgba(255,255,255,.7)','left');T(g,d.pay.amt+' ج',70,y+36,'900 50px '+AR,GOLD2,'left','ltr')}
 goldRule(g,70,y+90,SW-140);stFoot(g,d,1835,true,A);grain(g,.045)}

/* ---------- s2 المسقط البطل ---------- */
async function s2(g,d){const [S,A,P]=await Promise.all([stImg(stCov('s2')),stLogos(),planImg(d.u)]);g.fillStyle=CREAM;g.fillRect(0,0,SW,SHH);
 /* ورق شبكة خفيف */
 g.save();g.strokeStyle='rgba(31,92,79,.06)';g.lineWidth=1;for(let x=0;x<SW;x+=40){g.beginPath();g.moveTo(x,560);g.lineTo(x,SHH);g.stroke()}for(let y=560;y<SHH;y+=40){g.beginPath();g.moveTo(0,y);g.lineTo(SW,y);g.stroke()}g.restore();
 g.save();g.beginPath();g.moveTo(0,0);g.lineTo(SW,0);g.lineTo(SW,600);g.quadraticCurveTo(SW/2,690,0,600);g.closePath();g.clip();if(S.im)cover(g,S.im,0,0,SW,700,S.C[2],S.C[3]);vgrad(g,0,0,SW,700,[[0,'rgba(5,36,30,.85)'],[.5,'rgba(5,36,30,.45)'],[1,'rgba(5,36,30,.9)']]);g.restore();
 topBar(g,A,true);shadow(g,1,20);T(g,d.kind,SW/2,410,fit(g,d.kind,SW-140,92,'900 #px '+AR),'#fff','center');shadow(g,0);
 T(g,'Palmeira Residence  ·  UNIT '+d.code,SW/2,480,'500 30px '+SER,GOLD2,'center','ltr','2px');
 /* كارت المسقط */
 const cx=60,cy=640,cwd=SW-120,ch=820;g.save();shadow(g,1,50,'rgba(12,44,37,.25)');rr(g,cx,cy,cwd,ch,36);g.fillStyle='#fff';g.fill();shadow(g,0);g.restore();
 g.save();rr(g,cx,cy,cwd,ch,36);g.clip();if(!drawPlan(g,P,cx+40,cy+40,cwd-80,ch-150))await noPlan(g,cx+40,cy+40,cwd-80,ch-150,20);g.restore();
 /* شريط المساحة */
 const ay=cy+ch-56;T(g,'إجمالي المساحة',cx+cwd-40,ay,'700 30px '+AR,MUT,'right');bigArea(g,d,cx+40,ay+14,96,BR,GOLD,'left');
 if(d.ex)T(g,'+ '+d.ex[0]+' '+d.ex[1]+' م²',cx+cwd-40,ay-46,'800 32px '+AR,GOLD,'right');
 /* المواصفات */
 const sy=1540,sp=specs(d),cw=(SW-120)/4;sp.forEach((s,i)=>{const x=SW-60-(i+1)*cw;if(i)g.fillStyle=LINE,g.fillRect(x+cw,sy-40,2,90);
  T(g,s[1],x+cw/2,sy,fit(g,s[1],cw-20,54,'900 #px '+AR),BR,'center');T(g,s[0],x+cw/2,sy+44,'600 24px '+AR,MUT,'center')});
 /* شريط السداد */
 const py=1640;rr(g,40,py,SW-80,240,34);g.fillStyle=DEEP;g.fill();stPay(g,d,SW-90,py+150,'#fff',1);
 const ct=contactTxt(d);if(ct){T(g,'للتفاصيل',90,py+90,'700 28px '+AR,GOLD2,'left');T(g,ct,90,py+160,'900 58px '+AR,'#fff','left','ltr')}else if(AD.price){T(g,'السعر',90,py+90,'700 28px '+AR,GOLD2,'left');T(g,d.gross+' ج',90,py+160,'900 52px '+AR,'#fff','left','ltr')}
 else T(g,'اسأل على المتاح',90,py+150,'800 40px '+AR,'#fff','left');
 if(AD.qr)drawQR(g,d,SW/2-70,py+28,140)}

/* ---------- s3 كولاج لايف ستايل ---------- */
async function s3(g,d){const k=stCov('s3'),[S,A,I1,I2]=await Promise.all([stImg(k),stLogos(),img(MED('in_living.jpg')).catch(()=>null),img(MED(k==='beach'?'pool_wide.jpg':'c_beach.jpg')).catch(()=>null)]);
 const bg=g.createLinearGradient(0,0,0,SHH);bg.addColorStop(0,'#0F4A40');bg.addColorStop(1,NIGHT);g.fillStyle=bg;g.fillRect(0,0,SW,SHH);
 g.save();g.globalAlpha=.06;g.strokeStyle=GOLD2;g.lineWidth=2;for(let i=-SHH;i<SW;i+=70){g.beginPath();g.moveTo(i,0);g.lineTo(i+SHH,SHH);g.stroke()}g.restore();
 topBar(g,A,true);
 const pol=(im,C,x,y,w,h,rot,cap)=>{g.save();g.translate(x+w/2,y+h/2);g.rotate(rot*Math.PI/180);shadow(g,1,40,'rgba(0,0,0,.5)');g.fillStyle='#fdfbf6';g.fillRect(-w/2-18,-h/2-18,w+36,h+(cap?96:36));shadow(g,0);if(im)cover(g,im,-w/2,-h/2,w,h,C?C[2]:.5,C?C[3]:.5);if(cap)T(g,cap,0,h/2+60,'700 34px '+AR,DEEP,'center');g.restore()};
 pol(I2,null,80,320,500,370,-6,'');pol(I1,null,500,450,480,380,5,'جوه وحدتك');pol(S.im,S.C,330,940,640,370,3,S.C[1]||'');
 /* الكارت */
 const y=1450;rr(g,50,y,SW-100,440,40);g.fillStyle=CREAM;g.fill();
 T(g,'حياة كاملة… في وحدة واحدة',SW-100,y+72,'700 34px '+AR,GOLD,'right');
 T(g,d.kind,SW-100,y+170,fit(g,d.kind,SW-200,78,'900 #px '+AR),DEEP,'right');
 const aw=bigArea(g,d,SW-100,y+300,120,BR,GOLD,'right');T(g,[d.ex?d.ex[0]+' '+d.ex[1]+' م²':null,d.fl,'عمارة '+d.bld].filter(Boolean).join('  ·  '),SW-100-aw-30,y+290,fit(g,[d.ex?d.ex[0]+' '+d.ex[1]+' م²':null,d.fl,'عمارة '+d.bld].filter(Boolean).join('  ·  '),SW-300-aw,30,'700 #px '+AR),MUT,'right');
 g.fillStyle=LINE;g.fillRect(100,y+340,SW-200,2);
 if(!d.pay.none){const t=d.pay.dp+' مقدم  ·  '+(d.pay.up?'تقسيط لحد ':'تقسيط ')+d.pay.y+' سنين';T(g,t,SW-100,y+400,fit(g,t,SW-200,46,'900 #px '+AR),BR,'right')}
 const ct=contactTxt(d);if(ct){T(g,ct,100,y+400,'900 46px '+AR,DEEP,'left','ltr');phoneIcon(g,100+M(g,ct,'900 46px '+AR,'ltr')+34,y+386,38,GOLD)}
 if(AD.qr)drawQR(g,d,SW-70-150,170,150);grain(g,.04)}

/* ---------- s4 بالأرقام ---------- */
async function s4(g,d){const [S,A]=await Promise.all([stImg(stCov('s4')),stLogos()]);g.fillStyle=NIGHT;g.fillRect(0,0,SW,SHH);
 if(S.im){g.save();g.globalAlpha=.22;cover(g,S.im,0,0,SW,SHH,S.C[2],S.C[3]);g.restore()}vgrad(g,0,0,SW,SHH,[[0,'rgba(5,36,30,.7)'],[.5,'rgba(5,36,30,.85)'],[1,'rgba(5,36,30,.97)']]);
 topBar(g,A,true);T(g,d.kind,SW/2,380,fit(g,d.kind,SW-140,84,'900 #px '+AR),'#fff','center');goldRule(g,140,420,SW-280);if(AD.price)T(g,'السعر '+d.gross+' جنيه',SW/2,486,'800 42px '+AR,GOLD2,'center');
 const rows=[[d.area,'م²','المساحة',d.ex?'+ '+d.ex[0]+' '+d.ex[1]+' م²':''],[d.fln===0?'G':String(d.fln),'','الدور',d.view?'فيو '+d.view:'عمارة '+d.bld]];
 if(!d.pay.none){rows.push([d.pay.dp,'','مقدم',d.pay.amt?d.pay.amt+' جنيه':'']);rows.push([d.pay.y,'سنين',d.pay.up?'تقسيط لحد':'تقسيط',''])}else rows.push(['3','سنين','استلام','تشطيب ألترا سوبر لوكس']);
 let y=AD.price?700:660;const step=rows.length>3?280:330;rows.forEach((r,i)=>{const f='900 210px '+CIN;const nf=/[\d.%G]/.test(r[0])?f:'900 170px '+AR;
  T(g,r[0],70,y,nf,i%2?GOLD2:'#fff','left','ltr');const nw=M(g,r[0],nf,'ltr');if(r[1])T(g,r[1],70+nw+22,y-22,'800 54px '+AR,GOLD2,'left');
  T(g,r[2],SW-70,y-90,'800 50px '+AR,'#fff','right');if(r[3])T(g,r[3],SW-70,y-34,fit(g,r[3],460,30,'600 #px '+AR),'rgba(255,255,255,.65)','right');
  g.fillStyle='rgba(233,207,142,.25)';g.fillRect(70,y+50,SW-140,1.5);y+=step});

 stFoot(g,d,1840,true,A);grain(g,.05)}

/* ---------- s5 بيتك بيتبني ---------- */
async function s5(g,d){const ck=stCov('s5'),hs=[...d.code].reduce((a,c)=>a+c.charCodeAt(0),0),[S,A]=await Promise.all([ck==='cons'?img(MED('cons_d'+(1+hs%8)+'.jpg')).then(im=>({C:[0,'',.5,.5],im})).catch(()=>({C:[0,'',.5,.5],im:null})):stImg(ck),stLogos()]);g.fillStyle=DEEP;g.fillRect(0,0,SW,SHH);
 if(S.im)cover(g,S.im,0,0,SW,1150,S.C[2],S.C[3]);vgrad(g,0,0,SW,380,[[0,'rgba(5,36,30,.85)'],[1,'rgba(5,36,30,0)']]);vgrad(g,0,700,SW,1150,[[0,'rgba(12,44,37,0)'],[1,DEEP]]);
 topBar(g,A,true);pill(g,'●  LIVE · تصوير الموقع · ديسمبر 2026',SW/2,330,'700 30px '+AR,'rgba(190,35,35,.92)','#fff','center');
 shadow(g,1,24);T(g,'بيتك بيتبني',SW-70,960,'900 120px '+AR,'#fff','right');T(g,'قدام عينك',SW-70,1090,'900 120px '+AR,GOLD2,'right');shadow(g,0);
 const y=1180;rr(g,50,y,SW-100,500,40);g.fillStyle='rgba(255,255,255,.06)';g.fill();g.strokeStyle='rgba(233,207,142,.45)';g.lineWidth=2;g.stroke();
 T(g,'الوحدة المتاحة',SW-100,y+70,'700 30px '+AR,GOLD2,'right');T(g,d.kind,SW-100,y+150,fit(g,d.kind,SW-200,70,'900 #px '+AR),'#fff','right');
 const aw=bigArea(g,d,SW-100,y+290,130,'#fff',GOLD2,'right');T(g,[d.ex?d.ex[0]+' '+d.ex[1]+' م²':null,d.fl,'عمارة '+d.bld].filter(Boolean).join('  ·  '),SW-100-aw-30,y+280,fit(g,[d.ex?d.ex[0]+' '+d.ex[1]+' م²':null,d.fl,'عمارة '+d.bld].filter(Boolean).join('  ·  '),SW-320-aw,30,'700 #px '+AR),'rgba(255,255,255,.75)','right');
 goldRule(g,100,y+330,SW-200);stPay(g,d,SW-100,y+440,'#fff',.95);
 if(AD.price){T(g,'السعر',100,y+392,'600 26px '+AR,'rgba(255,255,255,.7)','left');T(g,d.gross+' ج',100,y+446,'900 46px '+AR,GOLD2,'left','ltr')}
 stFoot(g,d,1840,true,A);grain(g,.045)}

const SDRAW={s1,s2,s3,s4,s5};
async function drawStoryN(cv,I,view,t){if(!SDRAW[t])t=AD.st||'s1';if(!SDRAW[t])t='s1';const g=cv.getContext('2d');cv.width=SW;cv.height=SHH;await fonts();g.save();await SDRAW[t](g,D(I,view));g.restore()}

async function draw(cv,I,view,t){return AD.size==='story'?drawStoryN(cv,I,view,/^s\d/.test(t||'')?t:AD.st):drawPost(cv,I,view,/^t\d/.test(t||'')?t:AD.t)}
const TL=()=>AD.size==='story'?STPL:TPL,curT=()=>AD.size==='story'?AD.st:AD.t;

/* ---------- 🎬 فيديو ستوري/ريلز 15 ثانية للوحدة (بيتسجل جوه المتصفح نفسه) ---------- */
const ease=x=>x<0?0:x>1?1:1-Math.pow(1-x,3),win=(t,a,b)=>ease((t-a)/(b-a)),pop=x=>{x=Math.max(0,Math.min(1,x));const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function reelMime(){const L=['video/mp4;codecs=avc1.42E01E','video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];try{for(const m of L)if(window.MediaRecorder&&MediaRecorder.isTypeSupported(m))return m}catch(e){}return ''}
async function reel(I,view,onTick){await fonts();const d=D(I,view),u=d.u,P=d.pay,VW=1080,VH=1920,DUR=18;
 /* ريلز 2.0: 6 مشاهد – هوك، المسقط بيترسم، جوه الوحدة، الإنشاءات/الخدمات، السداد، كارت النهاية */
 const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
 const AMEN={beach:'بحيرة رملية 9,000 م²',aqua:'أكوا بارك وألعاب مائية',club:'نادي خاص 6 فدان للملاك',gym:'جيم مجهز على أعلى مستوى',night:'سهرات هادية في العلمين',aerial:'86% لاند سكيب وخدمات',gateroad:'بوابات وأمن 24 ساعة',gate:'كمبوند متكامل بأمن 24 ساعة',pool:'7 حمامات سباحة'};
 const k1=Math.random()<.5?stCov(AD.st):shuf(['beach','aqua','aerial','pool'])[0],k3=shuf(['aqua','club','gym','night','gateroad','pool'].filter(k=>k!==k1))[0],useCons=Math.random()<.6,cons='cons_d'+(1+Math.floor(Math.random()*8))+'.jpg';
 const L=async k=>{const C=COVERS[k]||COVERS.beach;return{C,im:await img(MED(C[0])).catch(()=>null)}};
 const [S1,S3,cimg,lw,PL,...INS]=await Promise.all([L(k1),L(k3),useCons?img(MED(cons)).catch(()=>null):null,img(MED('logo_pal_white.png')).catch(()=>null),planImg(u)].concat(INTERIORS.map(x=>img(MED(x[0])).catch(()=>null))));
 const end=document.createElement('canvas');await drawStoryN(end,I,view,AD.st);
 const cv=document.createElement('canvas');cv.width=VW;cv.height=VH;cv.style.cssText='position:fixed;left:-99999px;top:0;width:10px;height:18px';document.body.appendChild(cv);const g=cv.getContext('2d');
 const kb=(im,C,t,z0,z1,px,py)=>{if(!im)return;t=Math.max(0,Math.min(1,t));const z=z0+(z1-z0)*t,w=VW*z,h=VH*z;cover(g,im,(VW-w)/2+px*VW*(t-.5),(VH-h)/2+py*VH*(t-.5),w,h,C?C[2]:.5,C?C[3]:.5)};
 const sh=on=>{g.shadowColor=on?'rgba(0,0,0,.55)':'transparent';g.shadowBlur=on?24:0;g.shadowOffsetY=on?4:0};
 const al=(a,f)=>{if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);f();g.restore()};
 const rise=(a,f,dy)=>al(a,()=>{g.translate(0,(dy||60)*(1-a));f()});
 const SC=[0,3.2,6.4,9.2,12,15,DUR];
 /* شرايط التقدم زي الستوري */
 const bars=t=>{const n=SC.length-1,gap=10,bw=(VW-80-gap*(n-1))/n;for(let i=0;i<n;i++){const x=VW-40-(i+1)*bw-i*gap,k=Math.max(0,Math.min(1,(t-SC[i])/(SC[i+1]-SC[i])));const lt=t>=SC[1]&&t<SC[2];rr(g,x,40,bw,7,4);g.fillStyle=lt?'rgba(12,44,37,.18)':'rgba(255,255,255,.3)';g.fill();if(k>0){rr(g,x+bw*(1-k),40,bw*k,7,4);g.fillStyle=lt?DEEP:'#fff';g.fill()}}};
 const logoTop=a=>al(a,()=>{if(lw){const h=86,w=h*lw.naturalWidth/lw.naturalHeight;g.drawImage(lw,(VW-w)/2,92,w,h)}});
 /* انتقال: ومضة ضوء دهبي */
 const leak=(t,at)=>{const k=1-Math.abs(t-at)/.35;if(k<=0)return;g.save();g.globalAlpha=k*.55;const gr=g.createRadialGradient(VW*.7,VH*.3,0,VW*.7,VH*.3,VW*1.1);gr.addColorStop(0,'rgba(255,226,160,1)');gr.addColorStop(1,'rgba(255,226,160,0)');g.fillStyle=gr;g.fillRect(0,0,VW,VH);g.restore()};
 const chip=(t,x,y,a,f,dk)=>al(a,()=>{f=f||'700 40px '+AR;const w=M(g,t,f)+64;g.translate(0,30*(1-a));rr(g,x-w/2,y-46,w,74,37);g.fillStyle=dk?DEEP:'rgba(255,255,255,.14)';g.fill();g.strokeStyle='rgba(233,207,142,.8)';g.lineWidth=2;g.stroke();T(g,t,x,y+4,f,'#fff','center')});
 function frame(t){g.save();g.clearRect(0,0,VW,VH);g.fillStyle=DEEP;g.fillRect(0,0,VW,VH);
  if(t<SC[1]){/* 1) هوك */const k=t/SC[1];kb(S1.im,S1.C,k,1.22,1.05,.06,-.03);vgrad(g,0,0,VW,VH,[[0,'rgba(5,30,25,.55)'],[.4,'rgba(5,30,25,.05)'],[.62,'rgba(5,30,25,.5)'],[1,'rgba(5,30,25,.95)']]);logoTop(win(t,.1,.6));
   rise(win(t,.3,.8),()=>{sh(1);T(g,'متاحة دلوقتي 🔥',VW/2,1130,'800 60px '+AR,GOLD2,'center');sh(0)});
   rise(win(t,.6,1.1),()=>{sh(1);T(g,d.kind,VW/2,1270,fit(g,d.kind,VW-120,104,'900 #px '+AR),'#fff','center');sh(0)});
   const kk=win(t,1.1,2.3),ar=+String(d.area).replace(/,/g,'')||0,shown=kk>=.999?d.area:fA(Math.round(ar*kk));
   al(win(t,1,1.3),()=>{sh(1);const f='900 250px '+AR,nw=M(g,d.area,f,'ltr');T(g,shown,VW/2+nw/2-20,1560,f,'#fff','right','ltr');T(g,'م²',VW/2-nw/2-30,1470,'800 76px '+AR,GOLD2,'right');sh(0)});
   if(d.ex)chip('+ '+d.ex[0]+' '+d.ex[1]+' م²',VW/2,1690,win(t,2.2,2.6))}
  else if(t<SC[2]){/* 2) المسقط بيترسم */const tt=t-SC[1],dd=SC[2]-SC[1];g.fillStyle=CREAM;g.fillRect(0,0,VW,VH);
   g.save();g.strokeStyle='rgba(31,92,79,.07)';g.lineWidth=1;for(let x=0;x<VW;x+=40){g.beginPath();g.moveTo(x,0);g.lineTo(x,VH);g.stroke()}for(let y=0;y<VH;y+=40){g.beginPath();g.moveTo(0,y);g.lineTo(VW,y);g.stroke()}g.restore();
   rise(win(tt,0,.4),()=>{T(g,'المسقط',VW/2,300,'900 84px '+AR,DEEP,'center');T(g,'كل متر محسوب',VW/2,370,'700 40px '+AR,GOLD,'center')});
   const bx=70,by=470,bw=VW-140,bh=920;g.save();shadow(g,1,50,'rgba(12,44,37,.22)');rr(g,bx,by,bw,bh,36);g.fillStyle='#fff';g.fill();shadow(g,0);rr(g,bx,by,bw,bh,36);g.clip();
   const wp=win(tt,.3,1.9);g.beginPath();g.rect(bx+bw*(1-wp),by,bw*wp+2,bh);g.clip();g.scale(1,1);const z=1.06-.06*Math.min(1,tt/dd);g.translate(VW/2,by+bh/2);g.scale(z,z);g.translate(-VW/2,-(by+bh/2));
   if(!drawPlan(g,PL,bx+40,by+40,bw-80,bh-80)){g.fillStyle=BR;g.globalAlpha=.08;g.fillRect(bx,by,bw,bh);g.globalAlpha=1;T(g,'المسقط التفصيلي عند مسؤول المبيعات',VW/2,by+bh/2,'700 40px '+AR,BR,'center')}g.restore();
   if(wp<1){g.fillStyle=GOLD;g.fillRect(bx+bw*(1-wp)-3,by+20,6,bh-40)}
   const sp=specs(d);sp.forEach((s,i)=>chip(s[0]+': '+s[1],i%2?VW/2-230:VW/2+230,1500+Math.floor(i/2)*110,win(tt,1.6+i*.2,2+i*.2),'700 36px '+AR,1));T(g,'إجمالي '+d.area+' م²'+(d.ex?' + '+d.ex[0]+' '+d.ex[1]+' م²':''),VW/2,1760,'800 46px '+AR,BR,'center');
  }
  else if(t<SC[3]){/* 3) جوه الوحدة: 3 لقطات بتتزحلق */const tt=t-SC[2],dd=SC[3]-SC[2],n=3,ph=VH/n;
   for(let i=0;i<n;i++){const im=INS[i]||INS[0],k=win(tt,i*.25,.6+i*.25),y=i*ph,x=(i%2?-1:1)*VW*(1-k);g.save();g.beginPath();g.rect(x,y,VW,ph-6);g.clip();if(im){const z=1.12-.1*(tt/dd);const w=VW*z,h=ph*z;cover(g,im,x+(VW-w)/2,y+(ph-h)/2,w,h,.5,.5)}g.restore()}
   vgrad(g,0,VH*.62,VW,VH,[[0,'rgba(5,30,25,0)'],[1,'rgba(5,30,25,.9)']]);
   rise(win(tt,1.2,1.7),()=>{sh(1);T(g,'جوه وحدتك',VW/2,VH-250,'900 110px '+AR,'#fff','center');T(g,'تشطيب Ultra Super Lux',VW/2,VH-160,'700 46px '+AR,GOLD2,'center');sh(0)})}
  else if(t<SC[4]){/* 4) الإنشاءات أو الخدمات */const tt=t-SC[3],dd=SC[4]-SC[3],im=useCons?cimg:S3.im,C=useCons?null:S3.C;kb(im,C,tt/dd,1.04,1.2,-.05,.02);
   vgrad(g,0,0,VW,VH,[[0,'rgba(5,30,25,.6)'],[.35,'rgba(5,30,25,.05)'],[.6,'rgba(5,30,25,.2)'],[1,'rgba(5,30,25,.92)']]);logoTop(1);
   if(useCons){al(win(tt,.1,.4),()=>{const f='700 34px '+AR,tx='●  LIVE · تصوير الموقع · ديسمبر 2026',w=M(g,tx,f)+56;rr(g,(VW-w)/2,240,w,66,33);g.fillStyle='rgba(190,35,35,.92)';g.fill();T(g,tx,VW/2,284,f,'#fff','center')});
    rise(win(tt,.4,.9),()=>{sh(1);T(g,'بيتك بيتبني',VW/2,1480,'900 120px '+AR,'#fff','center');sh(0)});rise(win(tt,.8,1.3),()=>{sh(1);T(g,'قدام عينك',VW/2,1620,'900 120px '+AR,GOLD2,'center');sh(0)})}
   else{const cap=AMEN[k3]||S3.C[1];rise(win(tt,.3,.8),()=>{sh(1);T(g,'وفي بالميرا',VW/2,1430,'700 54px '+AR,GOLD2,'center');sh(0)});rise(win(tt,.6,1.2),()=>{sh(1);T(g,cap,VW/2,1570,fit(g,cap,VW-120,92,'900 #px '+AR),'#fff','center');sh(0)})}}
  else if(t<SC[5]){/* 5) السداد */const tt=t-SC[4];const bg=g.createLinearGradient(0,0,0,VH);bg.addColorStop(0,'#0F4A40');bg.addColorStop(1,NIGHT);g.fillStyle=bg;g.fillRect(0,0,VW,VH);
   g.save();g.globalAlpha=.07;g.strokeStyle=GOLD2;g.lineWidth=2;for(let i=-VH;i<VW;i+=60){g.beginPath();g.moveTo(i+tt*50,0);g.lineTo(i+VH+tt*50,VH);g.stroke()}g.restore();
   rise(win(tt,0,.4),()=>T(g,P.none?'متاحة للحجز':'ادفع براحتك',VW/2,420,'900 70px '+AR,GOLD2,'center'));
   const big=(lab,val,y,t0,unit)=>{if(tt<t0)return;const k=pop((tt-t0)/.45);g.save();g.translate(VW/2,y);g.scale(k,k);T(g,lab,0,-180,'700 54px '+AR,'#fff','center');const f='900 250px '+CIN,nw=M(g,val,f,'ltr');T(g,val,unit?nw/2-0:0,40,f,'#fff',unit?'right':'center','ltr');if(unit)T(g,unit,-nw/2-30,10,'800 66px '+AR,GOLD2,'right');g.restore()};
   if(P.none){big('استلام','3',820,.3,'سنين');big('التشطيب','LUX',1380,.8,'')}else{big('مقدم',P.dp,820,.3,'');big(P.up?'تقسيط لحد':'تقسيط على',P.y,1380,.8,'سنين')}
   if(AD.price)rise(win(tt,1.4,1.8),()=>T(g,'السعر '+d.gross+' جنيه',VW/2,1700,'800 52px '+AR,GOLD2,'center'));
   else if(!P.none&&P.amt)rise(win(tt,1.4,1.8),()=>T(g,'المقدم '+P.amt+' جنيه',VW/2,1700,'700 46px '+AR,'rgba(255,255,255,.85)','center'))}
  else{/* 6) كارت النهاية */const k=win(t,SC[5],SC[5]+.5),z=1.08-.08*win(t,SC[5],DUR);g.save();g.globalAlpha=k;const w=VW*z,h=VH*z;g.drawImage(end,(VW-w)/2,(VH-h)/2,w,h);g.restore();
   const pk=(Math.sin((t-SC[5])*5)+1)/2;if(t>SC[5]+.8)al(.25+.35*pk,()=>{g.strokeStyle=GOLD2;g.lineWidth=6;rr(g,24,24,VW-48,VH-48,40);g.stroke()})}
  for(let i=1;i<SC.length-1;i++)leak(t,SC[i]);
  bars(t);g.restore()}
 const mime=reelMime();if(!mime||!cv.captureStream){cv.remove();throw new Error('nosupport')}
 const st=cv.captureStream(30),rec=new MediaRecorder(st,{mimeType:mime,videoBitsPerSecond:10e6}),parts=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)parts.push(e.data)};
 const done=new Promise(r=>rec.onstop=r);frame(0);rec.start(250);const t0=performance.now();
 await new Promise(res=>{const step=()=>{const t=(performance.now()-t0)/1000;if(t>=DUR){frame(DUR-.001);res();return}frame(t);if(onTick)onTick(t,DUR);requestAnimationFrame(step)};requestAnimationFrame(step)});
 await new Promise(r=>setTimeout(r,120));rec.stop();await done;st.getTracks().forEach(x=>x.stop());cv.remove();
 return{blob:new Blob(parts,{type:mime.split(';')[0]}),ext:/mp4/.test(mime)?'mp4':'webm',info:{k1,k3:useCons?cons:k3}}}

window.unitReel=reel;

/* ---------- captions ---------- */
function caps(I,view){const d=D(I,view),u=d.u,P=d.pay,k=d.kind,a=d.area,exT=d.ex?' + '+d.ex[0]+' '+d.ex[1]+' م²':'',fl=d.fl,b=d.bld,ct=d.R.ph?(d.R.nm?d.R.nm+' – ':'')+d.R.ph:(typeof hotOn==='function'&&hotOn()?'16339':''),vw=d.view;
 const broker=[
  ['🏢 *Palmeira Residence – العلمين الجديدة*','📍 الكيلو 110 – سور بسور مع أكبر نادي في العلمين','','🔑 كود الوحدة: '+u.code,'🏠 '+k+' – '+a+' م²'+exT,'🏗️ عمارة '+b+' – '+fl,vw?'👁️ الفيو: '+vw:'','✨ التشطيب: Ultra Super Lux','',AD.price?'💰 سعر المتر: '+d.pm+' جنيه':null,AD.price?'💵 إجمالي السعر: '+d.gross+' جنيه':null,P.none?null:'💳 '+P.t,'','📞 للحجز والتفاصيل: '+ct],
  ['متاح دلوقتي 🔥 '+k+' '+a+' م²'+exT,'Palmeira Residence – العلمين الجديدة','','كود: '+u.code+' | عمارة '+b+' | '+fl,vw?'فيو: '+vw:'',AD.price?'السعر: '+d.gross+' جنيه ('+d.pm+' ج/م)':null,P.none?null:'السداد: '+P.t,'','للتفاصيل: '+ct]];
 const fb=[
  ['✨ مساحتك… وأسلوب حياتك في قلب العلمين الجديدة ✨','',k+' بمساحة '+a+' م²'+exT+' في Palmeira Residence 🌴',(vw?'فيو '+vw+'، ':'')+'وتشطيب Ultra Super Lux، والوحدة في '+fl+' بعمارة '+b+'.','','🏖️ 2 دقيقة من الشاطئ الخاص لملاك المشروع','🌊 بحيرة رملية 9,000 م² و7 حمامات سباحة','🎾 نادي خاص 6 فدان لملاك بالميرا',AD.price?'💰 السعر: '+d.gross+' جنيه':null,P.none?null:'💳 '+P.t,'','📩 ابعتلنا رسالة أو كلمنا: '+ct,'','#بالميرا #Palmeira_Residence #العلمين_الجديدة #الساحل_الشمالي #شقق_للبيع'],
  ['بتدور على وحدة في العلمين الجديدة؟ 🌴',k+' '+a+' م²'+exT+' في Palmeira Residence – الكيلو 110.','',vw?'✔️ فيو '+vw:'','✔️ تشطيب Ultra Super Lux','✔️ 86% من مساحة المشروع لاند سكيب وخدمات','✔️ أكوا بارك ولاجون وحمامات سباحة ونادي خاص',AD.price?'✔️ السعر: '+d.gross+' جنيه':null,P.none?null:'✔️ '+P.t,'','احجز معاينتك دلوقتي 📞 '+ct,'#بالميرا #العلمين_الجديدة #Palmeira'],
  ['A WHOLE LIFE WITHIN REACH 🌴',k+' – '+a+' م²'+exT+' | Palmeira Residence, New Alamein',(vw?'فيو '+vw+' • ':'')+'Ultra Super Lux • '+fl,AD.price?'💰 '+d.gross+' جنيه':null,P.none?null:'💳 '+P.t,'','للتفاصيل والمعاينة: '+ct,'#Palmeira #NewAlamein #بالميرا']];
 const clean=a=>(a=a.filter(l=>l!==null&&!(typeof l==='string'&&/(: |📞 )$/.test(l)))).filter((l,i,arr)=>l!==''||(i>0&&arr[i-1]!=='')).join('\n').replace(/\n{3,}/g,'\n\n').trim();
 return{b:clean(broker[AD.bv%broker.length]),f:clean(fb[AD.fv%fb.length])}}

/* ---------- UI ---------- */
function css(){if(document.getElementById('pmCss'))return;const s=document.createElement('style');s.id='pmCss';s.textContent=`
#pmOv{position:fixed;inset:0;z-index:125;background:#f4f1ea;display:flex;flex-direction:column;font-family:'Cairo',Tahoma,sans-serif;color:#14302b}
#pmOv .pmFree{flex:none;text-align:center;padding:6px 12px;padding-top:calc(6px + env(safe-area-inset-top,0px));font-size:13px;font-weight:700;color:#5c430c;background:linear-gradient(90deg,#f3e2b3,#fff7df 50%,#f3e2b3);background-size:200% 100%;border-bottom:1px solid #e3cf98;animation:pmShine 6s linear infinite}
@keyframes pmShine{from{background-position:0 0}to{background-position:200% 0}}
@media (prefers-reduced-motion:reduce){#pmOv .pmFree{animation:none}}
#pmOv .pmTop{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top,0px));background:#0f5c52;color:#fff;font-weight:700}
#pmOv .pmTop button{border:0;border-radius:8px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer}
#pmOv .pmBody{flex:1;overflow:auto;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,1fr);gap:18px;padding:16px;max-width:1280px;width:100%;margin:0 auto;box-sizing:border-box}
#pmOv .pmPrev{display:flex;flex-direction:column;align-items:center;gap:10px;min-width:0}
#pmOv #pmCv.story{max-width:420px}
#pmOv #pmCv{width:100%;max-width:600px;height:auto;border-radius:6px;box-shadow:0 18px 40px -22px rgba(0,0,0,.5);background:#fff}
#pmOv .pmThumbs{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;width:100%;max-width:600px}
#pmOv .pmSoon{border:2px dashed #c9a24a;border-radius:8px;background:linear-gradient(160deg,#fffaf0,#f3ead6);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:6px 4px;gap:6px;color:#7a5a12;font-size:11.5px;font-weight:700;line-height:1.45}
#pmOv .pmSoon b{font-size:22px;line-height:1}
#pmOv .pmWa{background:linear-gradient(135deg,#f1fbf4,#e3f6ea);border:1px solid #b9e3c8}
#pmOv .pmWa p{margin:0 0 10px;font-size:13.5px;line-height:1.7;color:#14302b}
#pmOv .pmWaBtn{display:inline-flex;align-items:center;gap:9px;border:0;border-radius:99px;background:#25D366;color:#fff;font:inherit;font-weight:800;font-size:14.5px;padding:10px 18px;cursor:pointer;box-shadow:0 8px 18px -10px rgba(37,211,102,.9)}
#pmOv .pmWaBtn:hover{filter:brightness(1.05)}
#pmOv .pmWaBtn svg{width:22px;height:22px;fill:#fff;flex:none}
#pmOv .pmThumbs button{border:2px solid transparent;border-radius:8px;padding:0;background:#fff;cursor:pointer;overflow:hidden;display:flex;flex-direction:column;font:inherit;font-size:11.5px;color:#14302b}
#pmOv .pmThumbs button.on{border-color:#0f5c52;box-shadow:0 0 0 2px #d9bd80}
#pmOv .pmThumbs canvas{width:100%;height:auto;display:block;background:#e9e4d8}
#pmOv .pmThumbs span{padding:4px 2px;font-weight:700;text-align:center}
#pmOv .pmBusy{font-size:13px;color:#6a7a75;min-height:18px}
#pmOv .pmSide{display:flex;flex-direction:column;gap:12px;min-width:0}
#pmOv .pmCard{background:#fff;border:1px solid #e3dccb;border-radius:14px;padding:12px 14px}
#pmOv .pmCard h4{margin:0 0 8px;font-size:14.5px;color:#0f5c52}
#pmOv .pmChips{display:flex;flex-wrap:wrap;gap:6px}
#pmOv .pmChips button{border:1px solid #cdd8d5;background:#fff;border-radius:99px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer;color:#14302b}
#pmOv .pmChips button.on{background:#0f5c52;color:#fff;border-color:#0f5c52}
#pmOv .pmChips button:disabled{opacity:.45;cursor:not-allowed}
#pmOv .pmRow{display:flex;gap:8px;flex-wrap:wrap}
#pmOv .pmRow input{flex:1;min-width:140px;border:1px solid #d8d0bf;border-radius:10px;padding:9px 11px;font:inherit;font-size:14px}
#pmOv .pmBtns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#pmOv .pmBtns .btn{padding:9px 16px}
#pmOv textarea{width:100%;box-sizing:border-box;min-height:190px;border:1px solid #d8d0bf;border-radius:10px;padding:10px;font:inherit;font-size:13.5px;line-height:1.7;resize:vertical;background:#fffdf8;color:#14302b}
#pmOv .pmWarn{background:#fff4e5;border:1px solid #e9b44c;color:#7a4b00;border-radius:10px;padding:8px 12px;font-size:13px;font-weight:600}
#pmOv .pmNote{font-size:12px;color:#6a7a75;margin:6px 0 0}
@media (max-width:820px){#pmOv .pmBody{grid-template-columns:1fr}#pmOv #pmCv{max-width:100%}#pmOv .pmThumbs span{font-size:10.5px}}
@media print{#pmOv{display:none!important}}`;document.head.appendChild(s)}

function copyTxt(t,btn){const ok=()=>{const o=btn.textContent;btn.textContent='✓ اتنسخ';setTimeout(()=>btn.textContent=o,1600)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok).catch(()=>fb());else fb();
 function fb(){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}a.remove()}}

function open(I,view){css();let ov=document.getElementById('pmOv');if(ov)ov.remove();const u=I.u,R=rep();
 ov=document.createElement('div');ov.id='pmOv';ov.setAttribute('data-noi18n','');
 const chips=(key,opts,cur)=>'<div class="pmChips" data-k="'+key+'">'+opts.map(o=>'<button type="button" data-v="'+o[0]+'"'+(cur===o[0]?' class="on"':'')+(o[2]?' disabled title="'+esc(o[2])+'"':'')+'>'+esc(o[1])+'</button>').join('')+'</div>';
 const hasR=!!rAvail(u);
 ov.innerHTML='<div class="pmTop"><button type="button" id="pmX">↩ رجوع للبيمنت</button><span>🖼️ صورة إعلانية – '+esc(u.code)+'</span></div>'+
  '<div class="pmBody"><div class="pmPrev"><div class="pmThumbs" id="pmTh"></div>'+
   '<canvas id="pmCv" width="1080" height="1350"></canvas><div class="pmBusy" id="pmBusy">جاري التجهيز…</div>'+
   '<div class="pmBtns"><button class="btn" type="button" id="pmDl">⬇ تحميل الصورة</button><button class="btn gold" type="button" id="pmSh">📤 مشاركة</button><button class="btn" type="button" id="pmRl" style="background:#7a1f4b;color:#fff">🎬 فيديو ريلز 18 ث</button><button class="btn ghost" type="button" id="pmAll">⬇ تحميل الكل</button><button class="btn navy" type="button" id="pmBack">↩ رجوع للبيمنت</button></div></div>'+
  '<div class="pmSide">'+'<div class="pmCard pmWa"><h4>📸 محتاج صور أحسن أو صور تانية؟</h4><p>لو عندك صور أحسن للمشروع أو محتاج صور تانية تتضاف للتصميمات، ابعتها هنا على واتساب.</p><button type="button" class="pmWaBtn" id="pmWa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.98 1-3.63-.24-.37a9.8 9.8 0 0 1-1.5-5.2c0-5.42 4.41-9.83 9.84-9.83 2.63 0 5.1 1.03 6.95 2.88a9.77 9.77 0 0 1 2.88 6.95c0 5.42-4.41 9.83-9.84 9.83zm8.37-18.2A11.76 11.76 0 0 0 12.05.13C5.5.13.17 5.46.17 12c0 2.1.55 4.14 1.59 5.94L.07 24l6.2-1.63a11.8 11.8 0 0 0 5.78 1.47h.01c6.55 0 11.88-5.33 11.88-11.87 0-3.17-1.24-6.15-3.48-8.4z"/></svg>ابعت على واتساب</button></div>'+(u.st!=='Available'?'<div class="pmWarn">تنبيه: حالة الوحدة دي '+esc(u.st)+' – اتأكد إنها متاحة قبل ما تنشرها.</div>':'')+
   '<div class="pmCard"><h4>المقاس</h4>'+chips('size',[['post','بوست فيسبوك / جروب (4:5)'],['story','ستوري واتساب / إنستجرام (9:16)']],AD.size)+'</div>'+'<div class="pmCard"><h4>QR على الصورة</h4>'+chips('qr',[['0','من غير QR'],['1','مع QR للتواصل']],AD.qr?'1':'0')+'<p class="pmNote">لو كاتب رقمك تحت، الـQR بيفتح واتساب ليك برسالة فيها كود الوحدة. لو مش كاتبه: بيتصل بالخط الساخن لو مفعّله، وإلا الـ QR مش هيظهر.</p></div>'+'<div class="pmCard"><h4>صورة الخلفية للتصميم ده</h4><div id="pmCvBox"></div></div>'+
   '<div class="pmCard"><h4>المسقط</h4>'+chips('plan',[['plan','رسمة 2D (الأصلية)'],['open','3D',hasR?'':'مش متاح للنموذج ده']],AD.plan==='auto'?'plan':AD.plan)+'<p class="pmNote">بيظهر في «المسقط والتفاصيل» و«فاخر غامق» و«بلوبرينت»، وفي ستوري «المسقط البطل» والفيديو.</p></div>'+
   '<div class="pmCard"><h4>السعر والسداد على الصورة</h4>'+chips('pay',Object.keys(PAYS).map(k=>[k,PAYS[k][2]]),AD.pay)+'<div class="pmRow" id="pmCus" style="margin-top:10px;'+(AD.pay==='custom'?'':'display:none')+'"><label style="flex:1;font-size:13px">المقدم %<input type="number" id="pmCdp" min="0" max="100" step="0.5" value="'+AD.cdp+'" style="width:100%"></label><label style="flex:1;font-size:13px">عدد السنين<input type="number" id="pmCy" min="1" max="15" step="1" value="'+AD.cy+'" style="width:100%"></label></div>'+'<label style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13.5px"><input type="checkbox" id="pmPr"'+(AD.price?' checked':'')+'> إظهار سعر الوحدة</label>'+'<label style="display:flex;align-items:center;gap:8px;margin-top:6px;font-size:13.5px"><input type="checkbox" id="pmDa"'+(AD.dpAmt?' checked':'')+'> إظهار قيمة المقدم بالجنيه</label>'+'<p class="pmNote">ده للصورة والنصوص بس، ومش مربوط بالنظام اللي مختاره في البيمنت.</p></div>'+
   '<div class="pmCard"><h4>بياناتك على الصورة والنص</h4><div class="pmRow"><input type="tel" id="pmPh" placeholder="رقمك (اختياري) – مثال 01012345678" value="'+esc(R.ph)+'"><input type="text" id="pmNm" placeholder="اسمك" value="'+esc(R.nm)+'"></div><p class="pmNote">لو سبت الرقم فاضي الإعلان هيطلع من غير رقم تواصل.</p>'+(typeof hotBox==='function'?hotBox('pmPh'):'')+'</div>'+
   '<div class="pmCard"><h4>📣 نص لجروب البروكرز</h4><textarea id="pmTb" dir="rtl"></textarea><div class="pmBtns" style="margin-top:8px;justify-content:flex-start"><button class="btn" type="button" id="pmCb">نسخ</button><button class="btn ghost" type="button" id="pmNb">صيغة تانية</button></div></div>'+
   '<div class="pmCard"><h4>📘 نص لبوست فيسبوك</h4><textarea id="pmTf" dir="rtl"></textarea><div class="pmBtns" style="margin-top:8px;justify-content:flex-start"><button class="btn" type="button" id="pmCf">نسخ</button><button class="btn ghost" type="button" id="pmNf">صيغة تانية</button></div></div>'+
  '</div></div>';
 document.body.appendChild(ov);
 const $a=id=>ov.querySelector('#'+id),cv=$a('pmCv');let tok=0,ttok=0;
 const texts=()=>{const c=caps(I,view);$a('pmTb').value=c.b;$a('pmTf').value=c.f};
 const covChips=()=>{const o=Object.keys(COVERS).map(k=>[k,COVERS[k][1]]);if(AD.size==='story')o.unshift(['cons','🏗️ صور الإنشاءات']);$a('pmCvBox').innerHTML=chips('cv',o,AD.size==='story'?stCov(AD.st):covOf(AD.t))};
 const thHtml=()=>{const st=AD.size==='story';$a('pmTh').innerHTML=TL().map((t,i)=>'<button type="button" data-t="'+t[0]+'"'+(curT()===t[0]?' class="on"':'')+'><canvas width="216" height="'+(st?384:270)+'"></canvas><span>'+(st?'✨ ':'')+(i+1)+'. '+esc(t[1])+'</span></button>').join('')+(st?'':'<div class="pmSoon"><b>⏳</b>تصميمات جديدة<br>في التحديث الجاي</div>')};
 const redraw=()=>{const t=++tok;$a('pmBusy').textContent='جاري التجهيز…';draw(cv,I,view,AD.t).then(()=>{cv.classList.toggle('story',AD.size==='story');if(t===tok)$a('pmBusy').textContent=(AD.size==='story'?'ستوري ':'التصميم ')+(TL().findIndex(x=>x[0]===curT())+1)+' جاهز • '+(AD.size==='story'?'ستوري ‎1080×1920':'‎1080×1350')}).catch(e=>{if(t===tok)$a('pmBusy').textContent='حصلت مشكلة في تجهيز الصورة، جرّب تاني'})};
 const thumbs=async()=>{const t=++ttok,off=document.createElement('canvas');for(const b of ov.querySelectorAll('#pmTh button')){if(t!==ttok)return;try{if(AD.size==='story')await drawStoryN(off,I,view,b.dataset.t);else await drawPost(off,I,view,b.dataset.t);const c=b.querySelector('canvas'),x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(off,0,0,c.width,c.height)}catch(e){}}};
 const all=()=>{redraw();thumbs();texts()};
 $a('pmTh').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(AD.size==='story')AD.st=b.dataset.t;else AD.t=b.dataset.t;ov.querySelectorAll('#pmTh button').forEach(x=>x.classList.toggle('on',x===b));saveAD();covChips();redraw()});
 ov.addEventListener('click',e=>{const b=e.target.closest('.pmChips button');if(!b||b.disabled)return;const box=b.parentNode,k=box.dataset.k;box.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  if(k==='cv'){AD.cv[curT()]=b.dataset.v;saveAD();redraw();thumbs();return}if(k==='size'){AD.size=b.dataset.v;saveAD();thHtml();covChips();all();return}if(k==='qr'){AD.qr=b.dataset.v==='1';saveAD();redraw();thumbs();return}AD[k]=b.dataset.v;if(k==='pay')$a('pmCus').style.display=AD.pay==='custom'?'':'none';saveAD();all()});
 $a('pmPr').onchange=e=>{AD.price=e.target.checked;saveAD();all()};
 $a('pmDa').onchange=e=>{AD.dpAmt=e.target.checked;saveAD();all()};
 
 let ct2=null;const cus=()=>{AD.cdp=Math.max(0,Math.min(100,+$a('pmCdp').value||0));AD.cy=Math.max(1,Math.min(15,Math.round(+$a('pmCy').value||1)));saveAD();clearTimeout(ct2);ct2=setTimeout(all,350)};$a('pmCdp').oninput=cus;$a('pmCy').oninput=cus;
 let tt=null;const who=()=>{try{localStorage.setItem('pp-ad-phone',$a('pmPh').value.trim());localStorage.setItem('pp-ad-name',$a('pmNm').value.trim())}catch(e){}clearTimeout(tt);tt=setTimeout(all,400)};
 $a('pmPh').oninput=who;$a('pmNm').oninput=who;
 $a('pmCb').onclick=e=>copyTxt($a('pmTb').value,e.target);$a('pmCf').onclick=e=>copyTxt($a('pmTf').value,e.target);
 $a('pmNb').onclick=()=>{AD.bv++;texts()};$a('pmNf').onclick=()=>{AD.fv++;texts()};
 const fname=t=>'Palmeira-'+u.code+'-'+(TL().findIndex(x=>x[0]===t)+1)+(AD.size==='story'?'-story':'')+'.jpg';
 const blob=c=>new Promise(r=>c.toBlob(r,'image/jpeg',.92));
 const save=(b,n)=>{const url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)};
 const log=n=>{try{sendLog&&sendLog({event:'ad_image',clientTime:new Date().toISOString(),unit:u.code,system:curT()+':'+(AD.size==='story'?stCov(AD.st):covOf(AD.t)),client:'',note:n})}catch(e){}};
 $a('pmDl').onclick=async()=>{const b=await blob(cv);if(b){save(b,fname(curT()));log('download')}};
 $a('pmAll').onclick=async e=>{const btn=e.target,o=btn.textContent;btn.disabled=true;const off=document.createElement('canvas');
  const L=TL();for(let i=0;i<L.length;i++){btn.textContent='جاري '+(i+1)+'/'+L.length+'…';await draw(off,I,view,L[i][0]);const b=await blob(off);if(b)save(b,fname(L[i][0]));await new Promise(r=>setTimeout(r,350))}btn.textContent=o;btn.disabled=false;log('download-all')};
 $a('pmRl').onclick=async e=>{const btn=e.target,o=btn.textContent;if(btn.disabled)return;btn.disabled=true;
  try{btn.textContent='🎬 بيتسجل…';const r=await reel(I,view,(t,D)=>{btn.textContent='🎬 بيتسجل… '+Math.max(0,Math.ceil(D-t))+' ث'});
   const n='Palmeira-'+u.code+'-reel.'+r.ext,f=new File([r.blob],n,{type:r.blob.type});
   if(navigator.canShare&&navigator.canShare({files:[f]})&&confirm('الفيديو جاهز ✅ تحب تشاركه على طول (واتساب/انستجرام)؟\nلو لأ هيتحمل على الجهاز.')){try{await navigator.share({files:[f]})}catch(x){save(r.blob,n)}}else save(r.blob,n);log('reel')}
  catch(x){alert(x&&x.message==='nosupport'?'المتصفح ده مش بيدعم تسجيل الفيديو – جرّب من Chrome أو Safari جديد':'حصلت مشكلة في عمل الفيديو')}
  btn.textContent=o;btn.disabled=false};
 $a('pmSh').onclick=async()=>{const b=await blob(cv);if(!b)return;const f=new File([b],fname(curT()),{type:'image/jpeg'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});log('share')}catch(e){}}else $a('pmDl').click()};
 const close=()=>{ttok++;ov.remove();document.removeEventListener('keydown',escK)},escK=e=>{if(e.key==='Escape')close()};
 $a('pmWa').onclick=()=>{const msg='السلام عليكم 👋\nبخصوص الصورة الإعلانية في برنامج البيمنت (وحدة '+u.code+'):\nعندي صور أحسن / محتاج صور تانية للتصميمات:';const url='https://wa.me/201044425321?text='+encodeURIComponent(msg);const w=window.open(url,'_blank');if(!w)location.href=url;log('whatsapp')};
 $a('pmX').onclick=close;$a('pmBack').onclick=close;document.addEventListener('keydown',escK);
 thHtml();covChips();all()}

/* ================= 📣 صورة "المتاح النهارده" للبروكرز (بالعرض – من شيت الوحدات) ================= */
const AW=1754,AH=1240;
const AV={b:'',cat:'all',mode:'list',price:true,s10:true,s8:false,cv:'aerial',pg:0};
try{const o=JSON.parse(localStorage.getItem('pp-av2')||'{}');['cat','mode','cv'].forEach(k=>{if(o[k])AV[k]=o[k]});['price','s10','s8'].forEach(k=>{if(typeof o[k]==='boolean')AV[k]=o[k]})}catch(e){}
const saveAV=()=>{try{localStorage.setItem('pp-av2',JSON.stringify({cat:AV.cat,mode:AV.mode,cv:AV.cv,price:AV.price,s10:AV.s10,s8:AV.s8}))}catch(e){}};
const AVC=[['all','كل الأنواع'],['st','استوديو'],['b1','غرفة'],['b2','غرفتين'],['b3','3 غرف'],['gd','جاردن'],['ph','بنتهاوس']];
function avCat(u){const t=String(u.type||'');if(isPH(u))return 'ph';if(/garden/i.test(t))return 'gd';const ta=typeAr(u);return ta==='استوديو'?'st':ta==='غرفة واحدة'?'b1':ta==='غرفتين'?'b2':'b3'}
/* نظام 8 و10 سنين القياسي (من غير خصم): مقدم + 5% بعد 6 شهور + دفعة استلام + أقساط ربع سنوية متساوية – نفس حساب البرنامج */
const rr100=x=>Math.round(x/100)*100;
function avSys(k){const S=SYS[k];return{dp:S.dp,del:k==10?.10:.05,six:.05,q:S.cnt-1}}
function avPlan(k,price){const s=avSys(k);return{dp:rr100(price*s.dp),q:rr100((price-price*s.dp-price*s.del-price*s.six)/s.q)}}
function avSysTxt(k){const s=avSys(k);return 'نظام '+k+' سنين: '+Math.round(s.dp*100)+'% مقدم + 5% بعد 6 شهور + '+Math.round(s.del*100)+'% عند الاستلام + '+s.q+' قسط ربع سنوي'}
const avKs=()=>[AV.s10?10:null,AV.s8?8:null].filter(Boolean);
function avUnits(){const out=[];(typeof DATA!=='undefined'?DATA:[]).forEach(r=>{const u0=BY[r[0]];if(!u0||u0.bad)return;const u=Object.assign({},u0,(typeof OVR!=='undefined'&&OVR[u0.code])||{});
  if(u.st!=='Available'||(typeof isBulk==='function'&&isBulk(u))||(typeof isContr==='function'&&isContr(u)))return;if(AV.b&&String(u.bld)!==AV.b)return;if(AV.cat!=='all'&&avCat(u)!==AV.cat)return;
  const price=Math.floor((+u.ua||0)*(+u.pm||0)+1e-6)+Math.floor((+u.ga||0)*(+u.gp||0)+(+u.ra||0)*(+u.rp||0)+1e-6);out.push({u,price,fl:flN(u),p10:avPlan(10,price),p8:avPlan(8,price)})});
 return out.sort((a,b)=>String(a.u.bld).localeCompare(String(b.u.bld))||a.fl-b.fl||natCmp(modelN(a.u),modelN(b.u)))}
const avN=n=>n===1?'وحدة واحدة':n===2?'وحدتين':(n>=3&&n<=10)?n+' وحدات':n+' وحدة';
const avKind=u=>kindAr(u).replace(/^شقة /,'');
const avBl=b=>'عمارة '+String(parseInt(String(b).split('-')[1],10)||b);
const avFl=f=>f===0?'الأرضي':(ORD[f]||String(f));
/* الأعمدة: [العنوان, الوزن, مجموعة] */
function avCols(){const ks=avKs(),c=[];
 if(AV.mode==='sum'){c.push(['العمارة',1.1],['النوع',1.9],['العدد',.7],['المساحات',1.5]);if(AV.price)c.push(['السعر يبدأ من',1.3]);ks.forEach(k=>c.push(['المقدم من',1.15,k],['ربع سنوي من',1.15,k]))}
 else{c.push(['الكود',1.35],['النوع',1.55],['المساحة',1],['الدور',.85],['جاردن / روف',1.05]);if(AV.price)c.push(['السعر',1.25]);ks.forEach(k=>c.push(['المقدم',1.1,k],['ربع سنوي',1.1,k]))}
 return c}
function avRows(L){const ks=avKs();
 if(AV.mode==='sum'){const G={};L.forEach(x=>{const k=x.u.bld+'|'+avCat(x.u)+'|'+avKind(x.u);(G[k]=G[k]||[]).push(x)});
  return Object.keys(G).sort().map(k=>{const a=G[k],ar=a.map(x=>+x.u.ua),mn=Math.min(...ar),mx=Math.max(...ar),lo=a.reduce((m,x)=>x.price<m.price?x:m,a[0]);
   const r=[avBl(a[0].u.bld),avKind(a[0].u),String(a.length),mn===mx?fA(mn)+' م²':fA(mn)+' – '+fA(mx)+' م²'];if(AV.price)r.push(n0(lo.price));ks.forEach(k=>{const p=lo['p'+k];r.push(n0(p.dp),n0(p.q))});return r})}
 return L.map(x=>{const u=x.u,ex=extra(u),r=[u.code,avKind(u).replace(/ بجاردن$/,''),fA(u.ua)+' م²',avFl(x.fl),ex?ex[0]+' '+fA(ex[1]):'—'];if(AV.price)r.push(n0(x.price));ks.forEach(k=>{const p=x['p'+k];r.push(n0(p.dp),n0(p.q))});return r})}
/* حالة كل عمارة: نص الوحدات أو أكتر لسه متاح = «مفتوحة جديد» ، غير كده = «آخر وحدات» */
function bldStat(){const T={},A={};(typeof DATA!=='undefined'?DATA:[]).forEach(r=>{const u0=BY[r[0]];if(!u0||u0.bad)return;const u=Object.assign({},u0,(typeof OVR!=='undefined'&&OVR[u0.code])||{});if((typeof isBulk==='function'&&isBulk(u))||(typeof isContr==='function'&&isContr(u)))return;const b=String(u.bld);T[b]=(T[b]||0)+1;if(u.st==='Available')A[b]=(A[b]||0)+1});
 const o={};Object.keys(T).forEach(b=>{if(A[b])o[b]=A[b]/T[b]>=.5?'new':'last'});return o}
function bldLines(L){const st=bldStat(),bs=[...new Set(L.map(x=>String(x.u.bld)))].sort((x,y)=>(parseInt(x.split('-')[1],10)||0)-(parseInt(y.split('-')[1],10)||0)),nw=bs.filter(b=>st[b]==='new'),ls=bs.filter(b=>st[b]==='last'),num=b=>String(parseInt(String(b).split('-')[1],10)||b),j=a=>a.map(num).join(' و ');
 const out=[];if(nw.length)out.push(['new','🆕 '+(nw.length>1?'عمارات':'عمارة')+' '+j(nw)+': مفتوحة جديد – اختيارات كتير في الأدوار والمساحات والفيوهات']);if(ls.length)out.push(['last','🔥 '+(ls.length>1?'عمارات':'عمارة')+' '+j(ls)+': آخر وحدات متاحة – الفرصة الأخيرة فيها']);return out}
const AVPER=11;
async function avDraw(cv,L,pg){const g=cv.getContext('2d');cv.width=AW;cv.height=AH;await fonts();
 const rows=avRows(L),pages=Math.max(1,Math.ceil(rows.length/AVPER)),R0=rows.slice(pg*AVPER,pg*AVPER+AVPER),d={R:rep()},ks=avKs();
 const C=COVERS[AV.cv]||COVERS.aerial,[cov,lw,maw]=await Promise.all([img(MED(C[0])).catch(()=>null),img(MED('logo_pal_white.png')).catch(()=>null),img(MED('logo_ma_white.png')).catch(()=>null)]);
 g.fillStyle=CREAM;g.fillRect(0,0,AW,AH);const HH=236;g.fillStyle=BR;g.fillRect(0,0,AW,HH);if(cov)cover(g,cov,0,0,AW,HH,C[2],C[3]);
 vgrad(g,0,0,AW,HH,[[0,'rgba(12,44,37,.86)'],[.5,'rgba(12,44,37,.55)'],[1,'rgba(12,44,37,.92)']]);
 logo(g,lw,AW-56,34,86,true);
 const now=new Date(),ds=String(now.getDate()).padStart(2,'0')+'/'+String(now.getMonth()+1).padStart(2,'0')+'/'+now.getFullYear();
 shadow(g,1,14);const ttl=AV.mode==='sum'?'ملخص المتاح النهارده':'المتاح النهارده';const lwW=lw?86*lw.naturalWidth/lw.naturalHeight:300;T(g,ttl,AW-56-lwW-48,112,'900 64px '+AR,'#fff');
 const sub=[AV.b?avBl(AV.b):'كل العمارات',AV.cat==='all'?null:AVC.find(c=>c[0]===AV.cat)[1],avN(L.length)+' متاحة'].filter(Boolean).join('  •  ');
 T(g,sub,AW-56,192,fit(g,sub,AW-700,34,'700 #px '+AR),GOLD2);T(g,ds,56,192,'600 28px '+AR,'#fff','left','ltr');
 T(g,'Palmeira Residence · New Alamein',56,92,'500 26px '+SER,'rgba(255,255,255,.92)','left','ltr','1px');if(pages>1)T(g,'صفحة '+(pg+1)+' من '+pages,56,142,'700 26px '+AR,'#fff','left');shadow(g,0);
 /* حالة العمارات */
 const BL=bldLines(L);let sy=HH+12;BL.forEach(l=>{const nw=l[0]==='new';g.fillStyle=nw?'#E3F1EC':'#FBEBD9';rr(g,40,sy,AW-80,40,12);g.fill();T(g,l[1],AW-60,sy+28,fit(g,l[1],AW-140,22,'800 #px '+AR),nw?'#0F5C52':'#9A4A12');sy+=46});
 /* table */
 const cols=avCols(),TX=40,TW=AW-80,TY=sy+(BL.length?2:8),tot=cols.reduce((a,c)=>a+c[1],0);let x=AW-TX;const cx=cols.map(c=>{const w=c[1]/tot*TW,o=[x-w,w];x-=w;return o});
 const two=ks.length>0,hh=two?92:58,rh=56;
 g.fillStyle=BR;rr(g,TX,TY,TW,hh,14);g.fill();
 if(two){ks.forEach((k,ki)=>{const ix=cols.map((c,i)=>c[2]===k?i:-1).filter(i=>i>=0),x0=cx[ix[ix.length-1]][0],x1=cx[ix[0]][0]+cx[ix[0]][1];g.fillStyle=ki?'#8a6a1f':GOLD;rr(g,x0+4,TY+6,x1-x0-8,38,10);g.fill();T(g,'نظام '+k+' سنين',(x0+x1)/2,TY+33,'800 22px '+AR,'#fff','center')});
  cols.forEach((c,i)=>{if(c[2])T(g,c[0],cx[i][0]+cx[i][1]/2,TY+76,'700 20px '+AR,'#F3E6C4','center');else T(g,c[0],cx[i][0]+cx[i][1]/2,TY+56,'700 22px '+AR,'#fff','center')})}
 else cols.forEach((c,i)=>T(g,c[0],cx[i][0]+cx[i][1]/2,TY+38,'700 22px '+AR,'#fff','center'));
 if(!R0.length)T(g,'مفيش وحدات متاحة بالاختيار ده',AW/2,TY+200,'700 34px '+AR,MUT,'center');
 const pIx=AV.price?cols.findIndex(c=>/^السعر/.test(c[0])):-1;
 R0.forEach((r,j)=>{const y=TY+hh+8+j*rh;if(j%2===0){g.fillStyle='#EFE8D8';rr(g,TX,y,TW,rh-6,10);g.fill()}
  r.forEach((v,i)=>{const isCode=AV.mode!=='sum'&&i===0,isPr=i===pIx,isS=!!cols[i][2],f=isCode?'700 22px '+CIN:isPr?'800 24px '+AR:isS?'700 22px '+AR:'700 23px '+AR,col=isCode?BR:isPr?'#9A7426':isS?'#14302B':'#14302B';
   T(g,v,cx[i][0]+cx[i][1]/2,y+rh/2+5,fit(g,v,cx[i][1]-12,parseInt(f.match(/(\d+)px/)[1]),f.replace(/\d+px/,'#px'),isCode?'ltr':'rtl',13),col,'center',isCode?'ltr':'rtl')});
  if(ks.length){const k0=cols.findIndex(c=>c[2]);if(k0>0){g.fillStyle='rgba(201,162,74,.45)';g.fillRect(cx[k0][0]+cx[k0][1],y+6,2,rh-18)}}});
 /* footer */
 const FY=AH-128;g.fillStyle=BR;g.fillRect(0,FY,AW,128);g.fillStyle=GOLD;g.fillRect(0,FY,AW,3);
 const notes=ks.length?ks.map(avSysTxt):['استلام الوحدات ألترا سوبر لوكس','أنظمة سداد حتى 10 سنين'];
 notes.forEach((t,i)=>T(g,'• '+t,AW-50,FY+(notes.length>1?48+i*40:72),fit(g,'• '+t,AW*.55,22,'600 #px '+AR),i?'#F3E6C4':'#fff'));
 phoneIcon(g,66,FY+58,30,GOLD2);T(g,contactTxt(d),94,FY+72,'800 44px '+AR,'#fff','left','ltr');T(g,d.R.ph?(d.R.nm||'للحجز والتفاصيل'):'ALMOAMERON-ALARAB.COM',50,FY+108,'500 18px '+AR,'rgba(255,255,255,.8)','left',d.R.ph?'rtl':'ltr');
 if(maw){const h=64,w=h*maw.naturalWidth/maw.naturalHeight;g.font='800 44px '+AR;const tw=g.measureText(contactTxt(d)).width,x0=Math.max(AW*0.27-w/2,94+tw+44);g.drawImage(maw,x0,FY+(128-h)/2,w,h)}
 return pages}
function avText(L){const rows=L,ks=avKs(),R=rep(),ct=R.ph?(R.nm?R.nm+' – ':'')+R.ph:(typeof hotOn==='function'&&hotOn()?'16339':''),now=new Date(),ds=now.getDate()+'/'+(now.getMonth()+1)+'/'+now.getFullYear();
 const head=['🏢 *Palmeira Residence – العلمين الجديدة*','📋 '+(AV.mode==='sum'?'ملخص المتاح':'المتاح النهارده')+' – '+(AV.b?avBl(AV.b):'كل العمارات')+(AV.cat==='all'?'':' – '+AVC.find(c=>c[0]===AV.cat)[1])+' ('+ds+')','✅ '+avN(L.length)+' متاحة',''];
 let body;
 if(AV.mode==='sum'){body=avRows(L).map(r=>{let s='• '+r[0]+' – '+r[1]+': '+avN(+r[2])+' ('+r[3]+')';let i=4;if(AV.price){s+=' – السعر يبدأ من '+r[i]+' ج';i++}ks.forEach(k=>{s+=' – '+k+' سنين: مقدم من '+r[i]+' وربع سنوي من '+r[i+1];i+=2});return s})}
 else body=rows.map(x=>{const u=x.u,ex=extra(u);let s='• '+u.code+' | '+avKind(u).replace(/ بجاردن$/,'')+' | '+fA(u.ua)+' م² | الدور '+avFl(x.fl)+(ex?' | '+ex[0]+' '+fA(ex[1])+' م²':'');if(AV.price)s+=' | السعر '+n0(x.price)+' ج';ks.forEach(k=>{const p=x['p'+k];s+='\n   ↳ '+k+' سنين: مقدم '+n0(p.dp)+' – ربع سنوي '+n0(p.q)});return s});
 const BLT=bldLines(L).map(l=>l[1]);
 return head.concat(BLT.length?BLT.concat(['']):[],body,['',ks.length?ks.map(k=>'💳 '+avSysTxt(k)).join('\n'):'💳 أنظمة سداد حتى 10 سنين','✨ استلام ألترا سوبر لوكس',(ct?'📞 للحجز والتفاصيل: '+ct:null)].filter(x=>x!==null)).join('\n')}
/* PDF بسيط من صور JPEG (صفحة لكل صورة) – من غير مكتبات */
async function jpegsPdf(blobs,wPt,hPt){const enc=new TextEncoder(),parts=[],offs=[];let len=0;const push=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 const n=blobs.length,obj=(i,body)=>{offs[i]=len;push(i+' 0 obj\n');if(typeof body==='string')push(body);else body();push('\nendobj\n')};
 push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');const kids=[];for(let i=0;i<n;i++)kids.push((3+i*3)+' 0 R');
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>');
 for(let i=0;i<n;i++){const pg=3+i*3,ct=pg+1,im=pg+2,buf=new Uint8Array(await blobs[i].arrayBuffer()),bm=await createImageBitmap(blobs[i]),iw=bm.width,ih=bm.height;try{bm.close()}catch(e){}
  obj(pg,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+wPt+' '+hPt+'] /Resources << /XObject << /Im0 '+im+' 0 R >> >> /Contents '+ct+' 0 R >>');
  const cs='q '+wPt+' 0 0 '+hPt+' 0 0 cm /Im0 Do Q';obj(ct,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
  obj(im,()=>{push('<< /Type /XObject /Subtype /Image /Width '+iw+' /Height '+ih+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+buf.length+' >>\nstream\n');push(buf);push('\nendstream')})}
 const xr=len,N=3+n*3;let x='xref\n0 '+N+'\n0000000000 65535 f \n';for(let i=1;i<N;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
 push(x+'trailer\n<< /Size '+N+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})}
window.jpegsPdf=jpegsPdf;
function avCss(){if(document.getElementById('avCss'))return;const s=document.createElement('style');s.id='avCss';s.textContent=`
#avOv{position:fixed;inset:0;z-index:9995;background:#f4f1ea;display:flex;flex-direction:column;font-family:'Cairo',Tahoma,sans-serif;color:#14302b}
#avOv .avTop{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top,0px));background:#0f5c52;color:#fff;font-weight:700}
#avOv .avTop button{border:0;border-radius:8px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer}
#avOv .avBody{flex:1;overflow:auto;display:grid;grid-template-columns:minmax(0,1.6fr) minmax(300px,1fr);gap:18px;padding:16px;max-width:1400px;width:100%;margin:0 auto;box-sizing:border-box}
#avOv .avPrev{display:flex;flex-direction:column;align-items:center;gap:10px;min-width:0}
#avOv #avCv{width:100%;max-width:760px;height:auto;border-radius:6px;box-shadow:0 18px 40px -22px rgba(0,0,0,.5);background:#fff}
#avOv .avSide{display:flex;flex-direction:column;gap:12px;min-width:0}
#avOv .avCard{background:#fff;border:1px solid #e3dccb;border-radius:14px;padding:12px 14px}
#avOv .avCard h4{margin:0 0 8px;font-size:14.5px;color:#0f5c52}
#avOv .avChips{display:flex;flex-wrap:wrap;gap:6px}
#avOv .avChips button{border:1px solid #cdd8d5;background:#fff;border-radius:99px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer;color:#14302b}
#avOv .avChips button.on{background:#0f5c52;color:#fff;border-color:#0f5c52}
#avOv .avChips button small{opacity:.7;margin-inline-start:4px}
#avOv .avBtns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#avOv .avBtns .btn{padding:9px 16px}
#avOv .avPg{display:flex;gap:8px;align-items:center;font-weight:700;font-size:14px}
#avOv .avPg button{border:1px solid #cdd8d5;background:#fff;border-radius:8px;padding:5px 12px;font:inherit;cursor:pointer}
#avOv .avPg button:disabled{opacity:.4;cursor:default}
#avOv textarea{width:100%;box-sizing:border-box;min-height:200px;border:1px solid #d8d0bf;border-radius:10px;padding:10px;font:inherit;font-size:13.5px;line-height:1.7;resize:vertical;background:#fffdf8;color:#14302b}
#avOv .avNote{font-size:12px;color:#6a7a75;margin:6px 0 0}
#avOv input[type=tel],#avOv input[type=text]{flex:1;min-width:140px;border:1px solid #d8d0bf;border-radius:10px;padding:9px 11px;font:inherit;font-size:14px}
@media (max-width:820px){#avOv .avBody{grid-template-columns:1fr}#avOv #avCv{max-width:100%}}
@media print{#avOv{display:none!important}}`;document.head.appendChild(s)}
function avOpen(){avCss();let ov=document.getElementById('avOv');if(ov)ov.remove();
 AV.b=(typeof IVS!=='undefined'&&IVS.b)||'';AV.pg=0;const R=rep();
 const bs=[...new Set((typeof DATA!=='undefined'?DATA:[]).map(r=>BY[r[0]]&&BY[r[0]].bld).filter(Boolean))].sort();
 const cnt=(b,c)=>{const sb=AV.b,sc=AV.cat;AV.b=b;AV.cat=c;const n=avUnits().length;AV.b=sb;AV.cat=sc;return n};
 const ch=(k,opts,cur)=>'<div class="avChips" data-k="'+k+'">'+opts.map(o=>'<button type="button" data-v="'+o[0]+'"'+(cur===o[0]?' class="on"':'')+'>'+esc(o[1])+(o[2]!=null?'<small>'+o[2]+'</small>':'')+'</button>').join('')+'</div>';
 ov=document.createElement('div');ov.id='avOv';ov.setAttribute('data-noi18n','');
 ov.innerHTML='<div class="avTop"><button type="button" id="avX">↩ رجوع</button><span>📣 صورة المتاح للبروكرز</span></div>'+
  '<div class="avBody"><div class="avPrev"><canvas id="avCv" width="1080" height="1350"></canvas><div class="avPg"><button type="button" id="avPv">‹ السابق</button><span id="avPn"></span><button type="button" id="avNx">التالي ›</button></div>'+
   '<div class="avBtns"><button class="btn" type="button" id="avAll">🖼️ تحميل صور</button><button class="btn" type="button" id="avPdf" style="background:#b02a2a">📄 تحميل PDF</button><button class="btn gold" type="button" id="avSh">📤 مشاركة</button><button class="btn navy" type="button" id="avBk">↩ رجوع</button></div></div>'+
  '<div class="avSide"><div class="avCard"><h4>العمارة</h4><div id="avBx"></div></div><div class="avCard"><h4>النوع</h4><div id="avCx"></div></div>'+
   '<div class="avCard"><h4>الشكل</h4>'+ch('mode',[['list','قايمة بالوحدات'],['sum','ملخص (عدد ومساحات)']],AV.mode)+'</div>'+
   '<div class="avCard"><h4>السعر والأنظمة في الجدول</h4><label style="display:flex;align-items:center;gap:8px;font-size:13.5px"><input type="checkbox" id="avPr"'+(AV.price?' checked':'')+'> سعر الوحدة</label><label style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:13.5px"><input type="checkbox" id="avS10"'+(AV.s10?' checked':'')+'> نظام 10 سنين (المقدم + القسط الربع سنوي)</label><label style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:13.5px"><input type="checkbox" id="avS8"'+(AV.s8?' checked':'')+'> نظام 8 سنين (المقدم + القسط الربع سنوي)</label><p class="avNote">الأرقام من غير خصم، بنفس حساب البرنامج. وتحت الصورة مكتوب تفاصيل كل نظام (5% بعد 6 شهور ودفعة الاستلام).</p></div>'+
   '<div class="avCard"><h4>صورة الهيدر</h4>'+ch('cv',Object.keys(COVERS).map(k=>[k,COVERS[k][1]]),AV.cv)+'</div>'+
   '<div class="avCard"><h4>بياناتك</h4><div style="display:flex;gap:8px;flex-wrap:wrap"><input type="tel" id="avPh" placeholder="رقمك (اختياري)" value="'+esc(R.ph)+'"><input type="text" id="avNm" placeholder="اسمك" value="'+esc(R.nm)+'"></div><p class="avNote">لو سبت الرقم فاضي هيطلع من غير رقم تواصل.</p>'+(typeof hotBox==='function'?hotBox('avPh'):'')+'</div>'+
   '<div class="avCard"><h4>📣 نص لجروب البروكرز</h4><textarea id="avTx" dir="rtl"></textarea><div class="avBtns" style="margin-top:8px;justify-content:flex-start"><button class="btn" type="button" id="avCp">نسخ</button></div></div>'+
  '</div></div>';
 document.body.appendChild(ov);const $v=id=>ov.querySelector('#'+id),cv=$v('avCv');let tok=0,L=[],pages=1;
 const bx=()=>{$v('avBx').innerHTML=ch('b',[['','كل العمارات',cnt('',AV.cat)]].concat(bs.map(b=>[b,avBl(b),cnt(b,AV.cat)])),AV.b);$v('avCx').innerHTML=ch('cat',AVC.map(c=>[c[0],c[1],cnt(AV.b,c[0])]),AV.cat)};
 const go=()=>{L=avUnits();pages=Math.max(1,Math.ceil(avRows(L).length/AVPER));if(AV.pg>=pages)AV.pg=pages-1;const t=++tok;avDraw(cv,L,AV.pg).then(()=>{if(t!==tok)return;$v('avPn').textContent='صفحة '+(AV.pg+1)+' من '+pages;$v('avPv').disabled=AV.pg<=0;$v('avNx').disabled=AV.pg>=pages-1});$v('avTx').value=avText(L)};
 ov.addEventListener('click',e=>{const b=e.target.closest('.avChips button');if(!b)return;const k=b.parentNode.dataset.k,v=b.dataset.v;
  AV[k]=v;AV.pg=0;saveAV();bx();ov.querySelectorAll('.avChips[data-k="mode"] button,.avChips[data-k="cv"] button').forEach(x=>{x.classList.toggle('on',x.dataset.v===AV[x.parentNode.dataset.k])});go()});
 ['avPr','avS10','avS8'].forEach(id=>{$v(id).onchange=e=>{AV[{avPr:'price',avS10:'s10',avS8:'s8'}[id]]=e.target.checked;AV.pg=0;saveAV();go()}});
 let tt=null;const who=()=>{try{localStorage.setItem('pp-ad-phone',$v('avPh').value.trim());localStorage.setItem('pp-ad-name',$v('avNm').value.trim())}catch(e){}clearTimeout(tt);tt=setTimeout(go,400)};$v('avPh').oninput=who;$v('avNm').oninput=who;
 $v('avPv').onclick=()=>{if(AV.pg>0){AV.pg--;go()}};$v('avNx').onclick=()=>{if(AV.pg<pages-1){AV.pg++;go()}};
 const blob=c=>new Promise(r=>c.toBlob(r,'image/jpeg',.92)),save=(b,n)=>{const url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)};
 const nm=p=>'Palmeira-Available-'+(AV.b||'All')+(AV.cat==='all'?'':'-'+AV.cat)+(pages>1?'-'+(p+1):'')+'.jpg';
 const log=n=>{try{sendLog&&sendLog({event:'avail_image',clientTime:new Date().toISOString(),unit:AV.b||'All',system:AV.mode+':'+AV.cat,client:'',note:n+' ('+L.length+')'})}catch(e){}};
 $v('avPdf').onclick=async e=>{const btn=e.target,o=btn.textContent;btn.disabled=true;try{const off=document.createElement('canvas'),bs=[];for(let p=0;p<pages;p++){btn.textContent='جاري '+(p+1)+'/'+pages+'…';await avDraw(off,L,p);const b=await blob(off);if(b)bs.push(b)}btn.textContent='جاري تجهيز الـPDF…';const pdf=await jpegsPdf(bs,842,595);save(pdf,nm(0).replace(/(-1)?\.jpg$/,'.pdf'));log('pdf')}catch(err){try{say('حصلت مشكلة في تجهيز الـPDF')}catch(x){}}btn.textContent=o;btn.disabled=false};
 $v('avAll').onclick=async e=>{const btn=e.target,o=btn.textContent;btn.disabled=true;const off=document.createElement('canvas');for(let p=0;p<pages;p++){btn.textContent='جاري '+(p+1)+'/'+pages+'…';await avDraw(off,L,p);const b=await blob(off);if(b)save(b,nm(p));await new Promise(r=>setTimeout(r,350))}btn.textContent=o;btn.disabled=false;log('download-all')};
 $v('avSh').onclick=async()=>{const off=document.createElement('canvas'),fs=[];for(let p=0;p<pages;p++){await avDraw(off,L,p);const b=await blob(off);if(b)fs.push(new File([b],nm(p),{type:'image/jpeg'}))}
  if(navigator.canShare&&navigator.canShare({files:fs})){try{await navigator.share({files:fs,text:$v('avTx').value});log('share')}catch(e){}}else $v('avAll').click()};
 $v('avCp').onclick=e=>{copyTxt($v('avTx').value,e.target);log('copy')};
 const close=()=>{tok++;ov.remove();document.removeEventListener('keydown',escK)},escK=e=>{if(e.key==='Escape'){e.stopPropagation();close()}};
 $v('avX').onclick=close;$v('avBk').onclick=close;document.addEventListener('keydown',escK,true);bx();go()}
window.avOpen=avOpen;

/* ================= ⚖️ مقارنة وحدات للعميل (2–3 وحدات) ================= */
const CM={codes:[],price:true,s10:true,s8:false,cv:'beach'};
try{const o=JSON.parse(localStorage.getItem('pp-cmp')||'{}');['price','s10','s8'].forEach(k=>{if(typeof o[k]==='boolean')CM[k]=o[k]});if(o.cv)CM.cv=o.cv}catch(e){}
const saveCM=()=>{try{localStorage.setItem('pp-cmp',JSON.stringify({price:CM.price,s10:CM.s10,s8:CM.s8,cv:CM.cv}))}catch(e){}};
function cmUnit(code){code=String(code||'').trim().toUpperCase();const u0=BY[code];if(!u0)return null;const u=Object.assign({},u0,(typeof OVR!=='undefined'&&OVR[code])||{});
 const price=Math.floor((+u.ua||0)*(+u.pm||0)+1e-6)+Math.floor((+u.ga||0)*(+u.gp||0)+(+u.ra||0)*(+u.rp||0)+1e-6);let view='';try{view=vClean(localStorage.getItem('pp-view:'+code)||'')}catch(e){}
 return{u,code,price,pm:price/(+u.ua||1),view,p10:avPlan(10,price),p8:avPlan(8,price)}}
function cmList(){return CM.codes.map(cmUnit).filter(Boolean).filter((x,i,a)=>a.findIndex(y=>y.code===x.code)===i)}
function cmRows(L){const r=[['المساحة',x=>fA(x.u.ua)+' م²'],['جاردن / روف',x=>{const e=extra(x.u);return e?e[0]+' '+fA(e[1])+' م²':'—'}],['الدور',x=>avFl(flN(x.u))],['العمارة',x=>String(parseInt(x.u.code.split('-')[1],10))],['النموذج',x=>modelN(x.u)]];
 if(L.some(x=>x.view))r.push(['الفيو',x=>x.view||'—']);
 if(CM.price)r.push(['السعر',x=>n0(x.price)+' ج','pr'],['سعر المتر',x=>n0(x.price/(+x.u.ua||1))+' ج']);
 if(CM.s10)r.push(['10 سنين – المقدم',x=>n0(x.p10.dp)],['10 سنين – ربع سنوي',x=>n0(x.p10.q)]);
 if(CM.s8)r.push(['8 سنين – المقدم',x=>n0(x.p8.dp)],['8 سنين – ربع سنوي',x=>n0(x.p8.q)]);
 return r}
function cmBadges(L){const b={};if(L.length<2)return b;const add=(c,t)=>{(b[c]=b[c]||[]).push(t)};
 const big=L.reduce((m,x)=>+x.u.ua>+m.u.ua?x:m,L[0]);if(L.filter(x=>+x.u.ua===+big.u.ua).length===1)add(big.code,'📐 الأكبر مساحة');
 if(CM.price){const lo=L.reduce((m,x)=>x.price<m.price?x:m,L[0]);if(L.filter(x=>x.price===lo.price).length===1)add(lo.code,'💰 الأقل سعرًا');const pm=L.reduce((m,x)=>x.price/x.u.ua<m.price/m.u.ua?x:m,L[0]);if(L.filter(x=>Math.abs(x.price/x.u.ua-pm.price/pm.u.ua)<1).length===1)add(pm.code,'⭐ أوفر سعر متر')}
 const pv=L.reduce((m,x)=>+x.u.pm>+m.u.pm?x:m,L[0]);if(L.filter(x=>+x.u.pm===+pv.u.pm).length===1)add(pv.code,'🌅 فيو أفضل');
 return b}
async function cmDraw(cv,L){const g=cv.getContext('2d');cv.width=AW;cv.height=AH;await fonts();const d={R:rep()},n=Math.max(1,L.length),rows=cmRows(L),bd=cmBadges(L);
 const C=COVERS[CM.cv]||COVERS.beach,[cov,lw,maw]=await Promise.all([img(MED(C[0])).catch(()=>null),img(MED('logo_pal_white.png')).catch(()=>null),img(MED('logo_ma_white.png')).catch(()=>null)]);
 const plans=await Promise.all(L.map(x=>planImg(x.u).catch(()=>null)));
 g.fillStyle=CREAM;g.fillRect(0,0,AW,AH);const HH=178;g.fillStyle=BR;g.fillRect(0,0,AW,HH);if(cov)cover(g,cov,0,0,AW,HH,C[2],C[3]);vgrad(g,0,0,AW,HH,[[0,'rgba(12,44,37,.86)'],[1,'rgba(12,44,37,.9)']]);
 const lwW=lw?80*lw.naturalWidth/lw.naturalHeight:280;logo(g,lw,AW-50,48,80,true);
 shadow(g,1,12);T(g,'مقارنة الوحدات',AW-50-lwW-44,104,'900 58px '+AR,'#fff');T(g,'اختار الأنسب ليك',AW-50-lwW-44,150,'600 26px '+AR,GOLD2);
 T(g,'Palmeira Residence · New Alamein',50,92,'500 26px '+SER,'rgba(255,255,255,.92)','left','ltr','1px');const now=new Date();T(g,String(now.getDate()).padStart(2,'0')+'/'+String(now.getMonth()+1).padStart(2,'0')+'/'+now.getFullYear(),50,140,'600 26px '+AR,'#fff','left','ltr');shadow(g,0);
 if(!L.length){T(g,'اكتب كود وحدتين أو تلاتة علشان المقارنة تظهر',AW/2,AH/2,'700 40px '+AR,MUT,'center');return}
 const X0=40,LW=250,TY=HH+22,GAP=18,cw=(AW-2*X0-LW-GAP*n)/n,FY=AH-118,ph=Math.min(300,Math.max(180,FY-TY-96-rows.length*48-24)),rh=Math.min(54,(FY-TY-96-ph-24)/Math.max(1,rows.length));
 const colX=i=>AW-X0-LW-GAP-(i+1)*cw-i*GAP;
 /* labels column */
 const ry0=TY+96+ph+14;rows.forEach((r,j)=>{const y=ry0+j*rh;if(j%2===0){g.fillStyle='#EFE8D8';rr(g,X0,y,AW-2*X0,rh-4,10);g.fill()}T(g,r[0],AW-X0-14,y+rh/2+8,fit(g,r[0],LW-20,22,'700 #px '+AR,'rtl',14),BR)});
 L.forEach((x,i)=>{const cx=colX(i),u=x.u;
  g.save();shadow(g,1,18,'rgba(0,0,0,.12)');rr(g,cx,TY,cw,96+ph,18);g.fillStyle='#fff';g.fill();shadow(g,0);g.restore();g.strokeStyle=LINE;g.lineWidth=2;rr(g,cx,TY,cw,96+ph,18);g.stroke();
  g.fillStyle=BR;g.save();rr(g,cx,TY,cw,84,18);g.clip();g.fillRect(cx,TY,cw,84);g.restore();
  T(g,u.code,cx+cw/2,TY+36,'600 26px '+CIN,GOLD2,'center','ltr','2px');T(g,avKind(u),cx+cw/2,TY+70,fit(g,avKind(u),cw-24,28,'800 #px '+AR),'#fff','center');
  if(!drawPlan(g,plans[i],cx+12,TY+90,cw-24,ph-2)){T(g,'المسقط عند مسؤول المبيعات',cx+cw/2,TY+96+ph/2,'700 22px '+AR,MUT,'center')}
  (bd[x.code]||[]).forEach((t,k)=>{const f='800 20px '+AR,w=M(g,t,f)+28;rr(g,cx+cw-w-12,TY+96+12+k*40,w,34,17);g.fillStyle=k?'#1a7a6c':'#C9A24A';g.fill();T(g,t,cx+cw-26,TY+96+36+k*40,f,'#fff')});
  rows.forEach((r,j)=>{const v=r[1](x),y=ry0+j*rh,isP=r[2]==='pr';T(g,v,cx+cw/2,y+rh/2+8,fit(g,v,cw-20,isP?26:24,(isP?'900':'700')+' #px '+AR,'rtl',14),isP?'#9A7426':'#14302B','center')})});
 g.fillStyle=BR;g.fillRect(0,FY,AW,AH-FY);g.fillStyle=GOLD;g.fillRect(0,FY,AW,3);
 const notes=[CM.s10?avSysTxt(10):null,CM.s8?avSysTxt(8):null].filter(Boolean);if(!notes.length)notes.push('استلام الوحدات ألترا سوبر لوكس • أنظمة سداد حتى 10 سنين');
 notes.forEach((t,i)=>T(g,'• '+t,AW-50,FY+(notes.length>1?46+i*38:66),fit(g,'• '+t,AW*.5,22,'600 #px '+AR),i?'#F3E6C4':'#fff'));
 phoneIcon(g,66,FY+52,30,GOLD2);T(g,contactTxt(d),94,FY+66,'800 44px '+AR,'#fff','left','ltr');T(g,d.R.ph?(d.R.nm||'للحجز والتفاصيل'):'ALMOAMERON-ALARAB.COM',50,FY+100,'500 18px '+AR,'rgba(255,255,255,.8)','left',d.R.ph?'rtl':'ltr');
 if(maw){const h=56,w=h*maw.naturalWidth/maw.naturalHeight;g.drawImage(maw,AW*0.375-w/2,FY+(AH-FY-h)/2,w,h)}}
function cmText(L){const R=rep(),ct=R.ph?(R.nm?R.nm+' – ':'')+R.ph:(typeof hotOn==='function'&&hotOn()?'16339':''),bd=cmBadges(L);
 const lines=['🏢 *Palmeira Residence – العلمين الجديدة*','⚖️ مقارنة بين '+avN(L.length)+':',''];
 L.forEach((x,i)=>{const u=x.u,e=extra(u);lines.push((i+1)+') *'+u.code+'* – '+avKind(u)+' '+fA(u.ua)+' م²'+(e?' + '+e[0]+' '+fA(e[1])+' م²':''));lines.push('   الدور '+avFl(flN(u))+' – عمارة '+parseInt(u.code.split('-')[1],10)+(x.view?' – فيو '+x.view:''));
  if(CM.price)lines.push('   السعر: '+n0(x.price)+' ج (المتر '+n0(x.price/(+u.ua||1))+' ج)');if(CM.s10)lines.push('   10 سنين: مقدم '+n0(x.p10.dp)+' – ربع سنوي '+n0(x.p10.q));if(CM.s8)lines.push('   8 سنين: مقدم '+n0(x.p8.dp)+' – ربع سنوي '+n0(x.p8.q));
  if(bd[x.code])lines.push('   '+bd[x.code].join(' • '));lines.push('')});
 return lines.concat(['✨ استلام ألترا سوبر لوكس',(ct?'📞 للحجز والتفاصيل: '+ct:null)].filter(x=>x!==null)).join('\n')}
/* اختيار الوحدات للمقارنة بالضغط (من غير كتابة كود) */
const CMF={b:'',cat:'all',q:''};
function cmPool(){const out=[];(typeof DATA!=='undefined'?DATA:[]).forEach(r=>{const u0=BY[r[0]];if(!u0||u0.bad)return;const u=Object.assign({},u0,(typeof OVR!=='undefined'&&OVR[u0.code])||{});
  if(u.st!=='Available'||(typeof isBulk==='function'&&isBulk(u))||(typeof isContr==='function'&&isContr(u)))return;
  out.push({u,code:u.code,price:Math.floor((+u.ua||0)*(+u.pm||0)+1e-6)+Math.floor((+u.ga||0)*(+u.gp||0)+(+u.ra||0)*(+u.rp||0)+1e-6),cat:avCat(u)})});
 return out.sort((a,b)=>String(a.u.bld).localeCompare(String(b.u.bld))||flN(a.u)-flN(b.u)||natCmp(modelN(a.u),modelN(b.u)))}
function cmCss(){if(document.getElementById('cmCss'))return;const s=document.createElement('style');s.id='cmCss';s.textContent=`
#avOv.cmMode .avBody{grid-template-columns:minmax(0,1.5fr) minmax(320px,1fr);grid-template-areas:"prev pick" "prev side";grid-template-rows:auto 1fr;align-items:start}
#avOv.cmMode .avPrev{grid-area:prev;position:sticky;top:0}
#avOv.cmMode .cmPick{grid-area:pick;min-width:0}#avOv .cmFl,#avOv .cmFl .avChips{min-width:0;max-width:100%}#avOv.cmMode .avSide{grid-area:side}
#avOv .cmSl{display:flex;flex-direction:column;gap:6px;margin-bottom:10px}
#avOv .cmS{display:flex;align-items:center;gap:10px;border:1.5px dashed #cdd8d5;border-radius:12px;padding:8px 10px;min-height:44px;box-sizing:border-box;color:#8a978f;font-size:13px;font-weight:600}
#avOv .cmS.on{border:1.5px solid #0f5c52;background:#f1f8f6;color:#14302b}
#avOv .cmS em,#avOv .cmT em{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:99px;background:#0f5c52;color:#fff;font-size:13px;font-weight:800;flex:none}
#avOv .cmS:not(.on) em{background:#e3dccb;color:#6a7a75}
#avOv .cmS div{flex:1;min-width:0;line-height:1.35}#avOv .cmS b{display:block;font-size:14.5px;direction:ltr;text-align:right}#avOv .cmS span{font-size:12.5px;color:#56655f}
#avOv .cmS button{border:0;background:#f6e3e3;color:#b02a2a;border-radius:8px;width:32px;height:32px;font-size:15px;cursor:pointer;flex:none}
#avOv .cmFl{display:flex;flex-direction:column;gap:7px;margin-bottom:8px}
#avOv .cmFl .avChips{flex-wrap:nowrap;overflow-x:auto;padding-bottom:3px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}
#avOv .cmFl .avChips button{padding:6px 12px;font-size:12.5px;white-space:nowrap;flex:none}
#avOv .cmFl .avChips button small{display:inline-block;background:rgba(15,92,82,.1);border-radius:99px;padding:0 6px;margin-inline-start:6px;font-size:11px;opacity:1}
#avOv .cmFl .avChips button.on small{background:rgba(255,255,255,.22)}
#avOv .cmGh{grid-column:1/-1;font-size:12px;font-weight:800;color:#0f5c52;padding:6px 2px 0;position:sticky;top:-2px;background:#fff;z-index:1}
#avOv .cmQ{width:100%;box-sizing:border-box;border:1px solid #d8d0bf;border-radius:10px;padding:8px 11px;font:inherit;font-size:13.5px;background:#fffdf8}
#avOv .cmG{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:8px;max-height:340px;overflow:auto;padding:2px;overscroll-behavior:contain}
#avOv .cmT{position:relative;text-align:right;border:1px solid #e3dccb;background:#fff;border-radius:12px;padding:8px 10px;font:inherit;cursor:pointer;color:#14302b;display:flex;flex-direction:column;gap:1px;line-height:1.4;transition:transform .12s,border-color .12s}
#avOv .cmT:active{transform:scale(.97)}
#avOv .cmT b{font-size:13.5px;direction:ltr;text-align:right;letter-spacing:.3px}
#avOv .cmT span{font-size:12px;color:#56655f}
#avOv .cmT i{font-style:normal;font-size:12.5px;font-weight:800;color:#9a7426}
#avOv .cmT.on{border:2px solid #0f5c52;background:#f1f8f6;padding:7px 9px}
#avOv .cmT em{position:absolute;top:6px;left:6px;width:22px;height:22px;font-size:12px}
#avOv .cmL{display:block;font-size:12.5px;font-weight:700;color:#4a5a55;margin-bottom:8px}#avOv .cmL input{margin-top:3px}
#avOv .cmHint{font-size:12.5px;color:#6a7a75;margin:8px 0 0;min-height:18px}
#avOv .cmHint.warn{color:#b0552a;font-weight:700}
#avOv #cmSee{display:none;width:100%;margin-top:10px}
@media (max-width:820px){#avOv.cmMode .avBody{grid-template-columns:minmax(0,1fr);grid-template-rows:auto;grid-template-areas:"pick" "prev" "side"}#avOv.cmMode .avPrev{position:static}#avOv .cmG{max-height:300px}#avOv #cmSee.show{display:block}}`;document.head.appendChild(s)}
function cmOpen(o){o=o||{};avCss();cmCss();let ov=document.getElementById('avOv');if(ov)ov.remove();
 CM.codes=(CM.codes||[]).filter(Boolean).slice(0,3);
 let cur=null;try{const I=unitInfo&&unitInfo();cur=I&&I.u||null}catch(e){}
 if(!o.noCur&&cur&&!CM.codes.includes(cur.code)&&CM.codes.length<3)CM.codes.push(cur.code);
 const ref=BY[o.code||CM.codes[CM.codes.length-1]||(cur&&cur.code)||''];
 if(ref){CMF.b=String(ref.bld);CMF.cat=avCat(ref)}else if(!CMF.b){CMF.b=(typeof IVS!=='undefined'&&IVS.b)||''}
 CMF.q='';const P=cmPool(),bs=[...new Set(P.map(x=>String(x.u.bld)))].sort();if(CMF.b&&!bs.includes(CMF.b))CMF.b='';
 ov=document.createElement('div');ov.id='avOv';ov.className='cmMode';ov.setAttribute('data-noi18n','');
 ov.innerHTML='<div class="avTop"><button type="button" id="avX">↩ رجوع</button><span>⚖️ مقارنة وحدات للعميل</span></div>'+
  '<div class="avBody"><div class="avPrev"><canvas id="avCv" width="1754" height="1240"></canvas>'+
   '<div class="avBtns"><button class="btn" type="button" id="cmDl">🖼️ تحميل صورة</button><button class="btn" type="button" id="cmPdf" style="background:#b02a2a">📄 تحميل PDF</button><button class="btn gold" type="button" id="cmSh">📤 مشاركة</button><button class="btn navy" type="button" id="cmBk">↩ رجوع</button></div></div>'+
  '<div class="avCard cmPick"><h4>اختار 2 أو 3 وحدات</h4><div class="cmSl" id="cmSl"></div>'+
   '<div class="cmFl"><div class="avChips" id="cmB"></div><div class="avChips" id="cmK"></div><input type="search" class="cmQ" id="cmQ" placeholder="🔎 دوّر برقم الدور أو المساحة أو جزء من الكود (اختياري)"></div>'+
   '<div class="cmG" id="cmG"></div><div class="cmHint" id="cmH"></div><button class="btn" type="button" id="cmSee">👀 شوف المقارنة</button></div>'+
  '<div class="avSide">'+
   '<div class="avCard"><h4>بياناتك على الصورة</h4><label class="cmL">اسمك<input id="cmNm" class="cmQ" value="'+esc(rep().nm)+'" placeholder="اسمك زي ما يظهر للعميل"></label><label class="cmL">رقم موبايلك<input id="cmPh" class="cmQ" type="tel" dir="ltr" style="text-align:right" value="'+esc(rep().ph)+'" placeholder="01xxxxxxxxx"></label><p class="avNote">لو سبت الرقم فاضي هيطلع من غير رقم تواصل.</p>'+(typeof hotBox==='function'?hotBox('cmPh'):'')+'</div>'+
   '<div class="avCard"><h4>يظهر في المقارنة</h4><label style="display:flex;align-items:center;gap:8px;font-size:13.5px"><input type="checkbox" id="cmPr"'+(CM.price?' checked':'')+'> السعر وسعر المتر</label><label style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:13.5px"><input type="checkbox" id="cmS10"'+(CM.s10?' checked':'')+'> نظام 10 سنين (المقدم + الربع سنوي)</label><label style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:13.5px"><input type="checkbox" id="cmS8"'+(CM.s8?' checked':'')+'> نظام 8 سنين (المقدم + الربع سنوي)</label><p class="avNote">البرنامج بيعلّم لوحده على الأكبر مساحة والأقل سعرًا والأوفر في سعر المتر. الفيو بيظهر لو اتحدد للوحدة قبل كده.</p></div>'+
   '<div class="avCard"><h4>صورة الهيدر</h4><div class="avChips" id="cmCv">'+Object.keys(COVERS).map(k=>'<button type="button" data-v="'+k+'"'+(CM.cv===k?' class="on"':'')+'>'+esc(COVERS[k][1])+'</button>').join('')+'</div></div>'+
   '<div class="avCard"><h4>💬 نص للعميل</h4><textarea id="avTx" dir="rtl"></textarea><div class="avBtns" style="margin-top:8px;justify-content:flex-start"><button class="btn" type="button" id="cmCp">نسخ</button></div></div>'+
  '</div></div>';
 document.body.appendChild(ov);const $v=id=>ov.querySelector('#'+id),cv=$v('avCv');let tok=0,L=[],dt=null;
 const sub=u=>avKind(u)+' • '+fA(u.ua)+' م²';
 const hint=(t,w)=>{const h=$v('cmH');h.textContent=t;h.className='cmHint'+(w?' warn':'')};
 const pass=(x,skip)=>(skip==='b'||!CMF.b||String(x.u.bld)===CMF.b)&&(skip==='k'||CMF.cat==='all'||x.cat===CMF.cat)&&(!CMF.q||(x.code+' '+fA(x.u.ua)+' '+avFl(flN(x.u))+' '+avKind(x.u)).toLowerCase().includes(CMF.q));
 function slots(){$v('cmSl').innerHTML=[0,1,2].map(i=>{const c=CM.codes[i],u=c&&BY[c];
   return u?'<div class="cmS on"><em>'+(i+1)+'</em><div><b>'+esc(c)+'</b><span>'+esc(sub(Object.assign({},u,(typeof OVR!=='undefined'&&OVR[c])||{})))+'</span></div><button type="button" data-x="'+esc(c)+'" aria-label="شيل">✕</button></div>'
    :'<div class="cmS"><em>'+(i+1)+'</em>'+(i===2?'وحدة تالتة (اختياري)':'دوس على وحدة من تحت')+'</div>'}).join('')}
 function chips(){const cb=b=>P.filter(x=>(!b||String(x.u.bld)===b)&&pass(x,'b')).length,ck=k=>P.filter(x=>(k==='all'||x.cat===k)&&pass(x,'k')).length;
  $v('cmB').innerHTML=[['','كل العمارات']].concat(bs.map(b=>[b,avBl(b)])).map(o=>{const n=cb(o[0]);return n||!o[0]||CMF.b===o[0]?'<button type="button" data-v="'+o[0]+'"'+(CMF.b===o[0]?' class="on"':'')+'>'+esc(o[1])+'<small>'+n+'</small></button>':''}).join('');
  $v('cmK').innerHTML=AVC.map(o=>{const n=ck(o[0]);return n||o[0]==='all'||CMF.cat===o[0]?'<button type="button" data-v="'+o[0]+'"'+(CMF.cat===o[0]?' class="on"':'')+'>'+esc(o[1])+'<small>'+n+'</small></button>':''}).join('')}
 function grid(){const G=P.filter(x=>pass(x));let last='';
  $v('cmG').innerHTML=G.length?G.map(x=>{const i=CM.codes.indexOf(x.code),gk=x.u.bld+'|'+flN(x.u),hd=gk!==last?'<div class="cmGh">'+(CMF.b?'':esc(avBl(x.u.bld))+' • ')+'الدور '+esc(avFl(flN(x.u)))+'</div>':'';last=gk;return hd+'<button type="button" class="cmT'+(i>=0?' on':'')+'" data-c="'+esc(x.code)+'">'+(i>=0?'<em>'+(i+1)+'</em>':'')+'<b>'+esc(x.code)+'</b><span>'+esc(avKind(x.u))+'</span><span>'+fA(x.u.ua)+' م²'+(extra(x.u)?' + '+esc(extra(x.u)[0])+' '+fA(extra(x.u)[1]):'')+'</span><i>'+n0(x.price)+' ج</i></button>'}).join('')
   :'<div class="avNote" style="grid-column:1/-1;text-align:center;padding:18px 0">مفيش وحدات متاحة بالاختيار ده</div>'}
 function draw(){L=cmList();clearTimeout(dt);dt=setTimeout(()=>{const t=++tok,off=document.createElement('canvas');cmDraw(off,L).then(()=>{if(t!==tok)return;cv.width=off.width;cv.height=off.height;cv.getContext('2d').drawImage(off,0,0)})},120);$v('avTx').value=L.length?cmText(L):'';
  $v('cmSee').classList.toggle('show',L.length>=2);
  hint(L.length===0?'اختار أول وحدة – بتظهر مسقطها وسعرها في الصورة على طول.':L.length===1?'تمام، اختار وحدة كمان على الأقل علشان المقارنة.':L.length===2?'✅ المقارنة جاهزة – تقدر تضيف وحدة تالتة لو حابب.':'✅ 3 وحدات – ده الحد الأقصى.')}
 const all=()=>{slots();chips();grid();draw()};
 $v('cmB').onclick=e=>{const b=e.target.closest('button');if(!b)return;CMF.b=b.dataset.v;chips();grid()};
 $v('cmK').onclick=e=>{const b=e.target.closest('button');if(!b)return;CMF.cat=b.dataset.v;chips();grid()};
 let qt=null;$v('cmQ').oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{CMF.q=e.target.value.trim().toLowerCase();chips();grid()},150)};
 $v('cmG').onclick=e=>{const b=e.target.closest('.cmT');if(!b)return;const c=b.dataset.c,i=CM.codes.indexOf(c);
  if(i>=0)CM.codes.splice(i,1);else{if(CM.codes.length>=3){hint('اخترت 3 وحدات – شيل واحدة من فوق (✕) علشان تضيف دي.',true);const s=$v('cmSl');s.animate&&s.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:260});return}CM.codes.push(c)}
  slots();grid();draw()};
 $v('cmSl').onclick=e=>{const b=e.target.closest('button[data-x]');if(!b)return;CM.codes=CM.codes.filter(c=>c!==b.dataset.x);slots();grid();draw()};
 $v('cmSee').onclick=()=>$v('avCv').scrollIntoView({behavior:'smooth',block:'start'});
 $v('cmCv').onclick=e=>{const b=e.target.closest('button');if(!b)return;CM.cv=b.dataset.v;saveCM();$v('cmCv').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));draw()};
 [['cmNm','pp-ad-name'],['cmPh','pp-ad-phone']].forEach(([id,k])=>{$v(id).oninput=e=>{try{localStorage.setItem(k,e.target.value.trim())}catch(x){}draw()}});
 [['cmPr','price'],['cmS10','s10'],['cmS8','s8']].forEach(([id,k])=>{$v(id).onchange=e=>{CM[k]=e.target.checked;saveCM();draw()}});
 const blob=c=>new Promise(r=>c.toBlob(r,'image/jpeg',.92)),save=(b,n)=>{const url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)};
 const nm=ext=>'Palmeira-Compare-'+L.map(x=>x.code).join('_')+'.'+ext;
 const log=n=>{try{sendLog&&sendLog({event:'compare',clientTime:new Date().toISOString(),unit:L.map(x=>x.code).join(' / '),system:'',client:'',note:n})}catch(e){}};
 const fresh=async()=>{const off=document.createElement('canvas');await cmDraw(off,L);return blob(off)};
 const need=()=>{if(L.length)return true;hint('اختار وحدة على الأقل الأول.',true);return false};
 $v('cmDl').onclick=async()=>{if(!need())return;const b=await fresh();if(b){save(b,nm('jpg'));log('download')}};
 $v('cmPdf').onclick=async()=>{if(!need())return;const b=await fresh();if(b){save(await jpegsPdf([b],842,595),nm('pdf'));log('pdf')}};
 $v('cmSh').onclick=async()=>{if(!need())return;const b=await fresh();if(!b)return;const f=new File([b],nm('jpg'),{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:$v('avTx').value});log('share')}catch(e){}}else{save(b,nm('jpg'));log('download')}};
 $v('cmCp').onclick=e=>{copyTxt($v('avTx').value,e.target);log('copy')};
 const close=()=>{tok++;clearTimeout(dt);ov.remove();document.removeEventListener('keydown',escK,true)},escK=e=>{if(e.key==='Escape'){e.stopPropagation();close()}};
 $v('avX').onclick=close;$v('cmBk').onclick=close;document.addEventListener('keydown',escK,true);all();
 setTimeout(()=>{const t=$v('cmG').querySelector('.cmT.on');if(t)t.scrollIntoView({block:'nearest'})},60)}
window.cmOpen=()=>cmOpen();
/* من شيت الوحدات المتاحة: ضيف الوحدة للمقارنة وافتحها */
window.cmAdd=code=>{code=String(code||'').toUpperCase();CM.codes=(CM.codes||[]).filter(Boolean);if(!CM.codes.includes(code)){if(CM.codes.length>=3)CM.codes.pop();CM.codes.push(code)}cmOpen({noCur:true,code})};

/* للمهام اليومية: افتح الصورة الإعلانية لوحدة معينة بتصميم ومقاس جاهزين، أو ارسمها في الخلفية */
function infoOf(code){const u0=BY[String(code||'').toUpperCase()];if(!u0||u0.bad)return null;const u=Object.assign({},u0,(typeof OVR!=='undefined'&&OVR[u0.code])||{});const unitP=Math.floor((+u.ua||0)*(+u.pm||0)+1e-6),gr=Math.floor((+u.ga||0)*(+u.gp||0)+(+u.ra||0)*(+u.rp||0)+1e-6);return{u,u0,unitP,gr,gross:unitP+gr,gArea:(+u.ga||0)+(+u.ra||0),gPm:(+u.gp||0)+(+u.rp||0),tArea:(+u.ua||0)+(+u.ga||0)+(+u.ra||0)}}
const vSaved=code=>{try{return localStorage.getItem('pp-view:'+code)||''}catch(e){return ''}};
window.adQuick=function(code,o){o=o||{};const I=infoOf(code);if(!I)return false;
 try{const c=document.getElementById('code');if(c&&c.value.trim().toUpperCase()!==I.u.code){c.value=I.u.code;c.dispatchEvent(new Event('input',{bubbles:true}));c.dispatchEvent(new Event('change',{bubbles:true}))}}catch(e){}
 if(o.t&&TPL.some(x=>x[0]===o.t))AD.t=o.t;if(o.size)AD.size=o.size;saveAD();open(I,vSaved(I.u.code));return true};
window.adPreview=async function(code,t,size){const I=infoOf(code);if(!I)return null;const keep=AD.size;AD.size=size||'post';const cv=document.createElement('canvas');try{await draw(cv,I,vSaved(I.u.code),t||AD.t)}finally{AD.size=keep}return cv};
window.adDesc=function(code){const I=infoOf(code);if(!I)return null;const d=D(I,vSaved(I.u.code));return{code:I.u.code,kind:d.kind,area:d.area,ex:d.ex,fl:d.fl,bld:d.bld,view:d.view,gross:I.gross}};
window.adOpen=function(){const I=unitInfo();if(!I)return;viewAsk(I.u,v=>open(I,v),{p:'الفيو هيظهر على الصورة وفي النصوص. اختار واحد أو أكتر، أو اكتبه بنفسك.',b:'اعمل الصورة الإعلانية'})};
window.adDraw=draw;window.adCaps=caps;
})();

