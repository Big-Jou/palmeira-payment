/* 🧩 بيمنت مخصص – السيلز بيفصّل البيمنت بنفسه:
   - بنّاء سريع: عدد السنين، التكرار، المقدم، دفعة بعد 6 شهور، دفعة الاستلام، أول قسط بعد كام شهر
   - جدول قابل للتعديل: تاريخ كل قسط، المبلغ أو النسبة، إضافة/حذف أي دفعة
   - أي سطر اتعدل بإيد بيتقفل 🔒، والفرق بيتوزع على الباقي بزرار
   - الصيانة والمقايسات زي ما هي – بس ممكن يحدد تاريخهم */
(function(){
const $=id=>document.getElementById(id);
const r100u=x=>Math.ceil(x/100)*100;/* التقريب لصالح الشركة */
const isoD=d=>d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0');
const pD=s=>{const m=String(s||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?new Date(Date.UTC(+m[1],+m[2]-1,+m[3])):null};
const addMo=(d,n)=>{const x=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1));const last=new Date(Date.UTC(x.getUTCFullYear(),x.getUTCMonth()+1,0)).getUTCDate();x.setUTCDate(Math.min(d.getUTCDate(),last));return x};
const fm=n=>Math.round(n).toLocaleString('en-US');
const KL={i:'قسط',p:'باقي المقدم',s:'دفعة بعد كام شهر',y:'دفعة سنوية',d:'دفعة الاستلام',x:'دفعة (اكتب اسمها)'};
window.CU=window.CU||{y:5,st:3,f:3,dp:'10%',dp2:{on:false,v:'5%',m:3},six:{on:false,v:'5%',m:6},yr:{on:false,v:'5%',m:12,n:0},del:{on:true,v:'10%',m:33},inc:0,rows:[],mq:'',ms:'',net:0};
const C0=()=>{try{return pD($('contract').value)||new Date()}catch(e){return new Date()}};
/* قيمة مكتوبة كنسبة (10%) أو مبلغ (300000) */
const val=(s,net)=>{s=String(s||'').replace(/[,،٬\s]/g,'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));if(!s)return 0;if(/%$/.test(s))return net*(parseFloat(s)||0)/100;return parseFloat(s)||0};
const fixCU=()=>{CU.dp2=CU.dp2||{on:false,v:'5%',m:3};CU.yr=CU.yr||{on:false,v:'5%',m:12,n:0};CU.inc=+CU.inc||0};fixCU();
window.cuDP=net=>{fixCU();const all=Math.min(net,Math.max(0,Math.round(val(CU.dp,net))));return CU.dp2.on?Math.max(0,all-Math.round(val(CU.dp2.v,net))):all};
/* الحسبة اللي البرنامج بيستعملها */
window.cuCalc=function(net){CU.net=net;const dp=cuDP(net),R=CU.rows.slice().filter(r=>r.d&&r.a>0).sort((a,b)=>pD(a.d)-pD(b.d));let k=0;
 const cl=R.map(r=>r.k==='i'?(typeof ord==='function'?ord(++k):(++k)+'th')+' Installment':r.k==='s'?(()=>{const c=C0(),d=pD(r.d),m=(d.getUTCFullYear()-c.getUTCFullYear())*12+d.getUTCMonth()-c.getUTCMonth();return m+' Months Payment – <span dir="rtl">دفعة بعد '+(m===1?'شهر':m===2?'شهرين':m<=10?m+' شهور':m+' شهر')+'</span>'})():r.k==='d'?'Delivery Payment – <span dir="rtl">دفعة الاستلام</span>':r.k==='p'?'2nd Down Payment – <span dir="rtl">باقي المقدم</span>':r.k==='y'?'Annual Payment – <span dir="rtl">دفعة سنوية</span>':'Payment – <span dir="rtl">'+String(r.t||'دفعة').replace(/[<>&"]/g,'')+'</span>');
 return{dp,rows:R.map(r=>r.a),cd:R.map(r=>pD(r.d)),cl,ye:[],yd:[],del:0,rem:net-dp,cu:true}};
/* البنّاء السريع */
window.cuBuild=function(){fixCU();if(!CU.net){try{render()}catch(e){}}const N=CU.net||0;if(!N)return;
 const c0=C0(),dpAll=Math.min(N,Math.round(val(CU.dp,N))),dp2=CU.dp2.on?Math.min(dpAll,Math.round(val(CU.dp2.v,N))):0,six=CU.six.on?Math.round(val(CU.six.v,N)):0,del=CU.del.on?Math.round(val(CU.del.v,N)):0;
 const yv=CU.yr.on?Math.round(val(CU.yr.v,N)):0,yn=CU.yr.on?(+CU.yr.n||Math.max(0,(+CU.y||5)-1)):0,ym0=+CU.yr.m||12;
 const st=+CU.st||3,f=Math.max(0,+CU.f||0),end=12*(+CU.y||5),n=Math.max(1,Math.floor((end-f)/st)+1),R=N-dpAll-six-del-yv*yn;
 const mo=[];for(let i=0;i<n;i++)mo.push(f+st*i);const inc=Math.max(0,+CU.inc||0)/100,w=mo.map(m=>Math.pow(1+inc,Math.floor(Math.max(0,m-1)/12))),W=w.reduce((a,b)=>a+b,0);
 const rows=[];let used=0;for(let i=0;i<n;i++){let a=i<n-1?r100u(R*w[i]/W):R-used;rows.push({d:isoD(addMo(c0,mo[i])),k:'i',a,lk:false});used+=a}
 if(rows.length&&rows[rows.length-1].a<0){used=0;rows.forEach((r,i)=>{r.a=i<n-1?Math.floor(R*w[i]/W):R-used;used+=r.a})}
 if(dp2)rows.push({d:isoD(addMo(c0,+CU.dp2.m||3)),k:'p',a:dp2,lk:true});
 if(six)rows.push({d:isoD(addMo(c0,+CU.six.m||6)),k:'s',a:six,lk:true});
 for(let i=0;i<yn;i++)rows.push({d:isoD(addMo(c0,ym0+12*i)),k:'y',a:yv,lk:true});
 if(del)rows.push({d:isoD(addMo(c0,+CU.del.m||33)),k:'d',a:del,lk:true});
 CU.rows=rows.sort((a,b)=>pD(a.d)-pD(b.d));cuDraw();render()};
const sumRows=()=>CU.rows.reduce((s,r)=>s+(+r.a||0),0);
const diff=()=>Math.round((CU.net||0)-cuDP(CU.net||0)-sumRows());
/* توزيع الفرق على الأقساط اللي مش متقفلة */
window.cuSpread=function(){const d=diff(),U=CU.rows.filter(r=>!r.lk&&r.k==='i');if(!d)return;if(!U.length){cuLast();return}
 const per=d>0?r100u(d/U.length):-Math.floor(-d/U.length/100)*100;let left=d;U.forEach((r,i)=>{const x=i<U.length-1?per:left;r.a=Math.max(0,(+r.a||0)+x);left-=x});cuDraw();render()};
window.cuLast=function(){const d=diff();if(!d)return;const L=CU.rows.slice().sort((a,b)=>pD(a.d)-pD(b.d)).filter(r=>r.k==='i').pop()||CU.rows[CU.rows.length-1];if(!L)return;L.a=Math.max(0,(+L.a||0)+d);cuDraw();render()};
window.cuAdd=function(){const L=CU.rows.slice().sort((a,b)=>pD(a.d)-pD(b.d)).pop();const d=L?addMo(pD(L.d),+CU.st||3):addMo(C0(),3);CU.rows.push({d:isoD(d),k:'i',a:0,lk:true});cuDraw();render()};
window.cuEven=function(){const I=CU.rows.filter(r=>r.k==='i');if(!I.length)return;const T=I.reduce((s,r)=>s+(+r.a||0),0)+diff(),e=r100u(T/I.length);let u=0;I.sort((a,b)=>pD(a.d)-pD(b.d)).forEach((r,i)=>{r.a=i<I.length-1?e:T-u;u+=r.a;r.lk=false});cuDraw();render()};
window.cuShift=function(m){CU.rows.forEach(r=>{const d=pD(r.d);if(d)r.d=isoD(addMo(d,m))});cuDraw();render()};
/* انسخ أي نظام جاهز كنقطة بداية وعدّل عليه */
window.cuFrom=function(k){if(!k||!SYS[k])return;const keep=sel;try{pick(k);render();const P=window.PLAN_X;if(!P||!P.r)throw 0;const N=Math.round(P.net||CU.net);const c0=C0(),strip=t=>String(t||'').replace(/<[^>]+>/g,'').trim();
 const rows=(P.ent||[]).map(e=>{const l=strip(e.l);const k2=/^\d+(st|nd|rd|th) Installment/.test(l)?'i':/2nd Down/i.test(l)?'p':/Months? Payment/i.test(l)?'s':/Delivery/i.test(l)?'d':/Annual|Year/i.test(l)?'y':'x';return{d:isoD(e.d),k:k2,a:Math.round(e.a),lk:k2!=='i',t:k2==='x'?(l.split('–').pop().trim()||l):''}});
 if(P.r.del)rows.push({d:isoD(addMo(c0,33)),k:'d',a:Math.round(P.r.del),lk:true});
 CU.rows=rows;CU.dp=String(Math.round(P.r.dp||0));CU.dp2.on=false;pick('cu');cuDraw();render();try{say('✅ اتنسخ نظام '+(SYS[k].t||k)+' – عدّل عليه زي ما انت عايز')}catch(e){}}catch(e){try{pick(keep||'cu')}catch(x){}}};
window.cuUnlock=function(){CU.rows.forEach(r=>{if(r.k==='i')r.lk=false});cuDraw()};
/* الواجهة */
const st=document.createElement('style');st.textContent=`
#cuBox{margin:12px 0;border:2px solid #0f5c52;border-radius:16px;background:#fbfaf6;padding:14px;display:none}
#cuBox h4{margin:0 0 10px;font-size:17px;color:#0f5c52;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
#cuBox .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
#cuBox label{display:block;font-size:12.5px;font-weight:800;color:#56655f;margin:0 0 3px}
#cuBox input,#cuBox select{width:100%;box-sizing:border-box;height:40px;border:1px solid #d8d0bf;border-radius:10px;padding:0 10px;font:inherit;font-size:14.5px;background:#fff}
#cuBox .opt{background:#fff;border:1px solid #e3dccb;border-radius:12px;padding:8px}
#cuBox .opt .t{display:flex;align-items:center;gap:6px;font-weight:800;font-size:13.5px;margin-bottom:6px}
#cuBox .opt .t input{width:18px;height:18px;margin:0;accent-color:#0f5c52}
#cuBox .opt .r{display:grid;grid-template-columns:1fr 1fr;gap:6px}
#cuBox .go{border:0;border-radius:12px;height:44px;padding:0 18px;background:#0f5c52;color:#fff;font:inherit;font-weight:900;cursor:pointer}
#cuBox .sm{border:1px solid #d8d0bf;border-radius:10px;height:36px;padding:0 12px;background:#fff;font:inherit;font-weight:800;cursor:pointer;font-size:13px}
#cuBox .tw{overflow:auto;margin-top:12px;border:1px solid #e3dccb;border-radius:12px;background:#fff;max-height:460px}
#cuBox table{width:100%;border-collapse:collapse;font-size:13.5px}
#cuBox th{position:sticky;top:0;background:#0f5c52;color:#fff;padding:7px 6px;font-weight:800;z-index:1}
#cuBox td{border-bottom:1px solid #eee6d6;padding:4px}
#cuBox td input,#cuBox td select{height:34px;font-size:13.5px;padding:0 6px}
#cuBox td.n{text-align:center;color:#56655f;font-weight:800;width:30px}
#cuBox td .lk{border:0;background:none;cursor:pointer;font-size:16px;padding:0 4px}
#cuBox tr.lkd td{background:#fff8e6}
#cuBox .ft{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-top:10px;padding:10px;border-radius:12px;font-weight:800}
#cuBox .ft.ok{background:#e3f1ec;color:#0f5c52}#cuBox .ft.bad{background:#fde8e6;color:#a3261b}
#cuBox .mt{margin-top:10px}
#cuGo{width:100%;display:flex;align-items:center;gap:12px;text-align:right;border:2px dashed #c9a24a;border-radius:18px;padding:14px 16px;margin:0 0 14px;background:linear-gradient(135deg,#fffaf0,#f6ecd2);color:#14302b;font:inherit;cursor:pointer;transition:transform .15s}#cuGo:hover{transform:translateY(-1px)}#cuGo .e{font-size:30px}#cuGo b{display:block;font-size:16.5px}#cuGo small{display:block;font-size:12.5px;color:#6b5a2e;font-weight:600}#cuGo .ar{margin-inline-start:auto;font-size:22px;color:#8a6414}#cuGo.on{border-style:solid;border-color:#0f5c52;background:#e3f1ec}
#cuBox .hint2{font-size:12px;color:#6b7a75;margin-top:6px}
#cuBox,#cuBox *{color:#14302b}
#cuBox{background:#fbfaf6!important}
#cuBox input,#cuBox select{color:#14302b!important;-webkit-text-fill-color:#14302b!important;background:#fff!important;opacity:1!important;font-size:16px!important;font-weight:700;border:1.5px solid #cfc6b2!important}
#cuBox input:focus,#cuBox select:focus{outline:none;border-color:#0f5c52!important;box-shadow:0 0 0 3px #0f5c5226}
#cuBox input::placeholder{color:#9aa39f!important;-webkit-text-fill-color:#9aa39f!important;font-weight:500}
#cuBox label,#cuBox .hint2,#cuBox .sl{color:#56655f!important}#cuBox .sl{display:block;font-size:11.5px;font-weight:800;margin-bottom:2px}#cuBox input[type=checkbox]{accent-color:#0f5c52;background:#fff!important;width:20px!important;height:20px!important}
#cuBox th{color:#fff!important}
#cuBox .go,#cuBox .go *{color:#fff!important}
#cuBox td.n{font-size:12.5px;white-space:nowrap;color:#0f5c52!important}
#cuBox td.cp input{width:90px}#cuBox td.ca input{min-width:120px}
#cuBox input[type=date]{min-width:140px;direction:ltr;text-align:center}
#cuBox .ft.bad,#cuBox .ft.bad *{color:#a3261b!important}#cuBox .ft.ok,#cuBox .ft.ok *{color:#0f5c52!important}
@media (max-width:700px){
 #cuBox{padding:12px}
 #cuBox .tw{max-height:none;border:0;background:none;overflow:visible}
 #cuBox table,#cuBox tbody,#cuBox tr,#cuBox td{display:block;width:auto}
 #cuBox thead{display:none}
 #cuBox tr{display:grid;grid-template-columns:1fr 1fr;grid-template-areas:"n x" "d k" "p a";gap:8px 10px;background:#fff;border:1.5px solid #e3dccb;border-radius:14px;padding:10px 12px;margin-bottom:10px;box-shadow:0 2px 8px -4px #0002}
 #cuBox tr.lkd{background:#fff8e6;border-color:#e9cf8f}#cuBox tr.lkd td{background:none}
 #cuBox td{border:0;padding:0}
 #cuBox td[data-l]:before{content:attr(data-l);display:block;font-size:12px;font-weight:800;color:#6b7a75;margin-bottom:3px}
 #cuBox td.n{grid-area:n;align-self:center;font-size:14px;font-weight:900}
 #cuBox td.cx{grid-area:x;text-align:left}
 #cuBox td.cd{grid-area:d}#cuBox td.ck{grid-area:k}#cuBox td.cp{grid-area:p}#cuBox td.ca{grid-area:a}
 #cuBox td input,#cuBox td select{width:100%!important;min-width:0!important;height:46px}
 #cuBox td .lk{font-size:20px;padding:4px 8px}
 #cuBox .g{grid-template-columns:1fr 1fr}
 #cuBox .sm{height:42px;flex:1 1 45%}
 #cuBox .gow{grid-column:1/-1}#cuBox .go{height:52px;font-size:17px}
}`;document.head.appendChild(st);
function box(){let b=$('cuBox');if(b)return b;b=document.createElement('div');b.id='cuBox';b.className='noprint';const host=$('cards')||$('dpBox');(host&&host.parentNode?host.parentNode:document.body).insertBefore(b,host?host.nextSibling:null);return b}
window.cuDraw=function(){const b=box(),N=CU.net||0,pc=a=>N?(a/N*100).toFixed(2).replace(/\.?0+$/,'')+'%':'';
 const rows=CU.rows.map((r,i)=>({r,i})).sort((x,y)=>(pD(x.r.d)||0)-(pD(y.r.d)||0));let k=0;
 b.innerHTML=`<h4>🧩 فصّل البيمنت بنفسك <span style="font-size:12px;color:#6b7a75;font-weight:700">اكتب المقدم والدفعات بنسبة (10%) أو بمبلغ (300000)</span></h4>
 <div class="g">
  <div><label>المدة (سنين)</label><input type="number" min="1" max="15" id="cuY" value="${CU.y}"></div>
  <div><label>الأقساط كل</label><select id="cuSt"><option value="3"${CU.st==3?' selected':''}>3 شهور (كوارتر)</option><option value="1"${CU.st==1?' selected':''}>شهر</option><option value="6"${CU.st==6?' selected':''}>6 شهور</option><option value="12"${CU.st==12?' selected':''}>سنة</option></select></div>
  <div><label>أول قسط بعد (شهور من التعاقد)</label><input type="number" min="0" max="24" id="cuF" value="${CU.f}"></div>
  <div><label>المقدم (نسبة أو مبلغ)</label><input id="cuDp" value="${CU.dp}" placeholder="10% أو 300000"></div>
  <div><label>زيادة سنوية في القسط %</label><input type="number" min="0" max="50" step="0.5" id="cuInc" value="${CU.inc||0}" title="0 = أقساط متساوية"></div>
  <div><label>الخصم %</label><input type="number" min="0" max="50" step="0.5" id="cuDisc" value="${(($('disc')||{}).value)||0}"></div>
 </div>
 <div class="g mt">
  <div class="opt"><div class="t"><input type="checkbox" id="cuPO"${CU.dp2.on?' checked':''}>المقدم على دفعتين</div><div class="r"><div><small class="sl">القيمة</small><input id="cuPV" value="${CU.dp2.v}" placeholder="الجزء التاني 5%"></div><div><small class="sl">بعد كام شهر</small><input type="number" id="cuPM" min="1" max="24" value="${CU.dp2.m}" title="بعد كام شهر"></div></div></div>
  <div class="opt"><div class="t"><input type="checkbox" id="cuSO"${CU.six.on?' checked':''}>دفعة بعد كام شهر</div><div class="r"><div><small class="sl">القيمة</small><input id="cuSV" value="${CU.six.v}" placeholder="5%"></div><div><small class="sl">بعد كام شهر</small><input type="number" id="cuSM" min="1" max="60" value="${CU.six.m}" title="بعد كام شهر"></div></div></div>
  <div class="opt"><div class="t"><input type="checkbox" id="cuYO"${CU.yr.on?' checked':''}>دفعات سنوية</div><div class="r"><div><small class="sl">القيمة</small><input id="cuYV" value="${CU.yr.v}" placeholder="5% كل سنة"></div><div><small class="sl">بعد كام شهر</small><input type="number" id="cuYM" min="1" max="120" value="${CU.yr.m}" title="أول دفعة بعد كام شهر"></div></div><div style="margin-top:6px"><small class="sl">عدد الدفعات (فاضي = كل سنة)</small><input type="number" id="cuYN" min="0" max="15" value="${CU.yr.n||''}" placeholder="كل سنة"></div></div>
  <div class="opt"><div class="t"><input type="checkbox" id="cuDO"${CU.del.on?' checked':''}>دفعة الاستلام</div><div class="r"><div><small class="sl">القيمة</small><input id="cuDV" value="${CU.del.v}" placeholder="10%"></div><div><small class="sl">بعد كام شهر</small><input type="number" id="cuDM" min="1" max="120" value="${CU.del.m}" title="بعد كام شهر"></div></div></div>
  <div class="gow" style="display:flex;align-items:flex-end"><button type="button" class="go" style="width:100%" onclick="cuRead();cuBuild()">⚡ اعمل الجدول</button></div>
 </div>
 <div class="g mt"><div><label>📋 أو ابدأ من نظام جاهز وعدّل عليه</label><select id="cuFrom"><option value="">— اختار نظام —</option>${Object.keys(SYS).filter(k=>!SYS[k].cu&&!SYS[k].cash&&(typeof vis!=='function'||vis(k))).map(k=>`<option value="${k}">${SYS[k].t||k}</option>`).join('')}</select></div></div>
 <div class="hint2">الخانة التانية في كل دفعة = بعد كام شهر من التعاقد. بعد ما الجدول يتعمل تقدر تعدّل أي تاريخ أو مبلغ أو نسبة تحت.</div>
 ${CU.rows.length?`<div class="tw"><table><thead><tr><th>#</th><th>التاريخ</th><th>البيان</th><th>النسبة</th><th>المبلغ</th><th></th></tr></thead><tbody>
 ${rows.map(({r,i})=>`<tr class="${r.lk?'lkd':''}"><td class="n">${r.k==='i'?'قسط '+(++k):'★ '+KL[r.k].replace(' (اكتب اسمها)','')}</td><td data-l="التاريخ" class="cd"><input type="date" data-i="${i}" data-f="d" value="${r.d}"></td>
  <td data-l="البيان" class="ck"><select data-i="${i}" data-f="k">${Object.keys(KL).map(x=>`<option value="${x}"${r.k===x?' selected':''}>${KL[x]}</option>`).join('')}</select>${r.k==='x'?`<input data-i="${i}" data-f="t" value="${(r.t||'').replace(/"/g,'&quot;')}" placeholder="اسم الدفعة" style="margin-top:4px">`:''}</td>
  <td data-l="النسبة" class="cp"><input data-i="${i}" data-f="p" value="${pc(r.a)}" inputmode="decimal"></td>
  <td data-l="المبلغ (جنيه)" class="ca"><input data-i="${i}" data-f="a" value="${fm(r.a)}" inputmode="numeric"></td>
  <td class="cx" style="white-space:nowrap"><button type="button" class="lk" data-i="${i}" data-f="lk" title="${r.lk?'متقفل – مش هيتغير لما توزّع الفرق':'مفتوح – بيتغير لما توزّع الفرق'}">${r.lk?'🔒':'🔓'}</button><button type="button" class="lk" data-i="${i}" data-f="del" title="احذف">🗑️</button></td></tr>`).join('')}
 </tbody></table></div>
 <div id="cuFt"></div>
 <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button type="button" class="sm" onclick="cuAdd()">➕ ضيف دفعة</button><button type="button" class="sm" onclick="cuUnlock()">🔓 افتح كل الأقساط</button><button type="button" class="sm" onclick="cuEven()">⚖️ ساوي الأقساط</button><button type="button" class="sm" onclick="cuShift(-1)">⏪ قدّم كل التواريخ شهر</button><button type="button" class="sm" onclick="cuShift(1)">⏩ أخّر كل التواريخ شهر</button></div>`:''}
 <div class="g mt"><div><label>🔧 تاريخ المقايسات (اختياري)</label><input type="date" id="cuMq" value="${CU.mq||''}"></div><div><label>🛠️ تاريخ الصيانة (اختياري)</label><input type="date" id="cuMs" value="${CU.ms||''}"></div></div>
 <div class="hint2">نسبة ومبلغ الصيانة والمقايسات ثابتين زي باقي الأنظمة – هنا بتحدد التاريخ بس.</div>`;
 b.querySelectorAll('[data-i]').forEach(el=>{const i=+el.dataset.i,f=el.dataset.f,r=CU.rows[i];
  if(f==='lk')el.onclick=()=>{r.lk=!r.lk;cuDraw()};
  else if(f==='del')el.onclick=()=>{CU.rows.splice(i,1);cuDraw();render()};
  else el.onchange=()=>{if(f==='d')r.d=el.value;else if(f==='k'){r.k=el.value}else if(f==='t')r.t=el.value;
   else if(f==='a'){r.a=Math.max(0,Math.round(val(el.value,N)));r.lk=true}else if(f==='p'){const v=String(el.value).replace('%','');r.a=Math.max(0,Math.round(N*(parseFloat(v)||0)/100));r.lk=true}
   cuDraw();render()}});
 {const f=$('cuFrom');if(f)f.onchange=()=>cuFrom(f.value);const d=$('cuDisc');if(d)d.onchange=()=>{const D=$('disc');if(D){D.value=d.value;D.dispatchEvent(new Event('input',{bubbles:true}));D.dispatchEvent(new Event('change',{bubbles:true}))}render()}}
 ['cuMq','cuMs'].forEach(id=>{const e=$(id);if(e)e.onchange=()=>{CU[id==='cuMq'?'mq':'ms']=e.value;render()}});
 cuFoot()};
window.cuRead=function(){const g=id=>($(id)||{}).value;CU.y=+g('cuY')||5;CU.st=+g('cuSt')||3;CU.f=Math.max(0,+g('cuF')||0);CU.dp=g('cuDp')||'0';
 CU.six={on:!!($('cuSO')||{}).checked,v:g('cuSV')||'5%',m:+g('cuSM')||6};CU.dp2={on:!!($('cuPO')||{}).checked,v:g('cuPV')||'5%',m:+g('cuPM')||3};CU.yr={on:!!($('cuYO')||{}).checked,v:g('cuYV')||'5%',m:+g('cuYM')||12,n:+g('cuYN')||0};CU.inc=Math.max(0,+g('cuInc')||0);CU.del={on:!!($('cuDO')||{}).checked,v:g('cuDV')||'10%',m:+g('cuDM')||33}};
function cuFoot(){const f=$('cuFt');if(!f)return;const N=CU.net||0,dp=cuDP(N),s=sumRows(),d=diff();
 f.className='ft '+(d===0?'ok':'bad');
 f.innerHTML=d===0?`✅ مظبوط: المقدم ${fm(dp)} + الأقساط ${fm(s)} = ${fm(N)}`:`<span>⚠️ ${d>0?'فاضل':'زيادة'} <bdi>${fm(Math.abs(d))}</bdi> جنيه ${d>0?'محتاج يتوزع':'لازم تتشال'} (الإجمالي ${fm(N)})</span><span style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="sm" onclick="cuSpread()">وزّعه على الأقساط المفتوحة 🔓</button><button type="button" class="sm" onclick="cuLast()">حطه على آخر قسط</button></span>`}
/* زرار منفصل فوق الأنظمة: بيمنت من الصفر مش مربوطة بأي نظام */
function goBtn(on){const cards=$('cards');if(!cards)return;let g=$('cuGo');if(!g){g=document.createElement('button');g.type='button';g.id='cuGo';g.className='noprint';g.onclick=()=>{if(typeof sel!=='undefined'&&sel==='cu'){return}pick('cu');setTimeout(()=>{try{box().scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}},150)};cards.parentNode.insertBefore(g,cards)}
 let ok=false;try{ok=!!unitInfo()&&vis('cu')}catch(e){}g.style.display=ok?'flex':'none';g.classList.toggle('on',!!on);
 g.innerHTML=on?'<span class="e">🧩</span><span><b>شغال على بيمنت مخصص</b><small>اختار أي نظام تحت لو عايز ترجع للأنظمة العادية</small></span>':'<span class="e">🧩</span><span><b>فصّل بيمنت من الصفر</b><small>مش مربوطة بأي نظام – إنت اللي بتحدد المقدم والأقساط والتواريخ والمبالغ وكل الدفعات</small></span><span class="ar">←</span>'}
window.cuOK=()=>diff()===0&&CU.rows.length>0;
/* بعد كل render: نظهر/نخفي اللوحة ونحدّث المراجعة */
let lastNet=-1;
window.cuAfter=function(){const on=typeof sel!=='undefined'&&sel&&SYS[sel]&&SYS[sel].cu;const b=box();b.style.display=on?'block':'none';goBtn(on);if(!on)return;
 if(!b.innerHTML||lastNet!==CU.net){lastNet=CU.net;cuDraw()}else cuFoot()};

/* كل بيمنت مخصص مظبوط بيتسجل لوحده عند الأونر (بعد ما السيلز يبطّل تعديل بشوية) */
let svT=null;function autoSave(){clearTimeout(svT);svT=setTimeout(()=>{try{if(sel==='cu'&&cuOK()&&window.offSaveNow)offSaveNow()}catch(e){}},12000)}
const _a=window.cuAfter;window.cuAfter=function(){_a();try{if(sel==='cu'&&cuOK())autoSave()}catch(e){}};
/* 🧩 لوحة الأونر: كل البيمنتات المخصصة أول بأول */
const own=()=>typeof isOwner==='function'&&isOwner();
const ESC=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const st2=document.createElement('style');st2.textContent=`#cuOwn h2{cursor:pointer;justify-content:space-between}#cuOwn .bdg{background:#c0392b;color:#fff;border-radius:999px;padding:1px 9px;font-size:13px;margin-inline-start:8px}
#cuOwn .it{display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid #e3dccb;border-radius:12px;padding:10px 12px;margin-bottom:8px;background:#fff;flex-wrap:wrap}
#cuOwn .it.nw{border-color:#c0392b;box-shadow:0 0 0 2px rgba(192,57,43,.12)}#cuOwn .it small{display:block;color:#6b7a75}
#cuOwn .it button{border:0;border-radius:10px;padding:8px 12px;font:inherit;font-weight:800;cursor:pointer;background:#0f5c52;color:#fff;margin-inline-start:4px}#cuOwn .it button.pd{background:#17324d}`;document.head.appendChild(st2);
let LIST=[],seen=0;try{seen=+localStorage.getItem('pp-cu-seen')||0}catch(e){}
const tN=v=>{const t=Date.parse(v);return isNaN(t)?0:t};
function sec(){let x=$('cuOwn');if(x)return x;const a=$('admPanel');if(!a)return null;x=document.createElement('section');x.className='panel noprint';x.id='cuOwn';x.style.display='none';
 x.innerHTML='<h2 onclick="cuOwnTog()"><span style="display:flex;align-items:center;gap:10px"><span class="hbar"></span>🧩 البيمنتات المخصصة<span class="bdg" id="cuBdg" hidden></span></span><span style="color:var(--gold)" id="cuArr">▾</span></h2><div id="cuOB" style="display:none"><div class="hint" style="margin:0 0 10px">كل بيمنت مخصص السيلز بيعمله بيتسجل هنا لوحده – افتحه في البرنامج أو طلّعه PDF</div><div id="cuOL"><small>جاري التحميل…</small></div></div>';
 a.parentNode.insertBefore(x,a);return x}
window.cuOwnTog=function(){const b=$('cuOB');if(!b)return;const on=b.style.display==='none';b.style.display=on?'block':'none';$('cuArr').textContent=on?'▴':'▾';if(on){paint();markSeen()}};
function markSeen(){const m=LIST.reduce((a,o)=>Math.max(a,tN(o.t)),0);if(m>seen){seen=m;try{localStorage.setItem('pp-cu-seen',String(m))}catch(e){}}badge()}
function badge(){const n=LIST.filter(o=>tN(o.t)>seen).length,b=$('cuBdg');if(b){b.hidden=!n;b.textContent=n+' جديد'}}
function paint(){const L=$('cuOL');if(!L)return;if(!LIST.length){L.innerHTML='<small>لسه محدش عمل بيمنت مخصص.</small>';return}
 L.innerHTML=LIST.slice(0,60).map((o,i)=>{const t=new Date(tN(o.t));return `<div class="it${tN(o.t)>seen?' nw':''}"><div><b>${ESC(o.client||'بدون اسم')}</b> • <bdi>${ESC(o.unit)}</bdi><small>${ESC(o.by||'')} • ${t.toLocaleDateString('ar-EG')} ${t.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})} • ${ESC(String(o.system||'').replace('Custom – ','').replace(' payments',' دفعة'))} • الإجمالي ${Math.round(+o.net||0).toLocaleString('en-US')}</small></div><div><button type="button" data-o="${i}">👁️ افتحه</button><button type="button" class="pd" data-p="${i}">📄 PDF</button></div></div>`}).join('');
 L.querySelectorAll('[data-o],[data-p]').forEach(b=>b.onclick=()=>openIt(LIST[+(b.dataset.o||b.dataset.p)],!!b.dataset.p,b))}
async function openIt(o,pdf,b){const t=b.textContent;b.textContent='⏳';try{const g=await apiCall({action:'offGet',token:SES.token,id:o.id});const D=JSON.parse(g.data);if(!D||!D.st)throw 0;applyState(D.st);setTimeout(()=>{try{render();$('plan').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}if(pdf)setTimeout(()=>{try{exportPdfPlan()}catch(e){}},700)},300)}catch(e){try{say('تعذّر فتح البيمنت – جرّب تاني')}catch(x){}}b.textContent=t}
let first=true;
async function load(){if(!own()||typeof apiCall!=='function'||!(typeof sesOk==='function'&&sesOk()))return;const x=sec();if(!x)return;x.style.display='';
 try{const r=await apiCall({action:'offList',token:SES.token});if(!r||!r.ok)return;const L=(r.rows||[]).filter(o=>/^Custom/.test(String(o.system||''))).sort((a,b)=>tN(b.t)-tN(a.t));
  const nw=L.filter(o=>tN(o.t)>seen&&!LIST.some(p=>p.id===o.id));LIST=L;badge();if($('cuOB')&&$('cuOB').style.display!=='none')paint();
  if(!first&&nw.length)try{say('🧩 بيمنت مخصص جديد من '+(nw[0].by||'السيلز')+' – '+(nw[0].unit||''))}catch(e){}first=false}catch(e){}}
window.cuOwnLoad=load;setTimeout(load,4000);setInterval(load,120000);
try{Object.defineProperty(SYS.cu,'n',{get:()=>+CU.y||5,configurable:true});Object.defineProperty(SYS.cu,'cnt',{get:()=>CU.rows.length||1,configurable:true})}catch(e){}
/* نلف render علشان اللوحة تتحدّث بعده */
const _r=window.render;if(typeof _r==='function'){window.render=function(){const o=_r.apply(this,arguments);try{cuAfter()}catch(e){}return o}}
})();
