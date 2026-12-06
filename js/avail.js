/* ===== شيت الوحدات المتاحة ===== */
const IVS={open:false,b:null,sp:''};try{IVS.b=localStorage.getItem('pp-inv-b')||null}catch(e){}
const ivK=s=>s==='Available'?'av':s==='Hold'?'ho':s==='Sold'?'so':'ot',ivW={av:'متاح',ho:'هولد',so:'مباع',ot:'—'},ivI={av:'✓',ho:'H',so:'✕',ot:'·'};
const ivN=v=>(+v||0).toLocaleString('en-US',{maximumFractionDigits:2}),ivE=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ivFl=f=>(+f===0?'الأرضي':'الدور '+(+f));
const ivSpS=s=>{s=String(s||'');if(/studio/i.test(s))return 'ST';const m=s.match(/(\d+)\s*BED(?:\s*\+\s*(\d+))?/i);return m?(m[2]?m[1]+'+'+m[2]:m[1]+'BR'):s.slice(0,4)};
const ivSpO=s=>{s=String(s||'');if(/studio/i.test(s))return 0;const m=s.match(/(\d+)/g)||[9];return (+m[0])*10+(m[1]?+m[1]:0)};
const ivAll=b=>Object.values(TREE[b]||{}).flatMap(o=>Object.values(o));
function ivGroups(b){const T=TREE[b]||{},G={};Object.keys(T).forEach(f=>{const ms=Object.keys(T[f]).sort(natCmp),sig=ms.map(m=>{const u=T[f][m];return m+'/'+(+u.ua||0)+'/'+(+u.ga||0)+'/'+(+u.ra||0)}).join('|');(G[sig]=G[sig]||{ms,fs:[]}).fs.push(f)});
 return Object.values(G).map(g=>{g.fs.sort((x,y)=>(+x)-(+y));return g}).sort((a,c)=>(+a.fs[0])-(+c.fs[0]))}
function ivTitle(b,g){const fs=g.fs.map(Number).sort((x,y)=>x-y),us=g.fs.flatMap(f=>Object.values(TREE[b][f]));
 if(us.length&&us.every(u=>/pent/i.test(u.type)))return 'البنتهاوس والروف – '+(fs.length===1?'الدور '+fs[0]:'الأدوار '+fs.join('، '));
 if(fs.length===1)return fs[0]===0?'الدور الأرضي'+(us.some(u=>+u.ga>0)?' (بجناين)':''):'الدور '+fs[0];
 if(fs.every((x,i)=>!i||x===fs[i-1]+1))return 'الأدوار المتكررة من '+fs[0]+' لـ '+fs[fs.length-1];
 if(fs.every(x=>x%2))return 'الأدوار الفردية ('+fs.join('، ')+')';
 if(fs.every(x=>!(x%2)))return 'الأدوار الزوجية ('+fs.join('، ')+')';
 return 'الأدوار '+fs.join('، ')}
function ivStat(){const e=$('invLive');if(!e)return;let t;if(LIVE_BUSY)t='⏳ جاري التحديث من الشيت الأونلاين…';else{const bad=($('liveStat')||{}).className&&/\bbad\b/.test($('liveStat').className);const tm=LIVE_INFO?new Date(LIVE_INFO.t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}):'';t=bad?'⚠️ تعذّر التحديث دلوقتي – ده '+(LIVE_INFO?'آخر تحديث الساعة '+tm:'آخر بيانات محفوظة'):(LIVE_INFO?'✅ متحدّث من الشيت الأونلاين الساعة '+tm:'بيانات محفوظة')}
 e.innerHTML=t+(LIVE_BUSY?'':' · <a href="#" onclick="event.preventDefault();invLive(true)">تحديث الآن</a>')}
