(function(){
function say(t){var m=document.getElementById('xlMsg');m.textContent=t;m.classList.add('on');clearTimeout(say.t);say.t=setTimeout(function(){m.classList.remove('on')},3800)}
function fname(ext){var c=curUnitLabel()||'unit',n=(document.getElementById('name')||{}).value||'',pp=document.querySelector('#planBody .paper h3'),sy=pp?pp.textContent.replace(/^\s*Payment plan\s*/i,'').replace(/\s*Palmeira.*$/i,''):'';
 return ('Palmeira_'+c+(n?'_'+n:'')+(sy?'_'+sy:'')).replace(/[\\\/:*?"<>|]+/g,'').replace(/\s+/g,'_')+(ext||'')}
window.exportPdfPlan=function(){var old=document.title;document.title=('عرض بالميرا'+((document.getElementById('name')||{}).value?' - '+document.getElementById('name').value.trim():'')+' - '+curUnitLabel()).replace(/[\\\/:*?"<>|]+/g,'').replace(/\s+/g,' ').trim();say('في نافذة الطباعة اختار «Save as PDF / حفظ كـ PDF»');setTimeout(function(){printPlan()},700);setTimeout(function(){document.title=old},6000)};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function col(i){return String.fromCharCode(65+i)}
function crcT(){var t=[],c,n,k;for(n=0;n<256;n++){c=n;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t}
var CRCT=crcT();function crc(b){var c=-1;for(var i=0;i<b.length;i++)c=CRCT[(c^b[i])&255]^(c>>>8);return(c^-1)>>>0}
function zip(files){var en=new TextEncoder(),parts=[],cd=[],off=0;
 files.forEach(function(f){var nm=en.encode(f[0]),d=en.encode(f[1]),cr=crc(d),h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint32(14,cr,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);
  parts.push(new Uint8Array(h.buffer),nm,d);
  var c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint32(16,cr,true);c.setUint32(20,d.length,true);c.setUint32(24,d.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
  cd.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+d.length});
 var cs=0;cd.forEach(function(x){cs+=x.length});var e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob(parts.concat(cd,[new Uint8Array(e.buffer)]),{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
var exportPlanXlsx=function(){if(!(typeof CT!=='undefined'&&CT.on)){say('تحميل Excel متاح بعد إدخال باسورد '+(typeof MDN==='function'?MDN():'بيمنت العقد'));return}try{
 var pages=[].slice.call(document.querySelectorAll('#planBody .paper.one,#planBody .paper.mp'));if(!pages.length){var p0=document.querySelector('#planBody .paper');if(!p0){say('اختار الوحدة والنظام الأول');return}pages=[p0]}
 var add=pages.filter(function(p){return !p.classList.contains('printing')}),zs=pages.map(function(p){return p.style.zoom});add.forEach(function(p){p.classList.add('printing')});pages.forEach(function(p){p.style.zoom=''});var X;try{X=xlPaperBuild(pages)}finally{add.forEach(function(p){p.classList.remove('printing')});pages.forEach(function(p,i){p.style.zoom=zs[i]})}
 var a=document.createElement('a');a.href=URL.createObjectURL(zip(X));a.download=fname('.xlsx');document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);say('✅ اتحمّل ملف Excel');try{window.offSaveNow&&offSaveNow()}catch(x){}
}catch(e){try{console.error(e)}catch(x){}say('حصلت مشكلة في تحميل Excel')}};
/* ورقة البيمنت → Excel بنفس الشكل بالظبط (نفس المربعات والخطوط والكلام) */
function xlPaperBuild(pages){
 function abs(el){var x=0,y=0;while(el){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}return[x,y]}
 function hid(el){if(el.classList&&el.classList.contains('noprint'))return true;var cs=getComputedStyle(el);return cs.display==='none'||cs.visibility==='hidden'}
 function txt(el){return String(el.innerText||el.textContent||'').replace(/ /g,' ').replace(/[ \t]+/g,' ').replace(/\s*\n\s*/g,'\n').trim()}
 var rows=[],W=0;
 pages.forEach(function(pg,pi){
  var a=abs(pg),cs=getComputedStyle(pg),pl=parseFloat(cs.paddingLeft)||0,pr=parseFloat(cs.paddingRight)||0,pt=parseFloat(cs.paddingTop)||0,L=a[0]+pg.clientLeft+pl,T=a[1]+pg.clientTop+pt,w=pg.clientWidth-pl-pr;if(!W)W=w;
  var last=null;
  function rel(el){var b=abs(el);return[b[0]-L,b[1]-T]}
  function gap(y){if(last!==null&&y-last>3)rows.push({h:y-last,cells:[]})}
  [].forEach.call(pg.children,function(ch){
   if(hid(ch)||ch.classList.contains('plogos'))return;
   var p=rel(ch),y0=p[1];
   if(ch.tagName==='H3'){if(pi>0)return;gap(y0);rows.push({h:ch.offsetHeight,cells:[{x0:0,x1:W,el:ch,t:txt(ch).replace(/\n/g,' ')}]});last=y0+ch.offsetHeight;return}
   if(ch.tagName==='TABLE'){
    [].forEach.call(ch.rows,function(tr){if(tr.classList.contains('rep')||hid(tr))return;var ty=rel(tr)[1];
     if(pi>0&&tr.querySelector('th')&&rows.some(function(r){return r.th&&r.sig===txt(tr)}))return;
     gap(ty);var cells=[].map.call(tr.cells,function(td){var q=rel(td);return{x0:q[0],x1:q[0]+td.offsetWidth,el:td,tr:tr,t:txt(td)}});
     rows.push({h:tr.offsetHeight,cells:cells,th:!!tr.querySelector('th'),sig:txt(tr),tbl:ch});last=ty+tr.offsetHeight});
    return}
   if(ch.classList.contains('sig')){gap(y0);var cells=[].map.call(ch.children,function(d){var q=rel(d);return{x0:q[0],x1:q[0]+d.offsetWidth,el:d,t:txt(d)}});rows.push({h:ch.offsetHeight,cells:cells});last=y0+ch.offsetHeight;return}
   var t=txt(ch);gap(y0);rows.push({h:Math.max(4,ch.offsetHeight),cells:t?[{x0:0,x1:W,el:ch,t:t}]:[]});last=y0+ch.offsetHeight});
 });
 /* أعمدة من حدود كل المربعات */
 var E=[0,W];rows.forEach(function(r){r.cells.forEach(function(c){E.push(Math.max(0,Math.min(W,c.x0)),Math.max(0,Math.min(W,c.x1)))})});
 E.sort(function(a,b){return a-b});var ed=[];E.forEach(function(x){if(!ed.length||x-ed[ed.length-1]>2.5)ed.push(x);else ed[ed.length-1]=x>=W-0.5?x:ed[ed.length-1]});
 function ci(x){var b=0,d=1e9;ed.forEach(function(e,i){var k=Math.abs(e-x);if(k<d){d=k;b=i}});return b}
 var NC=ed.length-1,cw=[];for(var i=0;i<NC;i++)cw.push(Math.max(0.6,Math.round(((ed[i+1]-ed[i])*1.07-5)/7*100)/100));
 /* ستايلات */
 var FONTS=[],FILLS=['<fill><patternFill patternType="none"/></fill>','<fill><patternFill patternType="gray125"/></fill>'],BORDERS=['<border><left/><right/><top/><bottom/><diagonal/></border>'],NUMF=[],XF=['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'];
 function ix(arr,s){var i=arr.indexOf(s);if(i<0){arr.push(s);i=arr.length-1}return i}
 FONTS.push('<font><sz val="11"/><name val="Calibri"/><family val="2"/></font>');
 function hex(c){var m=String(c||'').match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s\/]+([\d.]+))?/);if(!m)return null;if(m[4]!==undefined&&+m[4]<0.05)return null;return 'FF'+[m[1],m[2],m[3]].map(function(v){return('0'+(+v).toString(16)).slice(-2)}).join('').toUpperCase()}
 function bside(cs,s){var wd=parseFloat(cs['border'+s+'Width'])||0,st=cs['border'+s+'Style'];if(!wd||st==='none'||st==='hidden')return null;var col=hex(cs['border'+s+'Color'])||'FF000000';return{st:st==='double'?'double':wd>=2.5?'thick':wd>=1.6?'medium':st==='dashed'?'dashed':st==='dotted'?'dotted':'thin',c:col}}
 function nf(code){if(!code)return 0;var b={'0':1,'0.00':2,'#,##0':3,'#,##0.00':4,'0%':9,'0.00%':10};if(b[code])return b[code];var i=NUMF.indexOf(code);if(i<0){NUMF.push(code);i=NUMF.length-1}return 164+i}
 function styleOf(c,edges){var el=c.el,cs=getComputedStyle(el),trs=c.tr?getComputedStyle(c.tr):null;
  var bold=(parseInt(cs.fontWeight)||400)>=600,sz=Math.round((parseFloat(cs.fontSize)||14.5)*0.75*2)/2,fc=hex(cs.color)||'FF000000',it=cs.fontStyle==='italic';
  var font='<font>'+(bold?'<b/>':'')+(it?'<i/>':'')+'<sz val="'+sz+'"/><color rgb="'+fc+'"/><name val="Calibri"/><family val="2"/></font>';
  var bg=hex(cs.backgroundColor)||(trs?hex(trs.backgroundColor):null);
  var fill=bg&&bg!=='FFFFFFFF'?'<fill><patternFill patternType="solid"><fgColor rgb="'+bg+'"/><bgColor indexed="64"/></patternFill></fill>':null;
  var ta=cs.textAlign,dir=cs.direction,h=ta==='center'?'center':ta==='right'||(ta==='end'&&dir!=='rtl')||(ta==='start'&&dir==='rtl')?'right':ta==='justify'?'left':'left';
  var B={L:bside(cs,'Left'),R:bside(cs,'Right'),T:bside(cs,'Top'),B:bside(cs,'Bottom')};
  return{font:font,fill:fill,h:h,B:B}}
 function xfFor(st,fmt,edge,wrap){
  function bx(tag,b){return b?'<'+tag+' style="'+b.st+'"><color rgb="'+b.c+'"/></'+tag+'>':'<'+tag+'/>'}
  var bd='<border>'+bx('left',edge.l?st.B.L:null)+bx('right',edge.r?st.B.R:null)+bx('top',edge.t?st.B.T:null)+bx('bottom',edge.b?st.B.B:null)+'<diagonal/></border>';
  var fo=ix(FONTS,st.font),fi=st.fill?ix(FILLS,st.fill):0,bo=ix(BORDERS,bd),nm=nf(fmt);
  var x='<xf numFmtId="'+nm+'" fontId="'+fo+'" fillId="'+fi+'" borderId="'+bo+'" xfId="0"'+(nm?' applyNumberFormat="1"':'')+' applyFont="1"'+(fi?' applyFill="1"':'')+' applyBorder="1" applyAlignment="1"><alignment horizontal="'+st.h+'" vertical="center"'+(st.h!=='center'&&!(fmt&&st.h==='right')?' indent="1"':'')+(wrap?' wrapText="1"':'')+'/></xf>';
  return ix(XF,x)}
 function parse(t){var s=String(t).replace(/\n/g,' ').trim(),m;
  if((m=s.match(/^(-?)(\d[\d,]*)(?:\.(\d+))?\s*EGP$/))){var d=(m[3]||'').length;return{v:(m[1]?-1:1)*parseFloat(m[2].replace(/,/g,'')+(d?'.'+m[3]:'')),f:'#,##0'+(d?'.'+'0'.repeat(d):'')+'" EGP"'}}
  if((m=s.match(/^(-?\d+)(?:\.(\d+))?%$/))){var d2=(m[2]||'').length;return{v:parseFloat(m[1]+(d2?'.'+m[2]:''))/100,f:'0'+(d2?'.'+'0'.repeat(d2):'')+'%'}}
  if((m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))){return{v:(Date.UTC(+m[3],+m[2]-1,+m[1])-Date.UTC(1899,11,30))/864e5,f:'dd/mm/yyyy',date:1}}
  if((m=s.match(/^(-?)(\d[\d,]*)(?:\.(\d+))?$/))&&s.length<16){var d3=(m[3]||'').length,cm=/,/.test(m[2]);return{v:(m[1]?-1:1)*parseFloat(m[2].replace(/,/g,'')+(d3?'.'+m[3]:'')),f:(cm?'#,##0':'0')+(d3?'.'+'0'.repeat(d3):'')}}
  return{s:s}}
 function cn(i){var s='';i++;while(i>0){var m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s}
 /* شبكة الخلايا */
 var G=[],MER=[],INFO=[];
 rows.forEach(function(r,ri){var line={h:Math.round(r.h*0.75*100)/100,c:{}};G.push(line);INFO.push([]);
  r.cells.forEach(function(c){var c0=ci(Math.max(0,c.x0)),c1=ci(Math.min(W,c.x1))-1;if(c1<c0)c1=c0;var st=styleOf(c),pv=parse(c.t);
   var fmt=pv.s!==undefined?null:(st.h==='right'?pv.f+'_)':pv.f),wrap=pv.s!==undefined;
   for(var k=c0;k<=c1;k++){line.c[k]={x:xfFor(st,fmt,{l:k===c0,r:k===c1,t:true,b:true},wrap)}}
   line.c[c0].v=pv;INFO[ri].push({c0:c0,c1:c1,t:c.t,pv:pv,tr:c.tr,tbl:r.tbl});
   if(c1>c0)MER.push(cn(c0)+(ri+1)+':'+cn(c1)+(ri+1))})});
 /* معادلات: الإجمالي = مجموع الدفعات، والنسبة = المبلغ ÷ الإجمالي */
 try{var hi=-1;rows.forEach(function(r,ri){if(hi<0&&r.th&&/Amount/i.test(r.sig)&&/Percentage/i.test(r.sig))hi=ri});
  if(hi>=0){var ti=-1;for(var q=hi+1;q<rows.length;q++){var f0=INFO[q][0];if(f0&&/^Total$/i.test(f0.t)){ti=q;break}}
   if(ti>0){var lastC=function(ri){var a=INFO[ri];return a[a.length-1]},pcC=function(ri){var a=INFO[ri];return a.length>=2?a[a.length-2]:null};
    var tc=lastC(ti);if(tc&&tc.pv.v!==undefined){var inc=[],sum=0,dpRow=-1,remRow=-1;
     for(var r2=hi+1;r2<ti;r2++){if(!INFO[r2].length||rows[r2].th)continue;var lc=lastC(r2),f1=INFO[r2][0];if(!lc||lc.pv.v===undefined||lc.pv.date)continue;
      if(/Remaining/i.test(INFO[r2].map(function(z){return z.t}).join(' '))){remRow=r2;continue}
      if(/Down Payment/i.test(INFO[r2].map(function(z){return z.t}).join(' '))&&dpRow<0)dpRow=r2;inc.push(r2);sum+=lc.pv.v}
     if(inc.length&&Math.abs(sum-tc.pv.v)<0.6){var colL=cn(tc.c0),refs=[],s0=inc[0],pv0=inc[0];
      for(var z=1;z<=inc.length;z++){if(z<inc.length&&inc[z]===pv0+1){pv0=inc[z];continue}refs.push(s0===pv0?colL+(s0+1):colL+(s0+1)+':'+colL+(pv0+1));if(z<inc.length){s0=pv0=inc[z]}}
      var tot=tc.pv.v,TR='$'+colL+'$'+(ti+1);G[ti].c[tc.c0].f='SUM('+refs.join(',')+')';
      inc.forEach(function(r3){var lc=lastC(r3),pc=pcC(r3);if(!pc||pc.pv.v===undefined||pc.pv.date||!/%/.test(pc.pv.f||''))return;if(Math.abs(lc.pv.v/tot-pc.pv.v)<0.00006){G[r3].c[pc.c0].f=cn(lc.c0)+(r3+1)+'/'+TR;G[r3].c[pc.c0].v={v:lc.pv.v/tot,f:pc.pv.f}}});
      if(remRow>0&&dpRow>0){var rc=lastC(remRow),dc=lastC(dpRow);if(Math.abs(rc.pv.v-(tot-dc.pv.v))<0.6){G[remRow].c[rc.c0].f=TR+'-'+cn(dc.c0)+(dpRow+1);var rp=pcC(remRow);if(rp&&rp.pv.v!==undefined&&/%/.test(rp.pv.f||''))G[remRow].c[rp.c0].f=cn(rc.c0)+(remRow+1)+'/'+TR}}}}}}}catch(e){}
 function xv(n){return String(Math.round(n*1e10)/1e10)}
 var sd=G.map(function(line,ri){var ks=Object.keys(line.c).map(Number).sort(function(a,b){return a-b});
  return '<row r="'+(ri+1)+'" ht="'+Math.max(3,line.h)+'" customHeight="1">'+ks.map(function(k){var c=line.c[k],a=cn(k)+(ri+1),v=c.v;
   if(!v)return '<c r="'+a+'" s="'+c.x+'"/>';
   if(v.s!==undefined)return '<c r="'+a+'" s="'+c.x+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v.s)+'</t></is></c>';
   return '<c r="'+a+'" s="'+c.x+'">'+(c.f?'<f>'+c.f+'</f>':'')+'<v>'+xv(v.v)+'</v></c>'}).join('')+'</row>'}).join('');
 var Xh='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',N='xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"',R='xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
 var last=cn(NC-1)+G.length;
 var sheet=Xh+'<worksheet '+N+' '+R+'><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:'+last+'"/><sheetViews><sheetView showGridLines="0" workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>'+cw.map(function(x,i){return '<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+x+'" customWidth="1"/>'}).join('')+'</cols><sheetData>'+sd+'</sheetData>'+(MER.length?'<mergeCells count="'+MER.length+'">'+MER.map(function(m){return '<mergeCell ref="'+m+'"/>'}).join('')+'</mergeCells>':'')+'<printOptions horizontalCentered="1"/><pageMargins left="0.4" right="0.4" top="0.45" bottom="0.45" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="0"/></worksheet>';
 var styles=Xh+'<styleSheet '+N+'>'+(NUMF.length?'<numFmts count="'+NUMF.length+'">'+NUMF.map(function(f,i){return '<numFmt numFmtId="'+(164+i)+'" formatCode="'+esc(f).replace(/"/g,'&quot;')+'"/>'}).join('')+'</numFmts>':'')+'<fonts count="'+FONTS.length+'">'+FONTS.join('')+'</fonts><fills count="'+FILLS.length+'">'+FILLS.join('')+'</fills><borders count="'+BORDERS.length+'">'+BORDERS.join('')+'</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="'+XF.length+'">'+XF.join('')+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
 return [['[Content_Types].xml',Xh+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
 ['_rels/.rels',Xh+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
 ['xl/workbook.xml',Xh+'<workbook '+N+' '+R+'><sheets><sheet name="Payment Plan" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm.Print_Area" localSheetId="0">\'Payment Plan\'!$A$1:$'+cn(NC-1)+'$'+G.length+'</definedName></definedNames><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>'],
 ['xl/_rels/workbook.xml.rels',Xh+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
 ['xl/styles.xml',styles],['xl/worksheets/sheet1.xml',sheet]]}
window.xlPaperBuild=xlPaperBuild;window.xlZip=zip;
window.exportXlsx=function(){if(!(typeof CT!=='undefined'&&CT.on)){say('تحميل Excel متاح بعد إدخال باسورد '+(typeof MDN==='function'?MDN():'بيمنت العقد'));return}if(!document.querySelector('#planBody .paper')){say('اختار الوحدة والنظام الأول');return}exportPlanXlsx()};
window.exportAcc=function(){if(!(typeof isOwner==='function'&&isOwner())){say('شيت الحسابات متاح للأونر بس');return}if(typeof sigN==='function'&&sigN()===2){say('البيمنت ده بتوقيعين (بائع + مشتري) – ملوش حسابات سموحة');return}if(!(typeof CT!=='undefined'&&CT.on)){say('متاح في وضع '+(typeof MDN==='function'?MDN():'بيمنت العقد')+' بس');return}if(!document.querySelector('#planBody .paper')){say('اختار الوحدة والنظام الأول');return}accAsk(function(p){if(p)accDl(p)})};
/* ===== شيت حسابات المعمرون وسموحة والتشطيب (نفس قالب الإكسل الأصلي) ===== */
(function(){
var ACC_T=window.__ACCT;
function xe(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function cN(r,s,v){return '<c r="'+r+'" s="'+s+'"><v>'+v+'</v></c>'}
function cF(r,s,f,v){return '<c r="'+r+'" s="'+s+'"><f>'+xe(f)+'</f><v>'+v+'</v></c>'}
function cS(r,s,t){return '<c r="'+r+'" s="'+s+'" t="inlineStr"><is><t xml:space="preserve">'+xe(t)+'</t></is></c>'}
function cV(r,s,v){return typeof v==='number'&&isFinite(v)?cN(r,s,v):cS(r,s,v)}
function ser(d){return Math.round((Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-Date.UTC(1899,11,30))/864e5)}
function numOr(t){return /^\d+(\.\d+)?$/.test(String(t))?+t:String(t)}
function accRows(P){var S=P.S,r=P.r,sel=String(P.sel),out=[],st5=-1;
 if(S.cash){out.push({t:'كاش',a:P.netShow,d:P.c0});return out}
 if(r.dp>0.005)out.push({t:'مقدم',a:r.dp,d:P.c0});
 if(['8','9','10'].indexOf(sel)>=0&&!S.semi&&!r.bd){var f5=r100(P.net*.05),tl=P.saved?Math.max(1,P.net*.0005):1;if(r.half){for(var hi=0;hi<Math.min(6,P.ent.length);hi++){if(/Installment/.test(P.ent[hi].l)&&Math.abs(P.ent[hi].a-P.net*.025)<1){st5=hi;break}}}
 if(st5<0)for(var i=0;i<Math.min(6,P.ent.length);i++){var e=P.ent[i];if(/Installment/.test(e.l)&&Math.abs(e.a-(P.saved?P.net*.05:f5))<tl&&P.ent.some(function(x){return /Installment/.test(x.l)&&Math.abs(x.a-f5)>1})){st5=i;break}}}
 P.ent.forEach(function(e,i){var t;
  if(/6 Months/.test(e.l)||i===st5)t='دفعة 6 أشهر';else if(/1 Year Payment|3 Years Payment/.test(e.l))t='قسط سنوي';
  else if(/End Payment/.test(e.l))t='قسط سنوي';else if(/Monthly/.test(e.l))t='قسط شهري';else if(S.semi)t='قسط نصف سنوي';else t='قسط ربع سنوي';
  out.push({t:t,a:e.a,d:e.d})});
 if(r.del>0.005)out.push({t:'إستلام',a:r.del,d:null});
 return out}
function accBuild(P,p8){var K=window.__ACCK;if(!K)throw new Error('acck');var T=accT(K),I=P.I,u=I.u,S=P.S,code=String(u.code||''),pr=code.split('-'),hasC=pr.length===4;
 var A=I.tArea,G=I.gross,p9=P.netShow,avg=G/A,f8=p8/G,f9=p9/G;
 var C7=A,D7=avg-K.fn,E7=K.fn,F7=D7+E7,G7=C7*D7,H7=E7*C7,I7=F7*C7,D8=D7*f8,E8=E7*f8,F8=D8+E8,G8=C7*D8,H8=E8*C7,I8=F8*C7,D9=D7*f9,E9=E7*f9,F9=D9+E9,G9=C7*D9,H9=E9*C7,I9=F9*C7;
 var com=I8*K.cm,rB=H9/I9,rC=G9*K.sm/I9,rD=G9*K.ma/I9;
 var parts=[u.ua,u.ga,u.ra].filter(function(x){return +x>0}),
  tok={'{{C2}}':cS('C2',7,(P.name!=null?P.name:($('name').value||'')).trim()),'{{I2}}':cS('I2',3,hasC?pr.slice(1).join(' '):curUnitLabel()),
  '{{C3}}':cV('C3',3,hasC?numOr(pr[1]):(u.bld||'')),'{{E3}}':cV('E3',3,hasC?numOr(pr[2]):(u.fl||'')),'{{G3}}':cV('G3',3,hasC?numOr(pr[3]):''),
  '{{I3}}':parts.length>1?cF('I3',3,parts.join('+'),A):cN('I3',3,A),'{{C4}}':cS('C4',3,S.cash?'كاش':'تقسيط'),'{{G4}}':S.cash?'<c r="G4" s="3" t="s"><v>35</v></c>':cN('G4',3,S.adm?auY(AU.extra):S.n)};
 var fx=T.fixed,row=function(n){return fx[n]},rs=' spans="2:11" ht="21" x14ac:dyDescent="0.35"';
 var h=row(1)+[fx[2],fx[3],fx[4]].join('').replace(/\{\{[A-Z]\d\}\}/g,function(k){return tok[k]})+row(5)+row(6);
 h+='<row r="7"'+rs+'>'+'<c r="B7" s="1" t="s"><v>14</v></c>'+cF('C7',1,'$I$3',C7)+cF('D7',9,avg+'-'+K.fn,D7)+cN('E7',1,E7)+cF('F7',1,'D7+E7',F7)+cF('G7',1,'C7*D7',G7)+cF('H7',1,'E7*C7',H7)+cF('I7',1,'F7*C7',I7)+'<c r="J7" s="1"/><c r="K7" s="1"/></row>';
 h+='<row r="8"'+rs+'>'+'<c r="B8" s="1" t="s"><v>15</v></c>'+cF('C8',1,'$I$3',C7)+cF('D8',9,'D7*'+f8,D8)+cF('E8',9,'E7*'+f8,E8)+cF('F8',1,'D8+E8',F8)+cF('G8',1,'C8*D8',G8)+cF('H8',1,'E8*C8',H8)+cF('I8',10,'F8*C8',I8)+'<c r="J8" s="1"/><c r="K8" s="1"/></row>';
 h+='<row r="9"'+rs+'>'+'<c r="B9" s="1" t="s"><v>16</v></c>'+cF('C9',1,'$I$3',C7)+cN('D9',9,D9)+cN('E9',1,E9)+cF('F9',1,'D9+E9',F9)+cF('G9',1,'C9*D9',G9)+cF('H9',1,'E9*C9',H9)+cF('I9',1,'F9*C9',I9)+'<c r="J9" s="1"/><c r="K9" s="1"/></row>';
 h+=row(10)+'<row r="11"'+rs+'><c r="B11" s="1" t="s"><v>18</v></c>'+cF('C11',4,'I8*'+K.cm,com)+'</row>'+row(12)+row(13)+row(14);
 h+='<row r="15" spans="2:11" ht="20.25" customHeight="1" x14ac:dyDescent="0.35">'+cF('B15',1,'H9/I9',rB)+cF('C15',1,'(G9*'+K.sm+')/I9',rC)+'<c r="D15" s="1"><f t="shared" ref="D15:D16" si="5">(G9*'+K.ma+')/I9</f><v>'+rD+'</v></c></row>'+row(16)+row(17)+row(18);
 var L=accRows(P),rem=com,zero=false,body='',tot=0;
 L.forEach(function(x,i){var R=19+i,a=Math.round(x.a*100)/100,half=a/2,mc,mv;tot+=a;
  if(rem>1e-6){if(half<=rem+1e-6){mc=cF('I'+R,1,'Table3[[#This Row],[قيمة الدفعة]]/2',half);mv=half;rem-=half}else{mc=cN('I'+R,1,rem);mv=rem;rem=0}}
  else if(!zero){mc=cN('I'+R,1,0);mv=0;zero=true}else{mc='<c r="I'+R+'" s="1"/>';mv=0}
  var net=a-mv;
  body+='<row r="'+R+'" spans="2:9" ht="21" x14ac:dyDescent="0.35">'+cN('B'+R,1,i+1)+cS('C'+R,1,x.t)+(x.d?cN('D'+R,2,ser(x.d)):cS('D'+R,2,'عند الاستلام'))+cN('E'+R,1,a)+
   cF('F'+R,5,'(E'+R+'-I'+R+')*$D$15',net*rD)+cF('G'+R,5,'(E'+R+'-I'+R+')*$C$15',net*rC)+cF('H'+R,5,'(E'+R+'-I'+R+')*$B$15',net*rB)+mc+'</row>'});
 var LR=18+L.length;for(var k=1;k<=5;k++){var R2=LR+k;body+='<row r="'+R2+'" spans="2:9" x14ac:dyDescent="0.25"><c r="G'+R2+'" s="6"/><c r="H'+R2+'" s="6"/><c r="I'+R2+'" s="6"/></row>'}
 var sheet=T.head.replace('{{LAST}}',LR+5)+h+body+T.tail.replace('{{LR}}',LR),now=new Date().toISOString().replace(/\.\d+Z$/,'Z');
 var files=[['[Content_Types].xml',T.ct],['_rels/.rels',T.rels],['docProps/app.xml',T.app],['docProps/core.xml',T.core.replace(/<dcterms:modified([^>]*)>[^<]*</,'<dcterms:modified$1>'+now+'<')],
  ['xl/workbook.xml',T.wb],['xl/_rels/workbook.xml.rels',T.wbrels],['xl/styles.xml',T.styles],['xl/theme/theme1.xml',T.theme],['xl/sharedStrings.xml',T.sst],
  ['xl/tables/table1.xml',T.t1],['xl/tables/table2.xml',T.t2],['xl/tables/table3.xml',T.t3.replace(/\{\{LR\}\}/g,LR)],['xl/worksheets/_rels/sheet1.xml.rels',T.shrels],['xl/worksheets/sheet1.xml',sheet]];
 return{files:files,tot:tot,p9:p9,com:com}}
window.accBuild=accBuild;
function accT(K){const j=JSON.stringify(ACC_T).split('§SM§').join(String(K.sm)).split('§MA§').join(String(K.ma)).split('§FN§').join(String(K.fn));const T=JSON.parse(j);
 /* التاريخ قبل قيمة الدفعة: D = تاريخ الدفعة، E = قيمة الدفعة */
 T.fixed[18]=T.fixed[18].replace('<c r="D18" s="1" t="s"><v>26</v></c><c r="E18" s="1" t="s"><v>27</v></c>','<c r="D18" s="1" t="s"><v>27</v></c><c r="E18" s="1" t="s"><v>26</v></c>');
 T.t3=T.t3.replace(/(<tableColumn id="3"[^>]*\/>)(<tableColumn id="4"[^>]*\/>)/,'$2$1').replace(/\(D19-I19\)/g,'(E19-I19)');
 return T}
async function accLoad(){if(window.__ACCK)return true;try{const r=await apiCall({action:'accCfg',token:SES&&SES.token});if(r&&r.ok&&r.k){window.__ACCK=r.k;return true}}catch(e){}say('شيت الحسابات محتاج نت ودخول بحساب الأونر');return false}
function accDl(p8,P0,fn0){if(!window.__ACCK){accLoad().then(function(ok){if(ok)accDl(p8,P0,fn0)});return}var P=P0||window.PLAN_X;if(!P){say('اختار الوحدة والنظام الأول');return}
 try{var o=accBuild(P,p8);if(Math.abs(o.tot-o.p9)>1)say('⚠️ إجمالي الدفعات ('+fmt(o.tot)+') مختلف عن السعر النهائي ('+fmt(o.p9)+')');
  var a=document.createElement('a');a.href=URL.createObjectURL(zip(o.files));a.download=fn0||fname('_حسابات المعمرون وسموحة.xlsx');document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}catch(e){console.error(e);say('حصلت مشكلة في شيت الحسابات')}}
window.accDl=accDl;
window.accAsk=function(go,P0){var P=P0||window.PLAN_X;if(!P){go(null);return}var old=document.getElementById('accOv');if(old)old.remove();
 var fin=P.netShow,o=document.createElement('div');o.id='accOv';o.setAttribute('data-noi18n','');
 o.style.cssText='position:fixed;inset:0;z-index:10045;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.55)';
 o.innerHTML='<div style="width:min(480px,100%);background:var(--card,#fff);color:var(--ink,#1d2b24);border-radius:20px;padding:20px 20px 16px;box-shadow:0 20px 60px rgba(0,0,0,.4);font-family:inherit;direction:rtl">'+
 '<div style="font-size:19px;font-weight:800;margin-bottom:6px">شيت حسابات المعمرون وسموحة</div>'+
 '<div style="font-size:15px;line-height:1.8;margin-bottom:10px">سعر الوحدة <b>بعد خصم اللونش</b> (اللي بتتحسب عليه عمولة التسويق 8%) هو نفس السعر النهائي ولا فيه سعر تاني؟</div>'+
 '<label style="display:flex;gap:8px;align-items:center;margin:6px 0;font-size:15px;cursor:pointer"><input type="radio" name="accP" value="same" checked style="width:18px;height:18px"> نفس السعر النهائي: <b dir="ltr">'+fmt(fin)+'</b></label>'+
 '<label style="display:flex;gap:8px;align-items:center;margin:6px 0;font-size:15px;cursor:pointer"><input type="radio" name="accP" value="other" style="width:18px;height:18px"> سعر تاني هكتبه بإيدي</label>'+
 '<input type="number" id="accPin" min="0" step="1" placeholder="اكتب السعر بعد خصم اللونش" style="width:100%;margin:4px 0 10px;display:none">'+
 '<div id="accErr" style="color:#c40d0d;font-size:14px;min-height:18px"></div>'+
 '<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap"><button type="button" class="btn" id="accNo">إلغاء</button><button type="button" class="btn gold" id="accGo">⬇ تحميل شيت الحسابات</button></div></div>';
 document.body.appendChild(o);var inp=o.querySelector('#accPin');
 [].forEach.call(o.querySelectorAll('input[name=accP]'),function(x){x.onchange=function(){inp.style.display=x.value==='other'&&x.checked?'block':'none';if(inp.style.display==='block')inp.focus()}});
 o.querySelector('#accNo').onclick=function(){o.remove()};
 o.querySelector('#accGo').onclick=function(){var v=o.querySelector('input[name=accP]:checked').value,p=fin;
  if(v==='other'){p=+inp.value;if(!(p>0)){o.querySelector('#accErr').textContent='اكتب السعر الأول';return}if(p>P.I.gross+0.5){o.querySelector('#accErr').textContent='السعر أكبر من سعر الوحدة قبل الخصم ('+fmt(P.I.gross)+')';return}}
  o.remove();go(p)}};
})();

})();
