(function(){
const D=document,H=D.documentElement,$i=id=>D.getElementById(id);
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const R=(a,b)=>a+Math.random()*(b-a),pickR=a=>a[Math.floor(Math.random()*a.length)];
let ach0={};try{ach0=JSON.parse(LS('pm-ach')||'{}')||{}}catch(e){}
const PM={on:false,coins:+LS('pm-coins')||0,xp:+LS('pm-xp')||0,combo:0,last:0,ach:ach0,track:'world',mus:LS('pm-mus')!=='0',unit:'',planSig:'',wi:-1,mission:null};
let busy=false;

/* ================= WORLDS ================= */
const W=[
{id:'neon',ic:'🌆',name:'ليل الساحل النيون',tag:'نيون وموسيقى سينث على شط العلمين',font:"'Lalezar'",c:['#ff2d95','#2ef2ff','#ffe14d'],bg:'linear-gradient(180deg,#07021a 0%,#1d0650 42%,#56107e 62%,#ff2d95 76%,#0b0322 76.3%)',card:'rgba(24,10,58,.86)',ink:'#f5f0ff',mut:'#bcaeff',field:'rgba(8,3,26,.7)',pt:'twinkle',tx:'flicker',star:'"★"',
 mus:{sc:'minor',root:45,bpm:124,prog:[0,5,2,6],sty:'synth'},flo:'🎈',boss:['👾','الغازي الفضائي'],rain:['✨','💎','🌴','🎶'],
 hor:{m:'👻',c:'rgba(90,0,0,.3)',t:['مين اللي نقّص الكوارتر؟ 👀','الأقساط بتتحرك لوحدها... 🕯️','في حد واقف ورا الشاشة... 👁️'],r:'🤡',j:['هههههه بهزر معاك 😂','خضيتك؟ 🤣']},fest:'🎆 مهرجان نيون!'},
{id:'ocean',ic:'🌊',name:'أعماق البحر',tag:'غطسة لتحت مع السمك والفقاعات',font:"'Marhey'",c:['#00b4d8','#3dffb5','#ffd166'],bg:'linear-gradient(180deg,#00334d 0%,#00507a 35%,#006d8f 65%,#004a63 100%)',card:'rgba(0,40,66,.82)',ink:'#e8fbff',mut:'#9fdcec',field:'rgba(0,25,45,.65)',pt:'bubbles',tx:'wave',star:'"🐚"',
 mus:{sc:'pentaM',root:50,bpm:92,prog:[0,3,4,2],sty:'ocean'},flo:'🐡',boss:['🐙','الأخطبوط العملاق'],rain:['🐠','🐟','🐚','💧','🦀'],
 hor:{m:'🦈',c:'rgba(0,30,80,.4)',t:['في قرش جاي ياكل الكوارترات! 🦈','الضغط عالي... الأكسجين بيخلص 😱','حاجة ضخمة بتعوم تحتك...'],r:'🐬',j:['ده دولفين بيهزر 😂','متخافش، القرش نباتي 🤣']},fest:'🐠 حفلة تحت المية!'},
{id:'space',ic:'🚀',name:'مجرة الأقساط',tag:'انطلاق للفضاء بين الكواكب',font:"'Reem Kufi'",c:['#a78bfa','#38bdf8','#f0abfc'],bg:'radial-gradient(ellipse at 50% 40%,#1a1040 0%,#0a0520 55%,#02010a 100%)',card:'rgba(20,14,48,.84)',ink:'#f3eeff',mut:'#b9b0e6',field:'rgba(5,3,20,.7)',pt:'warp',tx:'decode',star:'"✦"',
 mus:{sc:'lyd',root:52,bpm:104,prog:[0,1,4,2],sty:'space'},flo:'🛸',boss:['👽','قائد الفضائيين'],rain:['⭐','🌟','☄️','🪐','🚀'],
 hor:{m:'👽',c:'rgba(40,0,90,.35)',t:['إحنا خطفنا العميل... 🛸','الإشارة اتقطعت مع الأرض 📡','في حد بيراقبك من الكوكب التاني...'],r:'🛸',j:['بهزر، رجعناه وماضي العقد 😂','الفضائيين عاوزين وحدة على البحر 🤣']},fest:'☄️ شهب في السما!'},
{id:'egypt',ic:'🏺',name:'مملكة الفراعنة',tag:'أهرامات ودهب ومقام حجاز',font:"'Rakkas'",c:['#e0a020','#2bb5a8','#ffe08a'],bg:'linear-gradient(180deg,#2b1600 0%,#6b3408 40%,#c9792a 70%,#e8b05a 100%)',card:'rgba(48,26,6,.85)',ink:'#fff3d6',mut:'#e7c992',field:'rgba(30,15,2,.65)',pt:'sand',tx:'engrave',star:'"𓂀"',
 mus:{sc:'hijaz',root:50,bpm:100,prog:[0,3,0,4],sty:'oriental'},flo:'🏺',boss:['🦂','العقرب الملكي'],rain:['🐫','🏺','🌞','💰','🐍'],
 hor:{m:'🧟',c:'rgba(80,40,0,.35)',t:['لعنة الفراعنة على اللي ينقّص كوارتر! 🧟','المومياء صحيت ومعاها شيك... 📜','الهرم بيقفل عليك...'],r:'🐫',j:['الجمل كان بيهزر 😂','المومياء عاوزة تشتري شاليه 🤣']},fest:'🌞 احتفال في الكرنك!'},
{id:'tropic',ic:'🌴',name:'جزيرة بالميرا',tag:'نخل وماريمبا وغروب على الجزيرة',font:"'Lemonada'",c:['#22c55e','#fb7185','#facc15'],bg:'linear-gradient(180deg,#0f2f4f 0%,#3b5f8a 30%,#ff9a5a 62%,#ffcf7a 78%,#1aa6b7 78.2%)',card:'rgba(6,45,38,.84)',ink:'#f0fff6',mut:'#a8e6c6',field:'rgba(2,30,24,.65)',pt:'leaves',tx:'bounce',star:'"🌺"',
 mus:{sc:'pentaM',root:55,bpm:112,prog:[0,3,4,0],sty:'marimba'},flo:'🥥',boss:['🦍','الغوريلا'],rain:['🌺','🥥','🍍','🦜','🌴'],
 hor:{m:'🦍',c:'rgba(0,50,10,.35)',t:['الغوريلا زعلانة من الخصم! 🦍','الغابة سكتت فجأة...','في حاجة بتتحرك بين النخل...'],r:'🍌',j:['إديها موزة وخلاص 😂','الغوريلا طلعت بتحب البيمنت 🤣']},fest:'🦜 كرنفال الجزيرة!'},
{id:'matrix',ic:'💻',name:'شفرة الماتريكس',tag:'أرقام البيمنت بتمطر أخضر',font:"'Reem Kufi'",c:['#00ff6a','#00c8ff','#b2ff59'],bg:'#000',card:'rgba(0,18,6,.88)',ink:'#d9ffe6',mut:'#7fe0a0',field:'rgba(0,10,3,.8)',pt:'code',tx:'glitch',star:'"▶"',
 mus:{sc:'phryg',root:40,bpm:128,prog:[0,1,0,6],sty:'matrix',mo:24},flo:'💾',boss:['🤖','الفيروس'],rain:['💾','🔢','💚','⚡','🖥️'],
 hor:{m:'💀',c:'rgba(0,60,10,.35)',ht:'#00ff6a',t:['SYSTEM HACKED... الأقساط اتسرقت 💀','تم اختراق التوتال...','ERROR 404: العميل مش موجود'],r:'😎',j:['بهزر، كله Backup 😂','الهاكر طلع أنا 🤣']},fest:'⚡ ريف رقمي!'},
{id:'candy',ic:'🍭',name:'أرض الحلويات',tag:'سكر وألوان وموسيقى لعب أطفال',font:"'Lemonada'",c:['#ff4fa3','#21b8e8','#ffb000'],bg:'linear-gradient(180deg,#ffd6ec 0%,#e8d4ff 45%,#c8f1ff 100%)',card:'rgba(255,255,255,.84)',ink:'#3b1d4a',mut:'#8a5aa0',field:'rgba(255,255,255,.75)',pt:'candy',tx:'bounce',star:'"🍬"',scheme:'light',logo:'none',btn:'#fff',
 mus:{sc:'major',root:60,bpm:150,prog:[0,3,4,0],sty:'toy'},flo:'🍬',boss:['🍩','الدونات الشرير'],rain:['🍭','🍬','🧁','🍩','🍫'],
 hor:{m:'🦷',c:'rgba(120,0,60,.3)',t:['ضرسك هيوجعك من كتر السكر! 🦷','الدكتور جاي بالحقنة 💉','الشوكولاتة سايحة على التوتال...'],r:'🍭',j:['خد مصاصة وانسى 😂','السكر نزل والتوتال 100% 🤣']},fest:'🧁 حفلة كب كيك!'},
{id:'volcano',ic:'🌋',name:'قلب البركان',tag:'حمم وطبول تايكو وحرارة نار',font:"'Blaka'",c:['#ff4d00','#ffb800','#ff2a55'],bg:'linear-gradient(180deg,#0d0000 0%,#2a0400 40%,#5a0d00 75%,#a31f00 100%)',card:'rgba(30,6,2,.86)',ink:'#fff0e0',mut:'#ffb48a',field:'rgba(20,3,0,.75)',pt:'embers',tx:'fire',star:'"🔥"',
 mus:{sc:'phryg',root:37,bpm:92,prog:[0,1,0,5],sty:'taiko',mo:24},flo:'🌶️',boss:['🐉','تنين الحمم'],rain:['🔥','🌋','💥','🌶️','☄️'],
 hor:{m:'🌋',c:'rgba(120,20,0,.4)',ht:'#ffb800',t:['البركان هيثور على التوتال! 🌋','الأرض بتتهز تحتك...','الحمم وصلت للقسط التالت!'],r:'🧯',j:['طفيناه والتوتال 100% 😂','ده كان شوية شطة 🤣']},fest:'💥 انفجار احتفالي!'},
{id:'ice',ic:'❄️',name:'مملكة التلج',tag:'شفق قطبي وأجراس وتلج',font:"'Reem Kufi'",c:['#7dd3fc','#c4b5fd','#e0f2fe'],bg:'linear-gradient(180deg,#071730 0%,#123b6b 45%,#3f74b0 80%,#8fbbe6 100%)',card:'rgba(10,30,60,.82)',ink:'#f0f9ff',mut:'#b6d8f5',field:'rgba(5,18,40,.65)',pt:'snow',tx:'frost',star:'"❄"',btn:'#06223f',
 mus:{sc:'minor',root:54,bpm:96,prog:[0,5,3,4],sty:'bells'},flo:'❄️',boss:['☃️','رجل التلج الشرير'],rain:['❄️','⛄','🧊','✨','🎿'],
 hor:{m:'🥶',c:'rgba(0,40,90,.4)',ht:'#9be7ff',t:['الأقساط اتجمدت! 🥶','العاصفة جاية على البيمنت...','الدفا قطع...'],r:'☕',j:['شوية شاي سخن وكله اتحل 😂','التلج داب والتوتال 100% 🤣']},fest:'⛄ مهرجان التلج!'},
{id:'royal',ic:'👑',name:'القصر الملكي',tag:'دهب وستاير حمرا وأبواق ملكية',font:"'Aref Ruqaa'",c:['#d4a017','#9b59ff','#ffe08a'],bg:'radial-gradient(ellipse at 50% 0%,#5a2a00 0%,#2a1100 50%,#120600 100%)',card:'rgba(40,18,2,.86)',ink:'#fff6dc',mut:'#e6c98a',field:'rgba(25,10,0,.7)',pt:'gold',tx:'engrave',star:'"♛"',btn:'#2a1a00',
 mus:{sc:'major',root:46,bpm:112,prog:[0,4,5,3],sty:'brass'},flo:'💎',boss:['🃏','الجوكر'],rain:['👑','💎','💰','🏆','✨'],
 hor:{m:'🗡️',c:'rgba(90,0,0,.35)',ht:'#ffd700',t:['الملك عاوز خصم 50%!! 🗡️','الحرس قفلوا بوابة القصر...','في خاين في المجلس...'],r:'👑',j:['الملك بيهزر، الخصومات واقفة 😂','الملك مضى على البيمنت 🤣']},fest:'🏆 حفلة ملكية!'}
];

/* ================= AUDIO ================= */
function ac(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
let MG=null,NZ=null,seqT=null,nextT=0,step=0,SONG=null;
function master(){if(!ac())return null;if(!MG){MG=AC.createGain();MG.gain.value=0;const c=AC.createDynamicsCompressor();MG.connect(c);c.connect(AC.destination)}return MG}
const musVol=()=>(PM.on&&PM.mus&&SND)?.5*VS[VOL-1]:0;
const mtof=m=>440*Math.pow(2,(m-69)/12);
function nz(){if(!NZ){const n=AC.sampleRate;NZ=AC.createBuffer(1,n,n);const d=NZ.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}return NZ}
function N(f,t,d,ty,v,f2,flt){const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);let l=g;if(flt){const b=AC.createBiquadFilter();b.type='lowpass';b.frequency.value=flt;g.connect(b);l=b}l.connect(MG);o.start(t);o.stop(t+d+.05)}
function Hn(t,d,v,hp){const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();s.buffer=nz();f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(MG);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
const K=(t,v)=>N(150,t,.3,'sine',v,40);
function env(type,f,t,d,v,att,f0,f1,det){const o=AC.createOscillator(),g=AC.createGain(),b=AC.createBiquadFilter();o.type=type;o.frequency.value=f;if(det)o.detune.value=det;b.type='lowpass';b.frequency.setValueAtTime(f0,t);b.frequency.linearRampToValueAtTime(f1,t+Math.min(d,att*2));g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.setValueAtTime(v,t+Math.max(att,d-.15));g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(b);b.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.05);return o}
function flute(f,t,d,v){const o=env('sine',f,t,d,v,.08,4000,4000),l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5.5;lg.gain.value=f*.012;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d+.05);Hn(t,.08,v*.25,3000)}
function voice(k,f,t,d,v){switch(k){
 case'tri':N(f,t,d,'triangle',v);break;
 case'pluckLong':N(f,t,d*2.5,'triangle',v);N(f*2,t,d*1.2,'sine',v*.3);break;
 case'bell':N(f,t,d*3,'sine',v);N(f*2.76,t,d*1.3,'sine',v*.3);N(f*5.4,t,d*.5,'sine',v*.1);break;
 case'oud':N(f,t,d*.9,'sawtooth',v*.7,0,1500);N(f*2,t,d*.4,'triangle',v*.25);break;
 case'marimba':N(f,t,.38,'sine',v*1.1);N(f*4,t,.08,'sine',v*.35);break;
 case'beep':N(f,t,d*.6,'square',v*.55,0,3000);break;
 case'toy':N(f,t,.28,'triangle',v);N(f*2,t,.13,'sine',v*.5);break;
 case'brass':env('sawtooth',f,t,d*1.2,v*.6,.05,400,2600);env('sawtooth',f,t,d*1.2,v*.35,.05,400,2400,8);break;
 case'saw':N(f,t,d,'sawtooth',v*.6,0,2000);break;
 case'flute':flute(f,t,d*1.4,v*.9);break}}
function pad(f,t,d,v){env('sawtooth',f,t,d,v,.6,500,1100,-8);env('sawtooth',f,t,d,v,.6,500,1100,8)}
function drums(k,i,t){switch(k){
 case'four':if(i%4==0)K(t,.85);if(i==4||i==12)Hn(t,.18,.3,1500);if(i%2==1)Hn(t,.05,.13,8000);break;
 case'soft':if(i==0||i==10)K(t,.45);if(i%4==2)Hn(t,.08,.05,6000);if(i==8&&Math.random()<.5)Hn(t,1.2,.04,800);break;
 case'soft4':if(i%8==0)K(t,.55);if(i%2==1)Hn(t,.04,.06,9000);if(i==12)Hn(t,.3,.08,3000);break;
 case'darbuka':{const c='D..T.TD.T...D.TT'[i];if(c=='D'){N(110,t,.28,'sine',.65,60);Hn(t,.05,.1,400)}else if(c=='T'){Hn(t,.07,.26,2500);N(620,t,.04,'sine',.15,300)}if(i%4==2)Hn(t,.03,.07,7000)}break;
 case'shaker':Hn(t,.06,i%2?.06:.11,5000);if(i%4==0)K(t,.5);if(i==6||i==14)N(800,t,.05,'square',.05,400);break;
 case'break':if(i==0||i==6||i==10)K(t,.9);if(i==4||i==12)Hn(t,.15,.35,1800);Hn(t,.03,.07,9000);if(i==15&&Math.random()<.4)Hn(t,.1,.2,500);break;
 case'toy':if(i%4==0)K(t,.4);if(i%4==2)N(1200,t,.04,'square',.05);if(i%2==1)Hn(t,.03,.05,9000);break;
 case'taiko':if([0,3,8,11,14].includes(i)){N(85,t,.7,'sine',1,42);Hn(t,.14,.28,180)}if(i%4==2)Hn(t,.04,.12,4000);if(i==12)N(240,t,.2,'sine',.4,120);break;
 case'sleigh':Hn(t,.05,i%2?.05:.09,9000);if(i%8==0)K(t,.4);break;
 case'march':if(i%4==0)N(100,t,.5,'sine',.75,55);if(i==4||i==12||i==14||i==15)Hn(t,.12,.28,1500);break}}
function bass(k,m,i,t,dt){const f=mtof(m);switch(k){
 case'saw8':if(i%2==0)N(f*(i%4==2?2:1),t,dt*1.8,'sawtooth',.2,0,900);break;
 case'sub':if(i==0||i==8)N(f,t,dt*7,'sine',.3);break;
 case'pluck':if(i==0||i==6||i==12)N(f,t,dt*2,'sawtooth',.18,0,700);break;
 case'sq16':N(f*(i%8==7?2:1),t,dt*.8,'square',.1,0,800);break;
 case'bounce':if(i%4==0)N(f,t,dt*1.5,'square',.14,0,700);if(i%4==2)N(f*1.5,t,dt*1.5,'square',.12,0,700);break;
 case'power':if(i%4==0){N(f,t,dt*3,'sawtooth',.16,0,600);N(f*1.5,t,dt*3,'sawtooth',.12,0,600)}break;
 case'tuba':if(i%4==0)N(f*((i/4)%2?1.5:1),t,dt*1.5,'square',.15,0,600);break}}
function chord(k,cf,i,t,dt){switch(k){
 case'arp16':N(mtof(cf[i%3]+(i%8>=4?12:0)),t,dt*.9,'square',.035,0,3000);break;
 case'pad':if(i==0)cf.forEach(m=>pad(mtof(m),t,dt*16,.035));break;
 case'arpSine':if(i%2==0)N(mtof(cf[(i/2)%3]+12),t,dt*3,'sine',.055);break;
 case'mArp':if(i%2==1)voice('marimba',mtof(cf[(i>>1)%3]),t,0,.07);break;
 case'stab':if(i%4==2)cf.forEach(m=>N(mtof(m),t,dt*.7,'triangle',.035));break;
 case'drone':if(i==0)env('sawtooth',mtof(cf[0]-12),t,dt*16,.05,.3,300,700);break}}
const SCALE={minor:[0,2,3,5,7,8,10],major:[0,2,4,5,7,9,11],pentaM:[0,2,4,7,9],hijaz:[0,1,4,5,7,8,10],phryg:[0,1,3,5,7,8,10],lyd:[0,2,4,6,7,9,11]};
const STY={synth:['four','saw8','arp16','tri',.11],ocean:['soft','sub','pad','pluckLong',.09],space:['soft4','sub','arpSine','bell',.07],oriental:['darbuka','pluck','drone','oud',.12],marimba:['shaker','sub','mArp','marimba',.1],matrix:['break','sq16','none','beep',.08],toy:['toy','bounce','stab','toy',.1],taiko:['taiko','power','none','saw',.07],bells:['sleigh','sub','pad','bell',.07],brass:['march','tuba','stab','brass',.1]};
function genSong(w){const m=w.mus,sc=SCALE[m.sc],L=sc.length,deg=d=>m.root+12*Math.floor(d/L)+sc[((d%L)+L)%L],den=m.sty==='oriental'||m.sty==='marimba'?.6:.45;
 const mel=[];for(let b=0;b<4;b++){const row=[];let d=L+m.prog[b]+pickR([0,2,4]);for(let i=0;i<16;i++){const on=i%4==0?Math.random()<.8:(i%2==0?Math.random()<den:Math.random()<den*.35);if(on&&!(b==3&&i>11)){d+=pickR([-2,-1,-1,1,1,2,0,3,-3]);d=Math.max(L-1,Math.min(L*2+3,d));row.push(deg(d)+(m.mo||12))}else row.push(0)}mel.push(row)}
 return{deg,mel,L,sty:STY[m.sty],m}}
function worldStep(s,t,dt){if(!SONG)return;const S=SONG,bar=Math.floor(s/16)%4,i=s%16,p=S.m.prog[bar],root=S.deg(p),cf=[S.deg(p+S.L*2),S.deg(p+2+S.L*2),S.deg(p+4+S.L*2)].map(x=>x-12);
 drums(S.sty[0],i,t);bass(S.sty[1],root-12*(root>50?1:0),i,t,dt);if(S.sty[2]!=='none')chord(S.sty[2],cf,i,t,dt);
 if(s>=32){const n=S.mel[bar][i];if(n)voice(S.sty[3],mtof(n),t,dt*2,S.sty[4])}}
function drone(t,d){[[33,0,.1],[33,.012,.1],[39,0,.045]].forEach(([m,det,v])=>{env('sawtooth',mtof(m)*(1+det),t,d,v,1.2,220,560)})}
function horror(s,t,dt){const i=s%16;if(s%32==0)drone(t,dt*32);if(i==0)K(t,.75);if(i==2)K(t,.5);
 if(i%4==0&&Math.random()<.55)N(mtof(pickR([81,84,83,80,77,76,88])),t,1.6,'triangle',.05);
 if(i==10&&Math.random()<.3)N(R(280,340),t,.7,'sawtooth',.04,R(90,130),1400);if(i==7&&Math.random()<.2)Hn(t,.9,.07,3000)}
const CMEL=[[72,0,76,0,79,0,76,0,72,0,0,74,76,0,0,0],[77,0,81,0,77,0,72,0,77,0,76,0,74,0,0,0],[79,0,83,0,79,0,74,0,77,76,74,0,71,0,0,0],[72,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]];
function comedy(s,t,dt){const bar=Math.floor(s/16)%4,i=s%16,root=[36,41,43,36][bar];
 if(i%4==0)N(mtof(root+((i/4)%2?7:0)),t,dt*1.6,'square',.15,0,650);
 if(i%4==2){[0,4,7].forEach(o=>N(mtof(root+24+o),t,dt*.8,'triangle',.04));N(1800,t,.03,'square',.025)}
 const m=CMEL[bar][i];if(m)N(mtof(m),t,dt*1.4,'square',.05,0,2600);
 if(bar==3&&i==4)N(500,t,.35,'sine',.12,1500);if(bar==3&&i==9)N(1500,t,.45,'sine',.12,420)}
const bpmOf=()=>PM.track==='horror'?70:PM.track==='comedy'?140:(SONG?SONG.m.bpm:120);
function tick(){if(!AC||!MG)return;const v=musVol();MG.gain.setTargetAtTime(v,AC.currentTime,.15);if(v<=0){nextT=AC.currentTime+.05;return}const dt=60/bpmOf()/4,f=PM.track==='horror'?horror:PM.track==='comedy'?comedy:worldStep;if(nextT<AC.currentTime-.3)nextT=AC.currentTime+.05;while(nextT<AC.currentTime+.15){try{f(step,nextT,dt)}catch(e){}step++;nextT+=dt}}
function musStart(){if(seqT||!master())return;nextT=AC.currentTime+.08;step=0;seqT=setInterval(tick,25)}
function musStop(){clearInterval(seqT);seqT=null;if(MG&&AC)MG.gain.setTargetAtTime(0,AC.currentTime,.08)}
function setTrack(t){if(PM.track!==t){PM.track=t;step=0}}
function sfx(k){if(!SND||!ac())return;const t=AC.currentTime;
 if(k==='ach')[784,988,1175,1568].forEach((f,i)=>tn(f,t+i*.09,.25,'square',.05));
 else if(k==='sting'){tn(55,t,1.8,'sawtooth',.12,40);tn(58,t,1.8,'sawtooth',.1,41);tn(1760,t,1.4,'sine',.04,1660)}
 else if(k==='scream')tn(1300,t,.55,'sawtooth',.06,420);
 else if(k==='horn'){tn(330,t,.16,'square',.09);tn(330,t+.24,.34,'square',.09,290)}
 else if(k==='pop')tn(900,t,.08,'triangle',.09,200);
 else if(k==='hit'){tn(180,t,.12,'square',.09,60);tn(900,t,.05,'sawtooth',.05,300)}
 else if(k==='portal'){tn(120,t,1.6,'sawtooth',.06,1800);tn(60,t,1.6,'sine',.12,240);[0,.2,.4,.6,.8].forEach((d,i)=>tn(600+i*200,t+d,.25,'triangle',.04))}
 else if(k==='type')tn(R(1400,1900),t,.025,'square',.025);
 else if(k==='chest'){[523,659,784,1047,1319,1568].forEach((f,i)=>tn(f,t+i*.06,.3,'triangle',.06))}}
function fanfare(){if(!SND||!ac())return;const t=AC.currentTime;[[523,0],[659,.12],[784,.24],[1047,.36],[784,.6],[1047,.72]].forEach(([f,d])=>{tn(f,t+d,.3,'square',.045);tn(f/2,t+d,.3,'triangle',.06)})}

/* ================= FX HELPERS ================= */

W.push(
{id:'sakura',ic:'🌸',name:'حديقة الساكورا',tag:'ورد بيطير وهدوء ربيعي',font:"'Marhey'",c:['#ff6fae','#7ad3ff','#ffd1e8'],bg:'linear-gradient(180deg,#2a0f2e 0%,#6b2a5a 45%,#d9719f 75%,#f5c3d8 100%)',card:'rgba(52,16,48,.84)',ink:'#fff0f7',mut:'#f3b6d3',field:'rgba(35,8,32,.65)',pt:'petals',tx:'wave',star:'"🌸"',
 mus:{sc:'pentaM',root:57,bpm:88,prog:[0,3,4,2],sty:'ocean'},flo:'🌸',boss:['👺','التنجو'],rain:['🌸','💮','🍡','🎐','🌷'],
 hor:{m:'👹',c:'rgba(90,0,40,.35)',t:['الشيطان الأحمر صحي من نومه! 👹','الورد بيدبل فجأة...','في حد بيخبط على البوابة...'],r:'🍡',j:['ده كان جعان بس 😂','إديناله دانجو وروّح 🤣']},fest:'🎐 مهرجان الربيع!'},
{id:'storm',ic:'⛈️',name:'قلب العاصفة',tag:'برق ورعد ومطر شديد',font:"'Blaka'",c:['#60a5fa','#facc15','#e5e7eb'],bg:'linear-gradient(180deg,#03050c 0%,#141c2e 45%,#26324a 100%)',card:'rgba(10,16,30,.86)',ink:'#eef4ff',mut:'#a9bbd8',field:'rgba(5,9,20,.75)',pt:'rain',tx:'flicker',star:'"⚡"',
 mus:{sc:'minor',root:43,bpm:132,prog:[0,5,6,4],sty:'taiko',mo:24},flo:'⚡',boss:['🌪️','الإعصار'],rain:['⚡','🌧️','☔','🌩️','💧'],
 hor:{m:'🌩️',c:'rgba(20,30,80,.4)',ht:'#facc15',t:['البرق ضرب السيستم! ⚡','الكهربا قطعت عن الأقساط...','العاصفة جاية على المكتب...'],r:'🌈',j:['العاصفة عدّت وطلع قوس قزح 😂','الكهربا رجعت والتوتال 100% 🤣']},fest:'⚡ حفلة الرعد!'},
{id:'future',ic:'🏙️',name:'مدينة المستقبل',tag:'نيون وأبراج وسيارات طايرة',font:"'Reem Kufi'",c:['#22d3ee','#a855f7','#f472b6'],bg:'linear-gradient(180deg,#020617 0%,#0f172a 45%,#312e81 100%)',card:'rgba(10,14,40,.86)',ink:'#e0f7ff',mut:'#a5b4fc',field:'rgba(4,8,26,.75)',pt:'twinkle',tx:'decode',star:'"◆"',
 mus:{sc:'minor',root:45,bpm:118,prog:[0,3,5,4],sty:'synth'},flo:'🚁',boss:['🦾','الروبوت العملاق'],rain:['🚁','🛸','🤖','💠','🔋'],
 hor:{m:'🤖',c:'rgba(40,0,80,.35)',ht:'#22d3ee',t:['الروبوتات سيطرت على البيمنت! 🤖','الذكاء الصناعي عاوز عمولة...','السيستم بيعمل Update لوحده...'],r:'🛵',j:['الروبوت كان جاي يوصّل أوردر 😂','الروبوت طلع بيحب الساحل 🤣']},fest:'💠 حفلة 2050!'},
{id:'galaxy',ic:'🌌',name:'المجرة الذهبية',tag:'نجوم دهب وسفر بسرعة الضوء',font:"'Aref Ruqaa'",c:['#fbbf24','#c084fc','#fde68a'],bg:'radial-gradient(ellipse at 50% 40%,#3a2400 0%,#140a2a 55%,#000 100%)',card:'rgba(30,18,40,.86)',ink:'#fff8e1',mut:'#e9d5a8',field:'rgba(15,8,24,.75)',pt:'warp',tx:'engrave',star:'"✧"',
 mus:{sc:'lyd',root:50,bpm:100,prog:[0,1,4,2],sty:'space'},flo:'🌠',boss:['☄️','المذنّب'],rain:['🌠','✨','💫','🪐','🌟'],
 hor:{m:'🕳️',c:'rgba(40,20,0,.4)',ht:'#fbbf24',t:['ثقب أسود بيبلع الكوارترات! 🕳️','الجاذبية اتقلبت...','النجوم بتطفي واحدة ورا واحدة...'],r:'✨',j:['الثقب الأسود طلع مراية 😂','النجوم رجعت ومعاها عمولة 🤣']},fest:'🌠 مطر نجوم دهب!'},
{id:'castle',ic:'🏰',name:'قلعة الأحلام',tag:'سحر وقلاع وتنانين',font:"'Lemonada'",c:['#f472b6','#818cf8','#fde047'],bg:'linear-gradient(180deg,#1e1b4b 0%,#5b21b6 45%,#c084fc 80%,#f5d0fe 100%)',card:'rgba(40,20,70,.84)',ink:'#fdf4ff',mut:'#e9c9ff',field:'rgba(25,10,50,.7)',pt:'gold',tx:'bounce',star:'"✦"',
 mus:{sc:'major',root:53,bpm:120,prog:[0,5,3,4],sty:'marimba'},flo:'🦄',boss:['🐲','حارس القلعة'],rain:['🦄','👑','🏰','✨','🪄'],
 hor:{m:'🧙',c:'rgba(50,0,80,.35)',t:['الساحر حوّل البيمنت لضفدعة! 🐸','باب القلعة اتقفل علينا...','في تنين بيتنفس ورا الحيطة...'],r:'🎩',j:['الساحر طلّع أرنب من البرنيطة 😂','التنين طلع بيحب الدلع 🤣']},fest:'🪄 حفلة في القلعة!'});
const RANKS=[[1,'🌱 متدرب'],[3,'📈 سيلز صاعد'],[5,'🤝 بروكر شاطر'],[8,'⭐ نجم المبيعات'],[11,'🎯 صائد الصفقات'],[15,'👑 ملك الكوارترات'],[20,'🌊 أسطورة الساحل'],[30,'🏛️ إمبراطور بالميرا'],[40,'💎 الأسطورة الخالدة']];
const rankOf=l=>RANKS.filter(r=>l>=r[0]).pop()[1];

const fx=()=>$i('pmFx'),WC=()=>W[PM.wi]||W[0],COLS=()=>WC().c.concat(['#ffffff','#ff7a18']);
function add(cls,html,css,parent){const e=D.createElement('div');if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(css)e.style.cssText=css;(parent||fx()).appendChild(e);return e}
function confetti(x,y,n,sp){const C=COLS();for(let i=0;i<n;i++){const e=add('pm-cf','',`left:${x}px;top:${y}px;background:${pickR(C)}`),a=R(0,Math.PI*2),v=R(80,sp||420),dx=Math.cos(a)*v,dy=Math.sin(a)*v-R(80,240),r=R(-720,720);
 e.animate([{transform:'translate(-50%,-50%) rotate(0)',opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(${r/2}deg)`,opacity:1,offset:.45},{transform:`translate(${dx*1.2}px,${dy+R(380,620)}px) rotate(${r}deg)`,opacity:0}],{duration:R(1500,2300),easing:'cubic-bezier(.15,.7,.3,1)'}).onfinish=()=>e.remove()}}
function rain(list,n,ms){for(let i=0;i<n;i++){const e=add('pm-em',pickR(list),`left:${R(0,96)}vw;font-size:${R(26,56)}px`);e.animate([{transform:`translateY(0) rotate(${R(-40,40)}deg)`},{transform:`translateY(${innerHeight+160}px) rotate(${R(-360,360)}deg)`}],{duration:R(2200,ms||4200),delay:R(0,1400),easing:'cubic-bezier(.4,0,.8,1)',fill:'both'}).onfinish=()=>e.remove()}}
function ftext(x,y,t,c){const e=add('pm-ft',t,`left:${x}px;top:${y}px;${c?'color:'+c:''}`);e.animate([{transform:'translate(-50%,-50%) scale(.5)',opacity:0},{transform:'translate(-50%,-100%) scale(1.15)',opacity:1,offset:.25},{transform:'translate(-50%,-280%) scale(1)',opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>e.remove()}
function banner(t,cls,ms){ms=ms||2300;const e=add('pm-ban'+(cls?' '+cls:''),t);e.animate([{transform:'translate(-50%,-50%) scale(2.6)',opacity:0},{transform:'translate(-50%,-50%) scale(.92)',opacity:1,offset:.18},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.26},{transform:'translate(-50%,-50%) scale(1.03)',opacity:1,offset:.82},{transform:'translate(-50%,-75%) scale(.85)',opacity:0}],{duration:ms,easing:'ease-out',fill:'both'}).onfinish=()=>e.remove()}
function toast(t){const w=$i('pmToasts');if(!w)return;const e=add('pm-toast',t,'',w);setTimeout(()=>e.remove(),4100)}

/* ---------- fancy text ---------- */
const AR='ابتثجحخدذرزسشصضطظعغفقكلمنهوي0123456789',LAT='ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&';
function fancy(el,text,style){clearInterval(el._iv);el.className=el.className.replace(/\bpmT-\S+/g,'').trim();el.classList.add('pmT-'+style);el.setAttribute('data-text',text);
 if(style==='wave'||style==='bounce'){const C=WC().c;el.innerHTML=text.split(/\s+/).map((w,i)=>`<span style="animation-delay:${i*.15}s${style==='bounce'?';color:'+C[i%3]:''}">${esc(w)}</span>`).join(' ');return}
 if(style==='decode'||style==='glitch'){const pool=/[؀-ۿ]/.test(text)?AR:LAT,ch=[...text];let k=0;el.textContent='';el._iv=setInterval(()=>{k+=.5;el.textContent=ch.map((c,i)=>i<k||c===' '?c:pool[Math.floor(Math.random()*pool.length)]).join('');if(Math.floor(k)%2==0)sfx('type');if(k>=ch.length){clearInterval(el._iv);el.textContent=text}},45);return}
 el.textContent=text}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}

/* ================= STAGE ================= */
let CV=null,CX=null,PS=[],PT='',raf=0,lastF=0,cw=0,ch=0;
function cvSize(){if(!CV)return;const d=Math.min(devicePixelRatio||1,2);cw=innerWidth;ch=innerHeight;CV.width=cw*d;CV.height=ch*d;CX.setTransform(d,0,0,d,0,0)}
function seed(type){PT=type;PS=[];const n={twinkle:110,bubbles:46,warp:170,sand:130,leaves:22,petals:34,rain:170,code:0,candy:46,embers:90,snow:130,gold:80}[type]||0;
 for(let i=0;i<n;i++)PS.push(np(type,true));if(type==='code'){const cols=Math.ceil(cw/18);PS=Array.from({length:cols},()=>({y:R(-ch,0),v:R(4,10)}));CX.fillStyle='#000';CX.fillRect(0,0,cw,ch)}}
function np(t,init){const p={x:R(0,cw),y:init?R(0,ch):0,s:1,a:1,ph:R(0,6.28)};
 if(t==='twinkle'){p.y=R(0,ch*.72);p.s=R(.6,2)}
 else if(t==='bubbles'){p.y=init?R(0,ch):ch+20;p.s=R(3,12);p.v=R(.4,1.4)}
 else if(t==='warp'){p.x=R(-1,1);p.y=R(-1,1);p.z=init?R(.1,1):1}
 else if(t==='sand'){p.s=R(.6,2.2);p.v=R(1,3.5);p.vy=R(-.2,.3)}
 else if(t==='leaves'||t==='petals'){p.y=init?R(-ch,ch):-40;p.s=R(16,30);p.v=R(.6,1.6);p.r=R(0,6.28);p.c=t==='petals'?pickR(['🌸','🌸','💮']):pickR(['🍃','🌿','🌺','🍂'])}
 else if(t==='rain'){p.y=init?R(0,ch):R(-60,0);p.s=R(10,24);p.v=R(10,17)}
 else if(t==='candy'){p.s=R(4,10);p.c=pickR(['#ff4fa3','#21b8e8','#ffb000','#8be36b','#b07cff']);p.vx=R(-.4,.4);p.vy=R(-.4,.4);p.r=R(0,6.28)}
 else if(t==='embers'){p.y=init?R(0,ch):ch+10;p.s=R(1,3.5);p.v=R(.6,2.2)}
 else if(t==='snow'){p.y=init?R(0,ch):-10;p.s=R(1,4);p.v=R(.4,1.6)}
 else if(t==='gold'){p.s=R(1,3.2);p.v=R(.2,.8)}
 return p}
function frame(ts){raf=requestAnimationFrame(frame);if(!PM.on||D.hidden||!CX)return;if(ts-lastF<33)return;lastF=ts;const t=ts/1000;
 if(PT==='code'){CX.fillStyle='rgba(0,0,0,.09)';CX.fillRect(0,0,cw,ch);CX.font='16px monospace';PS.forEach((c,i)=>{const s=AR[Math.floor(Math.random()*AR.length)];CX.fillStyle=Math.random()<.08?'#d9ffe6':'#00ff6a';CX.fillText(s,i*18,c.y);c.y+=c.v*3;if(c.y>ch+R(0,400))c.y=R(-60,0)});return}
 CX.clearRect(0,0,cw,ch);
 for(let k=0;k<PS.length;k++){const p=PS[k];
  if(PT==='twinkle'){CX.globalAlpha=.4+.6*Math.abs(Math.sin(t*1.5+p.ph));CX.fillStyle='#fff';CX.fillRect(p.x,p.y,p.s,p.s)}
  else if(PT==='bubbles'){p.y-=p.v;p.x+=Math.sin(t*2+p.ph)*.5;if(p.y<-20)PS[k]=np(PT);CX.globalAlpha=.55;CX.strokeStyle='#bff6ff';CX.lineWidth=1.2;CX.beginPath();CX.arc(p.x,p.y,p.s,0,6.28);CX.stroke();CX.globalAlpha=.35;CX.fillStyle='#fff';CX.beginPath();CX.arc(p.x-p.s*.35,p.y-p.s*.35,p.s*.25,0,6.28);CX.fill()}
  else if(PT==='warp'){p.z-=.012;if(p.z<=.02){PS[k]=np(PT);continue}const sx=cw/2+p.x/p.z*cw*.25,sy=ch/2+p.y/p.z*ch*.25,pz=p.z+.03,px=cw/2+p.x/pz*cw*.25,py=ch/2+p.y/pz*ch*.25;CX.globalAlpha=Math.min(1,1.2-p.z);CX.strokeStyle=p.ph>3?'#c4b5fd':'#fff';CX.lineWidth=(1-p.z)*2.5;CX.beginPath();CX.moveTo(px,py);CX.lineTo(sx,sy);CX.stroke()}
  else if(PT==='sand'){p.x-=p.v;p.y+=p.vy+Math.sin(t+p.ph)*.3;if(p.x<-5){p.x=cw+5;p.y=R(0,ch)}CX.globalAlpha=.55;CX.fillStyle='#ffd58a';CX.fillRect(p.x,p.y,p.s*2,p.s)}
  else if(PT==='rain'){p.y+=p.v;p.x-=p.v*.22;if(p.y>ch){p.y=R(-60,0);p.x=R(0,cw+120)}CX.globalAlpha=.45;CX.strokeStyle='#b9d3ff';CX.lineWidth=1.2;CX.beginPath();CX.moveTo(p.x,p.y);CX.lineTo(p.x+p.s*.22,p.y-p.s);CX.stroke()}
  else if(PT==='leaves'||PT==='petals'){p.y+=p.v;p.x+=Math.sin(t+p.ph)*1.1;p.r+=.02;if(p.y>ch+40)PS[k]=np(PT);CX.globalAlpha=.75;CX.save();CX.translate(p.x,p.y);CX.rotate(p.r);CX.font=p.s+'px serif';CX.fillText(p.c,0,0);CX.restore()}
  else if(PT==='candy'){p.x+=p.vx;p.y+=p.vy+Math.sin(t+p.ph)*.2;p.r+=.03;if(p.x<-10)p.x=cw+10;if(p.x>cw+10)p.x=-10;if(p.y<-10)p.y=ch+10;if(p.y>ch+10)p.y=-10;CX.globalAlpha=.8;CX.save();CX.translate(p.x,p.y);CX.rotate(p.r);CX.fillStyle=p.c;CX.fillRect(-p.s,-p.s/3,p.s*2,p.s/1.5);CX.restore()}
  else if(PT==='embers'){p.y-=p.v;p.x+=Math.sin(t*3+p.ph)*.7;if(p.y<-10)PS[k]=np(PT);CX.globalAlpha=.4+.6*Math.abs(Math.sin(t*6+p.ph));CX.fillStyle=p.ph>4?'#ffd000':'#ff5a00';CX.beginPath();CX.arc(p.x,p.y,p.s,0,6.28);CX.fill()}
  else if(PT==='snow'){p.y+=p.v;p.x+=Math.sin(t+p.ph)*.6;if(p.y>ch+10)PS[k]=np(PT);CX.globalAlpha=.85;CX.fillStyle='#fff';CX.beginPath();CX.arc(p.x,p.y,p.s,0,6.28);CX.fill()}
  else if(PT==='gold'){p.y+=p.v;if(p.y>ch+5){p.y=-5;p.x=R(0,cw)}const a=Math.abs(Math.sin(t*2+p.ph));CX.globalAlpha=a;CX.fillStyle='#ffe08a';const s=p.s*(1+a);CX.beginPath();CX.moveTo(p.x,p.y-s*2);CX.lineTo(p.x+s*.5,p.y);CX.lineTo(p.x,p.y+s*2);CX.lineTo(p.x-s*.5,p.y);CX.closePath();CX.fill();CX.fillRect(p.x-s*2,p.y-s*.25,s*4,s*.5)}}
 CX.globalAlpha=1}
const DEC={
 neon:'<div class="pm-sun"></div><div class="pm-floor"><div class="pm-grid"></div></div>',
 ocean:'<div class="pm-rays"></div><div class="pm-seabed"></div><div class="pm-big pm-sway" style="bottom:8%;left:4%">🌿</div><div class="pm-big pm-sway" style="bottom:7%;right:6%;animation-delay:-2s">🌿</div><div class="pm-big" style="bottom:9%;left:40%;font-size:60px">🦀</div><div class="pm-big" style="bottom:10%;right:28%;font-size:56px;animation:none">🐚</div>',
 space:'<div class="pm-neb"></div><div class="pm-big" style="top:12%;left:5%;font-size:clamp(90px,16vw,190px)">🪐</div><div class="pm-big" style="top:8%;right:8%;animation-delay:-3s">🌙</div><div class="pm-big" style="bottom:10%;right:14%;font-size:70px;animation-delay:-1s">🛰️</div>',
 egypt:'<div class="pm-dsun"></div><div class="pm-pyr" style="left:4%;border-width:0 min(22vw,240px) min(30vh,260px) min(22vw,240px)"></div><div class="pm-pyr" style="left:30%;border-width:0 min(14vw,150px) min(19vh,170px) min(14vw,150px);border-bottom-color:#c98c38"></div><div class="pm-pyr" style="right:6%;border-width:0 min(17vw,190px) min(24vh,210px) min(17vw,190px);border-bottom-color:#e2b05e"></div><div class="pm-dune"></div>',
 tropic:'<div class="pm-sea"></div><div class="pm-big pm-sway" style="bottom:12%;left:-1%;font-size:clamp(120px,22vw,240px)">🌴</div><div class="pm-big pm-sway" style="bottom:14%;right:0;font-size:clamp(100px,18vw,200px);animation-delay:-1.5s">🌴</div><div class="pm-big" style="bottom:4%;left:38%;font-size:60px">🏝️</div>',
 matrix:'<div class="pm-scan"></div>',
 candy:'<div class="pm-cloud" style="top:10%"></div><div class="pm-cloud" style="top:30%;animation-delay:-18s;transform:scale(.7)"></div><div class="pm-big" style="bottom:6%;left:4%">🍭</div><div class="pm-big" style="bottom:8%;right:6%;animation-delay:-2s">🧁</div><div class="pm-big" style="top:16%;right:12%;font-size:80px;animation-delay:-4s">🍬</div><div class="pm-big" style="top:40%;left:6%;font-size:70px;animation-delay:-1s">🍩</div>',
 volcano:'<div class="pm-glowb"></div><div class="pm-volc"></div><div class="pm-lava"></div>',
 ice:'<div class="pm-aur"></div><div class="pm-mtn"></div><div class="pm-big" style="bottom:4%;left:6%;font-size:90px">⛄</div><div class="pm-big" style="bottom:6%;right:10%;font-size:70px;animation-delay:-2s">🌲</div>',
 royal:'<div class="pm-curt" style="left:0"></div><div class="pm-curt" style="right:0"></div><div class="pm-col" style="left:18%"></div><div class="pm-col" style="right:18%"></div><div class="pm-big" style="top:6%;left:50%;margin-left:-60px;font-size:120px">👑</div>'};
const WALK={ocean:[['🐠','🐟','🐡','🐢','🐙'],[25,80],[11,18],[2500,5000]],space:[['☄️','🚀','🛸','🛰️'],[8,70],[6,12],[3000,6000]],egypt:[['🐪','🐫','🦅'],[70,84],[18,26],[5000,9000]],tropic:[['🦜','🦋','🐦'],[10,50],[9,15],[3000,6000]],candy:[['🎈','🍬','🦄'],[10,60],[12,18],[4000,7000]],volcano:[['☄️','🔥'],[5,40],[4,8],[3000,6000]],ice:[['🐧','🦌','🐇'],[78,86],[16,24],[5000,9000]],royal:[['🕊️','🦚'],[10,45],[12,18],[5000,9000]],neon:[['🚗','🏍️'],[74,78],[5,8],[5000,9000]]};
let walkT=0;
Object.assign(DEC,{
 sakura:'<div class="pm-mtn" style="filter:hue-rotate(290deg) saturate(.6);height:30%"></div><div class="pm-big pm-sway" style="bottom:6%;left:2%;font-size:clamp(110px,20vw,220px)">🌳</div><div class="pm-big" style="bottom:8%;right:6%;font-size:90px">⛩️</div><div class="pm-big" style="top:12%;right:14%;font-size:70px;animation-delay:-2s">🌸</div>',
 storm:'<div class="pm-cloud" style="top:6%;background:#2b3448;box-shadow:60px -24px 0 10px #2b3448,120px 0 0 0 #2b3448;opacity:.9"></div><div class="pm-cloud" style="top:18%;background:#1f2738;box-shadow:60px -24px 0 10px #1f2738,120px 0 0 0 #1f2738;animation-delay:-20s;opacity:.9"></div><div class="pm-bolt"></div>',
 future:'<div class="pm-sky2"></div><div class="pm-big" style="top:14%;left:8%;font-size:60px;animation-duration:4s">🚁</div><div class="pm-big" style="top:26%;right:10%;font-size:56px;animation-delay:-2s">🛸</div>',
 galaxy:'<div class="pm-neb" style="filter:hue-rotate(40deg)"></div><div class="pm-big" style="top:10%;left:6%;font-size:clamp(90px,16vw,180px)">🪐</div><div class="pm-big" style="bottom:12%;right:10%;font-size:80px;animation-delay:-3s">🌟</div>',
 castle:'<div class="pm-cloud" style="top:12%"></div><div class="pm-cloud" style="top:34%;animation-delay:-22s;transform:scale(.7)"></div><div class="pm-big" style="bottom:4%;left:50%;margin-left:-90px;font-size:clamp(120px,22vw,200px);animation-duration:9s">🏰</div><div class="pm-big" style="top:16%;right:10%;font-size:70px;animation-delay:-1s">🐉</div>'});
Object.assign(WALK,{sakura:[['🦋','🐦','🌸'],[10,60],[12,18],[4000,7000]],storm:[['🌪️','🍃'],[30,80],[5,9],[4000,8000]],future:[['🚗','🛸','🚁'],[10,60],[5,9],[3000,6000]],galaxy:[['☄️','🌠','🚀'],[5,70],[5,10],[3000,6000]],castle:[['🦄','🐉','🧚'],[10,60],[10,16],[4000,7000]]});

function walkLoop(){clearTimeout(walkT);const w=WC(),c=WALK[w.id];if(!c||!PM.on)return;walkT=setTimeout(()=>{if(PM.on&&!D.hidden){const dec=D.querySelector('#pmStage .pm-dec'),rtl=Math.random()<.5,e=D.createElement('div');e.className='pm-walker';e.textContent=pickR(c[0]);e.style.cssText=`top:${R(c[1][0],c[1][1])}%;font-size:${R(34,64)}px;line-height:1;${rtl?'':'transform:scaleX(-1)'}`;dec.appendChild(e);
 e.animate([{left:rtl?'105%':'-10%'},{left:rtl?'-10%':'105%'}],{duration:R(c[2][0],c[2][1])*1000,easing:'linear'}).onfinish=()=>e.remove()}walkLoop()},R(c[3][0],c[3][1]))}

/* ================= WORLD APPLY ================= */
function applyWorld(i){PM.wi=i;LS('pm-world',String(i));const w=W[i],s=H.style;
 s.setProperty('--w1',w.c[0]);s.setProperty('--w2',w.c[1]);s.setProperty('--w3',w.c[2]);s.setProperty('--wbg',w.bg);s.setProperty('--wcard',w.card);s.setProperty('--wink',w.ink);s.setProperty('--wmut',w.mut);s.setProperty('--wfield',w.field);s.setProperty('--wfont',w.font+",'Cairo',sans-serif");s.setProperty('--wstar',w.star);s.setProperty('--wscheme',w.scheme||'dark');s.setProperty('--wblend',w.scheme==='light'?'multiply':'screen');
 if(w.logo)s.setProperty('--wlogo',w.logo);else s.removeProperty('--wlogo');if(w.btn)s.setProperty('--wbtn',w.btn);else s.removeProperty('--wbtn');
 H.dataset.pmw=w.id;const st=$i('pmStage');if(st){st.querySelector('.pm-dec').innerHTML=DEC[w.id]||''}cvSize();seed(w.pt);SONG=genSong(w);step=0;walkLoop();paintHud();plate(true)}
function worldForLvl(l){return Math.min(l,W.length)-1}
const ownerOK=()=>{try{return typeof isOwner==='function'&&!!isOwner()}catch(e){return false}};
function unlocked(i){return ownerOK()||i<=Math.min(lvlOf(PM.xp),W.length)-1+(INV.tix||0)}

/* ================= GAME ================= */
const lvlOf=x=>Math.floor(x/250)+1;
function save(){LS('pm-coins',String(PM.coins));LS('pm-xp',String(PM.xp));LS('pm-ach',JSON.stringify(PM.ach))}
function paintHud(){if(!$i('pmCoins'))return;const w=WC();$i('pmCoins').textContent=PM.coins.toLocaleString('en');$i('pmLvl').textContent=lvlOf(PM.xp);$i('pmLvl').parentNode.parentNode.title=rankOf(lvlOf(PM.xp));$i('pmWic').textContent=w.ic;$i('pmXp').style.width=(PM.xp%250)/2.5+'%';$i('pmCombo').textContent='🔥 x'+PM.combo+(boostOn('xp')?' ⏫':'')+(boostOn('coins')?' 💰x2':'');const m=$i('pmMus');m.textContent=PM.mus?'🎵':'🔇';m.classList.toggle('off',!PM.mus);paintMission()}
function ach(k,t){if(PM.ach[k])return;PM.ach[k]=1;save();toast('🏆 إنجاز جديد<br>'+t);sfx('ach')}
function addCoins(n,x,y){if(n>0&&boostOn('coins'))n*=2;PM.coins+=n;if(x!=null)ftext(x,y,'+'+n+' 💰');paintHud();save();if(PM.coins>=1000)ach('rich','💰 مليونير الكوينز – 1000 كوين')}
function addXp(n){if(boostOn('xp'))n*=2;const l0=lvlOf(PM.xp);PM.xp+=n;paintHud();save();const l1=lvlOf(PM.xp);if(l1>l0)setTimeout(()=>{const ni=l1<=W.length?l1-1:Math.floor(Math.random()*W.length);if(l1>W.length)ach('prestige','🌟 لفّيت كل العوالم!');const rk=rankOf(l1),rk0=rankOf(l0);addCoins(50+l1*10);if(rk!==rk0)setTimeout(()=>{banner('🎖️ رتبة جديدة!<small>'+rk+'</small>','',2800);toast('🎖️ رتبتك بقت: '+rk)},4200);travel(ni,'LEVEL '+l1+' • '+rk)},900)}
const MIS=[{t:'خلّص مستوى في لعبة البناء 🏗️',ev:'game',n:1},{t:'اعمل 5 Perfect ورا بعض في لعبة البناء 🎯',ev:'perf5',n:1},{t:'اشتري حاجة من السوق 🛒',ev:'buy',n:1},{t:'لاقي الوحش بالكشاف 🔦',ev:'torchwin',n:1},{t:'اعمل 2 بيمنت',ev:'plan',n:2},{t:'فرقع 3 من الطيارين',ev:'pop',n:3},{t:'اعمل كومبو x8',ev:'combo8',n:1},{t:'اهزم الوحش',ev:'boss',n:1},{t:'اختار نظام 10 سنين',ev:'sys10',n:1},{t:'اختار 3 وحدات',ev:'unit',n:3},{t:'افتح صندوق كنز',ev:'chest',n:1},{t:'غيّر العالم من الخريطة',ev:'travel',n:1},{t:'اكتب اسم عميل',ev:'name',n:1}];
function newMission(){const pool=MIS.filter(m=>!PM.mission||m.t!==PM.mission.t);PM.mission=Object.assign({p:0},pickR(pool));paintMission()}
function paintMission(){const e=$i('pmMission');if(e&&PM.mission)e.innerHTML='🎯 مهمة: '+PM.mission.t+' <b>'+PM.mission.p+'/'+PM.mission.n+'</b>'}
function progress(ev){const m=PM.mission;if(!PM.on||!m||m.ev!==ev)return;m.p++;paintMission();if(m.p>=m.n){banner('✅ المهمة خلصت!<small dir="ltr">+150 💰 • +60 XP</small>','sm',2200);sfx('chest');addCoins(150);addXp(60);const n=(+LS('pm-mis')||0)+1;LS('pm-mis',String(n));if(n>=3)ach('mis3','🎯 صياد المهمات');PM.mission=null;paintMission();setTimeout(newMission,3200)}}

/* ---------- events ---------- */
function typeText(el,s,ms){const ch=[...s];let i=0;const iv=setInterval(()=>{el.textContent=ch.slice(0,++i).join('');if(i%2==0&&SND&&ac())tn(R(160,240),AC.currentTime,.05,'sawtooth',.03);if(i>=ch.length)clearInterval(iv)},ms)}
function haunt(msg,short){if(busy||!PM.on)return;busy=true;const h=WC().hor;setTrack('horror');sfx('sting');petReact('horror');hb(8,.75);setTimeout(()=>whisper(2.2),900);setTimeout(creak,2300);setTimeout(evilLaugh,(short?3800:5400)-1500);
 const ov=add('pm-hor','','--hc:'+h.c);requestAnimationFrame(()=>requestAnimationFrame(()=>ov.style.opacity=1));
 const T=short?3800:5400,w=innerWidth,hh=innerHeight,g=add('pm-mon',h.m);
 g.animate([{transform:`translate(-220px,${hh*.3}px) scale(.8)`,opacity:0},{transform:`translate(${w*.22}px,${hh*.18}px) scale(1)`,opacity:.95,offset:.25},{transform:`translate(${w*.42}px,${hh*.32}px) scale(1.35)`,opacity:.8,offset:.5},{transform:`translate(${w*.68}px,${hh*.14}px) scale(1)`,opacity:.95,offset:.75},{transform:`translate(${w+220}px,${hh*.3}px) scale(.8)`,opacity:0}],{duration:T,easing:'ease-in-out',fill:'both'});
 const tx=add('pm-htxt','',h.ht?'--ht:'+h.ht:'');typeText(tx,msg||pickR(h.t),75);
 H.classList.add('pm-shake');setTimeout(()=>H.classList.remove('pm-shake'),600);setTimeout(()=>sfx('scream'),T-700);
 setTimeout(()=>{boo();ov.remove();g.remove();tx.remove();const fl=add('pm-flash');fl.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'}).onfinish=()=>fl.remove();
  const c=add('pm-rev',h.r);c.animate([{transform:'translate(-50%,-50%) scale(0) rotate(-30deg)'},{transform:'translate(-50%,-50%) scale(1.3) rotate(10deg)',offset:.25},{transform:'translate(-50%,-50%) scale(1) rotate(-7deg)',offset:.45},{transform:'translate(-50%,-50%) scale(1.06) rotate(7deg)',offset:.7},{transform:'translate(-50%,-50%) scale(0) rotate(30deg)'}],{duration:2800,fill:'both'}).onfinish=()=>c.remove();
  banner(pickR(h.j)+'<small>'+pickR(['التوتال 100% وزي الفل','كمّل البيمنت يا بطل','الكوارترات في أمان','إنت أشجع سيلز في الساحل'])+'</small>','sm low',2800);
  snd('laugh');sfx('horn');setTimeout(()=>{try{snd2('clap')}catch(e){}},300);rain(['😂','🤣','😆',h.r],40,3600);setTrack('comedy');
  ach('horror_'+WC().id,'😱 نجيت من رعب '+WC().name);addCoins(30,innerWidth/2,innerHeight*.55);
  clearTimeout(PM.trT);PM.trT=setTimeout(()=>setTrack('world'),16000);setTimeout(()=>busy=false,2600)},T)}
function festival(){if(busy||!PM.on)return;busy=true;const w=WC();const d=add('pm-disco');requestAnimationFrame(()=>requestAnimationFrame(()=>d.style.opacity=1));
 banner(w.fest+'<small>'+pickR(['ارقص وإنت بتحسب الأقساط 💃','البيمنت بالمزاج أحلى 🕺','الساحل كله بيحتفل معاك 🎉'])+'</small>','',3000);
 rain(w.rain.concat(['🎉','🎊']),50,5000);try{snd2('drum')}catch(e){}confetti(innerWidth/2,innerHeight*.3,80);
 setTimeout(()=>{d.style.opacity=0;setTimeout(()=>d.remove(),800);busy=false},6000)}
function boss(){if(busy||!PM.on)return;busy=true;const w=WC(),HP=10;let hp=HP,dead=false;petReact('boss');banner('⚔️ وحش ظهر!<small>'+w.boss[1]+' – دوس عليه 10 مرات</small>','sm',2200);sfx('sting');
 const bar=add('pm-hp',w.boss[1]+'<i><u></u></i>'),b=add('pm-tap pm-boss',w.boss[0]),u=bar.querySelector('u');
 const mv=b.animate([{transform:'translate(-50%,-50%) translate(0,0)'},{transform:'translate(-50%,-50%) translate(-28vw,-6vh) rotate(-10deg)'},{transform:'translate(-50%,-50%) translate(24vw,8vh) rotate(10deg)'},{transform:'translate(-50%,-50%) translate(-14vw,12vh)'},{transform:'translate(-50%,-50%) translate(0,0)'}],{duration:5200,iterations:Infinity,easing:'ease-in-out'});
 const end=win=>{if(dead)return;dead=true;mv.cancel();bar.remove();if(win){const r=b.getBoundingClientRect();b.remove();confetti(r.left+r.width/2,r.top+r.height/2,140,520);banner('💥 هزمت '+w.boss[1]+'!<small dir="ltr">+200 💰 • +80 XP</small>','',2600);fanfare();addCoins(200);addXp(80);ach('boss','⚔️ قاهر الوحوش');progress('boss')}else{b.animate([{opacity:1},{opacity:0,transform:'translate(-50%,-50%) scale(.2)'}],{duration:500,fill:'forwards'}).onfinish=()=>b.remove();banner('🏃 الوحش هرب!','sm',1500)}setTimeout(()=>busy=false,1500)};
 b.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();if(dead)return;hp--;u.style.width=hp/HP*100+'%';sfx('hit');ftext(ev.clientX,ev.clientY,'-1 ⚡','#ff4040');b.animate([{filter:'brightness(3) drop-shadow(0 0 20px red)'},{filter:'none'}],{duration:180});H.classList.add('pm-shake');setTimeout(()=>H.classList.remove('pm-shake'),300);if(hp<=0)end(true)});
 setTimeout(()=>end(false),13000)}
function chest(){if(!PM.on||busy)return;const c=add('pm-tap pm-chest','🎁');c.animate([{transform:'translate(-50%,0) scale(0)'},{transform:'translate(-50%,0) scale(1.2)',offset:.6},{transform:'translate(-50%,0) scale(1)'}],{duration:600,fill:'both'});
 const wob=c.animate([{transform:'translate(-50%,0) rotate(-8deg)'},{transform:'translate(-50%,0) rotate(8deg)'}],{duration:300,iterations:Infinity,direction:'alternate',delay:600});
 const to=setTimeout(()=>{wob.cancel();c.remove()},9000);
 c.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();clearTimeout(to);wob.cancel();const r=c.getBoundingClientRect(),x=r.left+r.width/2,y=r.top;c.textContent='✨';sfx('chest');confetti(x,y,90,360);
  const prizes=[[50,'💰 50 كوين'],[120,'💰 120 كوين'],[300,'💎 جاكبوت 300 كوين!'],[0,'⭐ XP x2']];const p=pickR(prizes);if(p[0])addCoins(p[0],x,y-30);else addXp(120);banner('🎁 '+p[1],'sm',1800);progress('chest');ach('chest','🎁 صاحب الكنز');setTimeout(()=>c.remove(),600)})}
function floater(){if(!PM.on||!fx())return;const w=WC(),gold=Math.random()<.15,e=add('pm-tap pm-bal',gold?'⭐':w.flo,`left:${R(4,86)}vw`);
 const a=e.animate([{transform:'translateY(0) rotate(-7deg)'},{transform:`translateY(-${innerHeight*.55}px) rotate(7deg)`,offset:.5},{transform:`translateY(-${innerHeight+260}px) rotate(-7deg)`}],{duration:R(9000,12500),easing:'linear',fill:'forwards'});a.onfinish=()=>e.remove();
 e.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;a.cancel();e.remove();sfx('pop');confetti(x,y,28,220);addCoins(gold?100:25,x,y);progress('pop');const n=(+LS('pm-bal')||0)+1;LS('pm-bal',String(n));if(n>=5)ach('balloon5','🎯 القنّاص – فرقعت 5');if(gold)banner('⭐ نجمة ذهبية!<small dir="ltr">+100 💰</small>','sm',1500)})}
function slot(code){const w=WC(),SY=w.rain.concat(['💎','⭐']),box=add('pm-slot','<div class="st">🎰 بنسحب الوحدة...</div><div class="pm-reels"></div><div class="code"></div>'),reels=box.querySelector('.pm-reels');
 for(let r=0;r<3;r++){const s=Array.from({length:18},()=>pickR(SY));s.push(w.ic);const re=add('pm-reel','<div class="pm-strip">'+s.map(x=>'<span>'+x+'</span>').join('')+'</div>','',reels);re.firstChild.animate([{transform:'translateY(0)'},{transform:`translateY(-${(s.length-1)*84}px)`}],{duration:900+r*350,easing:'cubic-bezier(.25,.1,.2,1)',fill:'forwards'})}
 box.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:380,easing:'cubic-bezier(.2,1.6,.4,1)',fill:'both'});
 let k=0;const tk=setInterval(()=>{try{snd2('tick')}catch(e){}if(++k>26)clearInterval(tk)},60);
 setTimeout(()=>{fancy(box.querySelector('.code'),code,'decode');box.querySelector('.st').textContent='JACKPOT! 🎉';sfx('ach');confetti(innerWidth/2,innerHeight*.42,70);addCoins(20)},1650);
 setTimeout(()=>{box.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:'translate(-50%,-50%) scale(.6)',opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>box.remove()},3500)}
function celebrate(){const n=(+LS('pm-plans')||0)+1;LS('pm-plans',String(n));banner('🏆 البيمنت جاهز!<small dir="ltr">+100 XP • +50 💰</small>','',2600);fanfare();try{snd2('clap')}catch(e){}
 confetti(innerWidth*.15,innerHeight*.8,60);confetti(innerWidth*.85,innerHeight*.8,60);setTimeout(()=>confetti(innerWidth/2,innerHeight*.35,90),350);rain(WC().rain,18,3500);
 addCoins(50);addXp(100);progress('plan');petReact('plan');{const f=INV.eq.fx;if(f==='fireworks'){for(let k=0;k<6;k++)setTimeout(()=>{confetti(R(.15,.85)*innerWidth,R(.15,.5)*innerHeight,70,300);sfx('pop')},400+k*380)}else if(f==='moneyrain'){rain(['💸','💵','💰','🤑'],70,4500);kaching()}else if(f==='trophy'){const tr=add('pm-rev','🏆');tr.animate([{transform:'translate(-50%,-50%) scale(0) rotate(-20deg)'},{transform:'translate(-50%,-50%) scale(1.4) rotate(8deg)',offset:.3},{transform:'translate(-50%,-50%) scale(1.2)',offset:.8},{transform:'translate(-50%,-50%) scale(0)'}],{duration:2600,fill:'both'}).onfinish=()=>tr.remove()}}ach('first','🏆 أول بيمنت في المغامرة');if(n>=5)ach('five','🎖️ خمس بيمنتات – محترف');
 const p=D.querySelector('#planBody .paper');if(p)p.animate([{transform:'scale(.95) rotate(-1.2deg)'},{transform:'scale(1.02) rotate(.6deg)'},{transform:'none'}],{duration:750,easing:'cubic-bezier(.2,1.6,.4,1)'})}
function planSig(){const p=D.querySelector('#planBody .paper');if(!p)return'';const h=p.querySelector('h3'),t=[...D.querySelectorAll('#planBody .paper tr')].filter(r=>/^Total/.test(r.textContent.trim())).pop();return t?(h?h.textContent:'')+'|'+t.textContent:''}
function planCheck(){if(!PM.on)return;const s=planSig();if(!s||s===PM.planSig)return;PM.planSig=s;celebrate()}
function curUnit(){try{const I=unitInfo();return I&&I.u?I.u:null}catch(e){return null}}
function unitCheck(){if(!PM.on)return;const u=curUnit();plate();if(!u||!u.code||u.code===PM.unit)return;PM.unit=u.code;
 if(u.st==='Sold'||u.st==='Hold')haunt(u.st==='Sold'?'الوحدة دي اتباعت... وصاحبها لسه بيزورها بالليل 👻':'الوحدة دي هولد... ومحدش بيقرب منها 🕯️',true);
 else{slot(u.code);addXp(30);progress('unit');petReact('unit')}}

/* ---------- nameplate ---------- */
let plN=null,plU=null;
function plate(force){const P=$i('pmPlate');if(!P||!PM.on)return;const nm=(($i('name')||{}).value||'').trim(),u=curUnit(),uc=u&&u.code?u.code:'',w=WC(),en=P.querySelector('.nm'),eu=P.querySelector('.un'),ti=ITEM['title:'+(INV.eq.title||'t0')]||ITEM['title:t0'];P.querySelector('.lb').textContent='✦ '+ti.ic+' '+ti.n+' ✦';
 if(force||nm!==plN){plN=nm;if(nm){en.classList.remove('empty');fancy(en,nm,w.tx)}else{en.className='nm empty';en.textContent='اكتب اسم العميل وشوف السحر ✨'}}
 if(force||uc!==plU){plU=uc;if(uc)fancy(eu,'🏠 '+uc,'decode');else eu.textContent=''}}

/* ---------- portal / intros ---------- */
function travel(i,label){if(!PM.on)return;const w=W[i],o=D.createElement('div');o.className='pm-portal';o.setAttribute('data-noi18n','');o.style.cssText='background:'+w.bg+';clip-path:circle(0% at 50% 50%)';
 o.innerHTML='<div class="ic">'+w.ic+'</div><div class="lv">'+(label||'WORLD '+(i+1))+'</div><div class="wn"></div><div class="tg">'+w.tag+'</div><div class="sk">اضغط للدخول</div>';D.body.appendChild(o);sfx('portal');
 o.animate([{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)'}],{duration:900,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'});
 const wn=o.querySelector('.wn');wn.style.fontFamily=w.font+",'Cairo',sans-serif";const s=H.style;['--w1','--w2','--w3'].forEach((k,j)=>s.setProperty(k,w.c[j]));setTimeout(()=>fancy(wn,w.name,w.tx==='flicker'?'flicker':w.tx),500);
 setTimeout(()=>{applyWorld(i);setTrack('world')},900);let done=false;const end=()=>{if(done)return;done=true;o.animate([{clipPath:'circle(75% at 50% 50%)',opacity:1},{clipPath:'circle(0% at 50% 50%)',opacity:.6}],{duration:700,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'}).onfinish=()=>o.remove();confetti(innerWidth/2,innerHeight/2,120,520);fanfare();rain(w.rain,24,4000);toast(w.ic+' دخلت '+w.name);ach('w_'+w.id,w.ic+' زرت '+w.name)};
 o.addEventListener('click',end);setTimeout(end,3600)}
function boot(cb){const o=D.createElement('div');o.className='pm-boot';o.setAttribute('data-noi18n','');D.body.appendChild(o);const L=['> PALMEIRA QUEST v2.0','> loading worlds .......... 10/10 ✔','> calibrating quarters ..... OK','> total = 100% ............ OK','> player detected: '+(($i('name')||{}).value||'SALES HERO'),'> launching...'];let li=0,ci=0,done=false;
 const fin=()=>{if(done)return;done=true;clearInterval(iv);o.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}).onfinish=()=>o.remove();cb()};o.addEventListener('click',fin);
 const iv=setInterval(()=>{if(li>=L.length){clearInterval(iv);setTimeout(fin,350);return}ci++;o.textContent=L.slice(0,li).join('\n')+(li?'\n':'')+L[li].slice(0,ci)+'█';sfx('type');if(ci>=L[li].length){li++;ci=0}},22)}

/* ================= DOM ================= */
function ensureDom(){if($i('pmHud'))return;
 if(!$i('pmFont')){const l=D.createElement('link');l.id='pmFont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Lalezar&family=Marhey:wght@600&family=Reem+Kufi:wght@700&family=Rakkas&family=Lemonada:wght@600&family=Blaka&family=Aref+Ruqaa:wght@700&display=swap';D.head.appendChild(l)}
 D.body.insertAdjacentHTML('beforeend','<div id="pmStage" data-noi18n><div class="pm-dec"></div><canvas class="pm-cv"></canvas></div><div id="pmHolo"></div>'
  +'<div id="pmHud" data-noi18n><div class="pmh"><span>💰</span><b id="pmCoins">0</b></div><div class="pmh pmh-lvl"><span id="pmWic">🌆</span><span>LVL <b id="pmLvl">1</b></span><i><u id="pmXp"></u></i></div><div class="pmh" id="pmCombo">🔥 x0</div><button type="button" id="pmGameB" title="لعبة ابني بالميرا" class="pm-gb">🎮</button><button type="button" id="pmShopB" title="السوق">🛒</button><button type="button" id="pmMapB" title="خريطة العوالم">🗺️</button><button type="button" id="pmMus" title="الموسيقى">🎵</button><button type="button" id="pmScn" title="مفاجأة">🎲</button><button type="button" id="pmOff" title="اقفل المغامرة">✖</button></div>'
  +'<div id="pmMission" data-noi18n></div><div id="pmFx" data-noi18n></div><div id="pmToasts" data-noi18n></div>');
 const ttl=D.querySelector('.hero .ttl');if(ttl&&!$i('pmPlate'))ttl.insertAdjacentHTML('beforeend','<div id="pmPlate" class="noprint" data-noi18n><div class="lb">✦ PLAYER CARD ✦</div><div class="nm"></div><div class="un"></div></div>');
 CV=D.querySelector('#pmStage canvas');CX=CV.getContext('2d');cvSize();addEventListener('resize',()=>{if(PM.on){cvSize();seed(PT)}});if(!raf)raf=requestAnimationFrame(frame);
 $i('pmMus').onclick=()=>{PM.mus=!PM.mus;LS('pm-mus',PM.mus?'1':'0');paintHud();if(PM.mus)musStart()};
 $i('pmScn').onclick=()=>{ac();musStart();pickR([haunt,festival,boss,chest,torch])()};
 $i('pmMapB').onclick=openMap;$i('pmShopB').onclick=openShop;$i('pmGameB').onclick=()=>{ac();musStart();openGame()};$i('pmCoins').parentNode.style.cursor='pointer';$i('pmCoins').parentNode.onclick=openShop;$i('pmOff').onclick=()=>pmToggle(false);
 const pb=$i('planBody');if(pb)new MutationObserver(()=>{clearTimeout(PM.pT);PM.pT=setTimeout(planCheck,900)}).observe(pb,{childList:true,subtree:true,characterData:true})}
function openMap(){if($i('pmMap'))return;const L=lvlOf(PM.xp),m=D.createElement('div');m.id='pmMap';m.setAttribute('data-noi18n','');
 m.innerHTML='<div class="box"><h3>🗺️ خريطة العوالم</h3><div class="sub">'+(ownerOK()?'👑 وضع الأونر: كل العوالم مفتوحة':'كل مستوى بيفتح عالم جديد بشكله وموسيقته ووحوشه – إنت في المستوى '+L)+'</div><div class="gr">'+W.map((w,i)=>{const lk=!unlocked(i);return`<button type="button" class="pm-wc${lk?' lock':''}${i===PM.wi?' cur':''}" data-i="${i}" style="background:${w.bg};font-family:${w.font},'Cairo',sans-serif"><span class="pm-hl"></span><span class="i">${lk?'🔒':w.ic}</span><span class="n">${w.name}</span><span class="l">${lk?'يفتح في المستوى '+(i+1):(i===PM.wi?'✦ إنت هنا':'ادخل')}</span></button>`}).join('')+'</div><button type="button" class="btn x">رجوع</button></div>';
 D.body.appendChild(m);m.addEventListener('click',e=>{const c=e.target.closest('.pm-wc');if(c){const i=+c.dataset.i;if(!unlocked(i)){c.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:250});sfx('hit');return}m.remove();if(i!==PM.wi){travel(i);progress('travel')}return}if(e.target.closest('.x')||e.target===m)m.remove()});
 m.addEventListener('pointermove',e=>{const c=e.target.closest('.pm-wc');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`perspective(600px) rotateY(${(x-.5)*18}deg) rotateX(${(.5-y)*16}deg) translateY(-6px) scale(1.05)`;const h=c.querySelector('.pm-hl');h.style.setProperty('--mx',x*100+'%');h.style.setProperty('--my',y*100+'%');h.style.setProperty('--h',Math.round(x*360))});
 m.addEventListener('pointerout',e=>{const c=e.target.closest('.pm-wc');if(c&&!c.contains(e.relatedTarget))c.style.transform=''})}
function paintBtn(){const b=$i('pmBtn');if(b){b.classList.toggle('on',PM.on);b.textContent=PM.on?'🕹️ مغامرة ✓':'🕹️ مغامرة'}}
const GREET=['أهلاً يا بطل، العالم مستنيك 🌍','الكوارترات جاهزة للمغامرة ⚔️','النهارده يوم البيعة الكبيرة 🏆','العميل جاي… جهّز السحر ✨','يلا نكسر الدنيا 💥'];
function start(intro){ensureDom();H.classList.add('pm');const sw=+LS('pm-world');const wi=Number.isFinite(sw)&&LS('pm-world')!==null&&unlocked(sw)?sw:worldForLvl(lvlOf(PM.xp));applyWorld(wi);PM.unit=(curUnit()||{}).code||'';PM.planSig=planSig();newMission();paintHud();paintBtn();sceneLoop();floatLoop();equipFx();clearInterval(PM.idT);PM.idT=setInterval(()=>{if(PM.on&&!busy&&Math.random()<.5)petReact('idle')},35000);
 if(intro){ac();const go=()=>{musStart();travel(PM.wi,'LEVEL '+lvlOf(PM.xp));setTimeout(()=>toast(pickR(GREET)),3800);setTimeout(()=>toast('🎮 جرّب لعبة «ابني بالميرا» من زرار 🎮 فوق'),8500)};Math.random()<.5?boot(go):go()}}
function showNote(){if($i('pmNote'))return;const m=D.createElement('div');m.id='pmNote';m.setAttribute('data-noi18n','');
 m.innerHTML='<div class="bx"><div class="ic">🕹️</div><h3>مغامرة بالميرا – وضع تفاعلي اختياري</h3><p class="lead">ده وضع عرض اختياري فوق البرنامج، معمول علشان يخفّف ضغط اليوم ويخلّي الشغل المتكرر أخف على الأعصاب. الفكرة مأخوذة من أسلوب <b>التلعيب (Gamification)</b> اللي شركات كتير بتستخدمه مع فرق المبيعات: لما الموظف يكون رايق ومستمتع بيركّز أكتر، وطاقته بتفضل عالية لآخر اليوم، وبيقدّم للعميل بروح أحلى.</p><ul>'
 +'<li><span>🧮</span><span><b>الحسابات زي ما هي بالظبط:</b> المغامرة شكل وأصوات بس، ومبتلمسش أي رقم في البيمنت.</span></li>'
 +'<li><span>🖨️</span><span><b>الورقة الرسمية:</b> اللي بتتطبع أو بتتبعت للعميل بتطلع بالشكل الرسمي 100% من غير أي حاجة من المغامرة.</span></li>'
 +'<li><span>🧘</span><span><b>الهدف:</b> فاصل خفيف يكسر التوتر بين المكالمات والاجتماعات، ومكافآت بتشجّع على إنجاز البيمنتات بدقة وسرعة.</span></li>'
 +'<li><span>↩️</span><span><b>بضغطة واحدة:</b> ترجع للشكل الرسمي في أي لحظة من ✖ أو من نفس الزرار.</span></li></ul>'
 +'<div class="sum">بالمختصر: مش لعب… ده شغل بمزاج رايق 😌</div><div class="ac"><button type="button" class="btn gold" data-a="0">رجوع للشكل الرسمي</button><button type="button" class="btn" data-a="1">🚀 يلا نبدأ</button></div></div>';
 D.body.appendChild(m);m.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&b.dataset.a==='1'){m.remove();PM._ok=true;pmToggle(true);PM._ok=false}else if(b||e.target===m)m.remove()})}
window.pmToggle=function(force){const on=force===undefined?!PM.on:!!force;if(on===PM.on)return;if(on&&!PM._ok){showNote();return}PM.on=on;LS('pp-play',on?'1':'0');
 if(on)start(true);else{H.classList.remove('pm');delete H.dataset.pmw;['--w1','--w2','--w3'].forEach(k=>H.style.removeProperty(k));musStop();clearTimeout(PM.scT);clearTimeout(PM.bT);clearTimeout(PM.trT);clearTimeout(walkT);const f=fx();if(f)f.innerHTML='';if($i('pgGame'))closeGame();D.querySelectorAll('.pm-portal,.pm-boot,#pmMap,#pmShop').forEach(e=>e.remove());holoOff();equipFx();clearInterval(PM.idT);busy=false;PM.track='world';paintBtn()}};
function sceneLoop(){clearTimeout(PM.scT);PM.scT=setTimeout(()=>{if(PM.on&&!D.hidden)pickR([haunt,festival,boss,chest,haunt,torch,festival])();sceneLoop()},R(45000,75000))}
function floatLoop(){clearTimeout(PM.bT);PM.bT=setTimeout(()=>{if(PM.on&&!D.hidden){floater();if(Math.random()<.18)setTimeout(chest,2000)}floatLoop()},R(12000,22000))}

/* ================= HOLOGRAM ================= */
const HSEL='.card,.btn,.tab,input:not([type=checkbox]),select,.chip,.srow,.appr,#pmPlate,.paper,.panel,.hero,.theme';
let hEl=null;
function holoOff(){const h=$i('pmHolo');if(h)h.classList.remove('on');if(hEl){hEl.classList.remove('pm-hov');if(hEl.classList.contains('card'))hEl.style.transform=''}hEl=null}
function holoAt(el,cx,cy){const h=$i('pmHolo');if(!h)return;if(el!==hEl){holoOff();hEl=el;el.classList.add('pm-hov');hoverFx(el);if(el.classList.contains('card')&&!el.querySelector('.pm-hl'))el.insertAdjacentHTML('afterbegin','<span class="pm-hl"></span>')}
 const r=el.getBoundingClientRect(),x=(cx-r.left)/r.width,y=(cy-r.top)/r.height,hue=Math.round(x*240+y*120+performance.now()/40)%360;
 if(el.classList.contains('card')){el.style.transform=`perspective(800px) rotateY(${(x-.5)*16}deg) rotateX(${(.5-y)*14}deg) translateY(-8px) scale(1.04)`;const l=el.querySelector('.pm-hl');l.style.setProperty('--mx',x*100+'%');l.style.setProperty('--my',y*100+'%');l.style.setProperty('--h',hue);h.classList.remove('on');return}
 const big=el.matches('.panel,.hero,.paper');h.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(el).borderRadius};--mx:${x*100}%;--my:${y*100}%;--h:${hue};--ha:${100+x*40}deg;--ho:${big?(el.matches('.paper')?.1:.13):.4}`;h.classList.add('on')}
D.addEventListener('pointermove',e=>{if(!PM.on)return;if(e.pointerType==='mouse'){const el=e.target.closest&&e.target.closest(HSEL);if(el&&!el.closest('#pmHud,#pmMap,.pm-portal,#pgGame'))holoAt(el,e.clientX,e.clientY);else holoOff();if(!$i('pgGame'))sparkle(e)}},{passive:true});
D.addEventListener('pointerdown',e=>{if(!PM.on||e.pointerType==='mouse')return;const el=e.target.closest&&e.target.closest(HSEL);if(el&&!el.closest('#pmHud,#pmMap')){holoAt(el,e.clientX,e.clientY);clearTimeout(PM.hT);PM.hT=setTimeout(holoOff,700)}},{passive:true});
addEventListener('scroll',()=>{if(hEl&&!hEl.classList.contains('card'))holoOff()},{passive:true});
let lastSp=0;function sparkle(e){mouseSeen=true;tx=e.clientX+26;ty=e.clientY+18;if(!fx())return;const n=performance.now();if(n-lastSp<35)return;lastSp=n;const te=trailEm();if(te){if(n%3<1.2){const q=add('pm-em',pickR(te),`left:${e.clientX}px;top:${e.clientY}px;font-size:${R(14,24)}px`);q.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(-50%,${R(20,60)}px) scale(.2) rotate(${R(-90,90)}deg)`,opacity:0}],{duration:800}).onfinish=()=>q.remove()}return}const col=pickR(COLS()),s=add('pm-sp','',`left:${e.clientX}px;top:${e.clientY}px;background:${col};box-shadow:0 0 8px ${col}`);
 s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(-50%,${R(10,40)}px) scale(0)`,opacity:0}],{duration:700}).onfinish=()=>s.remove()}

/* ================= HOOKS ================= */
D.addEventListener('click',e=>{if(!PM.on)return;const el=e.target.closest&&e.target.closest('button,.card,select,input[type=checkbox],.tab');if(!el||el.closest('#pmHud,.theme,.pm-portal,#pmMap,.pm-boot,#pgGame,#pmShop'))return;
 const now=performance.now();PM.combo=now-PM.last<1300?PM.combo+1:1;PM.last=now;addCoins(1+Math.min(9,Math.floor(PM.combo/2)),e.clientX,e.clientY-12);confetti(e.clientX,e.clientY,8,130);
 const c=$i('pmCombo');c.classList.remove('hot');void c.offsetWidth;c.classList.add('hot');
 if(PM.combo===5)banner('COMBO x5 🔥','sm',1300);if(PM.combo===8)progress('combo8');if(PM.combo===10){banner('COMBO x10 ⚡<small>إيدك خفيفة!</small>','',1700);ach('combo10','⚡ إيدك خفيفة – كومبو 10')}
 clearTimeout(PM.cT);PM.cT=setTimeout(()=>{PM.combo=0;paintHud()},1600)},true);
D.addEventListener('change',e=>{if(!PM.on)return;const t=e.target;
 if(t.id==='code'||(t.closest&&(t.closest('#resPick')||t.closest('#unitTabs'))))setTimeout(unitCheck,350);
 if(t.id==='spOn'&&t.checked){banner('🦄 وضع الأسطورة<small>البيمنت الاسبشيل اتفعّل</small>','',2400);rain(['🦄','✨','💎'],26);ach('special','🦄 وضع الأسطورة');addXp(60)}},true);
D.addEventListener('input',e=>{if(!PM.on)return;const t=e.target;
 if(t.matches&&t.matches('input[type=text],input[type=number]'))typeSnd();if(t.id==='code'){clearTimeout(PM.uT);PM.uT=setTimeout(unitCheck,900)}
 if(t.id==='name'){clearTimeout(PM.nT);PM.nT=setTimeout(()=>{plate();if(t.value.trim().length>2)progress('name')},600)}
 if(t.id==='disc'&&+t.value>0){clearTimeout(PM.dT);PM.dT=setTimeout(()=>{const r=t.getBoundingClientRect();ftext(r.left+r.width/2,r.top,'🔥 خصم '+t.value+'%',WC().c[2]);addXp(15)},700)}},true);
if(typeof window.pick==='function'){const _p=window.pick;window.pick=function(k){const r=_p.apply(this,arguments);if(PM.on){const L={3:'⚡ 3 سنين؟ سريع وخفيف!',5:'🎯 5 سنين – اختيار الحكماء',8:'🚀 8 سنين – نفَس طويل',9:'🦁 9 سنين – وحش',10:'🐉 10 سنين – الأسطورة','8s':'🛸 8 سنين نص سنوي','9s':'🛸 9 سنين نص سنوي','10s':'🛸 10 سنين نص سنوي',cash:'💸 كاش؟! إنت ملك',adm:'🏦 إداري – بيزنس مان'};banner(L[k]||'✨ اختيار جامد!','sm',1500);addXp(40);if(String(k)==='10')progress('sys10')}return r}}
D.addEventListener('visibilitychange',()=>{if(D.hidden)musStop();else if(PM.on)musStart()});

/* ================= HORROR AUDIO ================= */
let FXB=null;
function bus(){if(!ac())return null;if(!FXB){FXB=AC.createGain();const d=AC.createDelay(1),fb=AC.createGain(),lp=AC.createBiquadFilter();d.delayTime.value=.23;fb.gain.value=.38;lp.type='lowpass';lp.frequency.value=2200;FXB.connect(AC.destination);FXB.connect(d);d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(AC.destination)}FXB.gain.value=SND?VM[VOL-1]:0;return FXB}
function hb(n,gap){if(!SND||!bus())return;let t=AC.currentTime;for(let i=0;i<n;i++){const g=gap*Math.pow(.93,i);[[0,.9],[.16,.6]].forEach(([o,v])=>{const s=AC.createOscillator(),e=AC.createGain();s.frequency.setValueAtTime(70,t+o);s.frequency.exponentialRampToValueAtTime(38,t+o+.18);e.gain.setValueAtTime(.0001,t+o);e.gain.exponentialRampToValueAtTime(v*.5,t+o+.01);e.gain.exponentialRampToValueAtTime(.0001,t+o+.22);s.connect(e);e.connect(FXB);s.start(t+o);s.stop(t+o+.25)});t+=g}}
function whisper(d){if(!SND||!bus())return;d=d||2.2;const t=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();s.buffer=nz();s.loop=true;b.type='bandpass';b.Q.value=4;b.frequency.setValueAtTime(1400,t);b.frequency.linearRampToValueAtTime(2600,t+d*.5);b.frequency.linearRampToValueAtTime(1200,t+d);
 l.frequency.value=R(5,9);lg.gain.value=.05;l.connect(lg);lg.connect(g.gain);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.07,t+.3);g.gain.setValueAtTime(.07,t+d-.4);g.gain.linearRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(g);g.connect(FXB);s.start(t);s.stop(t+d+.05);l.start(t);l.stop(t+d+.05)}
function creak(){if(!SND||!bus())return;const t=AC.currentTime,o=AC.createOscillator(),b=AC.createBiquadFilter(),g=AC.createGain(),tr=AC.createOscillator(),tg=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(R(70,95),t);o.frequency.linearRampToValueAtTime(R(130,170),t+1.3);b.type='bandpass';b.Q.value=6;b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(1300,t+1.3);
 tr.frequency.value=22;tg.gain.value=.05;tr.connect(tg);tg.connect(g.gain);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.06,t+.1);g.gain.linearRampToValueAtTime(.0001,t+1.4);o.connect(b);b.connect(g);g.connect(FXB);o.start(t);o.stop(t+1.45);tr.start(t);tr.stop(t+1.45)}
function evilLaugh(){if(!SND||!bus())return;let t=AC.currentTime;for(let i=0;i<6;i++){const o=AC.createOscillator(),b=AC.createBiquadFilter(),b2=AC.createBiquadFilter(),g=AC.createGain(),f=150-i*9;o.type='sawtooth';o.frequency.setValueAtTime(f*1.15,t);o.frequency.exponentialRampToValueAtTime(f*.85,t+.17);b.type='bandpass';b.frequency.value=750;b.Q.value=5;b2.type='bandpass';b2.frequency.value=1150;b2.Q.value=6;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(b);o.connect(b2);b.connect(g);b2.connect(g);g.connect(FXB);o.start(t);o.stop(t+.2);t+=.2+i*.015}}
function boo(){if(!SND||!bus())return;const t=AC.currentTime;[[90,1],[93,.9],[131,.6],[185,.5],[262,.35]].forEach(([f,v])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*2,t);o.frequency.exponentialRampToValueAtTime(f,t+.4);g.gain.setValueAtTime(v*.25,t);g.gain.exponentialRampToValueAtTime(.0001,t+1.2);o.connect(g);g.connect(FXB);o.start(t);o.stop(t+1.25)});
 const s=AC.createBufferSource(),g=AC.createGain();s.buffer=nz();g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.0001,t+.6);s.connect(g);g.connect(FXB);s.start(t);s.stop(t+.65)}
