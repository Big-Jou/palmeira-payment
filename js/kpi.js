/* ===== PMB:kpi – تقرير الشغل اليومي والشهري لكل سيلز (الأونر بيشوف الفريق كله) ===== */
(function(){
const ACT=[['orientation','Orientation','شرح المشروع لشركة'],['active_requests','Active Requests','طلبات عملاء شغالة'],['lead','Leads','ليد جديد'],['company_data','Company Data','بيانات شركات اتجمعت'],['broker_request','Broker Requests','طلب من بروكر'],['new_broker','New Brokers','بروكر جديد اتضاف'],['visit','Visits','زيارة موقع أو شركة'],['close_deal','Close Deals','صفقة اتقفلت'],['media','Media','بوستات وميديا'],['personal','Personal','عملاء من معارفك'],['zoom','Zoom Meetings','ميتنج زووم'],['whats_sender','Whats Sender','رسايل واتساب']];
const AR_M=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const today=()=>new Date(Date.now()+2*3600e3).toISOString().slice(0,10);
const mName=m=>AR_M[+m.slice(5)-1]+' '+m.slice(0,4);
const nf=v=>(+v||0).toLocaleString('en-US'),esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=document.createElement('style');css.textContent=`
#kpOv{position:fixed;inset:0;z-index:9000;background:rgba(5,25,21,.55);display:flex;justify-content:center;align-items:flex-end;direction:rtl;font-family:inherit}
@media(min-width:760px){#kpOv{align-items:center}}
#kpOv .bx{background:var(--card,#fff);color:var(--ink,#13221e);width:min(760px,100%);max-height:94vh;display:flex;flex-direction:column;border-radius:22px 22px 0 0;overflow:hidden;box-shadow:0 30px 80px -20px rgba(0,0,0,.5)}
@media(min-width:760px){#kpOv .bx{border-radius:22px}}
#kpOv .hd{background:#0f4f45;color:#fff;padding:14px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px}
#kpOv .hd b{font-size:18px}#kpOv .hd small{display:block;opacity:.75;font-size:12px;font-weight:500}
#kpOv .x{border:0;background:rgba(255,255,255,.14);color:#fff;width:38px;height:38px;border-radius:12px;font-size:18px;cursor:pointer}
#kpOv .tb{display:flex;gap:6px;padding:10px 14px 0;background:#0f4f45}
#kpOv .tb button{flex:1;border:0;background:transparent;color:rgba(255,255,255,.75);font:inherit;font-weight:700;padding:10px 6px;border-radius:12px 12px 0 0;cursor:pointer}
#kpOv .tb button.on{background:var(--card,#fff);color:#0f4f45}
#kpOv .bd{overflow:auto;padding:16px;flex:1}
#kpOv .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
#kpOv .row label{font-weight:700;font-size:14px}
#kpOv input[type=date],#kpOv select{font:inherit;font-size:16px;padding:9px 12px;border:1px solid #cfd8d4;border-radius:12px;background:#fff;color:#13221e}
#kpOv .acts{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}
#kpOv .ac{border:1px solid #e1e7e4;border-radius:16px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fbfcfb}
#kpOv .ac.has{border-color:#c9a24a;background:#fffaf0}
#kpOv .ac b{display:block;font-size:14.5px}#kpOv .ac small{color:#6b7a75;font-size:12px}
#kpOv .st{display:flex;align-items:center;gap:4px;direction:ltr}
#kpOv .st button{width:38px;height:38px;border-radius:12px;border:1px solid #cfd8d4;background:#fff;font-size:20px;font-weight:800;color:#0f4f45;cursor:pointer}
#kpOv .st input{width:64px;height:38px;text-align:center;font:inherit;font-size:17px;font-weight:800;border:1px solid #cfd8d4;border-radius:12px;color:#13221e;background:#fff}
#kpOv textarea{width:100%;font:inherit;font-size:15px;border:1px solid #cfd8d4;border-radius:12px;padding:10px;margin-top:12px;min-height:60px;color:#13221e;background:#fff}
#kpOv .ft{padding:12px 16px;border-top:1px solid #e6ebe9;display:flex;gap:10px;align-items:center}
#kpOv .go{flex:1;height:50px;border:0;border-radius:14px;background:#0f4f45;color:#fff;font:inherit;font-weight:800;font-size:16px;cursor:pointer}
#kpOv .msg{font-size:13px;font-weight:700}
#kpOv .hero{display:grid;grid-template-columns:150px minmax(0,1fr);gap:16px;align-items:center;margin-bottom:14px}
@media(max-width:520px){#kpOv .hero{grid-template-columns:110px minmax(0,1fr)}}
#kpOv .ring{position:relative;aspect-ratio:1}#kpOv .ring svg{width:100%;height:100%;transform:rotate(-90deg)}
#kpOv .ring div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:28px;color:#0f4f45}
#kpOv .ring small{font-size:11px;color:#6b7a75;font-weight:700}
#kpOv .tl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#kpOv .tl div{background:#f3f6f5;border-radius:14px;padding:10px;text-align:center}#kpOv .tl b{display:block;font-size:22px;color:#13221e}#kpOv .tl small{font-size:11.5px;color:#6b7a75}
#kpOv h4{margin:18px 0 8px;font-size:15px}
#kpOv .br{display:grid;grid-template-columns:8.6em minmax(0,1fr) 6.6em;gap:8px;align-items:center;font-size:13.5px;margin-bottom:7px}
#kpOv .br .t{height:12px;background:#e8eeec;border-radius:6px;overflow:hidden;display:flex;direction:ltr;justify-content:flex-end}#kpOv .br .t i{display:block;height:100%;border-radius:6px;background:#0f4f45}
#kpOv .br .t i.ok{background:#1d9a5b}#kpOv .br span:last-child{direction:ltr;text-align:left;color:#6b7a75;white-space:nowrap}#kpOv .br span:last-child b{color:#13221e}
#kpOv .dy{display:flex;align-items:flex-end;gap:4px;height:130px;border-bottom:1px solid #dfe6e3;padding-top:14px;overflow-x:auto}
#kpOv .dy div{flex:1 0 16px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:10px;color:#6b7a75}
#kpOv .dy i{width:100%;max-width:26px;background:#c9a24a;border-radius:5px 5px 0 0;min-height:2px}
#kpOv .dy em{font-style:normal;font-weight:700;color:#13221e;font-size:10.5px}
#kpOv .tw{overflow-x:auto}#kpOv table{width:100%;border-collapse:collapse;font-size:13px}#kpOv th,#kpOv td{padding:7px 5px;border-bottom:1px solid #eef2f0;text-align:center;white-space:nowrap}#kpOv th{color:#6b7a75;font-weight:600;font-size:12px}#kpOv td.z{color:#b7c2be}
#kpOv .tm a{display:grid;grid-template-columns:minmax(0,1fr) 120px 60px;gap:10px;align-items:center;padding:12px;border:1px solid #e1e7e4;border-radius:14px;margin-bottom:8px;color:inherit;text-decoration:none;cursor:pointer}
#kpOv .tm a b{display:block}#kpOv .tm a small{color:#6b7a75;font-size:12px}
#kpOv .kpSh{display:block;margin:12px 0 4px;padding:11px;border-radius:12px;background:#eaf5f2;color:#0f5c52;font-weight:700;text-align:center;text-decoration:none}#kpOv .empty{padding:30px 10px;text-align:center;color:#6b7a75;line-height:1.8}
#kpOv .back{border:0;background:#efe9dc;border-radius:10px;padding:7px 12px;font:inherit;font-weight:700;cursor:pointer;margin-bottom:10px}
`;document.head.appendChild(css);
const months=()=>{const a=[],d=new Date(Date.now()+2*3600e3);for(let i=0;i<6;i++){const x=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()-i,1));a.push(x.toISOString().slice(0,7))}return a};
const cache={};
async function getMonth(m,email){const k=m+'|'+(email||'');if(cache[k])return cache[k];const r=await apiCall({action:'kpiMonth',token:SES.token,month:m,email:email||undefined});if(!r||!r.ok)throw new Error(r&&r.error||'x');cache[k]=r;return r}
function calc(rows,tg){const T={};let score=0;ACT.forEach(([k,lb])=>{const a=rows.reduce((s,r)=>s+(+r[k]||0),0),t=tg&&tg[k]?tg[k].week*4:0,w=tg&&tg[k]?tg[k].weight:0;const p=t?a/t:0;score+=Math.min(p,1)*w;T[k]={a,t,w,p,lb}});
 const days=rows.filter(r=>ACT.some(([k])=>+r[k]>0)).length,total=ACT.reduce((s,[k])=>s+T[k].a,0);return {T,score,days,total}}
