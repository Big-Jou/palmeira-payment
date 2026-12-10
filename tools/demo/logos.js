// renders demo logos (transparent PNG) with Playwright
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2];
const pal=c=>`<div style="display:inline-flex;align-items:center;gap:18px;padding:8px 14px;font-family:Georgia,serif;color:${c}">
<svg width="74" height="90" viewBox="0 0 74 90"><path d="M37 86V30" stroke="${c}" stroke-width="5" fill="none"/><path d="M37 32C24 10 6 14 2 22c14-4 26 0 35 10zM37 32C50 10 68 14 72 22c-14-4-26 0-35 10zM37 30C30 8 40 0 37 0c-3 0 7 8 0 30z" fill="${c}"/></svg>
<div><div style="font-size:54px;letter-spacing:6px;line-height:1">DEMO</div><div style="font-size:21px;letter-spacing:9px;margin-top:6px">RESIDENCE</div></div></div>`;
const dev=c=>`<div style="display:inline-flex;align-items:center;gap:16px;padding:8px 14px;font-family:Arial,sans-serif;color:${c}">
<div style="width:78px;height:78px;border:5px solid ${c};border-radius:50%;display:grid;place-items:center;font:900 34px Georgia,serif">DD</div>
<div><div style="font-size:30px;font-weight:900;letter-spacing:3px">DEMO</div><div style="font-size:18px;letter-spacing:5px;margin-top:2px">DEVELOPMENTS</div></div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:2});
 const shot=async(h,f)=>{await p.setContent(`<body style="margin:0;background:transparent">${h}</body>`);const e=await p.$('body>div');await e.screenshot({path:OUT+'/'+f,omitBackground:true})};
 const G='#0f5c52',W='#ffffff',Gd='#c9a85f';
 await shot(pal(G),'logo_pal_green.png');await shot(pal(W),'logo_pal_white.png');await shot(pal(Gd),'logo_pal_gold.png');
 await shot(dev(G),'logo_ma_green.png');await shot(dev(W),'logo_ma_white.png');await shot(dev(G),'logo_ma.png');
 // icons
 for(const s of [192,512]){await p.setViewportSize({width:s/2,height:s/2});await p.setContent(`<body style="margin:0"><div style="width:${s/2}px;height:${s/2}px;background:linear-gradient(135deg,#0f5c52,#062a25);display:grid;place-items:center;color:#e9c46a;font:900 ${s/4}px Georgia,serif">D</div></body>`);
  await p.screenshot({path:OUT+`/icon-${s}.png`});fs.copyFileSync(OUT+`/icon-${s}.png`,OUT+`/icon-${s}-maskable.png`)}
 fs.copyFileSync(OUT+'/icon-192.png',OUT+'/apple-touch-icon.png');
 await b.close()})();