function spooky(){pickR([()=>whisper(),creak,()=>hb(6,.7),evilLaugh])()}

/* ================= INVENTORY / SHOP ================= */
let INV={own:{},eq:{trail:'spark',pack:'world',title:'t0',fx:''},tix:0,boost:{}};try{const o=JSON.parse(LS('pm-inv')||'null');if(o)INV=Object.assign(INV,o,{eq:Object.assign(INV.eq,o.eq||{})})}catch(e){}
const saveInv=()=>LS('pm-inv',JSON.stringify(INV));
const boostOn=k=>(INV.boost[k]||0)>Date.now();
const SHOP=[
 {cat:'pet',t:'🐾 حيوانات أليفة',d:'صاحب بيمشي ورا الماوس ويعلّق على شغلك',items:[
  {id:'cat',ic:'🐱',n:'بسبوسة القطة',p:300,say:['مياو! بيمنت حلو 😺','نام شوية وأنا أحسب 😴','الكوارتر ده عاجبني 🐟']},
  {id:'dog',ic:'🐶',n:'روكي الكلب',p:300,say:['هاو هاو! يلا نبيع 🐕','إنت أحسن صاحب 🦴','شمّيت صفقة جاية 👃']},
  {id:'parrot',ic:'🦜',n:'كوكو الببغاء',p:450,say:['التوتال مية في المية! 🦜','كاش؟ كاش؟ كاش؟','العميل عاوز خصم! هههه']},
  {id:'ghost',ic:'👻',n:'شبح صاحبك',p:600,say:['بووو! 👻','أنا ساكن في الوحدة دي...','متخافش، أنا شبح لطيف']},
  {id:'dragon',ic:'🐉',n:'تنين الصفقات',p:900,say:['هحرق المنافسين 🔥','الصفقة دي بتاعتنا 🐉','قوة النار معاك']},
  {id:'unicorn',ic:'🦄',n:'يونيكورن الأحلام',p:1200,say:['سحر سحر ✨','البيمنت ده أسطوري 🌈','إنت نجم الساحل ⭐']}]},
 {cat:'trail',t:'✨ أثر الماوس',d:'الماوس بيسيب وراه أثر',items:[
  {id:'spark',ic:'✨',n:'شرارات',p:0},{id:'fire',ic:'🔥',n:'نار',p:200,e:['🔥','✨']},{id:'money',ic:'💸',n:'فلوس طايرة',p:250,e:['💸','💵','💰']},{id:'hearts',ic:'💖',n:'قلوب',p:200,e:['💖','💕','💗']},{id:'bolt',ic:'⚡',n:'برق',p:300,e:['⚡','✴️']},{id:'ghosts',ic:'👻',n:'أرواح',p:300,e:['👻','💀','🕸️']},{id:'world',ic:'🌍',n:'إيموجي العالم',p:350}]},
 {cat:'pack',t:'🔊 أصوات الوقوف',d:'صوت لما تقف على أي حاجة وانت بتكتب',items:[
  {id:'world',ic:'🌍',n:'صوت كل عالم',p:0},{id:'piano',ic:'🎹',n:'بيانو',p:150},{id:'arcade',ic:'👾',n:'أركيد',p:150},{id:'cartoon',ic:'🤪',n:'كرتون',p:200},{id:'horror',ic:'😱',n:'رعب (همس وأبواب وعيون)',p:250}]},
 {cat:'title',t:'🏷️ ألقاب',d:'لقبك بيظهر على كارت اللاعب',items:[
  {id:'t0',ic:'⭐',n:'بطل المبيعات',p:0},{id:'t1',ic:'🦁',n:'أسد الأقساط',p:300},{id:'t2',ic:'👑',n:'سلطان الساحل',p:300},{id:'t3',ic:'🧙',n:'ساحر الكوارترات',p:400},{id:'t4',ic:'🦈',n:'قرش الصفقات',p:400},{id:'t5',ic:'💎',n:'أسطورة بالميرا',p:800}]},
 {cat:'fx',t:'🎆 احتفال البيمنت',d:'شكل الاحتفال لما البيمنت يخلص',items:[
  {id:'fireworks',ic:'🎆',n:'ألعاب نارية',p:350},{id:'moneyrain',ic:'💸',n:'مطر فلوس',p:300},{id:'trophy',ic:'🏆',n:'كأس عملاق',p:300}]},
 {cat:'use',t:'⚡ باور أب ومفاجآت',d:'بتتصرف مرة واحدة',items:[
  {id:'xp2',ic:'⏫',n:'XP مضاعف – 5 دقايق',p:120},{id:'c2',ic:'💰',n:'كوينز مضاعفة – 5 دقايق',p:120},{id:'scare',ic:'👻',n:'رعب فوري',p:40},{id:'party',ic:'🎉',n:'مهرجان فوري',p:40},{id:'sboss',ic:'⚔️',n:'استدعي وحش',p:60},{id:'torch',ic:'🔦',n:'لعبة الكشاف في الضلمة',p:80},{id:'lucky',ic:'🎰',n:'صندوق الحظ',p:100},{id:'ticket',ic:'🎫',n:'تذكرة لعالم جديد',p:600}]}];
