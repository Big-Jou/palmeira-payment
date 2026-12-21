/* ===== PMB:dash – 📊 لوحة المتابعة (للأونر بس) ===== */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const EV={client_link:['لينك للعميل','#1fa855'],refund:['طلب استرداد','#17324d'],plan:['بيمنت','#0f5c52'],print:['طباعة / PDF','#2d3047'],ad_image:['صورة إعلانية','#c9a24a'],avail_image:['صورة المتاح','#e08a2c'],form:['استمارة حجز','#7a5a12'],feedback:['اقتراح','#8e44ad'],followup:['متابعة عميل','#2d6a8a'],compare:['مقارنة وحدات','#6b4f9e'],mission:['مهمة يومية','#e67e22']};
const DS={rows:null,per:7,me:true,busy:false,err:''};
const tOf=x=>{const t=Date.parse(x['Time']||x['Client Time']||'');return isNaN(t)?0:t};
const who=x=>String(x['Rep Name']||x['Rep Email']||'—').trim();
const em=x=>String(x['Rep Email']||'').trim().toLowerCase();
const dayK=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dShort=k=>{const p=k.split('-');return +p[2]+'/'+ +p[1]};
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);if(m<1)return 'دلوقتي';if(m<60)return 'من '+m+' دقيقة';const h=Math.round(m/60);if(h<24)return 'من '+h+' ساعة';const d=Math.round(h/24);return d===1?'امبارح':'من '+d+' يوم'};
const pct=(a,b)=>b?Math.round(a*100/b):0;
function sysAr(s){s=String(s||'').trim();if(!s)return '—';if(/^cash$/i.test(s))return 'كاش';if(/^admin/i.test(s))return 'إداري';const m=s.match(/^(\d+)\s*years?(.*)$/i);if(!m)return s;let r=m[1]+' سنين';if(/semi/i.test(m[2]))r+=' نصف سنوي';const q=m[2].match(/([+-]\d+)Q/);if(q)r+=' ('+q[1]+' كوارتر)';return r}
function stOf(c){try{const u=BY[String(c||'').toUpperCase()];return u?u.st:''}catch(e){return ''}}
function filt(){const now=Date.now(),me=(typeof SES!=='undefined'&&SES&&SES.email||'').trim().toLowerCase(),from=DS.per?now-DS.per*864e5:0;
 return (DS.rows||[]).filter(x=>{const e=String(x['Event']||'');if(!e||e==='buyer'||/^(ux|undo|search|guard)$/.test(e))return false;if(DS.me&&me&&em(x)===me)return false;const t=tOf(x);return !from||t>=from})}
