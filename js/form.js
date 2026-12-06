/* ===== PMB:form – استمارة حجز جاهزة (نفس ورقة الشركة) ===== */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=x=>(Math.round((+x||0)*100)/100).toLocaleString('en-US',{maximumFractionDigits:2});
const ORD=['الأرضي','الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع'];
/* تفقيط: رقم ← كلام */
const O=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
const TN=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
const HN=['','مائة','مائتان','ثلاثمائة','أربعمائة','خمسمائة','ستمائة','سبعمائة','ثمانمائة','تسعمائة'];
function u1000(n){const h=Math.floor(n/100),r=n%100,p=[];if(h)p.push(HN[h]);if(r){if(r<20)p.push(O[r]);else{const o=r%10,t=Math.floor(r/10);p.push(o?O[o]+' و'+TN[t]:TN[t])}}return p.join(' و')}
const SC=[['مليار','ملياران','مليارات'],['مليون','مليونان','ملايين'],['ألف','ألفان','آلاف']];
function words(n){n=Math.floor(Math.abs(+n||0));if(!n)return 'صفر';const parts=[],div=[1e9,1e6,1e3];
 div.forEach((d,i)=>{const q=Math.floor(n/d);n%=d;if(!q)return;const s=SC[i];parts.push(q===1?s[0]:q===2?s[1]:(q>=3&&q<=10)?u1000(q)+' '+s[2]:u1000(q)+' '+s[0])});
 if(n)parts.push(u1000(n));return parts.join(' و')}
function tafqit(v){const x=+String(v||'').replace(/[^\d.]/g,'');if(!x)return '';const g=Math.floor(x),p=Math.round((x-g)*100);return words(g)+' جنيه'+(p?' و'+words(p)+' قرش':'')+' لا غير'}
window.tafqit=tafqit;

function data(){const I=unitInfo();if(!I)return null;const u=I.u,q=u.code.split('-'),f=parseInt(q[2],10);
 const X=window.PLAN_X&&window.PLAN_X.I&&window.PLAN_X.I.u&&window.PLAN_X.I.u.code===u.code?window.PLAN_X:null,S=X?X.S:null;
 let mp=10;try{mp=mPctGet()}catch(e){}
 const sys=S?(S.cash?'كاش':String(S.t||(S.n+' سنين')).replace(/سنين/g,'سنوات')):'';
 const gd=+u.ga>0?N(u.ga):(+u.ra>0?N(u.ra)+' (روف)':'');
 const d=new Date();
 return{name:(($('name')||{}).value||'').trim(),date:String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear(),
  code:u.code,type:typeAr(u),floor:f===0?'الأرضي':(ORD[f]||String(f)),bld:String(parseInt(q[1],10)||q[1]),area:N(u.ua),garden:gd,
  total:X?N(X.netShow!=null?X.netShow:X.net)+' جنيه':'',maint:N(Math.floor((+I.gross||0)*mp/100+1e-6))+' جنيه',sys}}

const TERMS=['هذا الطلب لا يعد ضمانة حق لبيع أو شراء وحدة أو وحدات، ولكنه إبداء رغبة للشراء، ولا يعد وعدًا بالبيع وبشكل عام لا يترتب ثمة التزامات من أي نوع على الشركة ولكنه يعطي للطالب الأولوية في التمييز في اختيار الوحدات',
 'المبلغ المدفوع سيتم خصمه من ثمن الوحدة/الوحدات حال توقيع استمارة الحجز، أو سيتم رده بالكامل في حالة العدول عن الشراء في خلال مدة أقصاها 5 أيام عمل من تاريخ الإعلان عن بدء البيع',
 'لا يعتد بهذه الاستمارة في الأولوية وتمييز الحجز إلا بموجب إيصال موقع ومختوم صادر من الشركة',
 'يقر ويوافق العميل على أنه في حالة تحويل أي مبالغ مالية من خارج جمهورية مصر العربية على حساب الشركة فإن الشركة حال طلب العميل استرداد المبلغ حال لم تنطبق عليه شروط الحجز، فإن الشركة لم ولن تسلم المبلغ إلا للعميل شخصيًا أو بموجب وكالة تتيح استلام المبلغ المسترد أو تحويله على حساب بنكي للعميل داخل جمهورية مصر العربية',
 'في حال كان الإيداع في البنك أو تحرير شيك بالمبلغ فإنه لا يعتد بأي منهما إلا عند تحصيل الشيك أو تسليم الشركة إيصال إيداع المبلغ خلال 24 ساعة من تاريخ الطلب، وفي حالة عدم الدفع عن طريق الفيزا يتم خصم 2%'];
