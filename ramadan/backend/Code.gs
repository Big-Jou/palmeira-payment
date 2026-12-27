/** دورة المعمرون العرب الرمضانية: الربط بين الشيت والتطبيق */
var SHEET_ID = '__SHEET_ID__';
var FOLDER = 'صور دورة المعمرون العرب';
var ST = {'لم تبدأ':'soon','مباشر':'live','انتهت':'done'}, ET = {'هدف':'goal','ضربة جزاء':'pen','هدف عكسي':'og','إنذار':'yellow','طرد':'red'};
var FORMS = ['1-2-1','2-2','2-1-1','1-1-2','3-1','1-3'], POS = ['حارس','دفاع','وسط','هجوم'], SIZES = ['S','M','L','XL','XXL','3XL'];
function inv_(o){var r={};for(var k in o)r[o[k]]=k;return r}
function ss_(){return SpreadsheetApp.openById(SHEET_ID)}
function out_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
function err_(m){var e=new Error(m);e.user=true;return e}
// يقرأ التاب كصفوف بأسماء الأعمدة
function read_(name){
  var sh=ss_().getSheetByName(name),v=sh.getDataRange().getValues(),d=sh.getDataRange().getDisplayValues(),h=d[0],col={},rows=[];
  h.forEach(function(x,i){col[String(x).trim()]=i+1});
  for(var i=1;i<v.length;i++){var o={_r:i+1,_v:{}};h.forEach(function(x,j){x=String(x).trim();o[x]=String(d[i][j]).trim();o._v[x]=v[i][j]});rows.push(o)}
  return{sh:sh,col:col,rows:rows};
}
function set_(t,r,name,val){t.sh.getRange(r,t.col[name]).setValue(val)}
function setCol_(t,r,name,vals){t.sh.getRange(r,t.col[name],vals.length,1).setValues(vals.map(function(x){return[x]}))}
function settings_(){var o={};read_('الإعدادات').rows.forEach(function(r){o[r['البند']]=r['القيمة']});return o}
// أي نص داخل من بره: يتقص ومايبقاش معادلة
function clean_(s,n){s=String(s==null?'':s).replace(/[<>\u0000-\u001f]/g,' ').trim().slice(0,n||60);return s.replace(/^[=+\-@]+/,'')}
function phone_(s){s=String(s||'').replace(/[٠-٩]/g,function(c){return'٠١٢٣٤٥٦٧٨٩'.indexOf(c)}).replace(/\D/g,'');if(/^20\d{10}$/.test(s))s=s.slice(1);if(/^1\d{9}$/.test(s))s='0'+s;return/^01[0125]\d{8}$/.test(s)?s:''}
function num_(s){s=String(s==null?'':s).trim();return s===''||isNaN(s)?null:Number(s)}
function date_(v,d){if(v instanceof Date)return Utilities.formatDate(v,ss_().getSpreadsheetTimeZone(),'yyyy-MM-dd');var m=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(d);if(m)return m[1]+'-'+('0'+m[2]).slice(-2)+'-'+('0'+m[3]).slice(-2);m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(d);return m?m[3]+'-'+('0'+m[2]).slice(-2)+'-'+('0'+m[1]).slice(-2):''}
function time_(d){var m=/(\d{1,2}):(\d{2})/.exec(d);if(!m)return'';var h=+m[1];if(/pm|م/i.test(d)&&h<12)h+=12;if(/am|ص/i.test(d)&&h===12)h=0;return('0'+h).slice(-2)+':'+m[2]}
function color_(s,f){return/^#[0-9a-f]{6}$/i.test(s)?s:f}
function url_(s){return/^https:\/\//i.test(s)?s:''}

function public_(){
  var s=settings_(),teams=[],ok={};
  read_('الفرق').rows.forEach(function(r){if(!r['كود الفريق']||!r['اسم الفريق'])return;ok[r['كود الفريق']]=1;
    teams.push({id:r['كود الفريق'],name:r['اسم الفريق'],en:r['الاسم بالإنجليزي'],code:r['3 حروف'].toUpperCase(),company:r['اسم الشركة'],group:r['المجموعة'].toUpperCase(),pos:num_(r['ترتيب القرعة']),c1:color_(r['اللون الأساسي'],'#23264F'),c2:color_(r['اللون التاني'],'#FFFFFF'),logo:url_(r['اللوجو']),formation:FORMS.indexOf(r['الخطة'])>=0?r['الخطة']:'1-2-1'})});
  var players=[];read_('اللاعبين').rows.forEach(function(r){if(!ok[r['كود الفريق']]||!r['الاسم الكامل'])return;
    players.push({id:r['كود اللاعب'],t:r['كود الفريق'],ord:num_(r['مكانه']),name:r['الاسم الكامل'],shirt:r['اسم التيشيرت'],num:num_(r['رقم التيشيرت']),pos:r['المركز'],cap:r['كابتن']==='نعم',photo:url_(r['الصورة'])})});
  var matches=[];read_('المباريات').rows.forEach(function(r){if(!num_(r['رقم']))return;
    matches.push({id:num_(r['رقم']),stage:r['الدور'],group:r['المجموعة'],round:num_(r['الجولة']),date:date_(r._v['التاريخ'],r['التاريخ']),time:time_(r['الساعة']),venue:r['الملعب'],h:r['الفريق الأول'],a:r['الفريق التاني'],hs:num_(r['أهداف الأول']),as:num_(r['أهداف التاني']),hp:num_(r['ترجيح الأول']),ap:num_(r['ترجيح التاني']),status:ST[r['الحالة']]||'soon',motm:r['رجل المباراة'],video:url_(r['لينك الفيديو'])})});
  var events=[];read_('الأحداث').rows.forEach(function(r){if(!num_(r['رقم المباراة'])||!ET[r['النوع']])return;
    events.push({m:num_(r['رقم المباراة']),min:num_(r['الدقيقة']),type:ET[r['النوع']],t:r['اتحسب لفريق'],p:r['كود اللاعب'],as:r['كود صاحب الأسيست']})});
  var news=read_('الأخبار').rows.filter(function(r){return r['العنوان']}).map(function(r){return{date:date_(r._v['التاريخ'],r['التاريخ']),title:r['العنوان'],text:r['النص']}}).sort(function(a,b){return a.date<b.date?1:-1});
  return{ok:true,settings:{name:s['اسم الدورة'],season:s['الموسم'],venue:s['المكان'],map:url_(s['لينك اللوكيشن']||''),half:s['مدة الشوط'],regOpen:s['التسجيل مفتوح']==='نعم',regEnd:s['آخر ميعاد للتسجيل'],locked:s['قفل التشكيلات']==='نعم',yellowBan:s['إنذارات الإيقاف'],prizes:s['الجوايز'],sponsors:s['الرعاة'],contact:s['رقم اللجنة المنظمة']},teams:teams,players:players,matches:matches,events:events,news:news};
}
var CK='pub1';
function bust_(){CacheService.getScriptCache().remove(CK)}
function doGet(){
  try{var c=CacheService.getScriptCache(),x=c.get(CK);if(!x){x=JSON.stringify(public_());try{c.put(CK,x,20)}catch(e){}}
    return ContentService.createTextOutput(x).setMimeType(ContentService.MimeType.JSON)}
  catch(e){return out_({ok:false,error:'تعذر قراءة بيانات الدورة'})}
}
// كلمات السر: 8 محاولات غلط توقف الدخول 10 دقايق
function guard_(key,good,given){
  var c=CacheService.getScriptCache(),k='f_'+key,n=Number(c.get(k)||0);
  if(n>=8)throw err_('محاولات كتير غلط. جرب تاني بعد 10 دقايق.');
  if(!good||String(given||'').trim()!==String(good).trim()){c.put(k,String(n+1),600);throw err_('كلمة السر غلط')}
  c.remove(k);
}
function admin_(b){guard_('admin',settings_()['كلمة سر الإدارة'],b.pw)}
function team_(b){var t=read_('الفرق'),r=t.rows.filter(function(x){return x['كود الفريق']===b.team&&x['اسم الفريق']})[0];if(!r)throw err_('الفريق مش موجود');guard_(r['كود الفريق'],r['كلمة السر'],b.pw);return{t:t,r:r}}
function photo_(data,name){
  if(!data)return'';var m=/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+\/=]+)$/.exec(data);if(!m||m[2].length>1200000)throw err_('الصورة مش مقبولة');
  var it=DriveApp.getFoldersByName(FOLDER),f=it.hasNext()?it.next():DriveApp.createFolder(FOLDER);
  var file=f.createFile(Utilities.newBlob(Utilities.base64Decode(m[2]),'image/'+m[1],name));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);
  return'https://lh3.googleusercontent.com/d/'+file.getId()+'=w600';
}
var ACT={
  register:function(b){
    var s=settings_();if(s['التسجيل مفتوح']!=='نعم')throw err_('التسجيل اتقفل');
    if(String(b.key||'')!==s['كود التسجيل'])throw err_('لينك التسجيل مش صحيح. اطلب اللينك من اللجنة المنظمة.');
    var name=clean_(b.name,40),code=String(b.code||'').toUpperCase();
    if(!name)throw err_('اكتب اسم الفريق');if(!/^[A-Z]{3}$/.test(code))throw err_('اسم الفريق المختصر لازم 3 حروف إنجليزي');
    if(!phone_(b.phone))throw err_('موبايل المسؤول مش صحيح');
    if(!b.players||b.players.length!==8)throw err_('لازم 8 لاعيبة');
    var nums={},phones={};b.players.forEach(function(p,i){var w='اللاعب '+(i+1)+': ',ph=phone_(p.phone),n=num_(p.num);if(clean_(p.name).length<5)throw err_(w+'اكتب الاسم الكامل');if(!ph)throw err_(w+'رقم الموبايل مش صحيح');if(phones[ph])throw err_(w+'رقم الموبايل متكرر');phones[ph]=1;if(n===null||n<1||n>99||n%1)throw err_(w+'رقم التيشيرت من 1 لـ 99');if(nums[n])throw err_(w+'رقم التيشيرت متكرر');nums[n]=1;if(POS.indexOf(p.pos)<0)throw err_(w+'اختار المركز')});
    var t=read_('الفرق');if(t.rows.some(function(r){return r['3 حروف'].toUpperCase()===code}))throw err_('الـ 3 حروف دي محجوزة لفريق تاني');
    if(t.rows.some(function(r){return r['اسم الفريق']===name}))throw err_('اسم الفريق مسجل قبل كده');
    var r=t.rows.filter(function(x){return x['كود الفريق']&&!x['اسم الفريق']})[0];if(!r)throw err_('العدد اكتمل، كل الأماكن اتحجزت');
    var id=r['كود الفريق'],P=read_('اللاعبين'),pr=P.rows.filter(function(x){return x['كود الفريق']===id});
    var logo=photo_(b.logo,code+'-logo'),ph=b.players.map(function(p,i){return photo_(p.photo,code+'-'+(i+1))});
    var c=function(n,f){return pr.forEach(function(x,i){set_(P,x._r,n,f(b.players[i],i))})};
    if(pr.length===8&&pr[7]._r-pr[0]._r===7)c=function(n,f){setCol_(P,pr[0]._r,n,b.players.map(f))};
    c('مكانه',function(p,i){return i+1});c('الاسم الكامل',function(p){return clean_(p.name,60)});c('اسم التيشيرت',function(p){return clean_(p.shirt||String(p.name).trim().split(' ')[0],16)});
    c('رقم التيشيرت',function(p){return Number(p.num)});c('المركز',function(p){return p.pos});c('كابتن',function(p,i){return i===Number(b.cap)?'نعم':''});
    c('الموبايل',function(p){return"'"+phone_(p.phone)});c('واتساب',function(p){return"'"+(phone_(p.wa)||phone_(p.phone))});c('المقاس',function(p){return SIZES.indexOf(p.size)>=0?p.size:''});c('الصورة',function(p,i){return ph[i]});
    set_(t,r._r,'الاسم بالإنجليزي',clean_(b.en,40));set_(t,r._r,'3 حروف',code);set_(t,r._r,'اسم الشركة',clean_(b.company,60));set_(t,r._r,'اللون الأساسي',color_(b.c1,'#23264F'));set_(t,r._r,'اللون التاني',color_(b.c2,'#FFFFFF'));set_(t,r._r,'اللوجو',logo);
    set_(t,r._r,'المسؤول',clean_(b.manager,60));set_(t,r._r,'موبايل المسؤول',"'"+phone_(b.phone));set_(t,r._r,'واتساب المسؤول',"'"+(phone_(b.wa)||phone_(b.phone)));set_(t,r._r,'الإيميل',clean_(b.email,80));
    set_(t,r._r,'وقت التسجيل',Utilities.formatDate(new Date(),'Africa/Cairo','yyyy-MM-dd HH:mm'));set_(t,r._r,'اسم الفريق',name);
    return{team:id,password:r['كلمة السر']};
  },
  teamLogin:function(b){team_(b);return{}},
  saveLineup:function(b){
    if(settings_()['قفل التشكيلات']==='نعم')throw err_('التشكيلات مقفولة دلوقتي من الإدارة');
    var x=team_(b),id=x.r['كود الفريق'];if(FORMS.indexOf(b.formation)<0)throw err_('الخطة مش معروفة');
    var P=read_('اللاعبين'),pr=P.rows.filter(function(r){return r['كود الفريق']===id&&r['الاسم الكامل']}),by={};pr.forEach(function(r){by[r['كود اللاعب']]=r});
    var L=b.players||[],seen={},nums={};if(L.length!==pr.length)throw err_('قايمة اللاعيبة ناقصة');
    L.forEach(function(p){if(!by[p.id]||seen[p.id])throw err_('قايمة اللاعيبة فيها غلط');seen[p.id]=1;var n=num_(p.num);if(n===null||n<1||n>99||n%1||nums[n])throw err_('أرقام التيشيرتات لازم تكون من 1 لـ 99 ومن غير تكرار');nums[n]=1});
    L.forEach(function(p,i){var r=by[p.id]._r;set_(P,r,'مكانه',i+1);set_(P,r,'رقم التيشيرت',Number(p.num));set_(P,r,'اسم التيشيرت',clean_(p.shirt,16));if(POS.indexOf(p.pos)>=0)set_(P,r,'المركز',p.pos);set_(P,r,'كابتن',p.id===b.cap?'نعم':'')});
    set_(x.t,x.r._r,'الخطة',"'"+b.formation);return{};
  },
  teamPhoto:function(b){
    var x=team_(b);if(b.pid==='logo'){var u=photo_(b.img,x.r['3 حروف']+'-logo');set_(x.t,x.r._r,'اللوجو',u);return{url:u}}
    var P=read_('اللاعبين'),r=P.rows.filter(function(r){return r['كود اللاعب']===b.pid&&r['كود الفريق']===x.r['كود الفريق']})[0];if(!r)throw err_('اللاعب مش موجود');
    var v=photo_(b.img,b.pid);set_(P,r._r,'الصورة',v);return{url:v};
  },
  adminLogin:function(b){
    admin_(b);var s=settings_(),ph={},mg={};
    read_('اللاعبين').rows.forEach(function(r){if(r['الاسم الكامل'])ph[r['كود اللاعب']]={phone:phone_(r['الموبايل']),wa:phone_(r['واتساب'])||phone_(r['الموبايل']),inv:r['الدعوة'],size:r['المقاس']}});
    read_('الفرق').rows.forEach(function(r){if(r['اسم الفريق'])mg[r['كود الفريق']]={name:r['المسؤول'],wa:phone_(r['واتساب المسؤول'])||phone_(r['موبايل المسؤول'])}});
    return{phones:ph,managers:mg,regKey:s['كود التسجيل']};
  },
  saveMatch:function(b){
    admin_(b);var m=read_('المباريات'),r=m.rows.filter(function(x){return num_(x['رقم'])===Number(b.id)})[0];if(!r)throw err_('الماتش مش موجود');
    var it=inv_(ST),ie=inv_(ET);if(!it[b.status])throw err_('حالة الماتش غلط');
    var g=function(v){var n=num_(v);if(n!==null&&(n<0||n>99||n%1))throw err_('النتيجة غلط');return n===null?'':n};
    var ev=(b.events||[]).slice(0,60);ev.forEach(function(e){if(!ie[e.type]||!/^T\d\d$/.test(e.t)||(e.p&&!/^P\d{3}$/.test(e.p))||(e.as&&!/^P\d{3}$/.test(e.as)))throw err_('فيه حدث غلط في الماتش')});
    set_(m,r._r,'أهداف الأول',g(b.hs));set_(m,r._r,'أهداف التاني',g(b.as));set_(m,r._r,'ترجيح الأول',g(b.hp));set_(m,r._r,'ترجيح التاني',g(b.ap));set_(m,r._r,'الحالة',it[b.status]);set_(m,r._r,'رجل المباراة',/^P\d{3}$/.test(b.motm||'')?b.motm:'');
    if(b.video!==undefined)set_(m,r._r,'لينك الفيديو',url_(String(b.video).trim()));
    var E=read_('الأحداث'),keep=E.rows.filter(function(x){return x['رقم المباراة']&&num_(x['رقم المباراة'])!==Number(b.id)}).map(function(x){return[x['رقم المباراة'],x['الدقيقة'],x['النوع'],x['اتحسب لفريق'],x['كود اللاعب'],x['كود صاحب الأسيست']]});
    ev.forEach(function(e){keep.push([Number(b.id),num_(e.min)===null?'':num_(e.min),ie[e.type],e.t,e.p||'',e.as||''])});
    keep=keep.map(function(x){return[Number(x[0]),x[1]===''?'':Number(x[1]),x[2],x[3],x[4],x[5]]});
    var had=E.rows.length;while(keep.length<had)keep.push(['','','','','','']);
    if(keep.length)E.sh.getRange(2,1,keep.length,6).setValues(keep);
    return{};
  },
  saveSchedule:function(b){admin_(b);var m=read_('المباريات'),r=m.rows.filter(function(x){return num_(x['رقم'])===Number(b.id)})[0];if(!r)throw err_('الماتش مش موجود');
    if(!/^\d{4}-\d\d-\d\d$/.test(b.date)||!/^\d\d:\d\d$/.test(b.time))throw err_('الميعاد مش صحيح');set_(m,r._r,'التاريخ',b.date);set_(m,r._r,'الساعة',b.time);set_(m,r._r,'الملعب',clean_(b.venue,60));return{}},
  saveDraw:function(b){
    admin_(b);var t=read_('الفرق'),d=b.draw||{},seen={};
    if(read_('المباريات').rows.some(function(r){return r['الحالة']&&r['الحالة']!=='لم تبدأ'}))throw err_('الدورة بدأت، القرعة ماينفعش تتغير');
    for(var k in d){if(!/^[A-E][1-4]$/.test(d[k])||seen[d[k]])throw err_('القرعة فيها غلط');seen[d[k]]=1}
    t.rows.forEach(function(r){var x=d[r['كود الفريق']];if(!r['كود الفريق'])return;set_(t,r._r,'المجموعة',x?x[0]:'');set_(t,r._r,'ترتيب القرعة',x?Number(x[1]):'')});return{};
  },
  addNews:function(b){admin_(b);var t=clean_(b.title,90);if(!t)throw err_('اكتب عنوان الخبر');var n=read_('الأخبار'),e=n.rows.filter(function(r){return!r['العنوان']})[0],r=e?e._r:n.rows.length+2;
    set_(n,r,'التاريخ',Utilities.formatDate(new Date(),'Africa/Cairo','yyyy-MM-dd'));set_(n,r,'النص',clean_(b.text,600));set_(n,r,'العنوان',t);return{}},
  invited:function(b){admin_(b);var P=read_('اللاعبين'),r=P.rows.filter(function(x){return x['كود اللاعب']===b.pid})[0];if(r)set_(P,r._r,'الدعوة',Utilities.formatDate(new Date(),'Africa/Cairo','yyyy-MM-dd'));return{}}
};
function doPost(e){
  var lock=LockService.getScriptLock();
  try{
    var b=JSON.parse(e.postData.contents);if(!Object.prototype.hasOwnProperty.call(ACT,b.action))throw err_('طلب غير معروف');
    lock.waitLock(25000);var r=ACT[b.action](b)||{};SpreadsheetApp.flush();bust_();r.ok=true;return out_(r);
  }catch(x){return out_({ok:false,error:x.user?x.message:'حصلت مشكلة في الحفظ. جرب تاني.'})}
  finally{try{lock.releaseLock()}catch(z){}}
}
/** شغّلها مرة واحدة للتفعيل */
function setup(){DriveApp.getRootFolder().getName();return public_().matches.length}
