/* 📝 ورقة كاتب العقود – بيمنت العقد بس
   بتحوّل البيمنت لجدول الأقساط بنفس شكل جدول العقد (ملحق): عدد الأقساط بالأرقام والحروف، نوع القسط،
   قيمة القسط بالأرقام والحروف، الإجمالي، وتاريخ الاستحقاق – ومعاها مراجعة إن المجاميع مظبوطة. */
(function(){
const AR='٠١٢٣٤٥٦٧٨٩',ar=s=>String(s).replace(/\d/g,d=>AR[d]);
const ONES=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
const TENS=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
const HUN=['','مائة','مائتان','ثلاثمائة','أربعمائة','خمسمائة','ستمائة','سبعمائة','ثمانمائة','تسعمائة'];
/* أقل من 1000 – c=true لو بعدها اسم مضاف (ألف/مليون/جنيه) علشان مائتان تبقى مائتا */
function w3(n,c){const h=Math.floor(n/100),t=n%100,p=[];
 if(h)p.push(h===2&&c&&!t?'مائتا':HUN[h]);
 if(t){if(t<20)p.push(ONES[t]);else{const o=t%10,tt=Math.floor(t/10);p.push(o?ONES[o]+' و'+TENS[tt]:TENS[tt])}}
 return p.join(' و')}
function scale(n,one,two,few,many,acc){/* n من 1 لـ 999 */
 if(n===1)return one;if(n===2)return two;const t=n%100;
 if(t>=3&&t<=10)return w3(n)+' '+few;
 if(t===0)return w3(n,true)+' '+one;/* مائة ألف / مائتا ألف */
 if(t===1||t===2)return w3(n-t,true)+' و'+(t===1?one:two);
 return w3(n)+' '+acc}
function words(n){n=Math.round(+n||0);if(!n)return 'صفر';const p=[];
 const b=Math.floor(n/1e9),m=Math.floor(n%1e9/1e6),th=Math.floor(n%1e6/1e3),r=n%1e3;
 if(b)p.push(scale(b,'مليار','ملياران','مليارات','','ملياراً'));
 if(m)p.push(scale(m,'مليون','مليونان','ملايين','','مليوناً'));
 if(th)p.push(scale(th,'ألف','ألفان','آلاف','','ألفاً'));
 if(r)p.push(w3(r,true));
 return p.join(' و')}
/* تمييز كلمة جنيه حسب آخر الرقم */
function egp(n){n=Math.round(+n||0);const r=n%100,lastBlk=n%1000;
 if(n===1)return 'جنيه واحد';if(n===2)return 'جنيهان';
 if(lastBlk===0||r===0)return words(n).replace(/(ألفان|مليونان|ملياران)$/,m=>m.slice(0,-1))+' جنيه';
 if(r>=3&&r<=10)return words(n)+' جنيهات';
 if(r===1||r===2)return words(n)+' جنيه';
 return words(n)+' جنيهاً'}
const fq=n=>'فقط '+egp(n)+' لاغير';
const cnt=n=>n===1?'وحيد':n===2?'اثنان':words(n);
const dA=d=>ar(d.getUTCFullYear()+'/'+(d.getUTCMonth()+1)+'/'+d.getUTCDate());
const nA=n=>ar(Math.round(n));
const ym=d=>d.getUTCFullYear()*12+d.getUTCMonth();
const TYP={1:'شهري',3:'ربع سنوي',6:'نصف سنوي',12:'سنوي'};
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
function noteOf(l){l=strip(l);const m=l.match(/[–-]\s*([\u0600-\u06FF][^]*)$/);return m?m[1]:l}
/* بيبني صفوف جدول العقد من PLAN_X */
function build(P){const r=P.r,E=(P.ent||[]).map(e=>({d:e.d,a:Math.round(e.a),l:e.l,reg:/^\d+(st|nd|rd|th) Installment/.test(strip(e.l))}));
 const regs=E.filter(e=>e.reg),out=[];let step=3;
 if(regs.length>1){const g={};for(let i=1;i<regs.length;i++){const k=ym(regs[i].d)-ym(regs[i-1].d);g[k]=(g[k]||0)+1}step=+Object.keys(g).sort((a,b)=>g[b]-g[a])[0]||3}
 /* الأقساط العادية المتتالية بنفس المبلغ ونفس الفترة = سطر واحد */
 for(let i=0;i<regs.length;){let j=i+1;while(j<regs.length&&regs[j].a===regs[i].a&&ym(regs[j].d)-ym(regs[j-1].d)===step)j++;
  const n=j-i;out.push({n,a:regs[i].a,d:regs[i].d,typ:n>1?(TYP[step]||('كل '+ar(step)+' شهور')):'',from:n>1,note:n>1?'من \u2066'+dA(regs[i].d)+'\u2069 لحد \u2066'+dA(regs[j-1].d)+'\u2069':i===0?'القسط الأول':j===regs.length?'القسط الأخير':''});i=j}
 E.filter(e=>!e.reg).forEach(e=>out.push({n:1,a:e.a,d:e.d,typ:'',note:noteOf(e.l)}));
 if(r&&r.del)out.push({n:1,a:Math.round(r.del),d:null,typ:'',note:'ما قبل الاستلام'});
 out.sort((x,y)=>(x.d?+x.d:9e15)-(y.d?+y.d:9e15));
 return out}
window.ctwRows=build;window.ctwWords=fq;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
window.ctwInner=function(P,meta){P=P||window.PLAN_X;meta=meta||{};const rows=build(P),r=P.r,net=Math.round(P.netShow||P.net),dp=Math.round(r.dp||0);
 const tot=rows.reduce((s,x)=>s+x.n*x.a,0),nI=rows.reduce((s,x)=>s+x.n,0),okSum=Math.abs(dp+tot-net)<=1;
 const tr=rows.map(x=>`<tr><td class="c">${nA(x.n)}</td><td>${cnt(x.n)}</td><td class="c">${x.typ||'<span class="dash">—</span>'}</td><td class="c nb">${nA(x.a)}<small>جنيه</small></td><td class="w">${fq(x.a)}</td><td class="c nb">${nA(x.n*x.a)}<small>جنيه</small></td><td class="c">${x.d?(x.from?'ابتداءً من<br>':'')+dA(x.d):'ما قبل الاستلام'}${x.note?'<div class="nt">'+esc(x.note)+'</div>':''}</td></tr>`).join('');
 return `<div class="pg">
<div class="hd"><img src="${meta.logoMA||'media/logo_ma_green.png'}" alt="" onerror="this.style.visibility='hidden'"><h1>جدول أقساط العقد – ملحق السداد<small>نقل مباشر لجدول العقد • ${esc(meta.sys||'')}</small><span class="tag">بيمنت العقد</span></h1><img src="${meta.logoPal||'media/logo_pal_green.png'}" alt="" onerror="this.style.visibility='hidden'"></div>
<div class="info">
<div><b>اسم العميل</b><span>${esc(meta.name||'—')}</span></div><div><b>كود الوحدة</b><span dir="ltr">${esc(meta.code||'')}</span></div><div><b>تاريخ التعاقد</b><span>${dA(P.c0)}</span></div>
<div><b>الإجمالي بعد الخصم</b><span>${nA(net)} جنيه</span></div><div><b>عدد الأقساط</b><span>${nA(nI)} قسط</span></div><div><b>Ref. No.</b><span dir="ltr">${esc(meta.ref||'—')}</span></div>
</div>
<h2>التفقيط – للعقد <small style="font-weight:700;font-size:12px">(المقدم بيتدفع يوم التعاقد ${dA(P.c0)} وبيتكتب في بند الثمن – مش من ضمن جدول الأقساط)</small></h2><table class="tq"><tbody>${[['إجمالي سعر الوحدة بعد الخصم',net],['المقدم (Down Payment)',dp],['المتبقي للتقسيط (السعر – المقدم)',net-dp]].map(([t,v])=>`<tr><th>${t}</th><td class="c nb">${nA(v)}<small>جنيه</small></td><td class="w">${typeof tqMoney==='function'?tqMoney(v):fq(v)}</td></tr>`).join('')}</tbody></table>

<h2>جدول الأقساط – انقله زي ما هو في العقد</h2>
<table><thead><tr><th colspan="2">عدد الأقساط</th><th rowspan="2">نوع القسط</th><th colspan="2">قيمة القسط</th><th rowspan="2">الإجمالي</th><th rowspan="2">تاريخ استحقاق القسط</th></tr>
<tr><th>بالأرقام</th><th>بالحروف</th><th>بالأرقام</th><th>بالحروف</th></tr></thead><tbody>${tr}</tbody></table>
<div class="tt">إجمالي الأقساط مبلغ وقدره ${nA(tot)} جنيهاً (${fq(tot)})</div>
<div class="ck"><b>مراجعة قبل الطباعة:</b><br>
<span class="${okSum?'ok':'bad'}">المقدم ${nA(dp)} + إجمالي الأقساط ${nA(tot)} = ${nA(dp+tot)} ${okSum?'=':'≠'} الإجمالي بعد الخصم ${nA(net)}</span><br>
<span class="ok">عدد الأقساط ${nA(nI)} (${rows.length>1?'في '+nA(rows.length)+' سطور':''}) • الصيانة والمقايسات مش من ضمن الجدول</span><br>
<span>الملاحظات الصغيرة تحت التاريخ للمراجعة بس – متتكتبش في العقد.</span></div>
<div class="ft"><span>اتعملت من برنامج بيمنت بالميرا • ${dA(new Date())}</span><span>Designed by JORA</span></div>
</div>`};
window.ctwCSS=`.ctwP,.ctwP *{box-sizing:border-box}.ctwP{direction:rtl;text-align:right;font-family:Cairo,'Segoe UI',Tahoma,sans-serif;color:#000;margin:0;background:#fff;font-size:15px}
.ctwP .pg{max-width:190mm;margin:0 auto;padding:0}
.ctwP .hd{display:flex;align-items:center;justify-content:space-between;border-bottom:3px double #000;padding-bottom:8px}
.ctwP .hd img{height:42px}.ctwP .hd h1{margin:0;font-size:23px;font-weight:900;text-align:center;flex:1}
.ctwP .hd h1 small{display:block;font-size:13px;font-weight:700;color:#333}
.ctwP .tag{display:inline-block;border:2px solid #000;border-radius:999px;padding:1px 12px;font-size:12px;font-weight:800;margin-top:4px}
.ctwP .info{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:2px solid #000;margin:8px 0;border-radius:6px;overflow:hidden}
.ctwP .info div{padding:6px 10px;border-left:1px solid #000;border-bottom:1px solid #000;font-size:14px}.ctwP .info div:nth-child(3n){border-left:0}
.ctwP .info b{display:block;font-size:11px;color:#333;font-weight:700}.ctwP .info span{font-weight:900;font-size:16px}
.ctwP h2{font-size:16px;margin:10px 0 5px;font-weight:900;border-right:6px solid #000;padding-right:8px}
.ctwP .dp{border:2px solid #000;border-radius:6px;padding:8px 12px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;font-size:15px}
.ctwP .dp .v{font-weight:900;font-size:20px}
.ctwP table{width:100%;border-collapse:collapse;border:2.5px solid #000}
.ctwP th,.ctwP td{border:1.5px solid #000;padding:5px 6px;vertical-align:middle}
.ctwP th{background:#e6e6e6;font-weight:900;font-size:14px}
.ctwP td{font-size:15px;font-weight:700}
.ctwP .c{text-align:center}.ctwP .nb{font-weight:900;font-size:17px;white-space:nowrap}.ctwP .nb small{display:block;font-size:11px;font-weight:700}
.ctwP .w{font-size:14px;line-height:1.5}
.ctwP .nt{font-size:11px;font-weight:600;color:#333;border-top:1px dashed #777;margin-top:4px;padding-top:2px}
.ctwP .dash{font-weight:900}
.ctwP table.tq{margin-bottom:4px}.ctwP table.tq th{width:30%;text-align:right;font-size:14px}.ctwP table.tq td.nb{width:18%}.ctwP table.tq td.w{font-size:14px}
.ctwP .tt{border:2.5px solid #000;border-top:0;padding:10px 12px;font-size:16px;font-weight:900;line-height:1.8}
.ctwP .ck{margin-top:8px;border:2px dashed #000;border-radius:6px;padding:8px 12px;font-size:13.5px;line-height:1.9}
.ctwP .ck b{font-weight:900}.ctwP .ok:before{content:'✔ '}.ctwP .bad:before{content:'✖ '}.ctwP .bad{font-weight:900;text-decoration:underline}
.ctwP .ft{display:flex;justify-content:space-between;margin-top:4px;font-size:10.5px;color:#444}`;
window.ctwHTML=function(P,meta){return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;900&display=swap"><title>ورقة كاتب العقود – ${esc(meta.code||'')}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
@page{size:A4;margin:12mm}
*{box-sizing:border-box}body{font-family:Cairo,'Segoe UI',Tahoma,sans-serif;color:#000;margin:0;background:#fff;font-size:15px}
.pg{max-width:190mm;margin:0 auto;padding:0}
.hd{display:flex;align-items:center;justify-content:space-between;border-bottom:3px double #000;padding-bottom:8px}
.hd img{height:42px}.hd h1{margin:0;font-size:23px;font-weight:900;text-align:center;flex:1}
.hd h1 small{display:block;font-size:13px;font-weight:700;color:#333}
.tag{display:inline-block;border:2px solid #000;border-radius:999px;padding:1px 12px;font-size:12px;font-weight:800;margin-top:4px}
.info{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:2px solid #000;margin:8px 0;border-radius:6px;overflow:hidden}
.info div{padding:6px 10px;border-left:1px solid #000;border-bottom:1px solid #000;font-size:14px}.info div:nth-child(3n){border-left:0}
.info b{display:block;font-size:11px;color:#333;font-weight:700}.info span{font-weight:900;font-size:16px}
h2{font-size:16px;margin:10px 0 5px;font-weight:900;border-right:6px solid #000;padding-right:8px}
.dp{border:2px solid #000;border-radius:6px;padding:8px 12px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;font-size:15px}
.dp .v{font-weight:900;font-size:20px}
table{width:100%;border-collapse:collapse;border:2.5px solid #000}
th,td{border:1.5px solid #000;padding:5px 6px;vertical-align:middle}
th{background:#e6e6e6;font-weight:900;font-size:14px}
td{font-size:15px;font-weight:700}
.c{text-align:center}.nb{font-weight:900;font-size:17px;white-space:nowrap}.nb small{display:block;font-size:11px;font-weight:700}
.w{font-size:14px;line-height:1.5}
.nt{font-size:11px;font-weight:600;color:#333;border-top:1px dashed #777;margin-top:4px;padding-top:2px}
.dash{font-weight:900}
table.tq{margin-bottom:4px}table.tq th{width:30%;text-align:right;font-size:14px}table.tq td.nb{width:18%}table.tq td.w{font-size:14px}
.tt{border:2.5px solid #000;border-top:0;padding:10px 12px;font-size:16px;font-weight:900;line-height:1.8}
.ck{margin-top:8px;border:2px dashed #000;border-radius:6px;padding:8px 12px;font-size:13.5px;line-height:1.9}
.ck b{font-weight:900}.ok:before{content:'✔ '}.bad:before{content:'✖ '}.bad{font-weight:900;text-decoration:underline}
.ft{display:flex;justify-content:space-between;margin-top:4px;font-size:10.5px;color:#444}
.bar{position:sticky;top:0;background:#0b3d36;color:#fff;padding:10px;text-align:center;font-weight:800}
.bar button{font:inherit;background:#fff;color:#0b3d36;border:0;border-radius:10px;padding:8px 18px;margin:0 6px;cursor:pointer;font-weight:900}
@media print{.bar{display:none}.pg{padding:0}}
</style></head><body>
<div class="bar">ورقة داخلية لكاتب العقود <button onclick="print()">🖨️ اطبع / احفظ PDF</button></div>
`+window.ctwInner(P,meta)+'</body></html>'};

window.ctwOK=function(){const P=window.PLAN_X;return !!(P&&P.r&&!(P.S&&P.S.cash)&&typeof isOwner==='function'&&isOwner()&&typeof CT!=='undefined'&&CT.on)};
window.ctwMeta=function(){const P=window.PLAN_X;let ref='';try{ref=(refHTML()||'').replace(/<[^>]+>/g,'').replace('Ref. No.','').trim()}catch(e){}
 const meta={name:(document.getElementById('name')||{}).value||'',code:(P.I&&P.I.u&&P.I.u.code)||((document.getElementById('code')||{}).value||'').toUpperCase(),ref,sys:(P.S&&(P.S.t||P.S.n+' سنين'))||'',logoMA:location.origin+location.pathname.replace(/[^/]*$/,'')+'media/logo_ma_green.png',logoPal:location.origin+location.pathname.replace(/[^/]*$/,'')+'media/logo_pal_green.png'};
 return meta};
})();