function css(){if(document.getElementById('dshCss'))return;const s=document.createElement('style');s.id='dshCss';s.textContent=`
#dshOv{position:fixed;inset:0;z-index:130;background:#f4f1ea;display:flex;flex-direction:column;font-family:'Cairo',Tahoma,sans-serif;color:#14302b}
#dshOv .dTop{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top,0px));background:#0f5c52;color:#fff;font-weight:700}
#dshOv .dTop button{border:0;border-radius:8px;padding:8px 14px;font:inherit;font-weight:700;cursor:pointer}
#dshOv .dTop span{flex:1}
#dshOv .dBar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:10px 16px 0;max-width:1240px;width:100%;margin:0 auto;box-sizing:border-box}
#dshOv .dSeg{display:flex;background:#fff;border:1px solid #d9d2c0;border-radius:99px;padding:3px}
#dshOv .dSeg button{border:0;background:transparent;border-radius:99px;padding:6px 14px;font:inherit;font-size:13.5px;font-weight:700;color:#14302b;cursor:pointer}
#dshOv .dSeg button.on{background:#0f5c52;color:#fff}
#dshOv .dBar label{font-size:13.5px;display:flex;align-items:center;gap:6px}
#dshOv .dBody{flex:1;overflow:auto;padding:12px 16px 24px;max-width:1240px;width:100%;margin:0 auto;box-sizing:border-box}
#dshOv .dKp{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
#dshOv .kp{background:#fff;border:1px solid #e3dccb;border-radius:14px;padding:12px 14px;position:relative;overflow:hidden}
#dshOv .kp:before{content:'';position:absolute;inset:0 auto 0 0;width:4px;background:var(--c,#0f5c52)}
#dshOv .kp b{display:block;font-size:28px;line-height:1.1;color:var(--c,#0f5c52)}
#dshOv .kp span{font-size:13px;color:#56655f;font-weight:600}
#dshOv .kp i{font-style:normal;font-size:11.5px;color:#8a978f;display:block;margin-top:2px}
#dshOv .dGrid{display:grid;grid-template-columns:1.25fr 1fr;gap:12px;margin-top:12px}
#dshOv .dc{background:#fff;border:1px solid #e3dccb;border-radius:14px;padding:12px 14px;min-width:0;overflow-x:auto}
#dshOv .dc table{min-width:520px}
#dshOv .dc h4{margin:0 0 10px;font-size:15px;color:#0f5c52;display:flex;justify-content:space-between;align-items:center;gap:8px}
#dshOv .dc h4 small{font-size:12px;color:#8a978f;font-weight:600}
#dshOv table{width:100%;border-collapse:collapse;font-size:13.5px}
#dshOv th{font-size:12px;color:#7b8a84;font-weight:700;text-align:right;padding:4px 6px;border-bottom:1px solid #eee5d3}
#dshOv td{padding:6px;border-bottom:1px solid #f2ecdf;vertical-align:middle}
#dshOv td.n{text-align:center;font-weight:700}
#dshOv .dbr{height:8px;border-radius:99px;background:#eee8da;overflow:hidden;min-width:60px}
#dshOv .dbr i{display:block;height:100%;background:linear-gradient(90deg,#0f5c52,#1a8a78);border-radius:99px}
#dshOv .dhb{display:grid;grid-template-columns:minmax(90px,auto) 1fr 44px;gap:8px;align-items:center;font-size:13.5px;margin:6px 0}
#dshOv .dhb .bar{height:12px}
#dshOv .dst{font-size:11.5px;font-weight:700;border-radius:99px;padding:2px 8px;white-space:nowrap}
#dshOv .dst.Available{background:#e3f4ea;color:#1d7a43}#dshOv .dst.Hold{background:#fff1d6;color:#8a6200}#dshOv .dst.Sold{background:#fde4e4;color:#b02a2a}
#dshOv .dtip{background:#fffaf0;border:1px solid #ecd9a6;border-radius:12px;padding:10px 14px;margin-top:12px;font-size:14px;line-height:1.8}
#dshOv .dtip b{color:#0f5c52}
#dshOv .dlg{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:#56655f;margin-top:6px}
#dshOv .dlg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-inline-end:4px;vertical-align:-1px}
#dshOv .demp{text-align:center;color:#7b8a84;padding:30px 10px;font-weight:600}
#dshOv .dcode{direction:ltr;unicode-bidi:isolate;font-weight:700;color:#0f5c52}
#dshOv tr.dRepR{cursor:pointer;transition:background .15s}#dshOv tr.dRepR:hover{background:#f7f1e3}
#dshOv .dPan{position:absolute;inset:0;z-index:5;background:#f4f1ea;display:flex;flex-direction:column;animation:dPanIn .25s ease both}@keyframes dPanIn{from{transform:translateX(-30px);opacity:0}}
#dshOv .dPan .pb{flex:1;overflow:auto;padding:12px 16px calc(100px + env(safe-area-inset-bottom,0px));max-width:820px;width:100%;margin:0 auto;box-sizing:border-box}
#dshOv .rHd{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid #e3dccb;border-radius:16px;padding:12px 14px;margin-bottom:10px}
#dshOv .rAv{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#0f5c52,#1a8a78);color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;flex:none}
#dshOv .rHd b{font-size:17px}#dshOv .rHd small{display:block;color:#7b8a84;font-size:12.5px}
#dshOv .rSt{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}#dshOv .rSt div{background:#fff;border:1px solid #e3dccb;border-radius:12px;padding:8px;text-align:center}#dshOv .rSt b{display:block;font-size:20px;color:#0f5c52}#dshOv .rSt span{font-size:11.5px;color:#7b8a84;font-weight:700}
#dshOv .rDay{font-size:12.5px;font-weight:800;color:#8a6a2c;margin:14px 4px 6px;display:flex;justify-content:space-between}
#dshOv .rIt{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e9e2d1;border-radius:13px;padding:10px 12px;margin-bottom:6px;cursor:pointer;width:100%;font:inherit;text-align:right;color:inherit}
#dshOv .rIt:hover{border-color:#d9bd80;box-shadow:0 6px 16px -10px rgba(0,0,0,.25)}
#dshOv .rIt .tm{font-size:12px;color:#7b8a84;font-weight:700;min-width:42px;direction:ltr}
#dshOv .rIt .md{flex:1;min-width:0}#dshOv .rIt .md div{font-size:12.5px;color:#56655f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#dshOv .rIt .nt{font-weight:800;color:#0f5c52;font-size:13px;white-space:nowrap;direction:ltr}
#dshOv .rKV{background:#fff;border:1px solid #e3dccb;border-radius:14px;overflow:hidden}#dshOv .rKV div{display:flex;justify-content:space-between;gap:12px;padding:9px 14px;border-bottom:1px solid #f2ecdf;font-size:14px}#dshOv .rKV div:last-child{border-bottom:0}#dshOv .rKV span{color:#7b8a84;font-weight:700;white-space:nowrap}#dshOv .rKV b{text-align:left;word-break:break-word}
#dshOv .rOpen{display:block;width:100%;border:0;border-radius:13px;padding:13px;font:inherit;font-weight:800;background:#0f5c52;color:#fff;cursor:pointer;margin-top:12px}
#dshOv .rNote{font-size:12.5px;color:#7b8a84;margin-top:10px;text-align:center}
@media (max-width:520px){#dshOv .rSt{grid-template-columns:repeat(2,1fr)}}
@media (max-width:900px){#dshOv .dKp{grid-template-columns:repeat(3,1fr)}#dshOv .dGrid{grid-template-columns:1fr}}
@media (max-width:520px){#dshOv .dKp{grid-template-columns:repeat(2,1fr)}#dshOv .kp b{font-size:24px}}
@media print{#dshOv{display:none!important}}`;document.head.appendChild(s)}