const ITEM={};SHOP.forEach(c=>c.items.forEach(i=>{i.cat=c.cat;ITEM[c.cat+':'+i.id]=i}));
const owns=(cat,id)=>!ITEM[cat+':'+id].p||INV.own[cat+':'+id];
function spend(n){if(PM.coins<n)return false;PM.coins-=n;save();paintHud();return true}
function kaching(){if(!SND||!ac())return;const t=AC.currentTime;tn(1568,t,.08,'square',.05);tn(2093,t+.08,.3,'square',.05)}
function buy(cat,id,card){const it=ITEM[cat+':'+id];if(!it)return;
 if(cat==='use'){if(cat==='use'&&id==='ticket'&&INV.tix+Math.min(lvlOf(PM.xp),W.length)>=W.length){shopMsg('كل العوالم مفتوحة خلاص 🌍');return}if(!spend(it.p)){nope(card);return}kaching();progress('buy');useItem(id);shopPaint();return}
 if(owns(cat,id)){INV.eq[cat]=INV.eq[cat]===id&&cat!=='trail'&&cat!=='pack'&&cat!=='title'?'':id;saveInv();equipFx();shopPaint();sfx('ach');return}
 if(!spend(it.p)){nope(card);return}INV.own[cat+':'+id]=1;INV.eq[cat]=id;saveInv();kaching();const r=card.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2,60,300);ach('shop1','🛒 أول شروة من السوق');progress('buy');if(cat==='pet')ach('pet','🐾 عندك صاحب');equipFx();shopPaint();shopMsg(it.ic+' '+it.n+' بقى بتاعك!')}
