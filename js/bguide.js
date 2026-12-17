/* ===== 🔎 دليل الوحدات المتاحة للبروكر =====
   البروكر يختار النوع اللي العميل بيسأل عليه → يظهر مثال لكل مساحة متاحة (من غير أكواد ولا عدد)
   + أقل وأعلى سعر متر (الفرق حسب التميز: الدور والفيو والواجهة) – لايف من شيت المتاح */
(function(){
const LIVE_ID='1ggym9zId0hcWslyb3kFkxzSmQeQIyVyTn6dL7ggacZM',LIVE_GID='870853918',CK='pp-bgd-cache';
const T=[['st','استوديو'],['1','غرفة'],['2','غرفتين'],['3','3 غرف'],['stg','استوديو بجاردن'],['1g','غرفة بجاردن'],['2g','غرفتين بجاردن'],['3g','3 غرف بجاردن'],['ph','بنتهاوس']];
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=v=>(+v||0).toLocaleString('en-US',{maximumFractionDigits:1});
const M=v=>Math.round(+v||0).toLocaleString('en-US');
const lnum=v=>{if(typeof v==='number')return v;if(v==null)return 0;let t=String(v).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٫/g,'.').split('ج')[0];t=t.replace(/[^0-9.]/g,'');const n=parseFloat(t);return isNaN(n)?0:n};
const typ=u=>{const s=String(u.spec||'');if((+u.ra||0)>0)return 'ph';const g=(+u.ga||0)>0?'g':'';if(/studio/i.test(s))return 'st'+g;const m=s.match(/(\d+)\s*BED/i);return m?m[1]+g:''};
const flr=u=>+String(u.code).split('-')[2]||0;
const flT=f=>f===0?'الأرضي':'الدور '+f;
let U=[],cur='2',live=0,ONLY=null;
function jsonp(){return new Promise((res,rej)=>{const cb='bgdL'+Date.now()+Math.floor(Math.random()*1e4);let done=false;const sc=document.createElement('script');const fin=()=>{done=true;try{delete window[cb]}catch(e){window[cb]=undefined}sc.remove()};window[cb]=d=>{if(done)return;fin();res(d)};sc.onerror=()=>{if(done)return;fin();rej(new Error('net'))};setTimeout(()=>{if(!done){fin();rej(new Error('timeout'))}},9000);sc.src='https://docs.google.com/spreadsheets/d/'+LIVE_ID+'/gviz/tq?gid='+LIVE_GID+'&tqx=out:json;responseHandler:'+cb+'&_='+Date.now();document.head.appendChild(sc)})}
function parse(d){const out=[];((d.table&&d.table.rows)||[]).forEach(r=>{const c=r.c||[],g=i=>c[i]?((c[i].v!==null&&c[i].v!==undefined)?c[i].v:c[i].f):null,code=String(g(1)||'').trim().toUpperCase();
 if(!/^[A-Z]-\d{2}-\d{2}-[A-Z0-9]+$/.test(code))return;if(String(g(3)||'').trim().toLowerCase()!=='available')return;
 const ua=lnum(g(11)),pm=lnum(g(12)),ga=lnum(g(13)),gp=lnum(g(14)),ra=lnum(g(15)),rp=lnum(g(16));if(!(ua>0&&pm>0))return;
 out.push({code,type:String(g(5)||'').trim(),spec:String(g(6)||'').trim(),ua,pm,ga,ra,price:ua*pm+ga*gp+ra*rp})});return out}
function css(){if(document.getElementById('bgdCss'))return;const s=document.createElement('style');s.id='bgdCss';s.textContent=`
.bgd{background:var(--cr,#f7f2e7);color:var(--ink,#14302b);border-radius:22px;padding:16px;margin-top:14px}
.bgd h3{margin:0 0 4px;font-size:18px;font-weight:900;color:var(--em,#0f5c52)}.bgd>p{margin:0 0 12px;font-size:13px;color:var(--mut,#6b7a75);font-weight:600;line-height:1.6}
.bgdT{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px;margin-bottom:12px}.bgdT::-webkit-scrollbar{display:none}
.bgdT button{flex:0 0 auto;border:1.5px solid #d9cfb7;background:#fff;color:var(--ink,#14302b);border-radius:99px;padding:8px 16px;font:800 14px Cairo,sans-serif;cursor:pointer}
.bgdT button.on{background:var(--em,#0f5c52);border-color:var(--em,#0f5c52);color:#fff}.bgdT button[disabled]{opacity:.35;cursor:default}
.bgdS{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.bgdS div{background:linear-gradient(135deg,#0f5c52,#0b4a42);color:#fff;border-radius:16px;padding:12px 14px}.bgdS span{display:block;font-size:12px;color:#c9e3d8;font-weight:700}.bgdS b{display:block;font-size:15px;font-weight:900;margin-top:2px}.bgdS small{font-size:11.5px;color:#e9cf8e;font-weight:700}
.bgdL{display:grid;gap:8px}@media(min-width:700px){.bgdL{grid-template-columns:1fr 1fr}}
.bgdC{background:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 1px 0 #e7dfcc;display:grid;grid-template-columns:auto 1fr;gap:4px 12px;align-items:center}
.bgdC .ar{grid-row:span 3;width:62px;height:62px;border-radius:14px;background:#eef6f3;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--em,#0f5c52)}.bgdC .ar b{font-size:20px;font-weight:900;line-height:1}.bgdC .ar small{font-size:11px;font-weight:800}
.bgdC .t{font-size:14.5px;font-weight:900;display:flex;gap:6px;align-items:center;flex-wrap:wrap}.bgdC .t i{font-style:normal;font-size:11px;font-weight:800;padding:2px 8px;border-radius:99px;background:#e6f4e4;color:#2f7a3d}.bgdC .t i.rf{background:#fdf1d8;color:#8a6414}
.bgdC .f{font-size:12.5px;color:var(--mut,#6b7a75);font-weight:700}
.bgdC .p{font-size:12.5px;line-height:1.7;font-weight:800;color:var(--ink,#14302b)}.bgdC .p em{font-style:normal;color:var(--em,#0f5c52)}
.bgd .nt{margin:12px 0 0;font-size:12px;color:var(--mut,#6b7a75);font-weight:600;line-height:1.7}
.bgd .ld{text-align:center;padding:26px 8px;color:var(--mut,#6b7a75);font-weight:700}`;document.head.appendChild(s)}
const bd=x=>'<bdi>'+x+'</bdi>',rng=(a,b,f)=>a===b?bd(f(a)):'من '+bd(f(a))+' لـ '+bd(f(b));
function draw(el){const L=U.filter(u=>typ(u)===cur);
 let h=ONLY?'':'<h3>🔎 العميل بيسأل على إيه؟</h3><p>اختار النوع – وهيظهرلك مثال لكل مساحة متاحة دلوقتي، وأقل وأعلى سعر متر.</p>';
 h+=(ONLY&&ONLY.length<2)?'':'<div class="bgdT">'+T.filter(t=>!ONLY||ONLY.includes(t[0])).map(t=>{const n=U.some(u=>typ(u)===t[0]);return '<button type="button" data-t="'+t[0]+'"'+(t[0]===cur?' class="on"':'')+(n?'':' disabled')+'>'+t[1]+'</button>'}).join('')+'</div>';
 if(!L.length){h+='<div class="ld">'+(U.length?'مفيش متاح من النوع ده دلوقتي – اسأل فريق المبيعات':'⏳ بنجيب المتاح…')+'</div>';el.innerHTML=h;bind(el);return}
 const pm=L.map(u=>u.pm),pr=L.map(u=>u.price),a=L.map(u=>u.ua);
 h+='<div class="bgdS"><div><span>سعر المتر</span><b>'+rng(Math.min(...pm),Math.max(...pm),M)+'</b><small>أقل ← أعلى حسب التميز</small></div><div><span>المساحات المتاحة</span><b>'+rng(Math.min(...a),Math.max(...a),N)+' م²</b><small>'+new Set(L.map(u=>u.ua+'|'+(u.ga>0?'g':u.ra>0?'r':''))).size+' مساحات مختلفة</small></div></div>';
 const G={};L.forEach(u=>{const k=u.ua+'|'+(u.ga>0?'g':u.ra>0?'r':'');(G[k]=G[k]||[]).push(u)});
 h+='<div class="bgdL">'+Object.keys(G).sort((x,y)=>{const a=G[x][0],b=G[y][0];return a.ua-b.ua||(a.ga>0)-(b.ga>0)}).map(k=>{const g=G[k],u=g[0],pms=g.map(x=>x.pm),fl=g.map(flr),ps=g.map(x=>x.price),gas=g.map(x=>x.ga).filter(x=>x>0),ras=g.map(x=>x.ra).filter(x=>x>0);
  const fmin=Math.min(...fl),fmax=Math.max(...fl);
  return '<div class="bgdC"><div class="ar"><b>'+N(u.ua)+'</b><small>م²</small></div><div class="t">'+E(T.find(t=>t[0]===cur)[1])+(gas.length?'<i>+ جاردن '+rng(Math.min(...gas),Math.max(...gas),N)+' م²</i>':'')+(ras.length?'<i class="rf">+ روف '+rng(Math.min(...ras),Math.max(...ras),N)+' م²</i>':'')+'</div>'+
   '<div class="f">📍 '+(fmin===fmax?flT(fmin):'من '+flT(fmin)+' لـ '+flT(fmax))+' • 🟢 متاح</div>'+
   '<div class="p">💰 سعر المتر: <em>'+rng(Math.min(...pms),Math.max(...pms),M)+'</em> ج<br>🏷️ إجمالي الوحدة: <em>'+rng(Math.min(...ps),Math.max(...ps),M)+'</em> ج</div></div>'}).join('')+'</div>';
 h+='<p class="nt">💡 سعر المتر بيختلف حسب تميز الوحدة: الدور، الفيو، والواجهة. الأسعار كاش قبل أي خصم، والمتاح بيتغير كل يوم – '+(live?'🟢 الأرقام لايف من شيت المتاح.':'آخر تحديث متسجل.')+' لتأكيد وحدة بعينها كلّم فريق المبيعات.</p>';
 el.innerHTML=h;bind(el)}
function bind(el){el.querySelectorAll('.bgdT button').forEach(b=>b.onclick=()=>{if(b.disabled)return;cur=b.dataset.t;draw(el)})}
window.BGD={mount:async function(el,opt){if(!el)return;opt=opt||{};if(Array.isArray(opt.only)&&opt.only.length){ONLY=opt.only.filter(k=>T.some(t=>t[0]===k));if(ONLY.length)cur=ONLY[0];else ONLY=null}css();el.classList.add('bgd');
 try{const c=JSON.parse(localStorage.getItem(CK)||'null');if(c&&Array.isArray(c.u))U=c.u}catch(e){}
 draw(el);
 try{const d=await jsonp();const u=parse(d);if(u.length){U=u;live=1;try{localStorage.setItem(CK,JSON.stringify({t:Date.now(),u:U}))}catch(e){}}}catch(e){}
 if(!U.some(u=>typ(u)===cur)){const f=T.filter(t=>!ONLY||ONLY.includes(t[0])).find(t=>U.some(u=>typ(u)===t[0]));if(f)cur=f[0]}
 draw(el)}};
})();