function chart(R,days){const now=new Date();now.setHours(0,0,0,0);const ks=[];for(let i=days-1;i>=0;i--){ks.push(dayK(now.getTime()-i*864e5))}
 const C={};ks.forEach(k=>C[k]={plan:0,other:0});R.forEach(x=>{const k=dayK(tOf(x));if(C[k])C[k][x['Event']==='plan'?'plan':'other']++});
 const mx=Math.max(1,...ks.map(k=>C[k].plan+C[k].other)),Wd=720,Hd=190,bw=Wd/ks.length,lab=Math.ceil(ks.length/10);
 let s='<svg viewBox="0 0 '+Wd+' '+(Hd+26)+'" width="100%" role="img" aria-label="النشاط اليومي" style="direction:ltr">';
 [0,.5,1].forEach(f=>{const y=Hd-f*(Hd-14);s+='<line x1="0" x2="'+Wd+'" y1="'+y+'" y2="'+y+'" stroke="#eee5d3"/><text x="2" y="'+(y-3)+'" font-size="10" fill="#9aa59f">'+Math.round(mx*f)+'</text>'});
 ks.forEach((k,i)=>{const c=C[k],x=i*bw+bw*.18,w=bw*.64,h1=(c.plan/mx)*(Hd-14),h2=(c.other/mx)*(Hd-14);
  s+='<rect x="'+x+'" y="'+(Hd-h1)+'" width="'+w+'" height="'+h1+'" rx="2" fill="#0f5c52"><title>'+dShort(k)+': '+c.plan+' بيمنت</title></rect>';
  s+='<rect x="'+x+'" y="'+(Hd-h1-h2)+'" width="'+w+'" height="'+h2+'" rx="2" fill="#c9a24a"><title>'+dShort(k)+': '+c.other+' نشاط تاني</title></rect>';
  if(i%lab===0||i===ks.length-1)s+='<text x="'+(i*bw+bw/2)+'" y="'+(Hd+16)+'" font-size="10.5" text-anchor="middle" fill="#7b8a84">'+dShort(k)+'</text>'});
 return s+'</svg><div class="dlg"><span><i style="background:#0f5c52"></i>بيمنتات</span><span><i style="background:#c9a24a"></i>طباعة وصور واستمارات</span></div>'}

