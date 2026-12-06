/* ===== PMB:wiz – البيمنت في 3 خطوات على الموبايل: ① الوحدة ② النظام ③ ابعت =====
   كل الخيارات المتقدمة بتتلم تحت «خيارات متقدمة» – نفس العناصر ونفس الـ ids، بس مترتبة.
   شغال على الموبايل بس (body.hasTabs وعرض ≤ 760). */
(function(){
const $=id=>document.getElementById(id);
const mob=()=>document.body.classList.contains('hasTabs')&&innerWidth<=760;
const css=document.createElement('style');css.textContent=`
#wzBar{display:none}
@media (max-width:760px){
body.wz #wzBar{display:flex;position:sticky;top:calc(env(safe-area-inset-top,0px) + 6px);z-index:55;gap:6px;margin:0 0 10px;padding:6px;border-radius:16px;background:color-mix(in srgb,var(--card,#fff) 88%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid var(--line,#e5dccb);box-shadow:0 10px 24px -18px rgba(0,0,0,.55);direction:rtl;font-family:Cairo,Tahoma,sans-serif}
body.wz #wzBar button{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:11px;padding:8px 4px;background:transparent;color:var(--ink,#14302b);font:700 12.5px Cairo,sans-serif;opacity:.6;cursor:pointer;min-width:0;white-space:nowrap}
body.wz #wzBar button i{font-style:normal;width:21px;height:21px;border-radius:50%;display:grid;place-items:center;font-size:11.5px;font-weight:800;background:rgba(15,92,82,.12);color:#0f5c52;flex:0 0 auto}
body.wz #wzBar button.cur{opacity:1;background:rgba(15,92,82,.1)}body.wz #wzBar button.cur i{background:#0f5c52;color:#fff}
body.wz #wzBar button.ok{opacity:1}body.wz #wzBar button.ok i{background:#25a35a;color:#fff}
body.wz #wzBar b.ln{flex:0 0 10px;align-self:center;height:2px;background:var(--line,#e5dccb);border-radius:2px}
body.wz .wzN{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#0f5c52;color:#fff;font:800 14px Cairo,sans-serif;margin-inline-end:8px;flex:0 0 auto}
body.wz .wzAdv{margin-top:12px;border:1px dashed var(--line,#d9cdb3);border-radius:14px;padding:0 12px;background:rgba(15,92,82,.03)}
body.wz .wzAdv>summary{list-style:none;cursor:pointer;padding:12px 0;font-weight:800;font-size:13.5px;color:var(--ink,#14302b);display:flex;align-items:center;gap:8px}
body.wz .wzAdv>summary::-webkit-details-marker{display:none}
body.wz .wzAdv>summary::after{content:"▾";margin-inline-start:auto;color:var(--gold,#b8964e);transition:transform .2s}
body.wz .wzAdv[open]>summary::after{transform:rotate(180deg)}
body.wz .wzAdv>summary small{font-weight:600;font-size:11.5px;opacity:.7}
body.wz .wzAdv>summary .dot{display:none;background:#c0392b;color:#fff;border-radius:99px;font-size:10.5px;padding:1px 7px}body.wz .wzAdv.mod>summary .dot{display:inline-block}
body.wz .wzAdv[open]{padding-bottom:12px}
body.wz .wzGrid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}
body.wz .wzGrid label{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
body.wz .wzGrid input{min-width:0;width:100%;box-sizing:border-box}
body.wz .wzAdv .muPay{grid-template-columns:1fr!important}
body.wz #dpBox{margin-top:12px;padding:12px;border-radius:14px;border:1px solid rgba(217,189,128,.7);background:var(--card,#fff)}
body.wz #dpBox label#dpLbl{font-weight:800}
body.wz .wzSend{margin:0 0 14px;padding:14px;border-radius:18px;background:linear-gradient(135deg,rgba(15,92,82,.08),rgba(233,207,142,.18));border:1px solid rgba(217,189,128,.6)}
body.wz .wzSend h3{margin:0 0 10px;font-size:16px;display:flex;align-items:center;color:var(--ink,#14302b)}
body.wz .wzSend .wzNm label{font-size:12px}
body.wz .wzSend .wzNm input{width:100%;box-sizing:border-box}
body.wz .wzSend .wzB{display:grid;grid-template-columns:1.4fr 1fr;gap:8px;margin-top:10px}
body.wz .wzSend .wzB button{border:0;border-radius:13px;min-height:48px;font:800 14px Cairo,sans-serif;cursor:pointer;color:#fff;background:#0f5c52}
body.wz .wzSend .wzB button.wa{background:#25a35a;box-shadow:0 10px 20px -12px rgba(37,163,90,.9)}
body.wz .wzSend .hint{font-size:11.5px;margin-top:8px}
}
@media print{#wzBar,.wzSend{display:none!important}}
`;document.head.appendChild(css);

let built=false;
function build(){if(built||!mob())return;const inp=$('resPick')&&$('resPick').closest('section'),cards=$('cards'),plan=$('plan'),grid=$('name')&&$('name').closest('.grid');
 if(!inp||!cards||!plan||!grid)return;built=true;document.body.classList.add('wz');
 /* شريط الخطوات */
 const bar=document.createElement('div');bar.id='wzBar';bar.setAttribute('data-noi18n','');
 bar.innerHTML='<button type="button" data-s="1"><i>1</i>الوحدة</button><b class="ln"></b><button type="button" data-s="2"><i>2</i>النظام</button><b class="ln"></b><button type="button" data-s="3"><i>3</i>ابعت</button>';
 inp.parentElement.insertBefore(bar,inp);
 bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;go(+b.dataset.s)};
 /* عناوين الخطوات */
 const h1=inp.querySelector('h2');if(h1){h1.dataset.wzOld=h1.innerHTML;h1.innerHTML='<span class="wzN">1</span>اختار الوحدة'}
 const cs=cards.closest('section'),h2=cs&&cs.querySelector('h2');if(h2)h2.innerHTML='<span class="wzN">2</span>اختار نظام السداد';
 /* خيارات متقدمة للإدخال */
 const adv=document.createElement('details');adv.className='wzAdv';adv.id='wzAdv1';
 adv.innerHTML='<summary>⚙️ خيارات متقدمة <span class="dot">متعدّلة</span><small>التاريخ • الخصم • بيمنت العقد والاسبشيل</small></summary>';
 const chips=$('chips');chips.parentElement.insertBefore(adv,chips.nextSibling);
 const nmDiv=$('name').parentElement;grid.classList.add('wzGrid');
 const dpBox=$('dpBox');
 [grid,$('discHint'),$('ovBox')].forEach(x=>x&&adv.appendChild(x));
 const pay=document.querySelector('.muPay');if(pay)adv.appendChild(pay);else[$('ctBtn'),$('spBtn')].forEach(b=>b&&adv.appendChild(b.parentElement));
 /* المقدم جنب الأنظمة (بيظهر لوحده للأنظمة اللي مقدمها يدوي) */
 if(dpBox)cards.parentElement.insertBefore(dpBox,cards.nextSibling);
 /* تعديلات النظام */
 const adv2=document.createElement('details');adv2.className='wzAdv';adv2.id='wzAdv2';
 adv2.innerHTML='<summary>⚙️ تعديلات على النظام <span class="dot">متعدّلة</span><small>كوارترات زيادة • تأجيل الـ5% • شيل أول كوارتر</small></summary>';
 const nx=$('nxBox');if(nx){nx.parentElement.insertBefore(adv2,nx);[nx,$('nxNote'),$('m5W'),$('sk1W')].forEach(x=>x&&adv2.appendChild(x))}
 /* ③ ابعت */
 const snd=document.createElement('div');snd.className='wzSend noprint';snd.id='wzSend';snd.setAttribute('data-noi18n','');
 snd.innerHTML='<h3><span class="wzN">3</span>ابعت للعميل</h3><div class="wzNm"></div><div class="wzB"><button type="button" class="wa" id="wzWa">💬 ابعت البيمنت واتساب</button><button type="button" id="wzPdf">⬇ PDF</button></div><div class="hint">العميل بيفتح لينك فيه البيمنت والوحدة، وبيوصلك إشعار لما يفتحه.</div>';
 snd.querySelector('.wzNm').appendChild(nmDiv);plan.insertBefore(snd,plan.firstChild);
 snd.querySelector('#wzWa').onclick=()=>{try{window.clientLink()}catch(e){}};
 snd.querySelector('#wzPdf').onclick=()=>{const b=[...document.querySelectorAll('#planBody .bar .btn')].find(x=>/تحميل PDF/.test(x.textContent));if(b)b.click()};
 setInterval(upd,700);upd()}
function stepOK(){let u=null;try{u=unitInfo()}catch(e){}return[!!u,!!(u&&typeof sel!=='undefined'&&sel),SENT]}
let SENT=false;
function upd(){if(!built)return;const ok=stepOK(),cur=ok[0]?ok[1]?3:2:1;
 document.querySelectorAll('#wzBar button').forEach(b=>{const s=+b.dataset.s;b.classList.toggle('ok',!!ok[s-1]&&s!==cur);b.classList.toggle('cur',s===cur)});
 const s=$('wzSend');if(s)s.style.display=ok[1]?'':'none';
 try{const a1=$('wzAdv1'),a2=$('wzAdv2');
  a1&&a1.classList.toggle('mod',(+($('disc')||{}).value>0)||!!(($('netT')||{}).value)||!!(CT&&CT.on)||!!(SP&&SP.ok&&SP.on));
  a2&&a2.classList.toggle('mod',(typeof NX!=='undefined'&&!!NX)||(typeof SKIP1!=='undefined'&&SKIP1)||(($('m5Sel')||{}).value||'0')!=='0');
  /* لو المستخدم فعّل الاسبشيل أو العقد من المساعد، نفتح الخيارات علشان يشوفها */
  if(a1&&!a1.dataset.seen&&(SP&&SP.ok&&SP.on)){a1.open=true;a1.dataset.seen=1}}catch(e){}}
function go(n){const t=n===1?$('resPick').closest('section'):n===2?$('cards').closest('section'):$('plan');if(!t)return;
 const y=t.getBoundingClientRect().top+scrollY-64;scrollTo({top:Math.max(0,y),behavior:'smooth'})}
window.wzSent=()=>{SENT=true;upd()};
/* لما يبعت لينك أو يطبع نعلّم الخطوة 3 */
function hook(){if(typeof window.sendLog!=='function'||window.sendLog.__wz)return;const o=window.sendLog;const w=function(x){try{const ev=x&&x.event;if(/print|link|share|pdf|whatsapp/i.test(String(ev||'')))SENT=true}catch(e){}return o.apply(this,arguments)};Object.keys(o).forEach(k=>w[k]=o[k]);w.__wz=true;window.sendLog=w}
function init(){build();hook();if(!built){const t=setInterval(()=>{build();if(built)clearInterval(t)},1000)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