function nope(card){card.animate([{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'none'}],{duration:260});sfx('hit');shopMsg('محتاج كوينز أكتر 💰 – اعمل بيمنتات وفرقع بلالين')}
function useItem(id){const close=()=>{const m=$i('pmShop');if(m)m.remove()};
 if(id==='xp2'||id==='c2'){INV.boost[id==='xp2'?'xp':'coins']=Date.now()+300000;saveInv();shopMsg(id==='xp2'?'⏫ XP مضاعف شغال 5 دقايق':'💰 الكوينز مضاعفة 5 دقايق');paintHud();return}
 if(id==='ticket'){INV.tix++;saveInv();close();const ni=Math.min(W.length-1,Math.min(lvlOf(PM.xp),W.length)-1+INV.tix);travel(ni,'🎫 TICKET');return}
 if(id==='lucky'){close();lucky();return}
 close();setTimeout(()=>{({scare:()=>haunt(),party:festival,sboss:boss,torch:torch})[id]()},300)}
function lucky(){const box=add('pm-slot','<div class="st">🎰 صندوق الحظ...</div><div style="font-size:90px;line-height:1.2" class="lk">🎁</div><div class="code"></div>');box.animate([{transform:'translate(-50%,-50%) scale(.3)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:380,easing:'cubic-bezier(.2,1.6,.4,1)',fill:'both'});
 const lk=box.querySelector('.lk'),pool=['💰','💎','⭐','🎁','🐱','🔥','👑','🍀'];let k=0;const iv=setInterval(()=>{lk.textContent=pickR(pool);try{snd2('tick')}catch(e){}if(++k>22){clearInterval(iv);done()}},80);
 function done(){const locked=Object.values(ITEM).filter(i=>i.p&&i.cat!=='use'&&!INV.own[i.cat+':'+i.id]&&i.p<=600);const r=Math.random();let txt;
  if(r<.22&&locked.length){const it=pickR(locked);INV.own[it.cat+':'+it.id]=1;saveInv();lk.textContent=it.ic;txt='🎉 كسبت '+it.n+'!';ach('lucky','🍀 محظوظ')}
  else if(r<.32){lk.textContent='💎';txt='💎 جاكبوت 500 كوين!';addCoins(500)}
  else if(r<.6){const n=pickR([60,80,120,150]);lk.textContent='💰';txt='💰 '+n+' كوين';addCoins(n)}
  else if(r<.8){INV.boost.xp=Date.now()+300000;saveInv();lk.textContent='⏫';txt='⏫ XP مضاعف 5 دقايق'}
  else{lk.textContent='💩';txt='💩 حظ أوفر المرة الجاية';sfx('horn')}
  box.querySelector('.code').textContent=txt;box.querySelector('.st').textContent='النتيجة:';sfx('chest');confetti(innerWidth/2,innerHeight*.42,80);
  setTimeout(()=>{box.animate([{opacity:1},{opacity:0,transform:'translate(-50%,-50%) scale(.6)'}],{duration:400,fill:'forwards'}).onfinish=()=>box.remove()},2600)}}
let shopCat='pet';
function shopMsg(t){const e=$i('pmShopMsg');if(e){e.textContent=t;e.animate([{transform:'scale(1.15)'},{transform:'none'}],{duration:300})}}
function openShop(){if($i('pmShop'))return;const m=D.createElement('div');m.id='pmShop';m.setAttribute('data-noi18n','');m.innerHTML='<div class="box"><h3>🛒 سوق بالميرا</h3><div class="wal">💰 <b id="pmShopC"></b> كوين</div><div class="tabs2"></div><div class="cd"></div><div class="gr"></div><div id="pmShopMsg">اكسب كوينز من البيمنتات والوحوش والبلالين والصناديق</div><button type="button" class="btn x">رجوع</button></div>';D.body.appendChild(m);
 m.addEventListener('click',e=>{const tb=e.target.closest('[data-cat]');if(tb){shopCat=tb.dataset.cat;shopPaint();return}const c=e.target.closest('.pm-it');if(c){buy(c.dataset.c,c.dataset.i,c);return}if(e.target.closest('.x')||e.target===m)m.remove()});
 m.addEventListener('pointermove',e=>{const c=e.target.closest('.pm-it');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`perspective(600px) rotateY(${(x-.5)*18}deg) rotateX(${(.5-y)*16}deg) translateY(-5px)`;const h=c.querySelector('.pm-hl');h.style.setProperty('--mx',x*100+'%');h.style.setProperty('--my',y*100+'%');h.style.setProperty('--h',Math.round(x*360))});
 m.addEventListener('pointerout',e=>{const c=e.target.closest('.pm-it');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
 shopPaint();sfx('chest')}
function shopPaint(){const m=$i('pmShop');if(!m)return;$i('pmShopC').textContent=PM.coins.toLocaleString('en');const C=SHOP.find(c=>c.cat===shopCat);
 m.querySelector('.tabs2').innerHTML=SHOP.map(c=>`<button type="button" class="tab${c.cat===shopCat?' on':''}" data-cat="${c.cat}">${c.t}</button>`).join('');m.querySelector('.cd').textContent=C.d;
 m.querySelector('.gr').innerHTML=C.items.map(i=>{const k=C.cat+':'+i.id,own=C.cat!=='use'&&owns(C.cat,i.id),eq=INV.eq[C.cat]===i.id,poor=!own&&PM.coins<i.p;
  const lab=C.cat==='use'?(i.id==='xp2'&&boostOn('xp')||i.id==='c2'&&boostOn('coins')?'شغال ✓':'💰 '+i.p):eq?'✓ مستخدم':own?'استخدم':'💰 '+i.p;
  return`<button type="button" class="pm-it${eq?' eq':''}${poor?' poor':''}" data-c="${C.cat}" data-i="${i.id}"><span class="pm-hl"></span><span class="ic">${i.ic}</span><span class="n">${i.n}</span><span class="p">${lab}</span></button>`}).join('')}

/* ================= PET ================= */
let petEl=null,petX=0,petY=0,tx=0,ty=0,petRaf=0,mouseSeen=false;
function equipFx(){const id=INV.eq.pet,it=id&&ITEM['pet:'+id];if(!it||!PM.on){if(petEl){petEl.remove();petEl=null}return}
 if(!petEl){petEl=D.createElement('div');petEl.id='pmPet';petEl.setAttribute('data-noi18n','');petEl.innerHTML='<span class="b"></span><span class="f"></span>';D.body.appendChild(petEl);petX=60;petY=innerHeight-150;tx=petX;ty=petY;petEl.addEventListener('pointerdown',e=>{e.stopPropagation();petPoke()});if(!petRaf)petRaf=requestAnimationFrame(petLoop)}
 petEl.querySelector('.f').textContent=it.ic;plate(true);paintHud()}
function petLoop(){petRaf=requestAnimationFrame(petLoop);if(!petEl||!PM.on)return;if(!mouseSeen){tx=24;ty=innerHeight-170}petX+=(tx-petX)*.06;petY+=(ty-petY)*.06;const dir=tx<petX?1:-1;petEl.style.transform=`translate(${petX}px,${petY}px)`;petEl.querySelector('.f').style.transform=`scaleX(${dir}) translateY(${Math.sin(performance.now()/180)*3}px)`}
function petSay(t,ms){if(!petEl)return;const b=petEl.querySelector('.b');b.textContent=t;b.classList.add('on');clearTimeout(petEl._t);petEl._t=setTimeout(()=>b.classList.remove('on'),ms||2600)}
function petPoke(){const it=ITEM['pet:'+INV.eq.pet];if(!it)return;petSay(pickR(it.say));petEl.querySelector('.f').animate([{transform:'scale(1)'},{transform:'scale(1.5) rotate(-15deg)'},{transform:'scale(1)'}],{duration:400});sfx('pop');const n=Date.now();if(n-(petEl._c||0)>60000){petEl._c=n;addCoins(10,petX+30,petY)}}
function petReact(k){if(!petEl)return;const it=ITEM['pet:'+INV.eq.pet];const L={plan:['🎉 برافو! البيمنت جاهز','يا سلام على الشغل ده 😍','عميل سعيد = إنت سعيد 💰'],unit:['وحدة حلوة! 🏠','الوحدة دي على البحر؟ 🌊','اختيار معلم 👌'],horror:['😱 خبيني!!','إيه ده؟! 🫣','أنا مش خايف... أنا خايف 😰'],boss:['اضربه! 👊','يلا يا بطل ⚔️'],idle:it?it.say:['...']};petSay(pickR(L[k]||L.idle))}

/* ================= HOVER FX + SOUNDS ================= */
const HV={neon:[880,'square'],ocean:[620,'sine'],space:[1320,'sine'],egypt:[294,'oud'],tropic:[784,'mar'],matrix:[1760,'square'],candy:[1046,'toy'],volcano:[180,'sawtooth'],ice:[1568,'bell'],royal:[523,'tri']};
let lastHv=0;
function hoverSnd(el){if(!SND||!ac())return;const n=performance.now();if(n-lastHv<70)return;lastHv=n;const t=AC.currentTime,pk=INV.eq.pack||'world',r=el.getBoundingClientRect(),pos=1+((r.left+r.width/2)/innerWidth-.5)*.5;
 if(pk==='piano'){const sc=[0,2,4,7,9,12,14,16],m=60+sc[Math.floor(Math.random()*sc.length)];tn(mtof(m),t,.5,'triangle',.05);tn(mtof(m)*2,t,.25,'sine',.02)}
 else if(pk==='arcade'){tn(440*pos,t,.06,'square',.035,880*pos)}
 else if(pk==='cartoon'){pickR([()=>tn(300,t,.25,'sine',.06,900),()=>tn(900,t,.2,'triangle',.05,250),()=>{tn(500,t,.08,'square',.04);tn(700,t+.08,.08,'square',.04)}])()}
 else if(pk==='horror'){Math.random()<.5?tn(R(60,90),t,.5,'sawtooth',.03,R(40,55)):tn(R(1800,2400),t,.4,'sine',.015,R(1700,2300));if(Math.random()<.06){whisper(1.4);eyes()}else if(Math.random()<.04)creak()}
 else{const h=HV[WC().id]||HV.neon,f=h[0]*pos;if(h[1]==='oud')voice('oud',f,t,.25,.06);else if(h[1]==='mar')tn(f,t,.25,'sine',.06);else if(h[1]==='toy'){tn(f,t,.15,'triangle',.05);tn(f*2,t,.08,'sine',.02)}else if(h[1]==='bell'){tn(f,t,.6,'sine',.035);tn(f*2.76,t,.3,'sine',.012)}else if(h[1]==='tri')tn(f,t,.2,'triangle',.05);else tn(f,t,.05,h[1],.025,f*1.3)}}
function eyes(){const e=add('pm-em','👀',`left:${R(10,85)}vw;top:${R(15,80)}vh;font-size:${R(30,60)}px`);e.animate([{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.75},{opacity:0}],{duration:1600}).onfinish=()=>e.remove()}
function hoverFx(el){hoverSnd(el);if(el.matches('.panel,.paper,.hero'))return;const r=el.getBoundingClientRect(),em=trailEm()||WC().rain;for(let i=0;i<5;i++){const side=Math.random(),x=side<.5?r.left+R(0,r.width):(Math.random()<.5?r.left:r.right),y=side<.5?(Math.random()<.5?r.top:r.bottom):r.top+R(0,r.height),e=add('pm-em',pickR(em),`left:${x}px;top:${y}px;font-size:${R(12,20)}px`);
 e.animate([{transform:'translate(-50%,-50%) scale(0)',opacity:1},{transform:`translate(${R(-30,30)-50}%,${R(-60,-20)-50}%) scale(1)`,opacity:1,offset:.4},{transform:`translate(${R(-60,60)-50}%,${R(-140,-80)-50}%) scale(.4)`,opacity:0}],{duration:900,easing:'ease-out'}).onfinish=()=>e.remove()}}
function trailEm(){const t=INV.eq.trail;if(t==='world')return WC().rain;const it=ITEM['trail:'+t];return it&&it.e}
function typeSnd(){if(!SND||!ac())return;const t=AC.currentTime,pk=INV.eq.pack||'world';if(pk==='horror'){tn(R(70,110),t,.08,'sawtooth',.03);if(Math.random()<.08)hb(2,.5)}else if(pk==='piano'){tn(mtof(60+pickR([0,4,7,12])),t,.2,'triangle',.04)}else if(pk==='cartoon'){tn(R(500,900),t,.06,'square',.03,R(900,1400))}else{const h=HV[WC().id]||HV.neon;tn(h[0]*R(.9,1.3),t,.04,'square',.02)}}

/* ================= FLASHLIGHT GAME ================= */
function torch(){if(busy||!PM.on)return;busy=true;setTrack('horror');const w=WC(),L=add('pm-torch','','--x:50vw;--y:50vh'),tg=add('pm-tap pm-hid',w.hor.m,`left:${R(10,85)}vw;top:${R(18,80)}vh`);let found=false,beat=0;
 banner('🔦 لعبة الكشاف<small>لاقي '+w.hor.m+' المستخبي في الضلمة – معاك 15 ثانية</small>','sm',2600);whisper(2.5);
 const mv=e=>{const p=e.touches?e.touches[0]:e;L.style.setProperty('--x',p.clientX+'px');L.style.setProperty('--y',p.clientY+'px')};addEventListener('pointermove',mv,{passive:true});
 const hbI=setInterval(()=>{beat++;hb(1,.6);if(beat%4==0)Math.random()<.5?creak():whisper(1.5)},1100);
 const fin=win=>{if(found)return;found=true;clearInterval(hbI);removeEventListener('pointermove',mv);clearTimeout(to);
  if(win){const r=tg.getBoundingClientRect();tg.remove();L.remove();confetti(r.left+r.width/2,r.top+r.height/2,120,420);banner('🔦 لقيته!<small dir="ltr">+150 💰 • +60 XP</small>','',2400);fanfare();addCoins(150);addXp(60);ach('torch','🔦 عين الصقر');progress('torchwin')}
  else{tg.remove();boo();const j=add('pm-rev',w.hor.m);j.animate([{transform:'translate(-50%,-50%) scale(.2)'},{transform:'translate(-50%,-50%) scale(2.2)',offset:.25},{transform:'translate(-50%,-50%) scale(2)'}],{duration:900,fill:'both'});H.classList.add('pm-shake');setTimeout(()=>{H.classList.remove('pm-shake');j.remove();L.remove();evilLaugh();banner('😂 خضّيتك!<small>المرة الجاية تلاقيه</small>','sm',2200)},1000)}
  setTimeout(()=>{setTrack('world');busy=false},2500)};
 tg.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fin(true)});const to=setTimeout(()=>fin(false),15000)}

/* ================= GAME: ابني بالميرا ================= */
const HEROES=[];/* أبطال المستوى الأسطوري المعتمدين: {n:'الاسم',d:'التاريخ',f:60} */
const GLV=30;let gData={};try{gData=JSON.parse(LS('pg-data')||'{}')||{}}catch(e){}gData.stars=gData.stars||{};gData.best=gData.best||{};gData.unl=gData.unl||1;gData.endBest=gData.endBest||0;gData.legBest=gData.legBest||0;gData.legWins=gData.legWins||[];
const gSave=()=>LS('pg-data',JSON.stringify(gData)),gStars=()=>Object.values(gData.stars).reduce((a,b)=>a+b,0);
function lvCfg(n){if(n===31){const gi=W.findIndex(w=>w.id==='royal');return{n:31,legend:true,boss:true,endless:false,wi:gi<0?0:gi,target:60,speed:5.6,wind:1,base:.42,sway:1.9,hearts:1,noPU:true}}if(n==='inf')return{n:'inf',endless:true,boss:false,wi:Math.floor(Math.random()*W.length),target:1e9,speed:2.3,wind:0,base:.6,sway:.6,hearts:1};
 const boss=n%5===0;return{n,boss,endless:false,wi:Math.min(W.length-1,Math.floor((n-1)/2)),target:Math.round(8+n*1.25+(boss?4:0)),speed:1.8+n*.11,wind:boss?Math.min(1,.35+n*.02):0,base:Math.max(.42,.62-n*.006),sway:.35+n*.035+(boss?.25:0),hearts:3}}
const hx=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
const mixc=(a,b,t)=>{const A=hx(a),B=hx(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'};
const shade=(rgb,k)=>{const m=rgb.match(/\d+/g).map(Number);return'rgb('+m.map(v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))))).join(',')+')'};
let GS=null,gRaf=0,gPrevSong=null;
function gTone(f,d,ty,v,f2,dl){if(!SND||!ac())return;tn(f,AC.currentTime+(dl||0),d,ty||'triangle',v||.06,f2)}
function openGame(){if($i('pgGame'))return;busy=true;holoOff();const g=D.createElement('div');g.id='pgGame';g.setAttribute('data-noi18n','');
 g.innerHTML='<canvas></canvas><div class="pg-top"><button type="button" class="pg-x" title="خروج">✖</button><div class="pg-chip pg-lv"></div><div class="pg-chip pg-fl"></div><div class="pg-chip pg-hp"></div><div class="pg-chip pg-cb"></div><div class="pg-chip">💰 <b class="pg-co"></b></div></div><div class="pg-alt"><i><u></u></i><b></b></div><div class="pg-pu"><button type="button" data-pu="slow">⏳ تبطيء <small>40 💰</small></button><button type="button" data-pu="wide">📏 توسيع <small>60 💰</small></button><button type="button" data-pu="heart">❤️ قلب <small>80 💰</small></button></div><div class="pg-tap">دوس في أي حتة علشان الونش ينزّل الدور 👆</div><div class="pg-panel"></div>';
 D.body.appendChild(g);g.style.background=WC().bg;const cv=g.querySelector('canvas');GS={g,cv,x:cv.getContext('2d'),state:'menu'};gSize();
 g.querySelector('.pg-x').onclick=()=>{if(GS&&GS.state==='play'){GS.state='paused';gPanel('pause')}else closeGame()};
 g.querySelectorAll('[data-pu]').forEach(b=>b.onclick=e=>{e.stopPropagation();gPower(b.dataset.pu)});
 cv.addEventListener('pointerdown',e=>{e.preventDefault();gDrop()});addEventListener('resize',gSize);D.addEventListener('keydown',gKey,true);
 gPrevSong=SONG;gPanel('select');sfx('chest');if(!gRaf){let last=performance.now();const loop=now=>{gRaf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(GS&&!D.hidden){gUpdate(dt);gDraw()}};gRaf=requestAnimationFrame(loop)}}
function closeGame(){const g=$i('pgGame');if(g)g.remove();GS=null;cancelAnimationFrame(gRaf);gRaf=0;removeEventListener('resize',gSize);D.removeEventListener('keydown',gKey,true);busy=false;if(gPrevSong){SONG=gPrevSong;step=0}paintHud()}
function gKey(e){if(!GS)return;if(e.key==='Escape'){e.preventDefault();if(GS.state==='play'){GS.state='paused';gPanel('pause')}else closeGame();return}if((e.key===' '||e.key==='Enter')&&GS.state==='play'&&!(e.target.closest&&e.target.closest('button'))){e.preventDefault();gDrop()}}
function gSize(){if(!GS)return;const d=Math.min(devicePixelRatio||1,2),ow=GS.cw;GS.cw=innerWidth;if(ow&&GS.cfg&&ow!==GS.cw){const dx=(GS.cw-ow)/2;GS.stack.forEach(b=>b.x+=dx);if(GS.cur){GS.cur.x+=dx;GS.cur.cx+=dx;GS.cur.rg=Math.min(GS.cw*.42,230+GS.cur.w*.5)}GS.debris.forEach(b=>b.x+=dx)}GS.ch=innerHeight;GS.cv.width=GS.cw*d;GS.cv.height=GS.ch*d;GS.x.setTransform(d,0,0,d,0,0);GS.bh=Math.round(Math.min(40,Math.max(24,GS.ch*.05)));GS.gy=GS.ch-80;
 if(!GS.st0){GS.st0=Array.from({length:120},()=>({x:Math.random(),y:Math.random(),s:Math.random()*1.7+.4,p:Math.random()*6}));GS.city=Array.from({length:30},(_,i)=>({x:i/30,w:.022+Math.random()*.03,h:.08+Math.random()*.24,l:Math.random()}));GS.cl=Array.from({length:16},()=>({x:Math.random()*1.4-.2,f:13+Math.random()*12,s:.7+Math.random()*1.2,v:(.01+Math.random()*.02)*(Math.random()<.5?1:-1)}));GS.lowc=Array.from({length:6},()=>({x:Math.random(),y:Math.random()*.45,s:.6+Math.random()*.8,v:.004+Math.random()*.008}))}}
/* ---- sway: كل ما البرج يطول بيتمايل أكتر ---- */
function gSw(i){const G=GS;if(!G||!G.cfg||i<=0)return 0;const S=30,amp=G.bw*.12*G.cfg.sway*(1+(G.cfg.wind||0)*.6),k=Math.pow(i/S,1.5),w=Math.sin(G.t*1.25)+.35*Math.sin(G.t*2.9+1.3);return Math.max(-G.bw*.4,Math.min(G.bw*.4,amp*k*w+G.lean*(i/S)))}
function gStart(n){const c=lvCfg(n),w=W[c.wi];GS.tok=(GS.tok||0)+1;Object.assign(GS,{cfg:c,w,state:'play',stack:[],debris:[],parts:[],pops:[],camY:0,combo:0,maxCombo:0,perfects:0,score:0,t:0,shake:0,slowT:0,crown:0,slam:0,flash:0,fever:0,hearts:c.hearts,lean:0,ms:{},golds:0,birds:[],plane:null});
 const bw=Math.min(GS.cw*.62,340)*(c.base/.62);GS.bw=bw;GS.stack.push({x:(GS.cw-bw)/2,w:bw,col:mixc(w.c[0],w.c[1],0),seed:1,kind:'lobby'});gNext();
 GS.g.style.background=w.bg;['--g1','--g2','--g3'].forEach((k,i)=>GS.g.style.setProperty(k,w.c[i]));GS.g.style.setProperty('--gf',w.font+",'Cairo',sans-serif");
 SONG=genSong(w);step=0;setTrack('world');musStart();gHud();gPanel(null);const tp=GS.g.querySelector('.pg-tap');tp.classList.add('on');setTimeout(()=>tp.classList.remove('on'),2800);
 GS.g.classList.toggle('nopu',!!c.noPU);gPop(GS.cw/2,GS.ch*.3,c.legend?'👑 الأسطوري: 60 دور • قلب واحد • من غير مساعدات':c.endless?'♾️ ابني لحد ما تقع!':c.boss?'⚔️ الزعيم – رياح ومَيَلان!':'ابني '+c.target+' دور 🏗️',c.boss?'#ff7a7a':'#fff',30)}
function gNext(){const G=GS,p=G.stack[G.stack.length-1],L=G.stack.length,vx=p.x+gSw(L-1),cx=vx+p.w/2-p.w/2,rg=Math.min(G.cw*.42,230+p.w*.5),gold=G.cfg.legend?false:L>3&&!G.cfg.endless?Math.random()<.14:Math.random()<.1;
 G.cur={x:L%2?cx-rg:cx+rg,w:p.w,dir:L%2?1:-1,cx,rg,col:G.fever>0?'rgb(255,200,60)':mixc(G.w.c[(Math.floor(L/7))%2],G.w.c[(Math.floor(L/7)+1)%2],(L%7)/7),seed:L*7+3,gold,swing:0}}
function gHud(){if(!GS||!GS.cfg)return;const g=GS.g,c=GS.cfg,fl=GS.stack.length-1;g.querySelector('.pg-lv').textContent=c.legend?'👑 المستوى الأسطوري':c.endless?'♾️ تحدي ناطحة السحاب':(c.boss?'⚔️ ':'')+'المستوى '+c.n;g.querySelector('.pg-fl').textContent='🏢 '+fl+(c.endless?' • 🏆 '+gData.endBest:'/'+c.target);
 g.querySelector('.pg-hp').textContent='❤️'.repeat(Math.max(0,GS.hearts))+'🖤'.repeat(Math.max(0,(c.hearts||1)-GS.hearts));g.querySelector('.pg-cb').textContent='🎯 '+GS.perfects+(GS.fever>0?' 🔥FEVER':GS.combo>1?' 🔥x'+GS.combo:'');g.querySelector('.pg-co').textContent=PM.coins.toLocaleString('en');
 g.querySelectorAll('[data-pu]').forEach(b=>b.disabled=GS.state!=='play'||(b.dataset.pu==='slow'&&GS.slowT>0)||(b.dataset.pu==='heart'&&(c.endless||GS.hearts>=c.hearts)));
 const m=fl*3.5;g.querySelector('.pg-alt b').textContent=Math.round(m)+' م';g.querySelector('.pg-alt u').style.height=Math.min(100,fl/(c.endless?Math.max(40,gData.endBest+5):c.target)*100)+'%'}
function gPower(k){const G=GS;if(!G||G.state!=='play'||G.cfg.noPU)return;const cost={slow:40,wide:60,heart:80}[k];if(!spend(cost)){gPop(G.cw/2,G.ch*.4,'محتاج كوينز أكتر 💰','#ffb3b3',22);sfx('hit');return}
 if(k==='slow'){G.slowT=10;gPop(G.cw/2,G.ch*.4,'⏳ تبطيء 10 ثواني','#bfe9ff',26)}else if(k==='wide'){const c=G.cur;c.x-=(G.bw-c.w)/2;c.w=G.bw;gPop(G.cw/2,G.ch*.4,'📏 الدور رجع بعرضه','#ffe9a8',26)}else{G.hearts++;gPop(G.cw/2,G.ch*.4,'❤️ قلب زيادة','#ffb3c8',26)}gTone(880,.2,'square',.05,1320);gHud()}
function gDrop(){const G=GS;if(!G||G.state!=='play')return;const T=G.stack.length-1,p=G.stack[T],c=G.cur,px=p.x+gSw(T),L=Math.max(c.x,px),Rr=Math.min(c.x+c.w,px+p.w),ov=Rr-L,y=gYs(T+1);
 if(ov<=0){G.debris.push({x:c.x,y,w:c.w,col:c.col,vx:(c.x<px?-1:1)*70,vy:-40,r:0,vr:(c.x<px?-1:1)*2.6});G.shake=16;G.combo=0;G.fever=0;G.hearts--;
  if(G.hearts>0){gPop(G.cw/2,G.ch*.35,'💔 وقع! فاضلك '+G.hearts,'#ffb3c8',28);gTone(260,.3,'sawtooth',.06,120);gNext();gHud();return}
  G.state='lost';gTone(392,.35,'sawtooth',.06);gTone(370,.35,'sawtooth',.06,0,.35);gTone(349,.35,'sawtooth',.06,0,.7);gTone(330,.9,'sawtooth',.06,300,1.05);{const tk=G.tok;setTimeout(()=>{if(GS&&GS.tok===tk&&GS.state==='lost')gPanel(G.cfg.endless?'endover':'lose')},1400)};gHud();return}
 const tol=Math.max(3,p.w*.03);let nx=L,nw=ov,perf=false;
 if(Math.abs(c.x-px)<tol){perf=true;nx=px;nw=p.w;G.combo++;G.perfects++;G.maxCombo=Math.max(G.maxCombo,G.combo);if(G.combo>=3&&nw<G.bw){const gr=Math.min(G.bw-nw,G.bw*.07);nx-=gr/2;nw+=gr}
  if(G.combo===5&&G.fever<=0){G.fever=6;gPop(G.cw/2,G.ch*.22,'🔥 FEVER MODE! النقط ×2','#ffd23f',34);G.flash=1;gTone(660,.15,'square',.06);gTone(990,.3,'square',.06,0,.12)}
  const f=523.25*Math.pow(2,Math.min(G.combo,14)/12);gTone(f,.25,'square',.05);gTone(f*2,.4,'sine',.03,0,.05);gPop(nx+nw/2,y-22,G.combo>1?'PERFECT x'+G.combo+'!':'PERFECT!','#fff7c2',G.combo>2?30:24);gSpark(nx+nw/2,y,28,true);G.flash=Math.max(G.flash,.35);
  if(G.combo===5)progress('perf5');if(G.combo>=10)ach('g_perf10','🎯 إيد الجرّاح – 10 Perfect ورا بعض')}
 else{G.combo=0;const cut=c.w-ov,cx=c.x<px?c.x:Rr;G.debris.push({x:cx,y,w:cut,col:c.col,vx:(c.x<px?-1:1)*70,vy:-30,r:0,vr:(c.x<px?-1:1)*(1.5+Math.random()*2)});gTone(170+T*6,.16,'triangle',.09,80);gTone(420,.22,'sawtooth',.03,140);gSpark(nx+nw/2,y+G.bh,12,false)}
 const mult=G.fever>0?2:1;G.score+=(10+(perf?25+G.combo*5:0))*mult;if(G.fever>0){G.fever--;if(!G.fever)gPop(G.cw/2,G.ch*.25,'FEVER خلص','#fff',22)}
 if(c.gold){const v=perf?50:10;addCoins(v);G.golds++;gPop(nx+nw/2,y-52,'⭐ +'+v+' 💰','#ffd23f',26);gSpark(nx+nw/2,y,30,true)}
 const idx=T+1,kind=idx%10===0?'lounge':(c.gold?'gold':'');G.stack.push({x:nx-gSw(idx),w:nw,col:G.fever>0||c.gold?'rgb(255,196,60)':c.col,seed:c.seed,kind});G.slam=1;
 const cen=G.stack.slice(1).reduce((a,b)=>a+(b.x+b.w/2),0)/Math.max(1,G.stack.length-1)-(G.stack[0].x+G.stack[0].w/2);G.lean=Math.max(-G.bw*.15,Math.min(G.bw*.15,cen*.35));
 gMile(idx);
 if(!G.cfg.endless&&idx>=G.cfg.target){G.state='won';G.crown=.001;gWinFx();{const tk=G.tok;setTimeout(()=>{if(GS&&GS.tok===tk&&GS.state==='won')gPanel('win')},1800)}}else gNext();gHud()}
function gMile(i){const G=GS,M={10:'🏁 الدور العاشر!',18:'☁️ فوق السحاب!',25:'🦅 النسور تحتك!',35:'🚀 أهلاً بيك في الفضاء!',50:'🌙 بتلمس القمر!',75:'🪐 ناطحة الكواكب!',100:'👑 مية دور! أسطورة!'};if(M[i]&&!G.ms[i]){G.ms[i]=1;gPop(G.cw/2,G.ch*.2,M[i],'#bff3ff',32);gTone(784,.2,'triangle',.06);gTone(1046,.35,'triangle',.06,0,.15)}
 if(i===14)G.plane={x:-.2,y:16+Math.random()*3,v:.09};if(i===8)G.birds=Array.from({length:5},(_,k)=>({x:-.1-k*.05,y:9+Math.random()*3,v:.06+Math.random()*.03}))}
const gYs=i=>GS.gy-i*GS.bh+GS.camY;
function gSpark(x,y,n,gold){for(let k=0;k<n;k++){const a=Math.random()*Math.PI*2,v=60+Math.random()*(gold?260:120);GS.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(gold?80:20),l:1,d:.8+Math.random()*.7,c:gold?pickR(['#fff3b0','#ffd23f','#ffffff',GS.w.c[2]]):'rgba(220,220,220,.8)',s:gold?3:4})}}
function gPop(x,y,t,c,s){GS.pops.push({x,y,t,c,s:s||24,l:1})}
function gWinFx(){fanfare();for(let k=0;k<5;k++)setTimeout(()=>{if(GS)gSpark(GS.cw*(.15+Math.random()*.7),GS.ch*(.15+Math.random()*.35),70,true)},k*240);gPop(GS.cw/2,GS.ch*.28,'🏆 البرج اكتمل!','#ffe9a8',40)}
function gUpdate(dt){const G=GS;if(!G.cfg)return;G.t+=dt;if(G.state==='play'){if(G.slowT>0){G.slowT=Math.max(0,G.slowT-dt);if(!G.slowT)gHud()}const c=G.cur,k=Math.min(1.6,c.rg/220),hb=1+Math.min(.5,(G.stack.length-1)*.008),v=G.cfg.speed*60*k*hb*(G.slowT>0?.5:1)*(1+G.cfg.wind*.75*Math.sin(G.t*2.4));c.x+=c.dir*v*dt;if(c.x>c.cx+c.rg){c.x=c.cx+c.rg;c.dir=-1}if(c.x<c.cx-c.rg){c.x=c.cx-c.rg;c.dir=1}c.swing=Math.sin(G.t*3.2)*2.5}
 const tgt=Math.max(0,(G.stack.length+3)*G.bh-G.ch*.58);G.camY+=(tgt-G.camY)*Math.min(1,dt*3.5);G.shake*=Math.pow(.02,dt);G.slam=Math.max(0,G.slam-dt*4);G.flash=Math.max(0,G.flash-dt*2.2);if(G.crown)G.crown=Math.min(1,G.crown+dt*1.4);
 G.debris=G.debris.filter(d=>{d.vy+=900*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.r+=d.vr*dt;return d.y<G.ch+400});
 G.parts=G.parts.filter(p=>{p.vy+=500*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt/p.d;return p.l>0});G.pops=G.pops.filter(p=>{p.y-=40*dt;p.l-=dt*.65;return p.l>0});
 G.cl.forEach(c=>{c.x+=c.v*dt;if(c.x>1.3)c.x=-.3;if(c.x<-.3)c.x=1.3});G.birds.forEach(b=>b.x+=b.v*dt);if(G.plane){G.plane.x+=G.plane.v*dt;if(G.plane.x>1.3)G.plane=null}}
