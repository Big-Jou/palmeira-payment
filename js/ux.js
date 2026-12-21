/* ===== 📐 قياس سهولة الاستخدام (UX Analytics) =====
   بيقيس رحلة المندوب: من أول ما يختار وحدة لحد ما يطلّع حاجة للعميل (طباعة/PDF/لينك/إعلان/إكسل)
   – الوقت • كام مرة رجع غيّر الوحدة أو النظام • كام مرة وقف محتار (+25 ثانية من غير حركة) وفين • استخدم البحث ولا لأ
   مفيش أي أسماء عملاء بتتبعت هنا. والأونر بيشوف النتيجة في «لوحة المتابعة» (قبل/بعد التحديث) */
(function(){
const REL=Date.UTC(2026,11,21,8,0,0);/* يوم نزول تحديث UX (21/12/2026) – الفاصل بين «قبل» و«بعد» */
window.UX_REL=REL;
let F=null,lastCode='',lastSel='',lastAct=0,where='unit',srchUsed=0;
const now=()=>Date.now();
function start(){F={t0:now(),u:0,p:0,b:0,e:0,h:0,hw:{},srch:srchUsed};srchUsed=0;lastAct=now()}
function act(w){const t=now();if(F&&lastAct&&t-lastAct>25000){F.h++;F.hw[where]=(F.hw[where]||0)+1}lastAct=t;where=w}
function tick(){try{const c=((document.getElementById('code')||{}).value||'').trim().toUpperCase(),s=(typeof sel!=='undefined'&&sel)?String(sel):'';
 const ok=c&&typeof BY!=='undefined'&&BY[c];
 if(ok&&c!==lastCode){if(!F)start();else{F.u++;if(lastSel)F.b++}act('unit');lastCode=c;lastSel=''}
 if(F&&s&&s!==lastSel){if(lastSel){F.p++;F.b++}act('system');lastSel=s}}catch(e){}}
function out(kind){if(!F)return;const t=now();act('out');const d={s:Math.round((t-F.t0)/1000),u:F.u,p:F.p,b:F.b,e:F.e,h:F.h,hw:F.hw,sr:F.srch?1:0,k:kind};
 if(d.s>0&&d.s<3*3600)try{sendLog({event:'ux',clientTime:new Date().toISOString(),unit:lastCode,system:kind,client:'',note:JSON.stringify(d)})}catch(e){}
 F=null;lastCode='';lastSel=''}
function wrap(name,kind){const f=window[name];if(typeof f!=='function'||f.__ux)return;const g=function(){try{out(kind)}catch(e){}return f.apply(this,arguments)};g.__ux=1;window[name]=g}
function init(){[['printPlan','print'],['clientPdf','pdf'],['exportPdfPlan','pdf'],['clientLink','link'],['adOpen','ad'],['exportXlsx','xls']].forEach(x=>wrap(x[0],x[1]));
 const r=window.render;if(typeof r==='function'&&!r.__ux){const g=function(){const v=r.apply(this,arguments);tick();return v};g.__ux=1;window.render=g}
 const so=window.srchOpen;if(typeof so==='function'&&!so.__ux){const g=function(){srchUsed=1;if(F)F.srch=1;act('search');return so.apply(this,arguments)};g.__ux=1;window.srchOpen=g}
 document.addEventListener('change',e=>{const id=e.target&&e.target.id||'';if(!F)return;if(id==='dp'||id==='spDp'){F.e++;act('dp')}else if(id==='disc'){F.e++;act('disc')}else if(/^ov/.test(id)){F.e++;act('edit')}else if(/^(contract|first)$/.test(id)){act('dates')}else if(id==='name')act('name')},true)}
if(document.readyState==='complete')setTimeout(init,0);else window.addEventListener('load',()=>setTimeout(init,0));

/* ---------- كارت لوحة المتابعة (للأونر) ---------- */
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tOf=x=>{const t=Date.parse(x['Time']||x['Client Time']||'');return isNaN(t)?0:t};
const who=x=>String(x['Rep Email']||x['Rep Name']||'').trim().toLowerCase();
const med=a=>{if(!a.length)return 0;const s=a.slice().sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const mmss=s=>{s=Math.round(s);return s<60?s+' ث':Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' د'};
const WH={unit:'اختيار الوحدة',system:'اختيار النظام',dp:'المقدم',disc:'الخصم',edit:'تعديل بيانات الوحدة',dates:'التواريخ',name:'اسم العميل',search:'البحث'};
/* «من البيمنت للعميل»: من أول log بيمنت لنفس المندوب ونفس الوحدة لحد أول طباعة/PDF/لينك بعده (خلال 45 دقيقة) – بيتحسب قبل وبعد بنفس الطريقة */
function p2o(rows){const by={};rows.forEach(x=>{const e=x['Event'],u=String(x['Unit']||'');if(!u||!/^(plan|print|client_link)$/.test(e))return;(by[who(x)+'|'+u]=by[who(x)+'|'+u]||[]).push(x)});
 const out=[];Object.values(by).forEach(L=>{L.sort((a,b)=>tOf(a)-tOf(b));let st=0;L.forEach(x=>{const t=tOf(x);if(x['Event']==='plan'){if(!st)st=t}else if(st){const d=(t-st)/1000;if(d>=0&&d<=2700)out.push({t,d});st=0}})});return out}
window.uxCard=function(rows){rows=rows||[];const P=p2o(rows),bef=P.filter(x=>x.t<REL).map(x=>x.d),aft=P.filter(x=>x.t>=REL).map(x=>x.d);
 const U=rows.filter(x=>x['Event']==='ux').map(x=>{try{return JSON.parse(x['Note']||'{}')}catch(e){return null}}).filter(Boolean);
 const G=rows.filter(x=>x['Event']==='guard'&&tOf(x)>=REL),gStop=G.filter(x=>/cancel|alt/.test(x['Note']||'')).length,gGo=G.filter(x=>/continue/.test(x['Note']||'')).length;
 const S=rows.filter(x=>x['Event']==='search'),UN=rows.filter(x=>x['Event']==='undo').length;
 const mb=med(bef),ma=med(aft),imp=mb&&ma?Math.round((mb-ma)*100/mb):null;
 const hw={};U.forEach(d=>Object.entries(d.hw||{}).forEach(([k,v])=>hw[k]=(hw[k]||0)+v));const HW=Object.entries(hw).sort((a,b)=>b[1]-a[1]);const mxH=HW[0]?HW[0][1]:1;
 const bk=U.filter(d=>d.b>0).length,srU=U.filter(d=>d.sr),noS=U.filter(d=>!d.sr);
 const bar=(v,mx,c)=>'<div class="dbr"><i style="width:'+(mx?Math.round(v*100/mx):0)+'%;background:'+c+'"></i></div>';
 let h='<div class="dc" style="margin-top:12px;border:2px solid #c9a85f"><h4>📐 سهولة الاستخدام – UX Case Study <small>من أول تحديث 21/12 • مقارنة قبل وبعد • <a href="docs/design-system.html" target="_blank" rel="noopener" style="color:#0f5c52;font-weight:800">🎨 نظام التصميم</a></small></h4>';
 h+='<div class="dKp" style="grid-template-columns:repeat(4,1fr)">'+
  '<div class="kp" style="--c:#8a978f"><b>'+(bef.length?mmss(mb):'—')+'</b><span>قبل: من البيمنت للعميل</span><i>'+bef.length+' عملية</i></div>'+
  '<div class="kp" style="--c:#0f5c52"><b>'+(aft.length?mmss(ma):'—')+'</b><span>بعد: من البيمنت للعميل</span><i>'+(imp!==null?(imp>=0?'⬇ أسرع '+imp+'%':'⬆ أبطأ '+(-imp)+'%'):aft.length+' عملية')+'</i></div>'+
  '<div class="kp" style="--c:#b3261e"><b>'+gStop+'</b><span>غلطة اتمنعت قبل ما توصل للعميل</span><i>'+gGo+' كمّل بعد التنبيه • '+UN+' تراجع</i></div>'+
  '<div class="kp" style="--c:#c9a24a"><b>'+S.length+'</b><span>بحث ذكي</span><i>'+(srU.length&&noS.length?'بالبحث '+mmss(med(srU.map(d=>d.s)))+' / من غيره '+mmss(med(noS.map(d=>d.s))):'وقت الرحلة بيتقاس')+'</i></div></div>';
 if(U.length){h+='<div class="dGrid" style="margin-top:10px"><div><h4 style="font-size:14px">⏱️ رحلة المندوب ('+U.length+' رحلة)</h4>'+
  '<div class="dhb"><span>الوقت (الوسيط)</span><b>'+mmss(med(U.map(d=>d.s)))+'</b></div>'+
  '<div class="dhb"><span>رجع غيّر وحدة/نظام</span><b>'+Math.round(bk*100/U.length)+'% من الرحلات</b></div>'+
  '<div class="dhb"><span>متوسط تبديل الأنظمة</span><b>'+avg(U.map(d=>d.p)).toFixed(1)+'</b></div>'+
  '<div class="dhb"><span>وقفات حيرة (+25ث)</span><b>'+avg(U.map(d=>d.h)).toFixed(1)+' / رحلة</b></div></div>'+
  '<div><h4 style="font-size:14px">🤔 الناس بتحتار فين؟</h4>'+(HW.length?HW.slice(0,6).map(([k,v])=>'<div class="dhb"><span>'+E(WH[k]||k)+'</span>'+bar(v,mxH,'#c9a24a')+'<b>'+v+'</b></div>').join(''):'<div class="demp" style="padding:10px">مفيش وقفات لسه 👌</div>')+'</div></div>'}
 else h+='<div class="demp" style="padding:12px">القياس اشتغل – الأرقام هتبدأ تظهر أول ما الفريق يطلّع بيمنتات بالنسخة الجديدة.</div>';
 return h+'</div>'};
})();