function render(){const B=document.querySelector('#dshOv .dBody');if(!B)return;
 if(DS.busy){B.innerHTML='<div class="demp">جاري تحميل النشاط…</div>';return}
 if(DS.err){B.innerHTML='<div class="demp">'+E(DS.err)+'</div>';return}
 const R=filt();if(!R.length){B.innerHTML='<div class="demp">مفيش نشاط في الفترة دي</div>';return}
 const cnt=e=>R.filter(x=>x['Event']===e).length,plans=R.filter(x=>x['Event']==='plan');
 const reps={};R.forEach(x=>{const k=who(x),o=reps[k]=reps[k]||{n:k,plan:0,print:0,img:0,form:0,tot:0,u:new Set(),last:0};o.tot++;const e=x['Event'];if(e==='plan')o.plan++;else if(e==='print')o.print++;else if(e==='ad_image'||e==='avail_image')o.img++;else if(e==='form')o.form++;if(x['Unit']&&/^[AB]-/.test(x['Unit']))o.u.add(x['Unit']);o.last=Math.max(o.last,tOf(x))});
 const RP=Object.values(reps).sort((a,b)=>b.tot-a.tot),mxR=RP[0]?RP[0].tot:1;
 const units={};R.forEach(x=>{const c=String(x['Unit']||'').toUpperCase();if(!/^[AB]-\d+-\d+-/.test(c))return;const o=units[c]=units[c]||{c,n:0,r:new Set(),last:0};o.n++;o.r.add(who(x));o.last=Math.max(o.last,tOf(x))});
 const UN=Object.values(units).sort((a,b)=>b.r.size-a.r.size||b.n-a.n).slice(0,12);
 const sys={};plans.forEach(x=>{const k=sysAr(x['System']);sys[k]=(sys[k]||0)+1});const SY=Object.entries(sys).sort((a,b)=>b[1]-a[1]),mxS=SY[0]?SY[0][1]:1;
 const bl={};Object.values(units).forEach(o=>{const k=o.c.split('-').slice(0,2).join('-');bl[k]=(bl[k]||0)+o.n});const BL=Object.entries(bl).sort((a,b)=>b[1]-a[1]),mxB=BL[0]?BL[0][1]:1;
 const ds=plans.map(x=>parseFloat(x['Discount %'])).filter(v=>isFinite(v)),avgD=ds.length?Math.round(ds.reduce((a,b)=>a+b,0)/ds.length*10)/10:0,withD=ds.filter(v=>v>0).length;
 const imgs=cnt('ad_image')+cnt('avail_image');
 const K=[[plans.length,'بيمنت اتعمل','#0f5c52',Object.keys(units).length+' وحدة مختلفة'],[cnt('print'),'طباعة / PDF','#2d3047',pct(cnt('print'),plans.length)+'% من البيمنتات'],[imgs,'صورة إعلانية','#c9a24a',cnt('avail_image')+' منهم صور متاح'],[cnt('form'),'استمارة حجز','#7a5a12','اتطبعت'],[RP.length,'مندوب نشط','#1a7a6c',RP[0]?'الأنشط: '+RP[0].n:''],[avgD+'%','متوسط الخصم','#b0552a',withD+' بيمنت بخصم']];
 let h='<div class="dKp">'+K.map(k=>'<div class="kp" style="--c:'+k[2]+'"><b>'+k[0]+'</b><span>'+k[1]+'</span><i>'+E(k[3])+'</i></div>').join('')+'</div>';
 const top=RP[0],hot=UN.filter(u=>u.r.size>=2),hotA=hot.filter(u=>stOf(u.c)==='Available');
 const tips=[];if(top)tips.push('🏆 أنشط مندوب: <b>'+E(top.n)+'</b> ('+top.plan+' بيمنت و'+top.tot+' نشاط).');
 if(hotA.length)tips.push('🔥 وحدات متاحة عليها طلب من أكتر من مندوب: '+hotA.slice(0,5).map(u=>'<span class="dcode">'+u.c+'</span>').join('، ')+' – ممكن تكون فرصة تتابعها.');
 if(SY[0])tips.push('💳 أكتر نظام بيتطلب: <b>'+E(SY[0][0])+'</b> ('+pct(SY[0][1],plans.length)+'% من البيمنتات).');
 const idle=RP.filter(r=>Date.now()-r.last>3*864e5);if(DS.per!==1&&idle.length)tips.push('😴 مندوبين ما عملوش حاجة من أكتر من 3 أيام: '+idle.slice(0,6).map(r=>E(r.n)).join('، ')+'.');
 const FU=R.filter(x=>x['Event']==='followup'),fuNew=FU.filter(x=>/^جديدة/.test(x['System']||'')).length,fuBk=FU.filter(x=>/^حجز/.test(x['System']||'')).length,fuR=new Set(FU.map(who)).size;
 if(FU.length)tips.push('🔔 متابعات العملاء: <b>'+fuNew+'</b> متابعة جديدة'+' من '+(fuR===1?'مندوب واحد':fuR===2?'مندوبين':fuR+' مناديب')+(fuBk?' • <b>'+fuBk+'</b> اتقفلت بحجز 🎉':'')+'.');else if(DS.per!==1)tips.push('🔔 محدش سجّل متابعة عميل في الفترة دي – فكّرهم بزرار «تابع العميل ده».');
 const MI=R.filter(x=>x['Event']==='mission'),miR=new Set(MI.map(who)).size,miAll=MI.filter(x=>/all/.test(x['Note']||'')||false).length;let topS=null;MI.forEach(x=>{const m=String(x['System']||'').match(/🔥(\d+)/);if(m&&(!topS||+m[1]>topS[1]))topS=[x['Rep Name']||x['Rep Email']||'',+m[1]]});
 if(MI.length)tips.push('🎯 المهام اليومية: '+(miR===1?'مندوب واحد':miR===2?'مندوبين':'<b>'+miR+'</b> مناديب')+' عملوا <b>'+MI.length+'</b> مهمة'+(topS&&topS[1]>1?' • أطول عداد 🔥'+topS[1]+' يوم لـ'+E(topS[0]):'')+'.');
 const cmN=cnt('compare');if(cmN)tips.push('⚖️ اتعملت <b>'+cmN+'</b> مقارنة وحدات للعملاء المحتارين.');
 if(tips.length)h+='<div class="dtip">'+tips.join('<br>')+'</div>';
 h+='<div class="dGrid"><div class="dc"><h4>📈 النشاط اليومي <small>'+(DS.per?'آخر '+Math.max(DS.per,7)+' يوم':'آخر 30 يوم')+'</small></h4>'+chart(R,DS.per&&DS.per>1?DS.per:(DS.per===1?7:30))+'</div>';
 h+='<div class="dc"><h4>💳 الأنظمة اللي بتتطلب <small>'+plans.length+' بيمنت</small></h4>'+(SY.length?SY.slice(0,8).map(s=>'<div class="dhb"><span>'+E(s[0])+'</span><div class="dbr"><i style="width:'+pct(s[1],mxS)+'%"></i></div><b>'+s[1]+'</b></div>').join(''):'<div class="demp">مفيش</div>')+
  '<h4 style="margin-top:14px">🏢 حسب العمارة</h4>'+BL.map(b=>'<div class="dhb"><span>عمارة '+E(b[0].split('-')[1])+' <small style="color:#8a978f">'+b[0].charAt(0)+'</small></span><div class="dbr"><i style="width:'+pct(b[1],mxB)+'%;background:linear-gradient(90deg,#c9a24a,#e0c27a)"></i></div><b>'+b[1]+'</b></div>').join('')+'</div></div>';
 h+='<div class="dGrid"><div class="dc"><h4>👥 ترتيب المندوبين <small>اضغط على أي مندوب تشوف بيمنتاته</small></h4><table><tr><th>#</th><th>المندوب</th><th>بيمنت</th><th>طباعة</th><th>صور</th><th>استمارة</th><th>وحدات</th><th style="min-width:90px">النشاط</th><th>آخر مرة</th></tr>'+
  RP.slice(0,20).map((r,i)=>'<tr class="dRepR" data-rep="'+E(r.n)+'" title="اضغط تشوف كل بيمنتاته"><td class="n">'+(['🥇','🥈','🥉'][i]||i+1)+'</td><td><b>'+E(r.n)+'</b></td><td class="n">'+r.plan+'</td><td class="n">'+r.print+'</td><td class="n">'+r.img+'</td><td class="n">'+r.form+'</td><td class="n">'+r.u.size+'</td><td><div class="dbr"><i style="width:'+pct(r.tot,mxR)+'%"></i></div></td><td style="font-size:12px;color:#7b8a84;white-space:nowrap">'+ago(r.last)+'</td></tr>').join('')+'</table></div>';
 h+='<div class="dc"><h4>🔥 أكتر الوحدات طلبًا</h4><table><tr><th>الوحدة</th><th>مرات</th><th>مندوبين</th><th>الحالة</th></tr>'+
  UN.map(u=>{const st=stOf(u.c);return '<tr><td><span class="dcode">'+u.c+'</span></td><td class="n">'+u.n+'</td><td class="n">'+u.r.size+'</td><td>'+(st?'<span class="dst '+st+'">'+({Available:'متاحة',Hold:'هولد',Sold:'مباعة'}[st]||st)+'</span>':'')+'</td></tr>'}).join('')+'</table></div></div>';
 try{if(window.uxCard)h+=uxCard(DS.rows||[])}catch(e){}
 const LR=R.slice().sort((a,b)=>tOf(b)-tOf(a)).slice(0,15);
 h+='<div class="dc" style="margin-top:12px"><h4>🕒 آخر نشاط</h4><table><tr><th>الوقت</th><th>المندوب</th><th>العملية</th><th>الوحدة</th><th>النظام</th><th>العميل</th></tr>'+
  LR.map(x=>{const e=EV[x['Event']]||[x['Event'],'#555'],ix=(DS.rows||[]).indexOf(x);return '<tr'+(/^(plan|print)$/.test(x['Event'])?' class="dRepR" data-ix="'+ix+'"':'')+'><td style="white-space:nowrap;font-size:12.5px;color:#56655f">'+ago(tOf(x))+'</td><td>'+E(who(x))+'</td><td><span class="dst" style="background:'+e[1]+'1f;color:'+e[1]+'">'+E(e[0])+'</span></td><td><span class="dcode">'+E(x['Unit']||'')+'</span></td><td>'+E(x['Event']==='plan'?sysAr(x['System']):x['Event']==='followup'?(x['System']||''):'')+'</td><td>'+E(x['Event']==='feedback'?'':(x['Client']||''))+'</td></tr>'}).join('')+'</table></div>';
 B.innerHTML=h;B.querySelectorAll('.dRepR').forEach(tr=>tr.onclick=()=>{if(tr.dataset.rep!=null)repOpen(tr.dataset.rep);else{const x=(DS.rows||[])[+tr.dataset.ix];if(x)planDet(x)}})}


