/* Palmeira app service worker: network-first for the app page (so every update shows right away),
   offline fallback to the last copy, and cache for project photos. Other sites in this repo are not touched. */
const SHELL='pp-shell-v1',IMG='pp-img-v1';
const APP=()=>[self.registration.scope,self.registration.scope+'index.html'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==SHELL&&k!==IMG&&k!=='pp-dm').map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;let u;try{u=new URL(r.url)}catch(x){return}
 if(u.origin!==self.location.origin)return;const path=u.origin+u.pathname;
 if(r.mode==='navigate'&&APP().includes(path)){e.respondWith((async()=>{const c=await caches.open(SHELL),old=await c.match(self.registration.scope);const net=fetch(path,{cache:'no-cache',credentials:'same-origin'}).then(res=>{if(res&&res.ok)c.put(self.registration.scope,res.clone()).catch(()=>{});return res});
  if(!old)return net.catch(()=>Response.error());/* شبكة ضعيفة: لو النت اتأخر أكتر من 4 ثواني افتح آخر نسخة محفوظة */
  return Promise.race([net,new Promise(r=>setTimeout(()=>r(old),4000))]).catch(()=>old)})());return}
 if(path.startsWith(self.registration.scope+'media/')||path.startsWith(self.registration.scope+'renders/')){e.respondWith((async()=>{const c=await caches.open(IMG),hit=await c.match(r);const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone()).catch(()=>{});return res}).catch(()=>hit||Response.error());return hit||net})())}
});

/* 🎯 تذكيرات المهام اليومية: الضغط على الإشعار بيفتح المهمة، وتذكير في الخلفية (Periodic Sync على أندرويد) و Push لو اتفعّل سيرفر */
const DMSL=[['story',11,'📱 ستوري النهارده جاهز','وحدة النهارده وتصميمها جاهزين – دوس وانزلها في ثانية'],['broker',14,'📣 وقت رسالة البروكرز','رسالة النهارده جاهزة – ابعتها لجروب البروكرز'],['fu',19,'🔔 متابعات النهارده','فيه عملاء مستنيين منك مكالمة أو رسالة']];
const dmOpt=(b,m)=>({body:b,icon:'media/icon-192.png',badge:'media/icon-192.png',tag:'pp-dm-'+m,data:{m},lang:'ar',dir:'rtl'});
async function dmRemind(force){const c=await caches.open('pp-dm');let st=null,S={};try{const r=await c.match('dm-state');st=r?await r.json():null}catch(x){}
 const d=new Date(),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),h=d.getHours();
 try{const r=await c.match('dm-sent');S=r?await r.json():{}}catch(x){}if(S.date!==k)S={date:k,ids:[]};
 const done=st&&st.date===k?st.done||[]:[];
 if((st&&st.notif)||force){const cs=await self.clients.matchAll({type:'window'});const vis=cs.some(x=>x.visibilityState==='visible');
  if(!vis&&h>=9&&h<22)for(const s of DMSL){if(h<s[1]||done.includes(s[0])||S.ids.includes(s[0]))continue;if(s[0]==='fu'&&!(st&&st.fu))continue;
   S.ids.push(s[0]);await c.put('dm-sent',new Response(JSON.stringify(S)));return self.registration.showNotification(s[2],dmOpt(s[3],s[0]))}}
 if(force)return self.registration.showNotification('🎯 مهام النهارده مستنياك',dmOpt('افتح البرنامج وكمّل العداد 🔥','list'))}
async function dmMsgs(){try{const c=await caches.open('pp-dm');let st=null;try{const r=await c.match('dm-state');st=r?await r.json():null}catch(x){}if(!st||!st.eh)return false;
 const r=await fetch(self.registration.scope+'messages.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return false;const j=await r.json(),L=Array.isArray(j)?j:(j.messages||[]);
 let seen=[];try{const q=await c.match('msg-seen');seen=q?await q.json():[]}catch(x){}
 for(const m of L){if(!m||!m.id||seen.includes(m.id))continue;if(m.to&&m.to!=='all'&&!(Array.isArray(m.to)&&m.to.includes(st.eh)))continue;if(m.until&&Date.now()>Date.parse(m.until))continue;
  seen.push(m.id);await c.put('msg-seen',new Response(JSON.stringify(seen.slice(-100))));await self.registration.showNotification(m.title||'💌 رسالة ليك',dmOpt(m.body||'','msg'));return true}}catch(x){}return false}
self.addEventListener('periodicsync',e=>{if(e.tag==='pp-dm')e.waitUntil(dmMsgs().then(sh=>sh||dmRemind(false)))});
self.addEventListener('push',e=>{let p=null;try{p=e.data?e.data.json():null}catch(x){}
 e.waitUntil(p&&p.title?self.registration.showNotification(p.title,dmOpt(p.body||'',p.m||'list')):dmRemind(true))});
self.addEventListener('notificationclick',e=>{e.notification.close();const m=(e.notification.data&&e.notification.data.m)||'list';
 e.waitUntil((async()=>{const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const c of cs){if(c.url.startsWith(self.registration.scope)){try{await c.focus()}catch(x){}c.postMessage({dm:m});return}}
  await self.clients.openWindow(self.registration.scope+'?m='+encodeURIComponent(m))})())});
