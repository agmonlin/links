// סרט אחד רצוף: שקיעה שהופכת לזריחה עם הגלילה
(function(){const R=document.documentElement,F=document.getElementById('film'),B=document.getElementById('calm'),ph=innerWidth<861;
let calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sea=n=>{const box=F.querySelector('.'+n);let v,g,L,t=0,act=false;
const draw=async()=>{const d=await(await fetch('media/'+n+'.json')).json();L=await Promise.all(d.f.map(f=>new Promise(ok=>{const m=new Image();m.onload=()=>ok(m);m.src='data:image/webp;base64,'+f})));const c=document.createElement('canvas');c.width=400;c.height=480;g=c.getContext('2d');g.drawImage(L[0],0,0,400,480);box.append(c)};
const start=()=>{v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.poster='media/'+n+'.jpg';v.src='media/'+n+(ph?'-m':'-d')+'.mp4';box.append(v);v.play().catch(()=>{});
let k=0;const w=setInterval(()=>{if(v.currentTime>.15&&!v.paused)return clearInterval(w);if(!act)return;v.play().catch(()=>{});if(++k>=(v.paused?4:16)){clearInterval(w);draw().catch(()=>{})}},300)};
return{box,on(a){if(a===act)return;act=a;if(a&&!v)return start();if(v&&!g)a?v.play().catch(()=>{}):v.pause()},tick(dt){if(!g||!act)return;t+=dt*10;const i=Math.floor(t)%L.length;g.globalAlpha=1;g.drawImage(L[i],0,0,400,480);g.globalAlpha=t%1;g.drawImage(L[(i+1)%L.length],0,0,400,480)}}};
const S=sea('sea'),D=sea('dawn');let last=0,cur=0;
const set=()=>{R.classList.toggle('still',calm);B.setAttribute('aria-pressed',calm);B.textContent=calm?'הפעלת התנועה':'עצירת התנועה'};
B.addEventListener('click',()=>{calm=!calm;set()});set();
requestAnimationFrame(function f(now){requestAnimationFrame(f);const dt=Math.min(.06,(now-last)/1000||.016);last=now;
const max=R.scrollHeight-innerHeight,p=max>60?Math.min(1,Math.max(0,scrollY/max)):0,e=p*p*(3-2*p);cur=calm?e:cur+(e-cur)*(1-Math.exp(-dt*6));
D.box.style.opacity=cur.toFixed(3);S.on(!calm&&cur<.995);D.on(!calm&&cur>.005);S.tick(dt);D.tick(dt)})})();
// אור עוקב + גל זהב בלחיצה
document.querySelectorAll('.lk a').forEach(b=>{
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')});
 b.addEventListener('pointerdown',e=>{const host=b.querySelector('.sh')||b,r=host.getBoundingClientRect(),z=Math.max(r.width,r.height)/2,c=document.createElement('span');c.className='rp';c.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;host.appendChild(c);setTimeout(()=>c.remove(),650)})});
// ספירת כניסות ולחיצות (נשמר בגיליון גוגל של לין; בלי עוגיות ובלי פרטים אישיים)
(function(){const U='https://script.google.com/macros/s/AKfycbwvi76e7CJkHfmz652sUwxn2j7gpYCuQFskcqs0bddZMwJHLZ8ELQjGUy5cboDdNVcdYA/exec';if(U.indexOf('https://')!==0||!navigator.sendBeacon)return;
const ua=navigator.userAgent,q=new URLSearchParams(location.search).get('s'),r=document.referrer;
const S=['ig','fb','tt','wa','google'].indexOf(q)>-1?q:/Instagram/i.test(ua)?'ig':/FBAN|FBAV|FB_IAB/.test(ua)?'fb':/musical_ly|Bytedance|TikTok/i.test(ua)?'tt':/instagram\./.test(r)?'ig':/facebook\./.test(r)?'fb':/tiktok\./.test(r)?'tt':/whatsapp\./.test(r)?'wa':/google\./.test(r)?'google':r?'other':'direct';
const D=/Mobi|Android|iPhone|iPad/i.test(ua)?'m':'d';
const send=o=>{try{o.s=S;o.d=D;navigator.sendBeacon(U,JSON.stringify(o))}catch(e){}};
try{if(!sessionStorage.getItem('lv')){sessionStorage.setItem('lv','1');send({t:'v'})}}catch(e){send({t:'v'})}
const K=h=>/\/reg\b/.test(h)?'reg':/\/tipul/.test(h)?'tipul':/wa\.me/.test(h)?'wa':/instagram/.test(h)?'ig':/tiktok/.test(h)?'tt':/facebook/.test(h)?'fb':/^mailto:/.test(h)?'mail':'';
document.querySelectorAll('a[href]').forEach(a=>{const k=K(a.getAttribute('href'));if(k)a.addEventListener('click',()=>send({t:'c',b:k}))});
})();