/* ---------- بيمنتات مندوب + تفاصيل أي بيمنت ---------- */
const fmtN=v=>{const n=parseFloat(String(v).replace(/,/g,''));return isFinite(n)?n.toLocaleString('en-US',{maximumFractionDigits:2}):String(v||'')};
const tHM=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const DAYN=['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'];
const dayLab=t=>{const d=new Date(t),k=dayK(t),n=dayK(Date.now()),y=dayK(Date.now()-864e5);return (k===n?'النهارده':k===y?'امبارح':DAYN[d.getDay()])+' '+d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear()};
const netOfRow=x=>x['Net Price']||x['Net']||x['net']||'';
function panel(title,body,back){const ov=document.getElementById('dshOv');if(!ov)return null;const old=ov.querySelector('.dPan.'+(back?'p2':'p1'));if(old)old.remove();
 const p=document.createElement('div');p.className='dPan '+(back?'p2':'p1');p.innerHTML='<div class="dTop"><button type="button" class="pX">↩ '+(back?'رجوع للبيمنتات':'رجوع للوحة')+'</button><span>'+title+'</span></div><div class="pb">'+body+'</div>';
 ov.appendChild(p);p.querySelector('.pX').onclick=()=>p.remove();return p}
function repOpen(name){const all=(DS.rows||[]).filter(x=>who(x)===name),L=all.filter(x=>/^(plan|print)$/.test(x['Event']||'')).sort((a,b)=>tOf(b)-tOf(a));
 const pl=L.filter(x=>x['Event']==='plan'),pr=L.filter(x=>x['Event']==='print'),un=new Set(L.map(x=>x['Unit']).filter(Boolean)),last=all.reduce((m,x)=>Math.max(m,tOf(x)),0);
 let h='<div class="rHd"><div class="rAv">'+E(String(name).trim().charAt(0).toUpperCase())+'</div><div><b>'+E(name)+'</b><small>'+E(all[0]?em(all[0]):'')+(last?' • آخر نشاط '+ago(last):'')+'</small></div></div>';
 h+='<div class="rSt"><div><b>'+pl.length+'</b><span>بيمنت اتعمل</span></div><div><b>'+pr.length+'</b><span>طباعة / PDF</span></div><div><b>'+un.size+'</b><span>وحدة مختلفة</span></div><div><b>'+new Set(L.map(x=>dayK(tOf(x)))).size+'</b><span>يوم شغل</span></div></div>';
 if(!L.length)h+='<div class="demp">المندوب ده لسه ما عملش بيمنت</div>';
 let cur='';L.forEach((x,i)=>{const t=tOf(x),k=dayK(t);if(k!==cur){cur=k;const n=L.filter(y=>dayK(tOf(y))===k).length;h+='<div class="rDay"><span>📅 '+dayLab(t)+'</span><span>'+n+'</span></div>'}
  const e=EV[x['Event']],cl=x['Client']||'';h+='<button type="button" class="rIt" data-i="'+i+'"><span class="tm">'+tHM(t)+'</span><span class="md"><span class="dcode">'+E(x['Unit']||'')+'</span> <span class="dst" style="background:'+e[1]+'1f;color:'+e[1]+'">'+E(e[0])+'</span><div>'+E(sysAr(x['System']))+(cl?' • '+E(cl):'')+'</div></span><span class="nt">'+(netOfRow(x)?fmtN(netOfRow(x)):'')+'</span><span style="color:#b8975a">‹</span></button>'});
 const p=panel('👤 '+E(name),h,false);if(!p)return;p.querySelectorAll('.rIt').forEach(b=>b.onclick=()=>planDet(L[+b.dataset.i]))}
