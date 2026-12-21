/* فحص سهولة الاستخدام: التباين (WCAG AA) • حجم الخط • حجم الزراير على الموبايل
   الاستخدام: (شغّل السيرفر على 8767) node tests/a11y.js [light|dark] [mobile|desktop] [big] */
const {chromium}=require('playwright');
const theme=process.argv[2]||'light',dev=process.argv[3]||'mobile',big=process.argv[4]==='big';
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:dev==='mobile'?{width:390,height:844}:{width:1300,height:900},deviceScaleFactor:1,hasTouch:dev==='mobile'});
await c.addInitScript(o=>{localStorage.setItem('palTour1','1');localStorage.setItem('pp-wn-seen','2026-11-28h');localStorage.setItem('pp-theme',o.theme);if(o.big)localStorage.setItem('pp-big','1');localStorage.setItem('pp-ses',JSON.stringify({token:'x',email:'donia',name:'Donia',role:'sales',exp:Date.now()+1e9}))},{theme,big});
const p=await c.newPage();await p.route('**/docs.google.com/**',r=>r.abort());await p.route('**/fonts.g*/**',r=>r.abort());await p.route('**/script.google.com/**',r=>r.fulfill({body:'{}'}));
await p.goto('http://localhost:'+(process.env.PORT||8767)+'/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{for(const id of ['loginOv','welcome','lock','ryAsk'])try{document.getElementById(id).classList.add('hide')}catch(e){}});
await p.evaluate(()=>{const u=U.find(u=>u.st==='Available'&&u.spec==='2 BED');sugPick(u.code);pick('5')});await p.waitForTimeout(900);
const R=await p.evaluate(()=>{
 const lum=c=>{const a=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
 const rgb=s=>{const m=String(s).match(/rgba?\(([^)]+)\)/);if(!m)return null;const v=m[1].split(/[ ,/]+/).filter(Boolean).map(Number);return {c:v.slice(0,3),a:v.length>3?v[3]:1}};
 const blend=(f,bg)=>f.c.map((v,i)=>v*f.a+bg[i]*(1-f.a));
 function bgOf(el){const st=[];let e=el;while(e&&e.nodeType===1){const cs=getComputedStyle(e);const b=rgb(cs.backgroundColor);if(!(b&&b.a>=.99)&&cs.backgroundImage&&/gradient/.test(cs.backgroundImage)&&!/url\(/.test(cs.backgroundImage)){const m=(cs.backgroundImage.match(/rgba?\([^)]+\)/g)||[]).map(rgb).filter(x=>x&&x.a>=.9);if(m.length){st.push(m[0]);break}}if(b&&b.a>0){st.push(b);if(b.a>=.99)break}e=e.parentElement}
  let base=[255,255,255];for(let i=st.length-1;i>=0;i--)base=blend(st[i],base);return base}
 const vis=e=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity<.2)return false;let x=e;while(x){if(getComputedStyle(x).display==='none')return false;x=x.parentElement}return true};
 const sel=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'');
 const out={contrast:[],small:[],targets:[],n:0};const seen=new Set();
 document.querySelectorAll('body *').forEach(e=>{if(/SCRIPT|STYLE|SVG|PATH|OPTION/.test(e.tagName))return;const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);if(!own||!vis(e))return;
  if(e.closest('#ppSplash,.noprint.hide,[aria-hidden=true]'))return;out.n++;const cs=getComputedStyle(e),fg=rgb(cs.color);if(!fg)return;const bg=bgOf(e),f=blend(fg,bg),L1=lum(f),L2=lum(bg),cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);
  const fs=parseFloat(cs.fontSize),bold=+cs.fontWeight>=700,large=fs>=24||(fs>=18.66&&bold),need=large?3:4.5,t=e.textContent.trim().slice(0,30),k=sel(e);
  if(cr<need&&!seen.has('c'+k)){seen.add('c'+k);out.contrast.push({k,t,cr:+cr.toFixed(2),need,fs})}
  if(fs<12&&!seen.has('s'+k)){seen.add('s'+k);out.small.push({k,t,fs})}});
 document.querySelectorAll('button,a[href],input:not([type=hidden]),select,[role=button],[onclick]').forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect(),k=sel(e);if(e.type==='checkbox'||e.type==='radio'){if(r.width<20)out.targets.push({k,w:Math.round(r.width),h:Math.round(r.height)});return}
  const T=matchMedia('(pointer:coarse)').matches?40:24;if((r.height<T||r.width<T)&&!seen.has('t'+k)){seen.add('t'+k);out.targets.push({k,t:(e.textContent||e.value||'').trim().slice(0,24),w:Math.round(r.width),h:Math.round(r.height)})}});
 return out});
const score=Math.max(0,100-R.contrast.length*2-R.small.length-R.targets.length);
console.log(JSON.stringify({theme,dev,big,texts:R.n,contrast:R.contrast.length,small:R.small.length,targets:R.targets.length,score}));
if(process.env.V)console.log(JSON.stringify(R,null,1));await b.close()})();
