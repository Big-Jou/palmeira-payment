/* هوية نسخة وان + لينك الربط بالشيت. لو فاضي التطبيق بيعرض بيانات تجريبية */
window.API='';
(function(){
const pt=(d,s)=>((s+d)/2).toFixed(1)+' '+((s-d)/2).toFixed(1),w=6.283/120;
const band=(d,wd,p,a,f)=>{let l=[],r=[];for(let s=-60;s<=300;s+=10){l.push(pt(d+a*Math.sin(s*w+p),s));r.unshift(pt(d+wd+a*.8*Math.sin(s*w+p+1.3),s))}return'<path fill="'+f+'" d="M'+l.concat(r).join('L')+'Z"/>'};
let t='';for(let k=-3;k<4;k++){const d=k*120;t+=band(d,34,0,7,'#1C1C1C')+band(d+56,22,2,6,'#1C1C1C')+band(d+93,8,.6,5,'#E60000')}
window.BRAND={id:'one',name:'دورة وان الرمضانية',company:'شركة وان',alt:'وان',logo:'logo.png',logoCard:'logo_white.png',
 flags:['#E60000','#fff','#8C8C8C'],sun:'#E60000',
 card:{n:'#161616',r:'#E60000',s:'#FFFFFF',t:'#8C8C8C',n2:'#2C2C2C',m:'#D4D4D4'},
 tile:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="240" height="240"><rect width="120" height="120" fill="#fff"/>'+t+'</svg>'};
})();