const LAB={'Unit':'الوحدة','System':'النظام','Client':'العميل','Net Price':'السعر بعد الخصم','Net':'السعر بعد الخصم','Discount %':'الخصم %','Mode':'الوضع','Contract':'تاريخ التعاقد','Contract Date':'تاريخ التعاقد','First':'أول قسط','First Date':'أول قسط','DP':'المقدم','Down Payment':'المقدم','First Inst':'قيمة القسط الأول','First Installment':'قيمة القسط الأول','Installments':'عدد الدفعات','Special':'بيمنت اسبشيل','Drawing':'الرسمة','Approvals':'موافقات','Note':'ملاحظة','Building':'العمارة','Floor':'الدور','Model':'النموذج'};
const SKIP={'Time':1,'Client Time':1,'Rep Name':1,'Rep Email':1,'Event':1,'Token':1,'IP':1};
let OFF=null;async function offAll(){if(OFF)return OFF;try{const r=await apiCall({action:'offList',token:SES.token});OFF=(r&&r.ok&&r.rows)||[]}catch(e){OFF=[]}return OFF}
const tNum=v=>{if(typeof v==='number')return v;const t=Date.parse(v);return isNaN(t)?0:t};
function planDet(x){const t=tOf(x),e=EV[x['Event']]||[x['Event'],'#555'];
 const kv=[['المندوب',who(x)],['الوقت',dayLab(t)+' – '+tHM(t)],['العملية',e[0]]];
 Object.keys(x).forEach(k=>{if(SKIP[k])return;let v=x[k];if(v===''||v==null)return;if(k==='System')v=sysAr(v);else if(/Net|DP|Down|Inst/i.test(k)&&k!=='Installments')v=fmtN(v)+' EGP';else if(k==='Mode'&&v==='2MDY')v='عقد (2MDY)';kv.push([LAB[k]||k,v])});
 let h='<div class="rKV">'+kv.map(a=>'<div><span>'+E(a[0])+'</span><b>'+(a[0]==='الوحدة'?'<span class="dcode">'+E(a[1])+'</span>':E(a[1]))+'</b></div>').join('')+'</div><div id="rOpenBox"><div class="rNote">⏳ بدوّر على نسخة البيمنت الكاملة…</div></div>';
 const p=panel('🧾 '+E(x['Unit']||'بيمنت'),h,true);if(!p)return;
 offAll().then(O=>{const box=p.querySelector('#rOpenBox');if(!box)return;const u=String(x['Unit']||'').toUpperCase(),c=String(x['Client']||'').trim(),nm=who(x);
  const C=O.filter(o=>String(o.unit||'').toUpperCase()===u).map(o=>({o,d:Math.abs(tNum(o.t)-t),sc:(String(o.by||'').trim()===nm?0:1)+(String(o.client||'').trim()===c?0:1)})).filter(z=>z.sc<2).sort((a,b)=>a.sc-b.sc||a.d-b.d);
  const m=C.find(z=>z.d<36e5*6)||(x['Event']==='plan'?null:C[0]);
  if(!m){box.innerHTML='<button type="button" class="rOpen" id="rRe">📂 افتح البيمنت دي (أعيد حسابها بنفس البيانات)</button><div class="rNote">البيمنت دي ماتطبعتش فمفيش نسخة محفوظة بالظبط – هتتفتح بالوحدة والنظام والعميل والخصم وتراجعها.</div>';box.querySelector('#rRe').onclick=()=>reOpen(x);return}
  box.innerHTML='<button type="button" class="rOpen" id="rGo">📂 افتح البيمنت زي ما اتعملت بالظبط</button><div class="rNote">نسخة محفوظة '+(m.d<36e5?'من نفس الوقت':'قريبة من الوقت ده')+'</div>';
  box.querySelector('#rGo').onclick=async()=>{const b=box.querySelector('#rGo');b.textContent='⏳ بفتحها…';try{const g=await apiCall({action:'offGet',token:SES.token,id:m.o.id});const D=JSON.parse(g.data);if(!D||!D.st)throw 0;goPlan(()=>window.applyState(D.st))}catch(er){b.textContent='تعذّر الفتح – جرّب تاني'}}})}