function invLive(force){try{if(force||!LIVE_INFO||Date.now()-LIVE_INFO.t>60000)liveSync(!!force)}catch(e){}ivStat();clearInterval(IVS.t);IVS.t=setInterval(()=>{if(!LIVE_BUSY){clearInterval(IVS.t);if(IVS.open)invRender()}},400)}
function invRender(){if(!$('invOv'))return;const bs=Object.keys(TREE).sort();ivStat();
 if(!bs.length){$('invBody').innerHTML='<div class="invFoot">مفيش بيانات وحدات</div>';return}
 if(!IVS.b||!TREE[IVS.b])IVS.b=($('selB').value&&TREE[$('selB').value])?$('selB').value:bs[0];
 $('invTabs').innerHTML=bs.map(b=>`<button type="button" class="invTab${b===IVS.b?' on':''}" onclick="invB('${b}')"><b>${b}</b><small>${ivAll(b).filter(u=>u.st==='Available').length} متاح</small></button>`).join('');
 const us=ivAll(IVS.b),cnt=k=>us.filter(u=>ivK(u.st)===k).length;
 $('invSum').innerHTML=`<span class="lg"><i class="st-av"></i>متاح <b>${cnt('av')}</b></span><span class="lg"><i class="st-ho"></i>هولد <b>${cnt('ho')}</b></span>${us.some(isBulk)?`<span class="lg">👮 منهم بالك الشرطة <b>${us.filter(isBulk).length}</b></span>`:''}${us.some(isContr)?`<span class="lg">👷 منهم مقاول <b>${us.filter(isContr).length}</b></span>`:''}<span class="lg"><i class="st-so"></i>مباع <b>${cnt('so')}</b></span><span class="lgT">من ${us.length} وحدة</span>`;
 const sps=[...new Set(us.map(u=>u.spec).filter(Boolean))].sort((a,c)=>ivSpO(a)-ivSpO(c));if(IVS.sp&&!sps.includes(IVS.sp))IVS.sp='';
 $('invChips').innerHTML=`<button type="button" class="invCh${IVS.sp?'':' on'}" onclick="invSp('')">كل الأنواع</button>`+sps.map(s=>`<button type="button" class="invCh${IVS.sp===s?' on':''}" data-s="${ivE(s)}" onclick="invSp(this.dataset.s)"><bdi dir="ltr">${ivE(s)}</bdi> <small>(${us.filter(u=>u.spec===s&&u.st==='Available').length} متاح)</small></button>`).join('');
 const cur=(($('code')||{}).value||'').trim().toUpperCase(),T=TREE[IVS.b];
 $('invBody').innerHTML=ivGroups(IVS.b).map(g=>{const ref=T[g.fs[0]],gu=g.fs.flatMap(f=>Object.values(T[f])),hasG=gu.some(u=>+u.ga>0),hasR=gu.some(u=>+u.ra>0),av=gu.filter(u=>u.st==='Available').length,
  row=(lbl,fn,cls)=>`<tr class="ar${cls?' '+cls:''}"><th class="fh">${lbl}</th>${g.ms.map(m=>`<td>${fn(ref[m])}</td>`).join('')}</tr>`;
  return `<section class="invSec"><h4>${ivTitle(IVS.b,g)}<span>${av} متاح من ${gu.length}</span></h4><div class="invSc"><table class="invT" style="--n:${g.ms.length}"><colgroup><col class="fc">${g.ms.map(()=>'<col>').join('')}</colgroup><thead>`
  +`<tr><th class="fh">النموذج</th>${g.ms.map(m=>`<th class="mh">${ivE(m)}</th>`).join('')}</tr>`
  +row('النوع',u=>ivSpS(u.spec),'ivsp')+row('المساحة',u=>ivN(u.ua))+(hasG?row('الجنينة',u=>+u.ga>0?ivN(u.ga):'–'):'')+(hasR?row('الروف',u=>+u.ra>0?ivN(u.ra):'–'):'')
  +`</thead><tbody>`+g.fs.map(f=>`<tr><th class="fh">${ivFl(f)}</th>`+g.ms.map(m=>{const u=T[f]&&T[f][m];if(!u)return '<td></td>';const k=ivK(u.st),dim=IVS.sp&&u.spec!==IVS.sp;
   const bk=isBulk(u),cn=isContr(u);return `<td class="c ${k}${bk?' bk':''}${cn?' cn':''}${dim?' dim':''}${u.code===cur?' cur':''}" title="${u.code} · ${ivW[k]}${bk?' – بالك الشرطة':''}${cn?' – مقاول (ممنوع بيمنت)':''}" onclick="invDet('${u.code}')"><b class="w">${ivW[k]}${bk?' 👮':''}${cn?' 👷':''}</b><i class="ic">${bk?'👮':cn?'👷':ivI[k]}</i>${bk?'<small class="pr">بالك الشرطة</small>':cn?'<small class="pr">مقاول – ممنوع</small>':(k!=='so'&&!u.bad&&u.price>0?`<small class="pr">${ivN(u.price)}</small>`:'')}</td>`}).join('')+'</tr>').join('')
  +`</tbody></table></div></section>`}).join('')+'<div class="invFoot">دوس على أي وحدة تشوف تفاصيلها وتعمل لها بيمنت</div>';
 requestAnimationFrame(()=>{try{document.querySelectorAll('#invBody .invSc').forEach(s=>{if(s.scrollWidth>s.clientWidth+4)s.insertAdjacentHTML('beforebegin','<div class="invMore">↔️ اسحب الجدول يمين وشمال تشوف باقي النماذج</div>')})}catch(e){}})}
