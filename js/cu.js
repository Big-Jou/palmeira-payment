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
const KL={i:'قسط',s:'دفعة بعد كام شهر',d:'دفعة الاستلام',x:'دفعة'};
window.CU=window.CU||{y:5,st:3,f:3,dp:'10%',six:{on:false,v:'5%',m:6},del:{on:true,v:'10%',m:33},rows:[],mq:'',ms:'',net:0};
const C0=()=>{try{return pD($('contract').value)||new Date()}catch(e){return new Date()}};
/* قيمة مكتوبة كنسبة (10%) أو مبلغ (300000) */
const val=(s,net)=>{s=String(s||'').replace(/[,،٬\s]/g,'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));if(!s)return 0;if(/%$/.test(s))return net*(parseFloat(s)||0)/100;return parseFloat(s)||0};
window.cuDP=net=>Math.min(net,Math.max(0,Math.round(val(CU.dp,net))));
/* الحسبة اللي البرنامج بيستعملها */
window.cuCalc=function(net){CU.net=net;const dp=cuDP(net),R=CU.rows.slice().filter(r=>r.d&&r.a>0).sort((a,b)=>pD(a.d)-pD(b.d));let k=0;
 const cl=R.map(r=>r.k==='i'?(typeof ord==='function'?ord(++k):(++k)+'th')+' Installment':r.k==='s'?(()=>{const c=C0(),d=pD(r.d),m=(d.getUTCFullYear()-c.getUTCFullYear())*12+d.getUTCMonth()-c.getUTCMonth();return m+' Months Payment – <span dir="rtl">دفعة بعد '+(m===1?'شهر':m===2?'شهرين':m<=10?m+' شهور':m+' شهر')+'</span>'})():r.k==='d'?'Delivery Payment – <span dir="rtl">دفعة الاستلام</span>':'Payment – <span dir="rtl">'+String(r.t||'دفعة').replace(/[<>&"]/g,'')+'</span>');
 return{dp,rows:R.map(r=>r.a),cd:R.map(r=>pD(r.d)),cl,ye:[],yd:[],del:0,rem:net-dp,cu:true}};
/* البنّاء السريع */
window.cuBuild=function(){const net=CU.net||0;if(!net){try{render()}catch(e){}}const N=CU.net||0;if(!N)return;
 const c0=C0(),dp=cuDP(N),six=CU.six.on?Math.round(val(CU.six.v,N)):0,del=CU.del.on?Math.round(val(CU.del.v,N)):0;
 const st=+CU.st||3,f=Math.max(0,+CU.f||0),end=12*(+CU.y||5),n=Math.max(1,Math.floor((end-f)/st)+1),R=N-dp-six-del;
 const each=r100u(R/n),rows=[];for(let i=0;i<n;i++)rows.push({d:isoD(addMo(c0,f+st*i)),k:'i',a:i<n-1?each:R-each*(n-1),lk:false});
 if(rows.length&&rows[rows.length-1].a<0){/* لو التقريب أكل آخر قسط نوزّع بالتساوي من غير تقريب */const e=Math.floor(R/n);rows.forEach((r,i)=>r.a=i<n-1?e:R-e*(n-1))}
 if(six)rows.push({d:isoD(addMo(c0,+CU.six.m||6)),k:'s',a:six,lk:true});
 if(del)rows.push({d:isoD(addMo(c0,+CU.del.m||33)),k:'d',a:del,lk:true});
 CU.rows=rows.sort((a,b)=>pD(a.d)-pD(b.d));cuDraw();render()};
const sumRows=()=>CU.rows.reduce((s,r)=>s+(+r.a||0),0);
const diff=()=>Math.round((CU.net||0)-cuDP(CU.net||0)-sumRows());
/* توزيع الفرق على الأقساط اللي مش متقفلة */
window.cuSpread=function(){const d=diff(),U=CU.rows.filter(r=>!r.lk&&r.k==='i');if(!d)return;if(!U.length){cuLast();return}
 const per=d>0?r100u(d/U.length):-Math.floor(-d/U.length/100)*100;let left=d;U.forEach((r,i)=>{const x=i<U.length-1?per:left;r.a=Math.max(0,(+r.a||0)+x);left-=x});cuDraw();render()};
window.cuLast=function(){const d=diff();if(!d)return;const L=CU.rows.slice().sort((a,b)=>pD(a.d)-pD(b.d)).filter(r=>r.k==='i').pop()||CU.rows[CU.rows.length-1];if(!L)return;L.a=Math.max(0,(+L.a||0)+d);cuDraw();render()};
window.cuAdd=function(){const L=CU.rows.slice().sort((a,b)=>pD(a.d)-pD(b.d)).pop();const d=L?addMo(pD(L.d),+CU.st||3):addMo(C0(),3);CU.rows.push({d:isoD(d),k:'i',a:0,lk:true});cuDraw();render()};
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
#cuBox .hint2{font-size:12px;color:#6b7a75;margin-top:6px}`;document.head.appendChild(st);
function box(){let b=$('cuBox');if(b)return b;b=document.createElement('div');b.id='cuBox';b.className='noprint';const host=$('cards')||$('dpBox');(host&&host.parentNode?host.parentNode:document.body).insertBefore(b,host?host.nextSibling:null);return b}
window.cuDraw=function(){const b=box(),N=CU.net||0,pc=a=>N?(a/N*100).toFixed(2).replace(/\.?0+$/,'')+'%':'';
 const rows=CU.rows.map((r,i)=>({r,i})).sort((x,y)=>(pD(x.r.d)||0)-(pD(y.r.d)||0));let k=0;
 b.innerHTML=`<h4>🧩 فصّل البيمنت بنفسك <span style="font-size:12px;color:#6b7a75;font-weight:700">اكتب المقدم والدفعات بنسبة (10%) أو بمبلغ (300000)</span></h4>
 <div class="g">
  <div><label>المدة (سنين)</label><input type="number" min="1" max="15" id="cuY" value="${CU.y}"></div>
  <div><label>الأقساط كل</label><select id="cuSt"><option value="3"${CU.st==3?' selected':''}>3 شهور (كوارتر)</option><option value="1"${CU.st==1?' selected':''}>شهر</option><option value="6"${CU.st==6?' selected':''}>6 شهور</option><option value="12"${CU.st==12?' selected':''}>سنة</option></select></div>
  <div><label>أول قسط بعد (شهور من التعاقد)</label><input type="number" min="0" max="24" id="cuF" value="${CU.f}"></div>
  <div><label>المقدم (نسبة أو مبلغ)</label><input id="cuDp" value="${CU.dp}" placeholder="10% أو 300000"></div>
 </div>
 <div class="g mt">
  <div class="opt"><div class="t"><input type="checkbox" id="cuSO"${CU.six.on?' checked':''}>دفعة بعد كام شهر</div><div class="r"><input id="cuSV" value="${CU.six.v}" placeholder="5%"><input type="number" id="cuSM" min="1" max="60" value="${CU.six.m}" title="بعد كام شهر"></div></div>
  <div class="opt"><div class="t"><input type="checkbox" id="cuDO"${CU.del.on?' checked':''}>دفعة الاستلام</div><div class="r"><input id="cuDV" value="${CU.del.v}" placeholder="10%"><input type="number" id="cuDM" min="1" max="120" value="${CU.del.m}" title="بعد كام شهر"></div></div>
  <div style="display:flex;align-items:flex-end"><button type="button" class="go" style="width:100%" onclick="cuRead();cuBuild()">⚡ اعمل الجدول</button></div>
 </div>
 <div class="hint2">الخانة التانية في كل دفعة = بعد كام شهر من التعاقد. بعد ما الجدول يتعمل تقدر تعدّل أي تاريخ أو مبلغ أو نسبة تحت.</div>
 ${CU.rows.length?`<div class="tw"><table><thead><tr><th>#</th><th>التاريخ</th><th>البيان</th><th>النسبة</th><th>المبلغ</th><th></th></tr></thead><tbody>
 ${rows.map(({r,i})=>`<tr class="${r.lk?'lkd':''}"><td class="n">${r.k==='i'?++k:'★'}</td><td><input type="date" data-i="${i}" data-f="d" value="${r.d}"></td>
  <td><select data-i="${i}" data-f="k">${Object.keys(KL).map(x=>`<option value="${x}"${r.k===x?' selected':''}>${KL[x]}</option>`).join('')}</select>${r.k==='x'?`<input data-i="${i}" data-f="t" value="${(r.t||'').replace(/"/g,'&quot;')}" placeholder="اسم الدفعة" style="margin-top:4px">`:''}</td>
  <td><input data-i="${i}" data-f="p" value="${pc(r.a)}" inputmode="decimal" style="width:80px"></td>
  <td><input data-i="${i}" data-f="a" value="${fm(r.a)}" inputmode="numeric" style="min-width:110px"></td>
  <td style="white-space:nowrap"><button type="button" class="lk" data-i="${i}" data-f="lk" title="${r.lk?'متقفل – مش هيتغير لما توزّع الفرق':'مفتوح – بيتغير لما توزّع الفرق'}">${r.lk?'🔒':'🔓'}</button><button type="button" class="lk" data-i="${i}" data-f="del" title="احذف">🗑️</button></td></tr>`).join('')}
 </tbody></table></div>
 <div id="cuFt"></div>
 <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button type="button" class="sm" onclick="cuAdd()">➕ ضيف دفعة</button><button type="button" class="sm" onclick="cuUnlock()">🔓 افتح كل الأقساط</button></div>`:''}
 <div class="g mt"><div><label>🔧 تاريخ المقايسات (اختياري)</label><input type="date" id="cuMq" value="${CU.mq||''}"></div><div><label>🛠️ تاريخ الصيانة (اختياري)</label><input type="date" id="cuMs" value="${CU.ms||''}"></div></div>
 <div class="hint2">نسبة ومبلغ الصيانة والمقايسات ثابتين زي باقي الأنظمة – هنا بتحدد التاريخ بس.</div>`;
 b.querySelectorAll('[data-i]').forEach(el=>{const i=+el.dataset.i,f=el.dataset.f,r=CU.rows[i];
  if(f==='lk')el.onclick=()=>{r.lk=!r.lk;cuDraw()};
  else if(f==='del')el.onclick=()=>{CU.rows.splice(i,1);cuDraw();render()};
  else el.onchange=()=>{if(f==='d')r.d=el.value;else if(f==='k'){r.k=el.value}else if(f==='t')r.t=el.value;
   else if(f==='a'){r.a=Math.max(0,Math.round(val(el.value,N)));r.lk=true}else if(f==='p'){const v=String(el.value).replace('%','');r.a=Math.max(0,Math.round(N*(parseFloat(v)||0)/100));r.lk=true}
   cuDraw();render()}});
 ['cuMq','cuMs'].forEach(id=>{const e=$(id);if(e)e.onchange=()=>{CU[id==='cuMq'?'mq':'ms']=e.value;render()}});
 cuFoot()};
window.cuRead=function(){const g=id=>($(id)||{}).value;CU.y=+g('cuY')||5;CU.st=+g('cuSt')||3;CU.f=Math.max(0,+g('cuF')||0);CU.dp=g('cuDp')||'0';
 CU.six={on:!!($('cuSO')||{}).checked,v:g('cuSV')||'5%',m:+g('cuSM')||6};CU.del={on:!!($('cuDO')||{}).checked,v:g('cuDV')||'10%',m:+g('cuDM')||33}};
function cuFoot(){const f=$('cuFt');if(!f)return;const N=CU.net||0,dp=cuDP(N),s=sumRows(),d=diff();
 f.className='ft '+(d===0?'ok':'bad');
 f.innerHTML=d===0?`✅ مظبوط: المقدم ${fm(dp)} + الأقساط ${fm(s)} = ${fm(N)}`:`<span>⚠️ ${d>0?'فاضل':'زيادة'} <bdi>${fm(Math.abs(d))}</bdi> جنيه ${d>0?'محتاج يتوزع':'لازم تتشال'} (الإجمالي ${fm(N)})</span><span style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="sm" onclick="cuSpread()">وزّعه على الأقساط المفتوحة 🔓</button><button type="button" class="sm" onclick="cuLast()">حطه على آخر قسط</button></span>`}
window.cuOK=()=>diff()===0&&CU.rows.length>0;
/* بعد كل render: نظهر/نخفي اللوحة ونحدّث المراجعة */
let lastNet=-1;
window.cuAfter=function(){const on=typeof sel!=='undefined'&&sel&&SYS[sel]&&SYS[sel].cu;const b=box();b.style.display=on?'block':'none';if(!on)return;
 if(!b.innerHTML||lastNet!==CU.net){lastNet=CU.net;cuDraw()}else cuFoot()};
/* نلف render علشان اللوحة تتحدّث بعده */
const _r=window.render;if(typeof _r==='function'){window.render=function(){const o=_r.apply(this,arguments);try{cuAfter()}catch(e){}return o}}
})();