/* ---- رسم الأدوار ---- */
function gBlock(x,y,w,h,col,seed,o){const X=GS.x,d=Math.min(16,h*.42);o=o||{};
 X.fillStyle=shade(col,.28);X.beginPath();X.moveTo(x,y);X.lineTo(x+d,y-d*.6);X.lineTo(x+w+d,y-d*.6);X.lineTo(x+w,y);X.closePath();X.fill();
 X.fillStyle=shade(col,-.38);X.beginPath();X.moveTo(x+w,y);X.lineTo(x+w+d,y-d*.6);X.lineTo(x+w+d,y+h-d*.6);X.lineTo(x+w,y+h);X.closePath();X.fill();
 const gr=X.createLinearGradient(x,y,x+w,y+h);gr.addColorStop(0,shade(col,.12));gr.addColorStop(1,shade(col,-.2));X.fillStyle=gr;X.fillRect(x,y,w,h);
 if(o.kind==='lobby'){X.fillStyle='rgba(20,30,40,.75)';X.fillRect(x+w/2-12,y+h*.25,24,h*.75);X.fillStyle='rgba(255,233,168,.9)';X.fillRect(x+w/2-10,y+h*.3,20,h*.65);X.fillStyle='#fff';X.font='bold '+Math.round(h*.32)+'px Cairo,sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillText('PALMEIRA',x+w*.25,y+h*.5);X.fillText('ALAMEIN',x+w*.75,y+h*.5)}
 else if(o.kind==='lounge'){X.fillStyle='rgba(200,240,255,.55)';X.fillRect(x+3,y+h*.18,w-6,h*.58);X.fillStyle='rgba(255,215,90,.95)';X.fillRect(x,y,w,3);X.fillRect(x,y+h-4,w,4)}
 else{const n=Math.max(1,Math.floor(w/20)),gap=(w-12)/n,t=GS.t;for(let j=0;j<n;j++){const hs=(seed*31+j*17)%11,lit=hs>3,fl=hs===10&&Math.sin(t*6+j)>.6;X.fillStyle=fl?'rgba(255,255,255,.95)':lit?'rgba(255,233,168,.92)':'rgba(0,0,0,.32)';X.fillRect(x+6+j*gap+gap*.2,y+h*.22,gap*.6,h*.44)}
  X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=1;X.beginPath();X.moveTo(x+2,y+h-6);X.lineTo(x+w-2,y+h-6);X.stroke();for(let q=x+8;q<x+w-4;q+=8){X.beginPath();X.moveTo(q,y+h-6);X.lineTo(q,y+h-1);X.stroke()}}
 if(o.kind==='gold'||o.gold){X.fillStyle='rgba(255,255,255,'+(.25+.25*Math.sin(GS.t*8))+')';X.fillRect(x,y,w,h)}
 X.fillStyle='rgba(0,0,0,.22)';X.fillRect(x,y+h-2,w,2);if(o.glow){X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=2;X.strokeRect(x+1,y+1,w-2,h-2)}}
function gDraw(){const G=GS,X=G.x;if(!G.cfg){X.clearRect(0,0,G.cw,G.ch);return}X.save();X.clearRect(0,0,G.cw,G.ch);if(G.shake>.3)X.translate((Math.random()-.5)*G.shake,(Math.random()-.5)*G.shake);
 const top=G.stack.length-1,alt=Math.min(1,Math.max(0,(G.camY/G.bh-12)/26));
 const sky=X.createLinearGradient(0,0,0,G.ch);sky.addColorStop(0,'rgba(2,3,18,'+(alt*.92)+')');sky.addColorStop(1,'rgba(8,10,40,'+(alt*.7)+')');X.fillStyle=sky;X.fillRect(0,0,G.cw,G.ch);
 G.st0.forEach(s=>{const a=(.15+alt*.85)*(.5+.5*Math.sin(G.t*2+s.p));X.globalAlpha=a;X.fillStyle='#fff';X.fillRect(s.x*G.cw,((s.y*G.ch+G.camY*.04)%G.ch),s.s,s.s)});X.globalAlpha=1;
 if(alt>.4){X.globalAlpha=Math.min(1,(alt-.4)*2);X.font=Math.round(G.cw*.12)+'px serif';X.textAlign='center';X.textBaseline='middle';X.fillText('🪐',G.cw*.82,G.ch*.22+Math.sin(G.t*.3)*8);X.font=Math.round(G.cw*.06)+'px serif';X.fillText('🌙',G.cw*.15,G.ch*.15);X.globalAlpha=1}
 G.lowc.forEach(c=>{c.x=(c.x+c.v*.016)%1.3;const cx=(c.x-.15)*G.cw,cy=c.y*G.ch*.6+G.camY*.4;X.fillStyle='rgba(255,255,255,'+(.2*(1-alt))+')';X.beginPath();X.ellipse(cx,cy,60*c.s,18*c.s,0,0,7);X.ellipse(cx+40*c.s,cy-10*c.s,40*c.s,16*c.s,0,0,7);X.fill()});
 const by=G.gy+G.bh+G.camY*.35;G.city.forEach(b=>{X.fillStyle='rgba(0,0,0,.3)';const bx=b.x*G.cw,bh2=b.h*G.ch*.6;X.fillRect(bx,by-bh2,b.w*G.cw,bh2+400);X.fillStyle='rgba(255,220,140,.35)';for(let yy=by-bh2+6;yy<by;yy+=10)for(let xx=bx+3;xx<bx+b.w*G.cw-3;xx+=7)if(((xx*13+yy*7)|0)%5===0)X.fillRect(xx,yy,2,3)});
 const gy=G.gy+G.bh+G.camY;if(gy<G.ch+10){const gg=X.createLinearGradient(0,gy,0,gy+90);gg.addColorStop(0,'#3a7d44');gg.addColorStop(.22,'#2d5e35');gg.addColorStop(1,'#c9a96b');X.fillStyle=gg;X.fillRect(0,gy,G.cw,G.ch);X.font='48px serif';X.textAlign='center';X.textBaseline='bottom';X.fillText('🌴',G.cw*.1,gy+8);X.fillText('🌴',G.cw*.9,gy+8);X.fillText('🚧',G.stack[0].x-30,gy+6);
  X.fillStyle='rgba(0,0,0,.25)';X.beginPath();X.ellipse(G.stack[0].x+G.stack[0].w/2+gSw(top)*.4,gy+6,G.stack[0].w*.75,10,0,0,7);X.fill()}
 G.birds.forEach(b=>{const yy=gYs(b.y);if(yy>-40&&yy<G.ch){X.font='22px serif';X.fillText('🐦',b.x*G.cw,yy+Math.sin(G.t*6+b.x*30)*4)}});
 if(G.plane){const yy=gYs(G.plane.y);if(yy>-40&&yy<G.ch){X.font='34px serif';X.save();X.translate(G.plane.x*G.cw,yy);X.scale(-1,1);X.fillText('✈️',0,0);X.restore()}}
 G.cl.forEach(c=>{const yy=gYs(c.f);if(yy<-80||yy>G.ch+80)return;X.fillStyle='rgba(255,255,255,.55)';const cx=c.x*G.cw;X.beginPath();X.ellipse(cx,yy,90*c.s,26*c.s,0,0,7);X.ellipse(cx+60*c.s,yy-14*c.s,60*c.s,24*c.s,0,0,7);X.ellipse(cx-55*c.s,yy-6*c.s,50*c.s,20*c.s,0,0,7);X.fill()});
 for(let i=0;i<=top;i++){const b=G.stack[i],y=gYs(i)+(i===top?-G.slam*-4:0);if(y>G.ch+60||y<-80)continue;const sx=b.x+gSw(i),rot=(gSw(i+1)-gSw(i))/G.bh*.35;X.save();X.translate(sx+b.w/2,y+G.bh/2);X.rotate(rot);gBlock(-b.w/2,-G.bh/2,b.w,G.bh,b.col,b.seed,{kind:b.kind});X.restore()}
 if(G.state==='play'||G.state==='paused'){const c=G.cur,y=gYs(top+1)-G.bh*1.6,cxm=c.x+c.w/2+c.swing;
  X.strokeStyle='rgba(255,210,80,.95)';X.lineWidth=6;X.beginPath();X.moveTo(0,18);X.lineTo(G.cw,18);X.stroke();X.fillStyle='#ffcf3f';X.fillRect(cxm-18,10,36,16);X.strokeStyle='rgba(30,30,30,.85)';X.lineWidth=2;X.beginPath();X.moveTo(cxm,26);X.lineTo(cxm,y-12);X.stroke();
  X.fillStyle='#333';X.beginPath();X.moveTo(cxm-9,y-12);X.lineTo(cxm+9,y-12);X.lineTo(cxm,y-2);X.closePath();X.fill();X.strokeStyle='rgba(30,30,30,.7)';X.beginPath();X.moveTo(cxm,y-2);X.lineTo(c.x+4+c.swing,y);X.moveTo(cxm,y-2);X.lineTo(c.x+c.w-4+c.swing,y);X.stroke();
  X.save();X.shadowColor=c.gold?'#ffd23f':G.w.c[2];X.shadowBlur=c.gold?28:16;gBlock(c.x+c.swing,y,c.w,G.bh,c.gold?'rgb(255,196,60)':c.col,c.seed,{glow:true,gold:c.gold});X.restore();if(c.gold){X.font='18px serif';X.textAlign='center';X.fillText('⭐',c.x+c.w/2+c.swing,y-6)}
  const p=G.stack[top],px=p.x+gSw(top),py=gYs(top);X.setLineDash([4,6]);X.strokeStyle='rgba(255,255,255,.3)';X.lineWidth=1;X.beginPath();X.moveTo(px,py);X.lineTo(px,y+G.bh);X.moveTo(px+p.w,py);X.lineTo(px+p.w,y+G.bh);X.stroke();X.setLineDash([])}
 if(G.cfg.wind&&G.state==='play'){X.strokeStyle='rgba(255,255,255,.3)';X.lineWidth=2;for(let k=0;k<8;k++){const yy=(k*97+G.t*40)%G.ch,xx=((G.t*(300+k*40)*(Math.sin(G.t*2.4)>0?1:-1))%(G.cw+200)+G.cw+200)%(G.cw+200)-100;X.beginPath();X.moveTo(xx,yy);X.quadraticCurveTo(xx+40,yy-8,xx+90,yy);X.stroke()}}
 G.debris.forEach(d=>{X.save();X.translate(d.x+d.w/2,d.y+G.bh/2);X.rotate(d.r);gBlock(-d.w/2,-G.bh/2,d.w,G.bh,d.col,3);X.restore()});
 if(G.crown){const t=G.stack[top],y=gYs(top),k=G.crown,sx=t.x+gSw(top),cx=sx+t.w/2;X.globalAlpha=k;X.fillStyle=G.w.c[2];X.beginPath();X.moveTo(sx-6,y);X.lineTo(cx,y-50*k);X.lineTo(sx+t.w+6,y);X.closePath();X.fill();X.strokeStyle='#fff';X.lineWidth=3;X.beginPath();X.moveTo(cx,y-50*k);X.lineTo(cx,y-95*k);X.stroke();X.fillStyle=G.w.c[0];X.beginPath();X.moveTo(cx,y-95*k);X.lineTo(cx+70*k,y-95*k+Math.sin(G.t*6)*3);X.lineTo(cx+70*k,y-69*k+Math.sin(G.t*6)*3);X.lineTo(cx,y-69*k);X.closePath();X.fill();X.fillStyle='#fff';X.font='bold '+Math.round(11*k+1)+'px Cairo,sans-serif';X.textAlign='left';X.textBaseline='middle';X.fillText('PALMEIRA',cx+5,y-82*k);X.globalAlpha=1}
 G.parts.forEach(p=>{X.globalAlpha=Math.max(0,p.l);X.fillStyle=p.c;X.fillRect(p.x,p.y,p.s,p.s)});X.globalAlpha=1;
 if(G.fever>0){const v=X.createRadialGradient(G.cw/2,G.ch/2,Math.min(G.cw,G.ch)*.35,G.cw/2,G.ch/2,Math.max(G.cw,G.ch)*.7);v.addColorStop(0,'rgba(255,190,40,0)');v.addColorStop(1,'rgba(255,170,30,'+(.28+.12*Math.sin(G.t*8))+')');X.fillStyle=v;X.fillRect(0,0,G.cw,G.ch)}
 if(G.flash>0){X.fillStyle='rgba(255,250,220,'+(G.flash*.3)+')';X.fillRect(0,0,G.cw,G.ch)}
 const ff=getComputedStyle(G.g).getPropertyValue('--gf');G.pops.forEach(p=>{X.globalAlpha=Math.max(0,Math.min(1,p.l*1.6));X.font='900 '+p.s+'px '+ff;X.textAlign='center';X.textBaseline='middle';X.direction=/[\u0600-\u06FF]/.test(p.t)?'rtl':'ltr';X.lineWidth=5;X.strokeStyle='rgba(0,0,0,.55)';X.strokeText(p.t,p.x,p.y);X.fillStyle=p.c;X.fillText(p.t,p.x,p.y)});X.globalAlpha=1;X.restore()}
/* ---- الشاشات ---- */
function gPanel(kind){const G=GS,P=G.g.querySelector('.pg-panel');G.g.classList.toggle('playing',!kind);if(!kind){P.innerHTML='';P.classList.remove('on');return}P.classList.add('on');
 if(kind==='select'){G.state='menu';G.cfg=null;const st=gStars();G.g.style.background=WC().bg;G.g.querySelector('.pg-lv').textContent='🏗️ ابني بالميرا';G.g.querySelector('.pg-fl').textContent='⭐ '+st+'/'+GLV*3;G.g.querySelector('.pg-hp').textContent='';G.g.querySelector('.pg-cb').textContent='';G.g.querySelector('.pg-co').textContent=PM.coins.toLocaleString('en');
  P.innerHTML='<div class="pg-card wide"><div class="pg-h">🏗️ ابني بالميرا</div><div class="pg-s">الونش بينزّل الأدوار… نزّل كل دور فوق اللي تحته بالظبط. البرج <b>بيتمايل أكتر كل ما يطول</b>، فخلي عينك على قمته. ليك 3 ❤️ في كل مستوى، و5 PERFECT ورا بعض بتشغّل 🔥FEVER والنقط بتتضاعف.</div><button type="button" class="pg-end" data-a="inf"><span>♾️ تحدي ناطحة السحاب</span><small>ابني لحد ما تقع – رقمك القياسي: '+gData.endBest+' دور</small></button>'+gLegCard()+''+(ownerOK()?'<div class="pg-own">👑 وضع الأونر: كل المستويات مفتوحة</div>':'')+'<div class="pg-tot">⭐ '+st+' / '+GLV*3+'</div><div class="pg-grid">'+Array.from({length:GLV},(_,i)=>{const n=i+1,c=lvCfg(n),w=W[c.wi],lk=n>gData.unl&&!ownerOK(),s=gData.stars[n]||0;return'<button type="button" class="pg-node'+(lk?' lk':'')+(c.boss?' boss':'')+'" data-n="'+n+'" style="background:'+w.bg+'"><span class="nn">'+(lk?'🔒':n)+'</span><span class="wi">'+(c.boss?'⚔️':w.ic)+' <small>'+c.target+'🏢</small></span><span class="ss">'+'★'.repeat(s)+'<i>'+'★'.repeat(3-s)+'</i></span></button>'}).join('')+'</div><button type="button" class="pg-b ghost" data-a="close">رجوع للبرنامج</button></div>';
  P.querySelectorAll('.pg-node').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n>gData.unl&&!ownerOK()){b.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:240});sfx('hit');return}gPanelStart(n)})}
 else if(kind==='pause')P.innerHTML='<div class="pg-card"><div class="pg-h">⏸️ استراحة</div><div class="pg-s">البرج مستنيك</div><div class="pg-row"><button type="button" class="pg-b" data-a="resume">كمّل ▶</button><button type="button" class="pg-b ghost" data-a="select">الخريطة</button><button type="button" class="pg-b ghost" data-a="close">خروج</button></div></div>';
 else if(kind==='lose'){const c=G.cfg;if(c.legend){const fl=G.stack.length-1;if(fl>gData.legBest){gData.legBest=fl;gSave()}}P.innerHTML='<div class="pg-card"><div class="pg-big">😅</div><div class="pg-h">البرج وقع!</div><div class="pg-s">وصلت للدور '+(G.stack.length-1)+' من '+c.target+' – '+pickR(['قربت جدًا!','المرة الجاية هتعديها 💪','بص على قمة البرج وهي بتتمايل قبل ما تنزّل',c.legend?'الأسطورة محتاجة صبر… أحسن رقم ليك: '+gData.legBest+' دور':'استخدم ⏳ التبطيء أو ❤️ قلب زيادة'])+'</div><div class="pg-row"><button type="button" class="pg-b" data-a="retry">حاول تاني 🔁</button><button type="button" class="pg-b ghost" data-a="select">الخريطة</button></div></div>'}
 else if(kind==='endover'){const fl=G.stack.length-1,rec=fl>gData.endBest;if(rec){gData.endBest=fl;gSave()}const coins=Math.round(G.score/5);addCoins(coins);addXp(10+Math.min(80,fl*2));if(fl>=25)ach('g_end25','🏙️ ناطحة سحاب – 25 دور في التحدي');if(fl>=50)ach('g_end50','🚀 برج الفضاء – 50 دور في التحدي');progress('game');
  P.innerHTML='<div class="pg-card"><div class="pg-big">'+(rec?'🏆':'🏢')+'</div><div class="pg-h">'+(rec?'رقم قياسي جديد!':'البرج وقع')+'</div><div class="pg-sc"><div><b>'+fl+'</b><small>دور</small></div><div><b>'+G.score+'</b><small>النقط</small></div><div><b>'+Math.round(fl*3.5)+'م</b><small>الارتفاع</small></div></div><div class="pg-rw"><bdi dir="ltr">+'+coins+' 💰</bdi> • 🏆 رقمك: '+gData.endBest+' دور</div><div class="pg-row"><button type="button" class="pg-b" data-a="retry">تاني 🔁</button><button type="button" class="pg-b ghost" data-a="select">الخريطة</button></div></div>';if(rec){fanfare();gSpark(G.cw/2,G.ch*.3,90,true)}}
 else if(kind==='win'&&G.cfg.legend){const d=new Date().toLocaleDateString('en-GB'),nm0=(typeof SES!=='undefined'&&SES&&SES.name)||'';
  P.innerHTML='<div class="pg-card pg-cert"><div class="pg-big">👑</div><div class="pg-h">أسطورة بالميرا!</div><div class="pg-s">عملت اللي محدش عمله: <b>60 دور</b> بقلب واحد ومن غير أي مساعدة.</div><input class="pg-in" maxlength="40" placeholder="اكتب اسمك" value="'+esc(nm0)+'"><div class="pg-code"></div><div class="pg-s" style="font-size:13.5px">📸 صوّر الشاشة دي وابعتها للأونر علشان اسمك يتكتب في <b>لوحة الأبطال</b> قدام الفريق كله.</div><div class="pg-row"><button type="button" class="pg-b" data-a="save">ثبّت اسمي 👑</button><button type="button" class="pg-b ghost" data-a="select">الخريطة</button></div></div>';
  const inp=P.querySelector('.pg-in'),cd=P.querySelector('.pg-code'),mk=()=>{const nm=inp.value.trim()||'بطل مجهول';cd.innerHTML='<span>'+esc(nm)+'</span><b dir="ltr">PLM-'+hh(nm+'|'+d+'|60|'+(G.perfects||0)).toString(36).toUpperCase().slice(0,6)+'</b><small dir="ltr">'+d+' • 60/60 • '+G.perfects+' PERFECT</small>'};inp.oninput=mk;mk();
  const sv=P.querySelector('[data-a="save"]');sv.onclick=()=>{const nm=inp.value.trim()||'بطل مجهول';gData.legWins.push({n:nm,d,f:60});gData.legBest=60;gSave();ach('legend','👑 أسطورة بالميرا – عدّيت المستوى الأسطوري');addCoins(1000);addXp(300);fanfare();gSpark(G.cw/2,G.ch*.3,120,true);sv.disabled=true;sv.textContent='اتثبّت ✓'};
  P.querySelector('[data-a="select"]').onclick=()=>gPanel('select');for(let k=0;k<6;k++)setTimeout(()=>{if(GS)gSpark(GS.cw*Math.random(),GS.ch*.3*Math.random()+40,80,true)},k*300);gHud();return}
 else if(kind==='win'){const c=G.cfg,ratio=G.perfects/c.target,stars=ratio>=.4?3:ratio>=.2?2:1,first=!gData.stars[c.n],score=G.score+(c.boss?150:0)+G.hearts*40,coins=Math.round(score/(first?3:6)),xp=first?25+c.n*5:12;
  gData.stars[c.n]=Math.max(gData.stars[c.n]||0,stars);gData.best[c.n]=Math.max(gData.best[c.n]||0,score);gData.unl=Math.min(GLV,Math.max(gData.unl,c.n+1));gSave();
  P.innerHTML='<div class="pg-card"><div class="pg-h">🏆 المستوى '+c.n+' خلص!</div><div class="pg-stars">'+[1,2,3].map(k=>'<span class="'+(k<=stars?'on':'')+'" style="animation-delay:'+(k*.35)+'s">★</span>').join('')+'</div><div class="pg-sc"><div><b>'+score+'</b><small>النقط</small></div><div><b>'+G.perfects+'</b><small>Perfect</small></div><div><b>'+'❤️'.repeat(G.hearts)+'</b><small>قلوب فاضلة</small></div></div><div class="pg-rw"><bdi dir="ltr">+'+coins+' 💰 • +'+xp+' XP</bdi>'+(first?' • أول مرة 🎉':'')+'</div><div class="pg-row">'+(c.n<GLV?'<button type="button" class="pg-b" data-a="next">المستوى الجاي ▶</button>':'')+'<button type="button" class="pg-b ghost" data-a="retry">إعادة 🔁</button><button type="button" class="pg-b ghost" data-a="select">الخريطة</button></div></div>';
  [1,2,3].forEach(k=>{if(k<=stars)setTimeout(()=>gTone(660+k*220,.35,'square',.05),350*k+200)});addCoins(coins);addXp(xp);progress('game');ach('g_first','🏗️ أول برج في بالميرا');if(stars===3)ach('g_3s','⭐ 3 نجوم في مستوى');if(gStars()>=30)ach('g_30s','🌟 30 نجمة');if(gData.unl>=11)ach('g_10','👷 مقاول محترف – خلّصت 10 مستويات');if(c.n===GLV)ach('g_all','🏛️ مهندس بالميرا الأعظم');if(c.boss)ach('g_boss','⚔️ هزمت رياح الزعيم')}
 P.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a,c=G.cfg;if(a==='close')closeGame();else if(a==='select')gPanel('select');else if(a==='resume'){G.state='play';gPanel(null)}else if(a==='retry')gStart(c.n);else if(a==='next')gPanelStart(c.n+1);else if(a==='inf')gStart('inf');else if(a==='leg')gStart(31)});gHud()}