function invOpen(){IVS.open=true;
 const o=$('invOv');o.hidden=false;document.documentElement.classList.add('invLock');invRender();invLive(false);
 setTimeout(()=>{try{const t=o.querySelector('.invTab.on');if(t)t.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}},60)}
function invClose(){IVS.open=false;clearInterval(IVS.t);$('invOv').hidden=true;$('invDet').hidden=true;document.documentElement.classList.remove('invLock')}
function invB(b){IVS.b=b;IVS.sp='';try{localStorage.setItem('pp-inv-b',b)}catch(e){}invRender()}
function invSp(s){IVS.sp=IVS.sp===s?'':s;invRender()}
function invDet(code){const u=BY[code];if(!u)return;const k=ivK(u.st),q=code.split('-'),r=(a,b)=>`<div><span>${a}</span><b>${b}</b></div>`;
 const bk=isBulk(u),cn=isContr(u);$('invDet').innerHTML=`<div class="invDI" role="dialog" aria-label="تفاصيل الوحدة"><div class="dh"><span class="cd" dir="ltr">${ivE(code)}</span><span class="stb st-${k}">${ivW[k]}${bk?' 👮':''}${cn?' 👷':''}</span><button type="button" class="invX" onclick="invDetX()" aria-label="إغلاق">✕</button></div><div class="dg">`
 +r('العمارة',q[0]+'-'+q[1])+r('الدور',ivFl(q[2]))+r('النموذج',ivE(q[3]))+r('النوع','<bdi dir="ltr">'+ivE(u.spec)+'</bdi>')
 +r('المساحة',ivN(u.ua)+' م²')+(+u.ga>0?r('الجنينة',ivN(u.ga)+' م²'):'')+(+u.ra>0?r('الروف',ivN(u.ra)+' م²'):'')
 +r('سعر المتر',ivN(u.pm))+(+u.ga>0?r('متر الجنينة',ivN(u.gp)):'')+(+u.ra>0?r('متر الروف',ivN(u.rp)):'')+'</div>'
 +(u.bad?'<div class="dn err">بيانات الوحدة دي ناقصة في الشيت – راجع الإدارة</div>':`<div class="dt"><span>السعر الإجمالي</span><b>${fmt(u.price)}</b></div>`)
 +(k==='ho'?(cn?'<div class="dn err">👷 الوحدة دي هولد خاص بالمقاول – ممنوع يتعمل لها بيمنت.</div>':bk?'<div class="dn">👮 الوحدة دي هولد لبالك ديل الشرطة – لو كملت هيطلب منك تأكيد إن البيمنت على مسؤوليتك.</div>':'<div class="dn">⚠️ الوحدة هولد (محجوزة) – لو كملت هيطلب منك تأكيد إن البيمنت على مسؤوليتك.</div>'):'')+(k==='so'?'<div class="dn err">الوحدة دي مباعة.</div>':'')
 +`<div class="db">${!u.bad&&(isOwner()||(k!=='so'&&!cn))?`<button type="button" class="go" onclick="invUse('${code}')">📝 اعمل بيمنت للوحدة دي</button>`:''}${!u.bad&&k!=='so'?`<button type="button" onclick="cmAdd('${code}')">⚖️ قارنها بوحدات تانية</button>`:''}<button type="button" onclick="invDetX()">رجوع للشيت</button></div></div>`;
 $('invDet').hidden=false}