function monthHTML(r,who){const c=calc(r.rows,r.targets),pct=Math.round(c.score*100),C=2*Math.PI*52;
 const top=ACT.filter(([k])=>c.T[k].t).sort((a,b)=>c.T[b[0]].p-c.T[a[0]].p)[0];
 let h=`<div class="hero"><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="#e8eeec" stroke-width="12"/><circle cx="60" cy="60" r="52" fill="none" stroke="${pct>=70?'#1d9a5b':pct>=40?'#c9a24a':'#0f4f45'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*Math.min(pct,100)/100} ${C}"/></svg><div>${pct}%<small>تقييم الشهر</small></div></div>
 <div><div style="font-weight:800;font-size:17px;margin-bottom:8px">${esc(who)} – ${mName(r.month)}</div><div class="tl"><div><b>${c.days}</b><small>يوم شغل</small></div><div><b>${nf(c.total)}</b><small>إجمالي الأنشطة</small></div><div><b style="font-size:13px;line-height:1.4;min-height:2.6em;display:flex;align-items:center;justify-content:center">${top&&c.T[top[0]].a?esc(top[1]):'—'}</b><small>أقوى نشاط</small></div></div></div></div>`;
 h+='<h4>كل نشاط قصاد هدف الشهر</h4>';
 ACT.filter(([k])=>c.T[k].t||c.T[k].a).sort((a,b)=>(c.T[b[0]].t?c.T[b[0]].p:-1)-(c.T[a[0]].t?c.T[a[0]].p:-1)).forEach(([k,lb])=>{const x=c.T[k];h+=`<div class="br"><span>${lb}</span><span class="t"><i class="${x.p>=1?'ok':''}" style="width:${Math.min(100,x.p*100)}%"></i></span><span><b>${nf(x.a)}</b>${x.t?' / '+nf(x.t):''}</span></div>`});
 h+='<p style="font-size:12px;color:#6b7a75;margin:6px 0 0">هدف الشهر = 4 أسابيع. التقييم = مجموع (النسبة × وزن النشاط)، وكل نشاط بيتحسب لحد 100% من هدفه.</p>';
 const rows=[...r.rows].sort((a,b)=>a.date<b.date?-1:1);
 if(rows.length){const mx=Math.max(1,...rows.map(x=>ACT.reduce((s,[k])=>s+(+x[k]||0),0)));
  h+='<h4>الشغل يوم بيوم</h4><div class="dy">'+rows.map(x=>{const t=ACT.reduce((s,[k])=>s+(+x[k]||0),0);return `<div><em>${t||''}</em><i style="height:${t/mx*100}%"></i>${+x.date.slice(8)}</div>`}).join('')+'</div>';
  h+='<h4>سجل الأيام</h4><div class="tw"><table><thead><tr><th>اليوم</th>'+ACT.map(([,lb])=>'<th>'+lb.split(' ')[0]+'</th>').join('')+'</tr></thead><tbody>'+rows.map(x=>'<tr><td>'+x.date.slice(8)+'/'+x.date.slice(5,7)+'</td>'+ACT.map(([k])=>'<td class="'+(+x[k]?'':'z')+'">'+nf(x[k])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const nts=rows.filter(x=>x.notes);if(nts.length)h+='<h4>ملاحظات</h4>'+nts.map(x=>'<div style="font-size:13.5px;margin-bottom:6px"><b>'+x.date.slice(8)+'/'+x.date.slice(5,7)+':</b> '+esc(x.notes)+'</div>').join('');
 }else h+='<div class="empty">لسه مفيش أيام متسجلة في الشهر ده.</div>';
 return h}
window.kpiOpen=function(tab){if(!sesOk()){alert('سجّل دخول الأول');return}
 const own=isOwner();const o=document.createElement('div');o.id='kpOv';
 o.innerHTML='<div class="bx"><div class="hd"><div><b>📊 تقرير الشغل</b><small>'+esc(SES.name||SES.email)+'</small></div><button class="x" type="button" aria-label="قفل">✕</button></div><div class="tb"><button data-t="day" class="on">📝 تسجيل يومي</button><button data-t="mon">📈 تقريري الشهري</button>'+(own?'<button data-t="team">👥 الفريق</button>':'')+'</div><div class="bd"></div><div class="ft"></div></div>';
 document.body.appendChild(o);const bd=o.querySelector('.bd'),ft=o.querySelector('.ft');
 const close=()=>o.remove();o.querySelector('.x').onclick=close;o.addEventListener('click',e=>{if(e.target===o)close()});
 const tabs=o.querySelectorAll('.tb button');tabs.forEach(b=>b.onclick=()=>show(b.dataset.t));
 const err=e=>'<div class="empty">⚠️ '+(String(e&&e.message)==='auth'?'سجّل دخول تاني':String(e&&e.message).includes('Unknown')||String(e&&e.message)==='x'?'السيرفر لسه مش متجهز لتقرير الشغل':'مش قادر أوصل للسيرفر – اتأكد من النت')+'</div>';
 async function day(){ft.hidden=false;let d=today();
  bd.innerHTML='<div class="row"><label for="kpD">اليوم</label><input type="date" id="kpD" max="'+today()+'" value="'+d+'"><span class="msg" id="kpS"></span></div><div class="acts">'+ACT.map(([k,lb,h])=>`<div class="ac" data-k="${k}"><div><b>${lb}</b><small>${h}</small></div><div class="st"><button type="button" data-d="-1" aria-label="ناقص">−</button><input inputmode="numeric" id="kp_${k}" value="0" aria-label="${lb}"><button type="button" data-d="1" aria-label="زائد">+</button></div></div>`).join('')+'</div><textarea id="kpN" placeholder="ملاحظات اليوم (اختياري): شركات اتكلمت معاها، زيارات، أي حاجة مهمة"></textarea>';
  ft.innerHTML='<button class="go" id="kpGo" type="button">💾 احفظ يومي</button>';
  const mark=()=>bd.querySelectorAll('.ac').forEach(a=>a.classList.toggle('has',+a.querySelector('input').value>0));
  bd.querySelectorAll('.st button').forEach(b=>b.onclick=()=>{const i=b.parentNode.querySelector('input');i.value=Math.max(0,(+i.value||0)+ +b.dataset.d);mark()});
  bd.querySelectorAll('.st input').forEach(i=>{i.oninput=()=>{i.value=i.value.replace(/[^\d]/g,'');mark()};i.onfocus=()=>i.select()});
  const load=async()=>{const dd=bd.querySelector('#kpD').value,s=bd.querySelector('#kpS');s.textContent='⏳';s.style.color='#6b7a75';
   try{const r=await getMonth(dd.slice(0,7));const x=r.rows.find(y=>y.date===dd);ACT.forEach(([k])=>bd.querySelector('#kp_'+k).value=x?(+x[k]||0):0);bd.querySelector('#kpN').value=x?x.notes||'':'';s.textContent=x?'✏️ اليوم ده متسجل – تقدر تعدله':'';mark()}catch(e){s.textContent='⚠️ السيرفر لسه مش متجهز';s.style.color='#9a5b00'}};
  bd.querySelector('#kpD').onchange=load;load();
  ft.querySelector('#kpGo').onclick=async()=>{const b=ft.querySelector('#kpGo'),dd=bd.querySelector('#kpD').value;if(!dd||dd>today()){alert('اختار يوم صح');return}
   const counts={};ACT.forEach(([k])=>counts[k]=+bd.querySelector('#kp_'+k).value||0);b.disabled=true;b.textContent='⏳ بيتحفظ…';
   try{const r=await apiCall({action:'kpiSave',token:SES.token,date:dd,counts,notes:bd.querySelector('#kpN').value.trim()});if(!r||!r.ok)throw new Error(r&&r.error||'x');
    Object.keys(cache).forEach(k=>{if(k.startsWith(dd.slice(0,7)))delete cache[k]});b.textContent='✅ اتحفظ';try{snd('ok')}catch(e){}setTimeout(()=>{b.disabled=false;b.textContent='💾 احفظ يومي'},1600);bd.querySelector('#kpS').textContent='✏️ اليوم ده متسجل – تقدر تعدله'}
   catch(e){b.disabled=false;b.textContent='💾 احفظ يومي';alert(String(e.message)==='auth'?'سجّل دخول تاني':'متحفظش – '+(String(e.message)==='future'?'مينفعش تسجل يوم لسه مجاش':'اتأكد من النت أو السيرفر'))}}}
 async function mon(email,name,back){ft.hidden=true;ft.innerHTML='';const ms=months();let m=ms[0];
  const draw=async()=>{const box=bd.querySelector('#kpM');box.innerHTML='<div class="empty">⏳ بنجهز التقرير…</div>';try{const r=await getMonth(m,email);box.innerHTML=monthHTML(r,name||SES.name||SES.email)+(/^https:\/\/docs\.google\.com\/spreadsheets\/d\/[-\w]+\/edit$/.test(r.sheetUrl||'')?'<a class="kpSh" href="'+r.sheetUrl+'" target="_blank" rel="noopener">📄 افتح شيت الإكسل بتاع الشهر</a>':'')}catch(e){box.innerHTML=err(e)}};
  bd.innerHTML=(back?'<button class="back" type="button">→ رجوع للفريق</button>':'')+'<div class="row"><label for="kpMs">الشهر</label><select id="kpMs">'+ms.map(x=>'<option value="'+x+'">'+mName(x)+'</option>').join('')+'</select></div><div id="kpM"></div>';
  if(back)bd.querySelector('.back').onclick=()=>team();bd.querySelector('#kpMs').onchange=e=>{m=e.target.value;draw()};draw()}
 async function team(){ft.hidden=true;const ms=months();let m=ms[0];
  bd.innerHTML='<div class="row"><label for="kpTs">الشهر</label><select id="kpTs">'+ms.map(x=>'<option value="'+x+'">'+mName(x)+'</option>').join('')+'</select></div><div class="tm" id="kpT"></div>';
  const draw=async()=>{const box=bd.querySelector('#kpT');box.innerHTML='<div class="empty">⏳ بنجيب أرقام الفريق…</div>';
   try{const r=await apiCall({action:'kpiTeam',token:SES.token,month:m});if(!r||!r.ok)throw new Error(r&&r.error||'x');
    const by={};r.rows.forEach(x=>{(by[x.email]=by[x.email]||{name:x.name,rows:[]}).rows.push(x)});
    const L=Object.entries(by).map(([em,v])=>({em,name:v.name||em,...calc(v.rows,r.targets)})).sort((a,b)=>b.score-a.score);
    box.innerHTML=L.length?L.map((x,i)=>`<a data-i="${i}"><div><b>${esc(x.name)}</b><small>${x.days} يوم شغل • ${nf(x.total)} نشاط</small></div><div class="br" style="grid-template-columns:minmax(0,1fr);margin:0"><span class="t"><i class="${x.score>=.7?'ok':''}" style="width:${Math.min(100,x.score*100)}%"></i></span></div><b style="text-align:left">${Math.round(x.score*100)}%</b></a>`).join(''):'<div class="empty">لسه محدش سجل أيام في '+mName(m)+'.</div>';
    box.querySelectorAll('a').forEach(a=>a.onclick=()=>{const x=L[+a.dataset.i];mon(x.em,x.name,true)})}catch(e){box.innerHTML=err(e)}};
  bd.querySelector('#kpTs').onchange=e=>{m=e.target.value;draw()};draw()}
 function show(t){tabs.forEach(b=>b.classList.toggle('on',b.dataset.t===t));if(t==='mon')mon();else if(t==='team')team();else day()}
 show(tab||'day')};
/* زرار على الكمبيوتر تحت جنب «طلب استرداد» */
function foot(){const l=document.getElementById('logoutBtn');if(!l)return;let b=document.getElementById('kpFoot');if(!b){b=document.createElement('button');b.type='button';b.id='kpFoot';b.className=l.className;b.textContent='📊 تقرير الشغل';b.onclick=()=>kpiOpen();l.insertAdjacentElement('beforebegin',b);l.insertAdjacentText('beforebegin',' ')}b.style.display=l.style.display==='none'?'none':'inline-block'}
setInterval(foot,1500);setTimeout(foot,900);
})();