const SIGN=['العميل','مسئول المبيعات','مدير المبيعات','مدير العمليات','الإدارة المالية','مدير عام المبيعات'];

const PT=v=>(v*0.352778).toFixed(2)+'mm';
/* خانات الاستمارة: [المفتاح, الاسم, المجموعة, خيارات] */
const SRC=['فيسبوك','إنستجرام','تيك توك','إعلان ممول','ترشيح من عميل','بروكر','زيارة للمقر','معرض','مكالمة / واتساب'];
const FIELDS=[['name','اسم العميل','c'],['id','بطاقة الرقم القومي / جواز السفر','c',{ltr:1,hint:'id'}],['nat','الجنسية','c',{list:['مصري','مصرية']}],['mob','رقم الموبايل','c',{ltr:1,type:'tel',hint:'mob'}],['job','الوظيفة','c'],['mail','الإيميل','c',{ltr:1,type:'email'}],['addr','عنوان الإقامة','c'],['addr2','عنوان المراسلات','c',{same:1}],['src','مصدر العميل','c',{list:SRC}],
 ['bco','اسم شركة البروكر','b'],['bsales','اسم سيلز البروكر','b'],['bph','رقم تليفون سيلز البروكر','b',{ltr:1,type:'tel'}],
 ['date','تحريرا في','r',{ltr:1}],['res','قيمة الحجز (جنيه)','r',{ltr:1,num:1}],['pm','طريقة الدفع','r',{chips:['شيك بنكي','تحويل بنكي','دفع نقدي','إنستاباي','فيزا']}],['pm2','تفاصيل الدفع (البنك / رقم الشيك / المحوِّل)','r'],
 ['code','رقم الوحدة','u',{ltr:1}],['type','نوع الوحدة','u'],['floor','الطابق','u'],['bld','المبنى','u'],['area','مساحة الوحدة','u'],['gd','مساحة الحديقة إن وجدت','u'],['tot','إجمالي ثمن الوحدة','u'],['mt','وديعة الصيانة - المقايسات','u'],['sys','نظام السداد','u']];
const sp=(k,cls)=>'<span class="fv'+(cls?' '+cls:'')+'" data-k="'+k+'"></span>';
const HEAD=t=>'<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+E(t)+'</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap">'+
 '<style>@page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0;background:#e9e6df}body{font-family:Cairo,Tahoma,sans-serif;color:#222;-webkit-print-color-adjust:exact;print-color-adjust:exact}'+
 '.pg{width:210mm;height:297mm;overflow:hidden;margin:0 auto;background:#fff;position:relative}.fv{font-weight:800;color:#1d2b6b;white-space:nowrap;overflow:hidden;font-size:13px}.fv.l{direction:ltr;unicode-bidi:isolate}'+
 '@media print{html,body{background:#fff}.pg{margin:0}}';
