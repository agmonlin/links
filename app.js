// מושן גרפיקס: טבעות אור תלת ממדיות סביב התמונה, ואור אחד שעובר מכפתור לכפתור
(function(){const R=document.documentElement,$=s=>document.querySelector(s),B=$('#calm'),L=[...document.querySelectorAll('.lk a')],C=$('#gy'),g=C.getContext('2d'),D=Math.min(2,devicePixelRatio||1),P=Math.PI*2,cl=x=>Math.min(1,Math.max(0,x));
C.width=C.height=420*D;g.lineCap='butt';
// כל טבעת: הטיה, כיוון סיבוב, רדיוס, אורך הזנב, צבע
const G=[[1.02,.2,104,1,.78,'245,194,107',5],[.98,2.2,112,-1,.66,'255,232,186',3.4],[1.08,4.1,120,1,.6,'126,186,158',4],[.94,1.2,126,-1,.5,'245,194,107',2.6]];
const gyro=t=>{g.setTransform(D,0,0,D,210*D,210*D);g.clearRect(-210,-210,420,420);g.globalCompositeOperation='lighter';const i=1-Math.pow(1-cl(t/1.7),4),N=72;
G.forEach(([tl,ph,r,dr,tail,c,w],k)=>{const rad=r*(1+(1-i)*(1.3+k*.5)),az=ph+dr*t*.32+(1-i)*dr*5,til=tl*(.86+.14*Math.sin(t*.6+ph)),h=dr*(t*(1.15-k*.13)+(1-i)*-7)+ph,ca=Math.cos(az),sa=Math.sin(az),ct=Math.cos(til);let p=null;
for(let n=0;n<=N;n++){const a=h-dr*(n/N)*P,x0=Math.cos(a)*rad,y0=Math.sin(a)*rad*ct,z=Math.sin(a)*Math.sin(til),s=1+z*.14,x=(x0*ca-y0*sa)*s,y=(x0*sa+y0*ca)*s;
if(p){const u=n/N,al=(.1+.9*Math.pow(cl(1-u/tail),1.5)*cl(u*14))*(.68+.32*z)*cl(t*2);g.strokeStyle=`rgba(${c},${al.toFixed(3)})`;g.lineWidth=w*(1+z*.45)*(u<.07?.35+u*9.3:1-.5*u);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(x,y);g.stroke()}
p=[x,y]}})};
let calm=matchMedia('(prefers-reduced-motion:reduce)').matches,last=0,t=0,n=0,tm=0,run=0;
// האור עובר ברצף מהכפתור הראשון לאחרון, ואז שוב
const next=()=>{clearTimeout(tm);if(calm)return;const e=L[n];e.classList.remove('lit');void e.offsetWidth;e.classList.add('lit');setTimeout(()=>e.classList.remove('lit'),1750);n=(n+1)%L.length;tm=setTimeout(next,n?1150:2600)};
const roll=()=>{const h=innerHeight/2;L.forEach(e=>{const b=e.offsetTop+e.offsetHeight/2-scrollY,d=(b-h)/h,k=calm?0:cl((Math.abs(d)-.84)/.4);e.style.setProperty('--rx',(-Math.sign(d)*k*58).toFixed(1)+'deg');e.style.setProperty('--sc',k?(1-k*.14).toFixed(3):'');if(!k)e.style.removeProperty('--sc')})};
const set=()=>{R.classList.toggle('still',calm);B.setAttribute('aria-pressed',calm);B.textContent=calm?'הפעלת התנועה':'עצירת התנועה';roll();if(calm){clearTimeout(tm);gyro(9)}else if(run)next()};
B.addEventListener('click',()=>{calm=!calm;set()});addEventListener('scroll',roll,{passive:true});addEventListener('resize',roll);set();setTimeout(()=>{run=1;next()},2900);
requestAnimationFrame(function f(w){requestAnimationFrame(f);const d=Math.min(.05,(w-last)/1000||.016);last=w;if(!calm&&(scrollY<420||t<2))gyro(t+=d)});
L.forEach(b=>b.addEventListener('pointerdown',e=>{const h=b.querySelector('.sh'),r=h.getBoundingClientRect(),z=Math.max(r.width,r.height)/2,c=document.createElement('span');c.className='rp';c.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;h.appendChild(c);setTimeout(()=>c.remove(),650)}))})();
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
