/* بيانات تجريبية بأسماء وهمية بالكامل للعرض فقط */
window.makeDemo=function(stage){
let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647,I=n=>Math.floor(R()*n),pick=a=>a[I(a.length)];
const N=[['صقور البحر','Sea Falcons','SFC'],['نجوم الساحل','Coast Stars','CST'],['أسود المينا','Harbor Lions','HRL'],['فرسان القلعة','Citadel Knights','CTK'],['نسور الشرق','East Eagles','EEG'],['برق المدينة','City Bolt','CBT'],['موج أزرق','Blue Wave','BLW'],['رماح النيل','Nile Spears','NSP'],['ذئاب الصحراء','Desert Wolves','DWV'],['شهاب','Shehab','SHB'],['القمة','El Qemma','QMA'],['زلزال','Zelzal','ZLZ'],['الفنار','El Fanar','FNR'],['نمور الدلتا','Delta Tigers','DTG'],['السهم','El Sahm','SHM'],['البركان','El Borkan','BRK'],['الهلال الذهبي','Golden Crescent','GCR'],['المدفع','El Madfaa','MDF'],['سيف','Seif','SEF'],['النورس','El Nawras','NWR']];
const C=['#B3262E','#1B7F79','#E3A21A','#23264F','#6C3B8F','#1F6FB2','#D9601A','#2F8F4E','#7A1F3D','#0F4C5C'];
const F=['أحمد','محمد','كريم','عمر','يوسف','مصطفى','خالد','حسن','طارق','زياد','مروان','إسلام','عبدالله','شريف','هشام','وليد','ياسين','سيف','باسم','رامي'],LN=['سمير','فتحي','عادل','جمال','نبيل','رشدي','منصور','لطفي','صبري','حامد','شوقي','فاروق','زكي','بدوي','غانم','راضي'];
const teams=[],players=[],pos=['حارس','دفاع','وسط','وسط','هجوم','حارس','دفاع','هجوم'];
N.forEach((n,i)=>{const id='T'+String(i+1).padStart(2,'0');teams.push({id,name:n[0],en:n[1],code:n[2],company:'شركة تجريبية '+(i+1),group:'ABCDE'[i%5],pos:Math.floor(i/5)+1,c1:C[i%10],c2:i%2?'#FFFFFF':'#F2B632',logo:'',formation:pick(['1-2-1','2-2','2-1-1','1-1-2'])});
for(let k=1;k<=8;k++){const f=pick(F),l=pick(LN);players.push({id:'P'+id.slice(1)+k,t:id,ord:k,name:f+' '+l,shirt:f,num:[1,4,8,10,9,12,5,11][k-1],pos:pos[k-1],cap:k===3,photo:''})}});
const matches=[],T=['21:30','22:20','23:10'],d=(x,off=0)=>{const z=new Date(Date.UTC(2027,1,9+x));return z.toISOString().slice(0,10)};
let k=0;[[[1,2],[3,4]],[[1,3],[2,4]],[[4,1],[2,3]]].forEach((r,ri)=>r.forEach(p=>[...'ABCDE'].forEach(g=>{matches.push({id:k+1,stage:'مجموعات',group:g,round:ri+1,date:d(Math.floor(k/3)),time:T[k%3],h:g+p[0],a:g+p[1]});k++})));
[['دور الـ16',11,0,'S8','S9'],['دور الـ16',11,1,'S5','X5'],['دور الـ16',11,2,'S4','X4'],['دور الـ16',12,0,'S7','S10'],['دور الـ16',12,1,'S3','X3'],['دور الـ16',12,2,'S6','X6'],['ربع النهائي',13,0,'S1','W31'],['ربع النهائي',13,1,'W33','W32'],['ربع النهائي',14,0,'S2','W34'],['ربع النهائي',14,1,'W35','W36'],['نصف النهائي',16,0,'W37','W38'],['نصف النهائي',16,1,'W39','W40'],['المركز الثالث',18,0,'L41','L42'],['النهائي',18,1,'W41','W42']].forEach(x=>{matches.push({id:++k,stage:x[0],group:'',date:d(x[1]),time:T[x[2]],h:x[3],a:x[4]})});
matches.forEach(m=>Object.assign(m,{hs:null,as:null,hp:null,ap:null,status:'soon',motm:'',venue:'الملعب الرئيسي'}));
const events=[],D={settings:{name:'دورة المعمرون العرب الرمضانية',season:'رمضان 1448',venue:'الملعب الرئيسي',half:'15',regOpen:true,yellowBan:'2',prizes:'كأس الدورة وميداليات للأول|ميداليات للوصيف|جايزة الهداف|جايزة أحسن حارس',sponsors:'',regEnd:'2027-01-28'},teams,players,matches,events,news:[{date:'2027-02-18',title:'انتهاء دور المجموعات',text:'14 فريق في الأدوار الإقصائية، وأحسن اتنين متصدرين في ربع النهائي مباشرة.'},{date:'2027-02-07',title:'مواعيد الجولة الأولى',text:'أول ماتش الساعة 9:30 مساءً بعد التراويح.'}]};
const end=stage==null?38:stage;
for(let i=0;i<end;i++){const m=matches[i],c=Core.compute(D),h=c.M[m.id].ht,a=c.M[m.id].at;if(!h||!a)break;const live=i===end-1&&stage==null;
 const go=(t,n)=>{for(let z=0;z<n;z++){const sq=players.filter(p=>p.t===t&&p.pos!=='حارس'),p=sq[Math.min(sq.length-1,Math.floor(Math.pow(R(),.8)*sq.length))],as=pick(sq);events.push({m:m.id,min:1+I(live?17:30),type:R()<.1?'pen':'goal',t,p:p.id,as:as!==p&&R()<.7?as.id:''})}};
 m.hs=I(5);m.as=I(4);go(h,m.hs);go(a,m.as);events.filter(e=>e.m===m.id&&e.type==='pen').forEach(e=>e.as='');
 if(R()<.5){const p=pick(players.filter(p=>p.t===pick([h,a])));events.push({m:m.id,min:1+I(30),type:R()<.12?'red':'yellow',t:p?p.t:h,p:p?p.id:'',as:''})}
 if(!m.group&&m.hs===m.as){m.hp=4;m.ap=2}
 m.status=live?'live':'done';if(!live)m.motm=pick(players.filter(p=>p.t===(m.hs>=m.as?h:a))).id}
return D};