function gLegCard(){const op=ownerOK()||!!gData.stars[30],H=HEROES.concat(gData.legWins.filter(x=>!HEROES.some(h=>h.n===x.n)).map(x=>Object.assign({local:1},x)));
 return'<div class="pg-leg'+(op?'':' lk')+'"><button type="button" class="pg-legb" data-a="leg"'+(op?'':' disabled')+'><span>👑 المستوى الأسطوري</span><small>'+(op?'60 دور • قلب واحد • من غير مساعدات • رياح ومَيَلان شديد':'🔒 بيتفتح بعد ما تخلّص المستوى 30')+'</small>'+(gData.legBest?'<small>أحسن رقم ليك: '+gData.legBest+'/60 دور</small>':'')+'</button><div class="pg-hof"><b>🏆 لوحة الأبطال</b>'+(H.length?H.map(h=>'<span>👑 '+esc(h.n)+' <i>'+esc(h.d||'')+(h.local?' • على جهازك':'')+'</i></span>').join(''):'<span class="em">لسه محدش… ممكن تكون أول أسطورة 👀</span>')+'</div></div>'}
function gPanelStart(n){const c=lvCfg(n),w=W[c.wi],P=GS.g.querySelector('.pg-panel');GS.g.style.background=w.bg;P.classList.add('on');GS.g.querySelector('.pg-lv').textContent=(c.boss?'⚔️ ':'')+'المستوى '+n;GS.g.querySelector('.pg-fl').textContent='🏢 0/'+c.target;GS.g.querySelector('.pg-hp').textContent='❤️❤️❤️';GS.g.querySelector('.pg-cb').textContent='';
 P.innerHTML='<div class="pg-card"><div class="pg-big">'+(c.boss?'⚔️':w.ic)+'</div><div class="pg-h">المستوى '+n+(c.boss?' – الزعيم':'')+'</div><div class="pg-s">'+w.name+' • ابني <b>'+c.target+'</b> دور ('+Math.round(c.target*3.5)+' متر)'+(c.boss?' والرياح هتخلّي البرج يتمايل أكتر 🌪️':'')+'</div><div class="pg-tips">❤️ معاك 3 قلوب • ⭐ الدور الدهبي = كوينز<br>⭐⭐ Perfect في 20% من الأدوار • ⭐⭐⭐ في 40%<br>🔥 5 Perfect ورا بعض = FEVER (النقط ×2)</div><div class="pg-row"><button type="button" class="pg-b" data-a="go">يلا نبني 🚀</button><button type="button" class="pg-b ghost" data-a="select">الخريطة</button></div></div>';
 P.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(b.dataset.a==='go')gStart(n);else gPanel('select')});sfx('pop')}

