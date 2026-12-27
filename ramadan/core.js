/* حسابات الدورة: الترتيب، المتأهلين، الأدوار، الهدافين، الإيقافات */
(function(root){
const GR=['A','B','C','D','E'],GN={A:'أ',B:'ب',C:'ج',D:'د',E:'هـ'};
const FORM={'1-2-1':[1,2,1],'2-2':[2,2],'2-1-1':[2,1,1],'1-1-2':[1,1,2],'3-1':[3,1],'1-3':[1,3]};
const isGoal=e=>e.type==='goal'||e.type==='pen'||e.type==='og';
function compute(D){
  const T={},P={},M={},bySlot={},byCode={};
  D.teams.forEach(t=>{T[t.id]=t;if(t.code)byCode[t.code.toUpperCase()]=t.id;if(t.group&&t.pos)bySlot[t.group+t.pos]=t.id});
  D.players.forEach(p=>P[p.id]=p);
  const ms=D.matches.map(m=>({...m,ev:[]}));ms.forEach(m=>M[m.id]=m);
  D.events.forEach(e=>{if(M[e.m])M[e.m].ev.push(e)});
  ms.forEach(m=>m.ev.sort((a,b)=>(a.min||999)-(b.min||999)));
  const slots={...bySlot};
  const res=s=>{if(!s)return null;s=String(s).trim();if(T[s])return s;if(slots[s])return slots[s];return byCode[s.toUpperCase()]||null};
  const done=m=>m.status==='done'&&m.hs!=null&&m.as!=null;
  const gms=ms.filter(m=>m.group);gms.forEach(m=>{m.ht=res(m.h);m.at=res(m.a)});
  const cardPts={};D.events.forEach(e=>{const t=P[e.p]&&P[e.p].t;if(!t)return;if(e.type==='yellow')cardPts[t]=(cardPts[t]||0)+1;if(e.type==='red')cardPts[t]=(cardPts[t]||0)+3});
  const row=id=>({t:id,p:0,w:0,d:0,l:0,gf:0,ga:0,gd:0,pts:0,form:[],c:cardPts[id]||0});
  const add=(r,f,a)=>{r.p++;r.gf+=f;r.ga+=a;r.gd=r.gf-r.ga;if(f>a){r.w++;r.pts+=3;r.form.push('w')}else if(f===a){r.d++;r.pts++;r.form.push('d')}else{r.l++;r.form.push('l')}};
  const cmp=(a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf;
  const groups={};
  GR.forEach(g=>{
    const ids=[1,2,3,4].map(i=>bySlot[g+i]).filter(Boolean),R={};ids.forEach(i=>R[i]=row(i));
    const mm=gms.filter(m=>m.group===g&&done(m)&&R[m.ht]&&R[m.at]);
    mm.forEach(m=>{add(R[m.ht],m.hs,m.as);add(R[m.at],m.as,m.hs)});
    const rows=Object.values(R).sort(cmp);
    // المتعادلين تمامًا: مواجهات مباشرة ثم أقل كروت ثم ترتيب القرعة
    for(let i=0;i<rows.length;){let j=i+1;while(j<rows.length&&cmp(rows[i],rows[j])===0)j++;
      if(j-i>1){const tie=rows.slice(i,j),set=new Set(tie.map(r=>r.t)),H={};tie.forEach(r=>H[r.t]=row(r.t));
        mm.forEach(m=>{if(set.has(m.ht)&&set.has(m.at)){add(H[m.ht],m.hs,m.as);add(H[m.at],m.as,m.hs)}});
        tie.sort((a,b)=>cmp(H[a.t],H[b.t])||a.c-b.c||(T[a.t].pos-T[b.t].pos));tie.forEach((r,k)=>rows[i+k]=r)}
      i=j}
    rows.forEach((r,i)=>{r.rank=i+1;r.g=g});
    const all=gms.filter(m=>m.group===g);
    groups[g]={rows,complete:ids.length===4&&all.length>0&&all.every(done),started:mm.length>0};
  });
  const x=(a,b)=>cmp(a,b)||a.c-b.c||GR.indexOf(a.g)-GR.indexOf(b.g);
  const nth=n=>GR.map(g=>groups[g].rows[n]).filter(Boolean).sort(x);
  const thirds=nth(2),groupsDone=GR.every(g=>groups[g].complete);
  let seeds=[];
  if(groupsDone){
    seeds=[...nth(0),...nth(1),...thirds.slice(0,4)];
    seeds.forEach((r,i)=>slots['S'+(i+1)]=r.t);
    const opp=[3,4,5,6].map(n=>seeds[n-1]),th=[13,12,11,10].map(i=>seeds[i]);let best=null;
    const perm=(left,acc,cost)=>{if(best&&cost>=best.cost)return;if(!left.length){best={acc,cost};return}
      left.forEach(i=>{const k=acc.length;perm(left.filter(z=>z!==i),[...acc,i],cost+Math.abs(i-k)+(th[i].g===opp[k].g?100:0))})};
    perm([0,1,2,3],[],0);best.acc.forEach((i,k)=>slots['X'+(k+3)]=th[i].t);
  }
  ms.filter(m=>!m.group).sort((a,b)=>a.id-b.id).forEach(m=>{
    m.ht=res(m.h);m.at=res(m.a);
    if(done(m)&&m.ht&&m.at){let w=0;if(m.hs!==m.as)w=m.hs>m.as?1:2;else if(m.hp!=null&&m.ap!=null&&m.hp!==m.ap)w=m.hp>m.ap?1:2;
      if(w){m.win=w===1?m.ht:m.at;slots['W'+m.id]=m.win;slots['L'+m.id]=w===1?m.at:m.ht}}
  });
  ms.forEach(m=>{m.ts=m.date?Date.parse(m.date+'T'+(m.time||'21:30')+':00+02:00'):null});
  const chrono=[...ms].sort((a,b)=>(a.ts||9e15)-(b.ts||9e15)||a.id-b.id);
  // إحصائيات اللاعيبة
  const S={};D.players.forEach(p=>S[p.id]={id:p.id,t:p.t,g:0,pen:0,a:0,y:0,r:0,motm:0});
  D.events.forEach(e=>{const s=S[e.p];if(s){if(e.type==='goal')s.g++;if(e.type==='pen'){s.g++;s.pen++}if(e.type==='yellow')s.y++;if(e.type==='red')s.r++}if(e.as&&S[e.as]&&e.type==='goal')S[e.as].a++});
  ms.forEach(m=>{if(m.motm&&S[m.motm])S[m.motm].motm++});
  // إيقافات: طرد أو تراكم إنذارات = ماتش
  const lim=Number(D.settings.yellowBan)||2,susp={};
  D.teams.forEach(t=>{const tm=chrono.filter(m=>(m.ht===t.id||m.at===t.id)&&done(m)),acc={};let ban={};
    tm.forEach(m=>{ban={};m.ev.forEach(e=>{const p=P[e.p];if(!p||p.t!==t.id)return;if(e.type==='red')ban[e.p]='طرد';if(e.type==='yellow'){acc[e.p]=(acc[e.p]||0)+1;if(acc[e.p]>=lim){acc[e.p]=0;ban[e.p]=ban[e.p]||'تراكم إنذارات'}}})});
    Object.assign(susp,ban)});
  // شباك نظيفة + إحصائيات الفرق
  const TS={};D.teams.forEach(t=>TS[t.id]={...row(t.id),cs:0});
  ms.filter(done).forEach(m=>{if(!TS[m.ht]||!TS[m.at])return;add(TS[m.ht],m.hs,m.as);add(TS[m.at],m.as,m.hs);if(!m.as)TS[m.ht].cs++;if(!m.hs)TS[m.at].cs++});
  return{T,P,M,ms:chrono,groups,thirds,seeds,groupsDone,slots,S,susp,TS,done,byCode};
}
function slotText(s){if(!s)return'يتحدد لاحقًا';let m;
  if(m=/^([A-E])([1-4])$/.exec(s))return'قرعة '+GN[m[1]]+m[2];
  if(m=/^S(\d+)$/.exec(s)){const n=+m[1];return n<=5?'متصدر رقم '+n:n<=10?'وصيف رقم '+(n-5):'تالت رقم '+(n-10)}
  if(/^X\d$/.test(s))return'أحسن توالت';
  if(m=/^W(\d+)$/.exec(s))return'الفايز من '+m[1];
  if(m=/^L(\d+)$/.exec(s))return'الخسران من '+m[1];return s}
root.Core={compute,slotText,GR,GN,FORM,isGoal};
if(typeof module!=='undefined')module.exports=root.Core;
})(typeof window!=='undefined'?window:globalThis);