function invDetX(){$('invDet').hidden=true}
function invUse(code){invClose();try{sugPick(code)}catch(e){$('code').value=code;syncSel();render()}}
(function(){const o=document.createElement('div');o.id='invOv';o.className='invOv noprint';o.hidden=true;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','شيت الوحدات المتاحة');
 o.innerHTML='<div class="invBox" id="invBox"><div class="invHd"><h3>🏢 شيت الوحدات المتاحة</h3><button type="button" class="invAvB" onclick="avOpen()">📣 صورة المتاح للبروكرز</button><button type="button" class="invX" onclick="invClose()" aria-label="إغلاق">✕</button></div><div class="invLive" id="invLive"></div><div class="invTabs" id="invTabs"></div><div class="invSum" id="invSum"></div><div class="invChips" id="invChips"></div><div id="invBody"></div></div>';
 o.addEventListener('click',e=>{if(e.target===o)invClose()});document.body.appendChild(o);
 const d=document.createElement('div');d.id='invDet';d.className='invDet noprint';d.hidden=true;d.addEventListener('click',e=>{if(e.target===d)invDetX()});document.body.appendChild(d);
 document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!IVS.open)return;if(!$('invDet').hidden)invDetX();else invClose()});
 try{if(typeof I18N!=='undefined')Object.entries({"اختيار الوحدة":"Select the unit","شيت الوحدات المتاحة":"Available units sheet","متاح":"Available","هولد":"Hold","مباع":"Sold","متاحة":"Available","الكود":"Code","كل الأنواع":"All types","النوع":"Type","الأرضي":"Ground","البنتهاوس والروف":"Penthouse & roof","الأدوار المتكررة من":"Typical floors from","لـ":"to","الأدوار الفردية":"Odd floors","الأدوار الزوجية":"Even floors","الأدوار":"Floors","الدور الأرضي":"Ground floor","بجناين":"with gardens","متاح من":"available of","من":"of","وحدة":"units","دوس على أي وحدة تشوف تفاصيلها وتعمل لها بيمنت":"Tap any unit to see its details and make a payment plan","اعمل بيمنت للوحدة دي":"Make a payment plan for this unit","رجوع للشيت":"Back to the sheet","السعر الإجمالي":"Total price","متر الجنينة":"Garden m price","متر الروف":"Roof m price","الجنينة":"Garden","الروف":"Roof","العمارة":"Building","الوحدة دي مباعة.":"This unit is sold.","متحدّث من الشيت الأونلاين الساعة":"Updated from the online sheet at","جاري التحديث من الشيت الأونلاين…":"Updating from the online sheet…","تحديث الآن":"Refresh now","تفاصيل الوحدة":"Unit details","بالك الشرطة":"Police bulk","مقاول":"Contractor","منهم مقاول":"of them contractor","ممنوع":"not allowed","مقاول – ممنوع":"Contractor – not allowed","هولد خاص بالمقاول":"Special hold for the contractor","ممنوع عمل بيمنت":"no payment plans allowed","الوحدة دي محجوزة للمقاول":"This unit is reserved for the contractor","ممنوع تتعمل لها بيمنت":"No payment plan is allowed for it","منهم بالك الشرطة":"of them police bulk","هولد لبالك ديل الشرطة":"On hold for the police bulk deal","لبالك ديل الشرطة":"for the police bulk deal","إغلاق":"Close","المقدم ياخد خصم بنفس نسبته على المتبقي":"Down payment gets the same % discount on the remaining","دفعة المقدم (جنيه) – من غير خصم على المتبقي":"Down payment (EGP) – no discount on the remaining","تعذّر التحديث دلوقتي":"Could not update right now","ده آخر بيانات محفوظة":"showing the last saved data","ده آخر تحديث الساعة":"last updated at","بيانات محفوظة":"Saved data","اسحب الجدول يمين وشمال تشوف باقي النماذج":"Swipe the table sideways to see the other models","اختار العمارة ثم الدور ثم النموذج":"Choose the building, then the floor, then the model","أو دوس":"or tap","وشوف العمارة كلها واختار منها على طول":"to see the whole building and pick directly"}).forEach(([k,v])=>{if(I18N[k]===undefined)I18N[k]=v})}catch(e){}
})();
{const _ls=liveSync;liveSync=async function(m){const r=await _ls(m);try{if(IVS.open)invRender()}catch(e){}return r}}