function goPlan(fn){const ov=document.getElementById('dshOv');if(ov)ov.remove();try{fn()}catch(e){}setTimeout(()=>{try{document.getElementById('plan').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}},350)}
function reOpen(x){goPlan(()=>{const set=(id,v)=>{const el=document.getElementById(id);if(el&&v!=null&&v!==''){el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}};
 set('name',x['Client']||'');set('code',x['Unit']||'');const cd=String(x['Contract']||x['Contract Date']||'').slice(0,10);if(/^\d{4}-\d{2}-\d{2}$/.test(cd))set('contract',cd);const d=parseFloat(x['Discount %']);if(isFinite(d))set('disc',d);
 const sy=String(x['System']||''),m=sy.match(/^(\d+)\s*years?/i);let k='';try{k=Object.keys(SYS).find(q=>{const S=SYS[q];return /^cash$/i.test(sy)?S.cash:(m&&!S.cash&&!S.adm&&String(S.n)===m[1]&&!!S.semi===/semi/i.test(sy))})||''}catch(e){}
 if(x['Mode']==='2MDY'&&typeof CT!=='undefined'&&!CT.on&&typeof ctOpen==='function')try{ctOpen()}catch(e){}
 if(k)try{pick(k)}catch(e){}})}
async function load(){DS.busy=true;DS.err='';render();
 try{if(typeof apiUrl!=='function'||!apiUrl()||typeof sesOk!=='function'||!sesOk()){DS.err='لازم تكون مسجّل دخول والسيرفر متوصل علشان النشاط يظهر';return}
  const r=await apiCall({action:'list',token:SES.token,limit:5000});
  if(r&&r.ok&&Array.isArray(r.rows)){DS.rows=r.rows}else if(r&&r.error==='auth'){DS.err='الجلسة انتهت – سجّل دخول تاني';try{sessionExpired()}catch(e){}}else DS.err='السيرفر رجّع خطأ: '+((r&&r.error)||'غير معروف')}
 catch(e){DS.err='تعذّر الاتصال بالسيرفر – جرّب تاني'}finally{DS.busy=false;render();const s=document.getElementById('dshUp');if(s)s.textContent='اتحدث '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}}

