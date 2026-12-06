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
 const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://127.0.0.1:'+port+'/index.html');await p.waitForTimeout(2500);
 const res=await p.evaluate(async([UNITS,SYSK])=>{const out={},bad=[];const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  try{SES.vf=1}catch(e){}
  const num=t=>{const m=String(t).replace(/,/g,'').match(/-?\d+(\.\d+)?/);return m?+m[0]:NaN};
  for(const code of UNITS){if(!DATA.some(r=>r[0]===code)){bad.push('unit missing '+code);continue}
   for(const ct of [false,true])for(const disc of [0,5])for(const k of SYSK){
    if(disc&&k!=='10')continue;
    try{CT.ok=ct;CT.on=ct;$('code').value=code;$('disc').value=String(disc);$('contract').value='2026-12-06';$('first').value='';
     render();if(!(typeof vis!=='function'||vis(k)))continue;pick(k);await sleep(30);
     const P=[...document.querySelectorAll('#planBody .paper')];if(!P.length){bad.push(code+' '+k+' no paper');continue}
     const rows=[];P.forEach(pp=>pp.querySelectorAll('table tr').forEach(tr=>{const t=[...tr.children].map(td=>td.textContent.replace(/\s+/g,' ').trim());if(t.join('').trim())rows.push(t.join(' | '))}));
     const key=code+'|'+k+'|'+(ct?'2MDY':'normal')+'|d'+disc;out[key]=rows;
     if(rows.some(r=>/NaN|undefined|Infinity/.test(r)))bad.push(key+' فيه NaN/undefined');
     const X=window.PLAN_X;if(X&&X.r&&X.netShow){const R=X.r,s=(+R.dp||0)+(+R.del||0)+(+R.extra||0)+R.rows.reduce((a,v)=>a+(+v||0),0);if(Math.abs(s-X.netShow)>2)bad.push(key+' مجموع الدفعات '+Math.round(s)+' ≠ السعر '+Math.round(X.netShow))}
    }catch(e){bad.push(code+' '+k+' '+e.message)}}}
  return{out,bad}},[UNITS,SYSK]);
 await b.close();srv.close();
 const n=Object.keys(res.out).length;let fail=res.bad.length?1:0;res.bad.forEach(x=>console.log('❌',x));errs.forEach(x=>{console.log('❌ JS error:',x);fail=1});
 if(UPDATE){fs.writeFileSync(GOLD,JSON.stringify(res.out,null,1));console.log('✅ اتحفظ المرجع الجديد: '+n+' حالة');process.exit(fail)}
 if(!fs.existsSync(GOLD)){console.log('مفيش golden.json – شغّل بـ --update الأول');process.exit(2)}
 const G=JSON.parse(fs.readFileSync(GOLD,'utf8'));let diff=0;
 for(const k of new Set([...Object.keys(G),...Object.keys(res.out)])){const a=G[k],z=res.out[k];
  if(!a){console.log('➕ حالة جديدة:',k);diff++;continue}if(!z){console.log('➖ حالة اختفت:',k);diff++;continue}
  if(JSON.stringify(a)!==JSON.stringify(z)){diff++;console.log('⚠️ اختلاف في',k);let sh=0;for(let i=0;i<Math.max(a.length,z.length)&&sh<5;i++)if(a[i]!==z[i]){sh++;console.log('   قبل: '+(a[i]||'—'));console.log('   بعد: '+(z[i]||'—'))}}}
 console.log(diff||fail?'❌ في '+diff+' اختلاف من '+n+' حالة':'✅ كل الحسابات زي ما هي ('+n+' حالة)');process.exit(diff||fail?1:0)})();