/* ===== الاستمارة العادية (زي ورقة الشركة) ===== */
function docNormal(D){const row=(lb,k,c)=>'<tr><th>'+lb+'</th><td colspan="3">'+sp(k,c)+'</td></tr>';const logo=new URL('media/logo_ma.png',document.baseURI).href;
 return HEAD('استمارة حجز - '+D.code)+
 '.pg{padding:11mm 14mm 8mm}.hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:3mm}.hd img{height:15mm}.dt{font-size:15px;font-weight:600;color:#444;display:flex;align-items:center;gap:8px}.dt .fv{min-width:40mm;border-bottom:1px dotted #888;text-align:center;display:inline-block;font-size:14px}'+
 'h2{font-size:15px;font-weight:800;margin:3.4mm 0 1.4mm;color:#222}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1.2px solid #333;height:6.6mm;padding:0 2.2mm;font-size:11.5px;vertical-align:middle;white-space:nowrap;overflow:hidden}th{font-weight:700;text-align:right;color:#333;background:#fafafa}'+
 '.kv th{width:56mm}.kv th.sub{width:32mm;text-align:center}.un th{text-align:center;font-size:10.5px;background:#fafafa;white-space:normal;line-height:1.2;height:8mm}.un td{text-align:center}.fin th{width:60mm}.fin td.w{width:60mm}td .fv{display:block}.kv .fv.l{text-align:right}'+
 'ul{margin:0;padding:0 5mm 0 0;font-size:11.2px;line-height:1.72;color:#222}li{margin-bottom:.8mm}li::marker{font-size:15px}.sg{display:flex;justify-content:space-between;margin-top:3mm}.sg div{flex:1;text-align:center;font-size:12.5px;font-weight:600;color:#333;padding-bottom:12mm}</style></head><body><div class="pg">'+
 '<div class="hd"><div class="dt">تحريرا في '+sp('date','l')+'</div><img src="'+logo+'" alt=""></div>'+
 '<h2>بيانات العميل</h2><table class="kv">'+row('اسم العميل','name')+row('بطاقة الرقم القومي / جواز السفر','id','l')+row('الجنسية','nat')+row('رقم الموبايل','mob','l')+row('الوظيفة','job')+row('الإيميل','mail','l')+row('عنوان الإقامة','addr')+row('عنوان المراسلات','addr2')+row('مصدر العميل','src')+
  '<tr><th>اسم شركة البروكر</th><td>'+sp('bco')+'</td><th class="sub">اسم سيلز البروكر</th><td>'+sp('bsales')+'</td></tr>'+row('رقم تليفون سيلز البروكر','bph','l')+'</table>'+
 '<h2>بيانات الوحدة</h2><table class="un"><tr><th>رقم الوحدة</th><th>نوع الوحدة</th><th>الطابق</th><th>المبنى</th><th>مساحة الوحدة</th><th>مساحة الحديقة إن وجدت</th></tr><tr><td>'+sp('code','l')+'</td><td>'+sp('type')+'</td><td>'+sp('floor')+'</td><td>'+sp('bld')+'</td><td>'+sp('area')+'</td><td>'+sp('gd')+'</td></tr></table>'+
 '<h2>البيانات الماليـة</h2><table class="fin"><tr><th>قيمة الحجز</th><td>'+sp('resF')+'</td><td class="w">'+sp('resw')+'</td></tr><tr><th>شيك بنكي - تحويل بنكي - دفع نقدي</th><td>'+sp('pm')+'</td><td class="w">'+sp('pm2')+'</td></tr>'+
  '<tr><th>إجمالي ثمن الوحدة</th><td>'+sp('tot')+'</td><td class="w"></td></tr><tr><th>وديعة الصيانة - المقايسات</th><td>'+sp('mt')+'</td><td class="w"></td></tr><tr><th>نظام السداد</th><td>'+sp('sys')+'</td><td class="w"></td></tr></table>'+
 '<h2>الشروط والأحكام</h2><ul>'+TERMS.map(t=>'<li>'+E(t)+'</li>').join('')+'</ul><h2>التوقيعات</h2><div class="sg">'+SIGN.map(s=>'<div>'+s+'</div>').join('')+'</div></div></body></html>'}
/* ===== استمارة السادة القضاة والمستشارين (فوق الورقة الأصلية نفسها) ===== */
function docJudges(D){const bg=new URL('media/form_judges.jpg',document.baseURI).href;
 const at=(k,x0,y0,x1,y1,al,c)=>'<span class="fv ab'+(c?' '+c:'')+'" data-k="'+k+'" style="left:'+PT(x0+1.5)+';top:'+PT(y0)+';width:'+PT(x1-x0-3)+';height:'+PT(y1-y0)+';justify-content:'+(al||'flex-start')+'"></span>';
 const C=[['name',161.4],['id',176.2],['nat',191.0],['mob',205.8],['job',220.6],['mail',235.4],['addr',250.2],['addr2',265.0],['src',279.8]];
 const U=[['code',467.8,553.1],['type',382.6,467.8],['floor',297.3,382.6],['bld',212.0,297.3],['area',126.8,212.0],['gd',41.5,126.8]];
 const FN=[['resF','resw',401.7],['pm','pm2',416.5],['tot','',431.3],['mt','',446.1],['sys','',460.9]];
 let h=HEAD('استمارة حجز القضاة والمستشارين - '+D.code)+'.bg{position:absolute;inset:0;width:100%;height:100%;display:block}.ab{position:absolute;display:flex;align-items:center;font-size:11.5px;line-height:1}.ab.l{direction:ltr}.dtc{position:absolute;background:#fff}</style></head><body><div class="pg"><img class="bg" src="'+bg+'" alt="">';
 h+='<div class="dtc" style="left:'+PT(74)+';top:'+PT(97)+';width:'+PT(60)+';height:'+PT(15)+'"></div>'+at('date',74,97,134,112,'center','l');
 C.forEach(c=>{const l=/^(id|mob|mail)$/.test(c[0]);h+=at(c[0],41.5,c[1],433.7,c[1]+14.8,l?'flex-end':'flex-start',l?'l':'')});
 U.forEach(u=>{h+=at(u[0],u[1],345.0,u[2],359.8,'center',u[0]==='code'?'l':'')});
 FN.forEach(f=>{h+=at(f[0],212.0,f[2],382.6,f[2]+14.8,'flex-start');if(f[1])h+=at(f[1],41.5,f[2],212.0,f[2]+14.8,'flex-start')});
 return h+'</div></body></html>'}