window.dashOpen=function(){if(typeof isOwner==='function'&&!isOwner())return;css();let ov=document.getElementById('dshOv');if(ov)ov.remove();
 ov=document.createElement('div');ov.id='dshOv';ov.setAttribute('data-noi18n','');
 ov.innerHTML='<div class="dTop"><button type="button" id="dshX">↩ رجوع</button><span>📊 لوحة المتابعة</span><small id="dshUp" style="opacity:.8;font-weight:600"></small><button type="button" id="dshR" style="background:#d9bd80;color:#2a1a00">🔄 تحديث</button></div>'+
  '<div class="dBar"><div class="dSeg" id="dshP">'+[[1,'النهارده'],[7,'7 أيام'],[30,'30 يوم'],[0,'الكل']].map(p=>'<button type="button" data-p="'+p[0]+'"'+(DS.per===p[0]?' class="on"':'')+'>'+p[1]+'</button>').join('')+'</div><label><input type="checkbox" id="dshMe"'+(DS.me?' checked':'')+'> من غير نشاطي أنا</label></div><div class="dBody"></div>';
 document.body.appendChild(ov);
 ov.querySelector('#dshP').onclick=e=>{const b=e.target.closest('button');if(!b)return;DS.per=+b.dataset.p;ov.querySelectorAll('#dshP button').forEach(x=>x.classList.toggle('on',x===b));render()};
 ov.querySelector('#dshMe').onchange=e=>{DS.me=e.target.checked;render()};
 ov.querySelector('#dshR').onclick=()=>{OFF=null;load()};
 const close=()=>{ov.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};
 ov.querySelector('#dshX').onclick=close;document.addEventListener('keydown',esc);
 if(DS.rows)render();load()};
})();

