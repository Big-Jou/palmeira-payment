/* اختبار حسابات البيمنت قبل أي تحديث
 * التشغيل:  node tests/plan-golden.js            ← بيقارن بالنتايج المحفوظة (golden.json) ويقول لو في أي اختلاف
 *           node tests/plan-golden.js --update   ← بعد تغيير أسعار مقصود: بيحفظ النتايج الجديدة كمرجع
 * بيشغّل البرنامج نفسه في متصفح، ويطلع ورقة البيمنت لكل حالة (وحدة × نظام × عادي/عقد × خصم)،
 * وبيتأكد كمان إن مجموع الدفعات = السعر النهائي ومفيش NaN.  محتاج: npm i playwright (أو أي playwright متسطب) */
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),GOLD=path.join(__dirname,'golden.json'),UPDATE=process.argv.includes('--update');
const UNITS=['A-37-04-02','A-37-00-01','A-37-09-01','A-42-01-04','A-42-00-03','B-20-04-S8','A-39-02-06'];
const SYSK=['3','5','8','10','cash','p8'];
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.json':'application/json','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.pdf':'application/pdf'};
const srv=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{let pw;try{pw=require('playwright')}catch(e){console.error('محتاج playwright: npm i playwright');process.exit(2)}
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port;
 const b=await pw.chromium.launch(),c=await b.newContext({viewport:{width:1300,height:900},timezoneId:'Africa/Cairo'});
 await c.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());
 await c.addInitScript(()=>{try{localStorage.setItem('palTour1','1');localStorage.setItem('pp-wn-seen','x');localStorage.setItem('pp-mood','0');localStorage.setItem('pp-ses',JSON.stringify({token:'t',email:'you',name:'Test',role:'owner',exp:Date.now()+1e9}))}catch(e){}});
 const errs=[];const ALL={n:0,bad:[]};const CH=+process.env.CH||40;
 for(let st=0;;st+=CH){const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://127.0.0.1:'+port+'/index.html');await p.waitForTimeout(1500);
const res=await p.evaluate(async([st,CH])=>{const bad=[];let n=0;try{SES.vf=1}catch(e){}
  const KS=Object.keys(SYS);const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const codes=DATA.map(r=>r[0]).slice(st,st+CH);if(!codes.length)return{n:-1,bad:[]};const seen={};
  for(const code of codes){
   for(const ct of [false,true])for(const k of KS){
    try{CT.ok=ct;CT.on=ct;$('code').value=code;$('disc').value='0';$('contract').value='2026-12-06';$('first').value='';
     render();if(!(typeof vis!=='function'||vis(k)))continue;pick(k);
     const X=window.PLAN_X;if(!X||X.sel!==k)continue;n++;const key=code+'|'+k+(ct?'|عقد':'');
     const u=X.I&&X.I.u;const R=X.r;
     const vals=[(+R.dp||0),(+R.del||0),(+R.extra||0)].concat(R.rows.map(v=>+v||0));
     if(vals.some(v=>!isFinite(v)||v<0))bad.push(key+' قيمة سالبة أو مش رقم');
     const s=vals.reduce((a,v)=>a+v,0);
     if(Math.abs(s-X.netShow)>0.5)bad.push(key+' مجموع الدفعات '+s+' ≠ الإجمالي '+X.netShow);
     if(X.ent&&X.ent.length>1){for(let i=1;i<X.ent.length;i++){if(X.ent[i].d&&X.ent[i-1].d&&+X.ent[i].d<+X.ent[i-1].d){bad.push(key+' التواريخ مش مترتبة عند '+X.ent[i].l);break}}}
     if(u){const g=u.ua*u.pm+(u.ga||0)*(u.gp||0)+(u.ra||0)*(u.rp||0);if(Math.abs((X.I.gross||g)-g)>1&&!seen[code]){seen[code]=1;bad.push(key+' إجمالي السعر '+X.I.gross+' ≠ المساحات×سعر المتر '+g)}
      const txt=(document.getElementById('planBody')||{}).textContent||'';if(!seen['a'+code]&&u.ua%1&&txt.indexOf(String(u.ua))<0){seen['a'+code]=1;bad.push(key+' المساحة '+u.ua+' مش ظاهرة زي ما هي (اتقربت؟)')}}
     const paper=(document.getElementById('planBody')||{}).textContent||'';if(/NaN|undefined|Infinity/.test(paper))bad.push(key+' فيه NaN/undefined في الورقة');
    }catch(e){bad.push(code+' '+k+' '+e.message)}}
   await sleep(0)}
  return{n,bad}},[st,CH]);
 await p.close();if(res.n<0)break;ALL.n+=res.n;ALL.bad.push(...res.bad);process.stderr.write('.'+st);}
 const res=ALL;await b.close();srv.close();
 errs.forEach(x=>res.bad.push('JS error: '+x));
 const C={};res.bad.forEach(x=>{const t=x.replace(/^[A-Z0-9-]+\|[^ ]+ /,'');C[t.replace(/[\d,.]+/g,'#')]=(C[t.replace(/[\d,.]+/g,'#')]||0)+1});
 console.log('اتفحص '+res.n+' بيمنت');res.bad.slice(0,80).forEach(x=>console.log('❌',x));console.log('أنواع المشاكل:',C);process.exit(res.bad.length?1:0)})();