function css(){if(document.getElementById('rfCss'))return;const s=document.createElement('style');s.id='rfCss';s.textContent=`
#rfOv{position:fixed;inset:0;z-index:126;background:#e9e6df;display:flex;flex-direction:column;font-family:'Cairo',Tahoma,sans-serif;color:#14302b}
#rfOv .rfTop{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top,0px));background:#0f5c52;color:#fff;font-weight:700}
#rfOv .rfTop button{border:0;border-radius:8px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer}
#rfOv .rfTop .rfPr{background:#d9bd80;color:#2a1a00}
#rfOv .rfTop span{flex:1}
#rfOv .rfBody{flex:1;overflow:auto;display:grid;grid-template-columns:minmax(300px,390px) minmax(0,1fr);gap:16px;padding:14px;box-sizing:border-box}
#rfOv .rfSide{display:flex;flex-direction:column;gap:10px;min-width:0}
#rfOv .rfCard{background:#fff;border:1px solid #e3dccb;border-radius:14px;padding:12px 14px}
#rfOv .rfCard h4{margin:0 0 8px;font-size:14.5px;color:#0f5c52;display:flex;justify-content:space-between;align-items:center;gap:8px}
#rfOv .rfCard h4 small{font-size:12px;color:#8a978f;font-weight:700}
#rfOv .rfKind{background:#0f5c52;color:#fff;border-radius:12px;padding:9px 12px;font-size:13.5px;font-weight:700;line-height:1.6}
#rfOv .rfKind.j{background:linear-gradient(135deg,#7a1d1d,#a33a2a)}
#rfOv label.rfF{display:block;margin:0 0 8px;font-size:12.5px;font-weight:700;color:#4a5a55}
#rfOv label.rfF input{display:block;width:100%;box-sizing:border-box;margin-top:3px;border:1px solid #d8d0bf;border-radius:10px;padding:8px 10px;font:inherit;font-size:14px;font-weight:600;color:#14302b;background:#fffdf8}
#rfOv label.rfF input:focus{outline:none;border-color:#c9a24a;box-shadow:0 0 0 3px #f3e6c4}
#rfOv label.rfF input.emp{background:#fff6e6;border-color:#ecd3a0}
#rfOv label.rfF input.ltr{direction:ltr;text-align:right}
#rfOv .rfW{font-size:12px;color:#b0552a;font-weight:600;margin-top:2px;display:none}
#rfOv .rfW.on{display:block}
#rfOv .rfWords{font-size:12.5px;color:#0f5c52;font-weight:700;margin:-4px 0 8px}
#rfOv .rfChips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}
#rfOv .rfChips button{border:1px solid #cdd8d5;background:#fff;border-radius:99px;padding:5px 11px;font:inherit;font-size:12.5px;cursor:pointer;color:#14302b}
#rfOv .rfChips button.on{background:#0f5c52;color:#fff;border-color:#0f5c52}
#rfOv .rfSame{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;margin:-4px 0 8px}
#rfOv details summary{cursor:pointer;font-weight:800;color:#0f5c52;font-size:14.5px}
#rfOv details[open] summary{margin-bottom:8px}
#rfOv .rfPrev{min-width:0}
#rfOv .rfBox{margin:0 auto}
#rfOv iframe{width:794px;height:1123px;border:0;background:#fff;box-shadow:0 18px 40px -22px rgba(0,0,0,.45);display:block}
#rfOv .rfBar{height:6px;border-radius:99px;background:#eee8da;overflow:hidden;margin-top:6px}#rfOv .rfBar i{display:block;height:100%;background:#0f5c52;border-radius:99px;transition:width .25s}
@media (min-width:901px){#rfOv .rfBody{overflow:hidden}#rfOv .rfSide,#rfOv .rfPrev{overflow-y:auto;min-height:0;padding-bottom:20px}#rfOv .rfSide{padding-inline-end:4px}}
@media (max-width:900px){#rfOv .rfBody{grid-template-columns:1fr}}
@media print{#rfOv{display:none!important}}`;document.head.appendChild(s)}

