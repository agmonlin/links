// מושן גרפיקס: קשר שנפתח לטבעת סביב התמונה
(function(){const R=document.documentElement,$=s=>document.querySelector(s),B=$('#calm'),cl=x=>Math.min(1,Math.max(0,x)),ez=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10)},P=Math.PI*2;
const path=(n,f,z)=>{let d='';for(let i=0;i<=n;i++){const p=f(i/n);d+=(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}return d+(z?'Z':'')};
let calm=matchMedia('(prefers-reduced-motion:reduce)').matches;R.classList.add('js');
const rv=[...document.querySelectorAll('.card,.lk a')];rv.forEach(e=>e.classList.add('rv'));
const seen=new Set,io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');e.isIntersecting?seen.add(e.target):seen.delete(e.target)}),{rootMargin:'0px 0px -4% 0px'});
setTimeout(()=>rv.forEach(e=>io.observe(e)),calm?0:1100);const hero=$('.hero');io.observe(hero);
const k1=$('#k1'),k2=$('#k2'),k3=$('#k3');
// טבעת סביב התמונה
const ring=t=>{const k=1-ez((t-.1)/1.7),w=2.4+Math.sin(t*1.1)*1.2,q=(ph,r)=>u=>{const a=u*P-P/4;return[Math.cos(a)*(r+Math.sin(a*3+t*1.2+ph)*w)+k*(Math.sin(a*5+t*1.5+ph)*70+Math.cos(a*3-ph)*38),Math.sin(a)*(r+Math.cos(a*2-t+ph)*w)+k*(Math.cos(a*4-t*1.2+ph)*66+Math.sin(a*7+ph)*30)]};
const d=path(180,q(0,93),1);k1.setAttribute('d',d);k2.setAttribute('d',path(180,q(2.1,104),1));k3.setAttribute('d',d);const L=600;k1.style.strokeDasharray=k>0?`${cl(t/.9)*3000} 3000`:'';k2.style.opacity=cl(t-.6);k3.style.strokeDasharray=`34 ${L-34}`;k3.style.strokeDashoffset=-(t*95)%L;k3.style.opacity=cl((t-2.6)*1.5)};
let last=0,a=0;const C=$('.c2'),V=$('.c2 video');V.muted=true;
let on=null;const set=()=>{R.classList.toggle('still',calm);B.setAttribute('aria-pressed',calm);B.textContent=calm?'הפעלת התנועה':'עצירת התנועה';if(calm){ring(6);k3.style.opacity=0}};B.addEventListener('click',()=>{calm=!calm;set()});
set();requestAnimationFrame(function f(n){requestAnimationFrame(f);const d=Math.min(.05,(n-last)/1000||.016);last=n;const go=!calm&&seen.has(C);if(go!==on){on=go;go?V.play().catch(()=>{}):V.pause()}if(calm)return;if(seen.has(hero)||a<3)ring(a+=d);})})();
// גל זהב בלחיצה
document.querySelectorAll('.card,.lk a').forEach(b=>b.addEventListener('pointerdown',e=>{const h=b.querySelector('.sh')||b,r=h.getBoundingClientRect(),z=Math.max(r.width,r.height)/2,c=document.createElement('span');c.className='rp';c.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;h.appendChild(c);setTimeout(()=>c.remove(),650)}));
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
