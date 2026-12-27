/* نقشة الخيامية + كروت الدعوة والنتيجة */
(function(){
const B=window.BRAND,C=Object.assign({n:'#1C2046',r:'#B3262E',s:'#F2B632',t:'#1B7F79',w:'#FFFFFF',n2:'#2B3163',m:'#D5D9EE'},B.card);
const pet=(a,r1,r2,w,f)=>`<path transform="rotate(${a} 60 60)" d="M60 ${60-r1}Q${60+w} ${60-(r1+r2)/2} 60 ${60-r2}Q${60-w} ${60-(r1+r2)/2} 60 ${60-r1}Z" fill="${f}"/>`;
const ring=(n,o,...a)=>Array.from({length:n},(_,i)=>pet(i*360/n+o,...a)).join('');
const sq=(s,r,f)=>`<rect x="${60-s/2}" y="${60-s/2}" width="${s}" height="${s}" transform="rotate(${r} 60 60)" fill="${f}"/>`;
const corner=[[0,0],[120,0],[0,120],[120,120]].map(([x,y])=>`<g transform="translate(${x-60} ${y-60})">${sq(38,0,C.t)}${sq(38,45,C.t)}${ring(8,0,4,21,7,C.w)}<circle cx="60" cy="60" r="5" fill="${C.s}"/></g>`).join('');
const tile=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="240" height="240"><rect width="120" height="120" fill="${C.r}"/><path d="M60 0L120 60L60 120L0 60Z" fill="none" stroke="${C.s}" stroke-width="2.5"/>${corner}${sq(66,0,C.n)}${sq(66,45,C.n)}${ring(8,22.5,14,40,11,C.s)}${ring(8,0,10,36,12,C.w)}<circle cx="60" cy="60" r="10" fill="${C.r}"/><circle cx="60" cy="60" r="4" fill="${C.s}"/></svg>`;
const url='data:image/svg+xml,'+encodeURIComponent(B.tile||tile);
const img=(src,co)=>new Promise(r=>{if(!src)return r(null);const i=new Image();if(co)i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
const fit=(x,t,max,size,font='Lalezar')=>{do{x.font=size+'px '+font;size-=2}while(x.measureText(t).width>max&&size>18);x.fillText(t,540,x._y)};
async function base(w,h){
  await Promise.all([document.fonts.load('60px Lalezar','دورة A1'),document.fonts.load('500 30px Readex','دورة A1')]);
  const c=document.createElement('canvas');c.width=w;c.height=h;c.className='card';const x=c.getContext('2d');x.direction='rtl';x.textAlign='center';
  x.fillStyle=C.n;x.fillRect(0,0,w,h);const t=await img(url);if(t){for(let i=0;i<w;i+=135)x.drawImage(t,i,0,135,135)}
  x.fillStyle=C.s;x.fillRect(0,135,w,8);x.fillStyle=C.r;for(let i=0;i<w;i+=90){x.beginPath();x.moveTo(i,143);x.lineTo(i+45,193);x.lineTo(i+90,143);x.fill()}
  if(t)for(let i=0;i<w;i+=90)x.drawImage(t,i,h-90,90,90);x.fillStyle=C.s;x.fillRect(0,h-96,w,6);
  return{c,x};
}
const lg=(x,L,y,w,h)=>{const k=Math.min(w/L.width,h/L.height);x.drawImage(L,540-L.width*k/2,y,L.width*k,L.height*k)};
const svgImg=s=>img('data:image/svg+xml,'+encodeURIComponent(s));
const logo=()=>img(B.logoCard);
async function face(x,p,t,cx,cy,r){
  const ph=await img(p.photo,true);x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle=C.n2;x.fill();x.clip();
  if(ph){const k=Math.max(2*r/ph.width,2*r/ph.height);x.drawImage(ph,cx-ph.width*k/2,cy-ph.height*k/2,ph.width*k,ph.height*k)}
  else{const s=await svgImg(UI.kitSvg(t,p.num));if(s)x.drawImage(s,cx-r*.68,cy-r*.68,r*1.36,r*1.36)}
  x.restore();x.lineWidth=10;x.strokeStyle=C.s;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();
}
async function badge(x,t,cx,cy,h){const i=(t.logo&&await img(t.logo,true))||await svgImg(UI.badgeSvg(t));if(i){const k=Math.min(h*.9/i.width,h/i.height);x.drawImage(i,cx-i.width*k/2,cy-i.height*k/2,i.width*k,i.height*k)}}
async function invite(p,t,s,first){
  const{c,x}=await base(1080,1500);const L=await logo();if(L)lg(x,L,212,460,124);
  x.fillStyle=C.s;x._y=425;fit(x,'دعوة رسمية',900,82);
  x.fillStyle='#fff';x.font='400 35px Readex';x.fillText('يسعدنا دعوتك للمشاركة لاعبًا في',540,488);
  x._y=556;fit(x,s.name,960,58);
  await face(x,p,t,540,765,165);
  x.fillStyle='#fff';x._y=1018;fit(x,p.name,940,74);
  x.fillStyle=C.m;x.font='500 38px Readex';x.fillText('فريق '+t.name+(p.num?'، رقم '+p.num:''),540,1080);
  x.fillStyle=C.n2;x.fillRect(110,1120,860,205);x.fillStyle=C.s;x.font='40px Lalezar';x.fillText(first?'أول ماتش ليك':'موسم '+(s.season||''),540,1176);
  x.fillStyle='#fff';x.font='500 34px Readex';x.fillText(first?first.when:'مواعيد الماتشات هتوصلك بعد القرعة',540,1232);x.fillText(first?first.vs:(s.venue||''),540,1288);
  x.fillStyle=C.m;x.font='400 27px Readex';x.fillText(B.company+' تتمنى لك التوفيق',540,1376);return c;
}
async function result(m,h,a,s,goals){
  const{c,x}=await base(1080,1240);x.fillStyle=C.s;x._y=262;fit(x,s.name,900,56);x.fillStyle=C.m;x.font='400 34px Readex';x.fillText(m.label,540,318);
  await badge(x,h,830,480,230);await badge(x,a,250,480,230);x.fillStyle='#fff';x.font='150px Lalezar';x.direction='rtl';x.fillText(m.hs+' - '+m.as,540,535);
  if(m.hp!=null&&m.ap!=null){x.font='500 32px Readex';x.fillText('ترجيح '+m.hp+' - '+m.ap,540,590)}
  const nm=(t,cx)=>{let z=46;do{x.font=z+'px Lalezar';z-=2}while(x.measureText(t).width>400&&z>20);x.fillText(t,cx,672)};nm(h.name,830);nm(a.name,250);
  x.font='400 32px Readex';x.fillStyle=C.m;goals[0].slice(0,7).forEach((g,i)=>x.fillText(g,810,740+i*48));goals[1].slice(0,7).forEach((g,i)=>x.fillText(g,270,740+i*48));
  const L=await logo();if(L)lg(x,L,1050,330,88);return c;
}
async function share(c,name,text){
  const b=await new Promise(r=>c.toBlob(r,'image/png'));const f=new File([b],name+'.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text});return}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
window.Cards={url,invite,result,share,tile};
})();