function kindNow(){try{if(typeof polOn==='function'&&polOn())return 'pol';if(typeof bdOn==='function'&&bdOn()&&BD.kind==='c')return 'j'}catch(e){}return 'n'}
window.rfAllowed=()=>kindNow()!=='pol';
window.rfOpen=function(){const kind=kindNow();if(kind==='pol'){try{say('بالك الشرطة مش محتاج استمارة حجز')}catch(e){}return}
 const D=data();if(!D)return;css();let ov=document.getElementById('rfOv');if(ov)ov.remove();
 const V={name:D.name,id:'',nat:'',mob:'',job:'',mail:'',addr:'',addr2:'',src:'',bco:'',bsales:'',bph:'',date:D.date,res:'',pm:'',pm2:'',code:D.code,type:D.type,floor:D.floor,bld:D.bld,area:D.area,gd:D.garden,tot:D.total,mt:D.maint,sys:D.sys};
 const J=kind==='j',FS=FIELDS.filter(f=>!(J&&f[2]==='b'));
 const fld=f=>{const o=f[3]||{},id='rf_'+f[0];let h='<label class="rfF">'+f[1]+'<input id="'+id+'" data-k="'+f[0]+'"'+(o.type?' type="'+o.type+'"':'')+(o.num?' inputmode="decimal"':'')+(o.ltr?' class="ltr"':'')+(o.list?' list="'+id+'L"':'')+' value="'+E(V[f[0]])+'" autocomplete="off"></label>';
  if(o.list)h+='<datalist id="'+id+'L">'+o.list.map(x=>'<option value="'+E(x)+'">').join('')+'</datalist>';
  if(o.hint)h+='<div class="rfW" id="'+id+'W"></div>';if(o.num)h+='<div class="rfWords" id="rfResW"></div>';
  if(o.chips)h+='<div class="rfChips" data-for="pm">'+o.chips.map(c=>'<button type="button" data-v="'+E(c)+'">'+E(c)+'</button>').join('')+'</div>';
  if(o.same)h+='<label class="rfSame"><input type="checkbox" id="rfSame"> نفس عنوان الإقامة</label>';return h};
 const grp=(g,t)=>FS.filter(f=>f[2]===g).map(fld).join('');
 ov=document.createElement('div');ov.id='rfOv';ov.setAttribute('data-noi18n','');
 ov.innerHTML='<div class="rfTop"><button type="button" id="rfX">↩ رجوع للبيمنت</button><span>📝 استمارة حجز – '+E(D.code)+'</span><button type="button" class="rfPr" id="rfP">🖨️ طباعة / حفظ PDF</button></div>'+
  '<div class="rfBody"><div class="rfSide"><div class="rfKind'+(J?' j':'')+'">'+(J?'⚖️ استمارة حجز خاصة بالسادة القضاة والمستشارين (بالك ديل المستشارين)':'📄 استمارة الحجز العادية')+'<br><small style="font-weight:600;opacity:.85">بتتغير لوحدها حسب البيمنت</small></div>'+
   '<div class="rfCard"><h4>👤 بيانات العميل <small id="rfCnt"></small></h4><div class="rfBar"><i id="rfBarI" style="width:0"></i></div><div style="height:10px"></div>'+grp('c')+'</div>'+
   (J?'':'<div class="rfCard"><h4>🤝 البروكر <small>لو العميل جاي من بروكر</small></h4>'+grp('b')+'</div>')+
   '<div class="rfCard"><h4>💰 الحجز</h4>'+grp('r')+'</div>'+
   '<div class="rfCard"><details><summary>🏠 بيانات الوحدة والسعر (اتملت من البيمنت)</summary>'+grp('u')+'</details></div></div>'+
  '<div class="rfPrev"><div class="rfBox" id="rfBox"><iframe id="rfF" title="استمارة حجز"></iframe></div></div></div>';
 document.body.appendChild(ov);const f=ov.querySelector('#rfF'),box=ov.querySelector('#rfBox'),wrap=ov.querySelector('.rfPrev');
 f.srcdoc=J?docJudges(D):docNormal(D);
 const cl=FS.filter(x=>x[2]==='c').map(x=>x[0]);
 const paint=()=>{const d=f.contentDocument;if(!d)return;const r=String(V.res||'').replace(/[^\d.]/g,''),X=Object.assign({},V,{resF:r?Number(r).toLocaleString('en-US',{maximumFractionDigits:2})+' جنيه':'',resw:r?tafqit(r):''});
  d.querySelectorAll('.fv').forEach(e=>{e.textContent=X[e.dataset.k]||'';e.style.fontSize='';let fs=parseFloat(getComputedStyle(e).fontSize)||12;while(e.scrollWidth>e.clientWidth+1&&fs>7){fs-=.5;e.style.fontSize=fs+'px'}});
  const w=ov.querySelector('#rfResW');if(w)w.textContent=r?'= '+tafqit(r):'';
  const n=cl.filter(k=>String(V[k]||'').trim()).length;ov.querySelector('#rfCnt').textContent='اتملى '+n+' من '+cl.length;ov.querySelector('#rfBarI').style.width=Math.round(n*100/cl.length)+'%';
  ov.querySelectorAll('label.rfF input[data-k]').forEach(i=>i.classList.toggle('emp',cl.includes(i.dataset.k)&&!i.value.trim()));
  const idv=String(V.id||'').replace(/\s/g,''),iw=ov.querySelector('#rf_idW');if(iw){const bad=idv&&/^\d+$/.test(idv)&&idv.length!==14;iw.textContent=bad?'الرقم القومي المصري 14 رقم – المكتوب '+idv.length+' رقم':'';iw.classList.toggle('on',!!bad)}
  const mv=String(V.mob||'').replace(/[\s-]/g,''),mw=ov.querySelector('#rf_mobW');if(mw){const bad=mv&&/^0\d+$/.test(mv)&&!/^01[0125]\d{8}$/.test(mv);mw.textContent=bad?'رقم الموبايل المصري 11 رقم ويبدأ بـ 010 / 011 / 012 / 015':'';mw.classList.toggle('on',!!bad)}};
 ov.addEventListener('input',e=>{const i=e.target;if(!i.dataset||!i.dataset.k)return;V[i.dataset.k]=i.value;if(i.dataset.k==='addr'&&ov.querySelector('#rfSame').checked){V.addr2=i.value;ov.querySelector('#rf_addr2').value=i.value}if(i.dataset.k==='pm')ov.querySelectorAll('.rfChips button').forEach(b=>b.classList.toggle('on',b.dataset.v===i.value));paint()});
 ov.querySelector('#rfSame').onchange=e=>{if(e.target.checked){V.addr2=V.addr;ov.querySelector('#rf_addr2').value=V.addr}paint()};
 ov.querySelector('.rfChips').onclick=e=>{const b=e.target.closest('button');if(!b)return;V.pm=b.dataset.v;ov.querySelector('#rf_pm').value=V.pm;ov.querySelectorAll('.rfChips button').forEach(x=>x.classList.toggle('on',x===b));paint()};
 const fit=()=>{const w=wrap.clientWidth-8,s=Math.min(1,w/794);box.style.width=794*s+'px';box.style.height=1123*s+'px';f.style.transform='scale('+s+')';f.style.transformOrigin='top right'};
 f.onload=()=>{fit();paint();try{f.contentDocument.fonts.ready.then(paint)}catch(e){}};
 window.addEventListener('resize',fit);
 ov.querySelector('#rfP').onclick=()=>{paint();try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}try{sendLog&&sendLog({event:'form',clientTime:new Date().toISOString(),unit:V.code,system:V.sys,client:V.name,note:J?'judges form':'reservation form'})}catch(e){}};
 const close=()=>{window.removeEventListener('resize',fit);ov.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};
 ov.querySelector('#rfX').onclick=close;document.addEventListener('keydown',esc);
 setTimeout(()=>{const n=ov.querySelector('#rf_'+(V.name?'id':'name'));if(n&&window.innerWidth>900)n.focus()},300)};
})();