/* ================= BOOT ================= */
const tb=$i('themeBar');if(tb&&!$i('pmBtn'))tb.insertAdjacentHTML('afterbegin','<button type="button" id="pmBtn" data-noi18n onclick="pmToggle()">🕹️ مغامرة</button><span class="tsep"></span>');
LS('pp-play','0');
paintBtn();
window.pmDebug={travel:i=>travel(i),game:openGame,gStart:n=>gStart(n),gDrop:()=>gDrop(),GS:()=>GS,sw:i=>gSw(i),step:dt=>{const G=GS;G.t+=dt;if(G.state==='play'){const c=G.cur,k=Math.min(1.6,c.rg/220),hb=1+Math.min(.5,(G.stack.length-1)*.008),v=G.cfg.speed*60*k*hb*(G.slowT>0?.5:1)*(1+G.cfg.wind*.75*Math.sin(G.t*2.4));c.x+=c.dir*v*dt;if(c.x>c.cx+c.rg){c.x=c.cx+c.rg;c.dir=-1}if(c.x<c.cx-c.rg){c.x=c.cx-c.rg;c.dir=1}}},gData:()=>gData,shop:openShop,torch,coins:n=>addCoins(n),pet:id=>{INV.own['pet:'+id]=1;INV.eq.pet=id;equipFx()},haunt:()=>haunt(),boss,chest,festival,openMap,addXp};
})();
