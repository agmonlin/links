// ניצוצות זהב עדינים
for(let i=0;i<14;i++){const s=document.createElement('i');s.className='spark';s.style.left=Math.random()*100+'vw';s.style.top=(50+Math.random()*55)+'vh';s.style.animationDelay=(Math.random()*9)+'s';s.style.animationDuration=(7+Math.random()*6)+'s';document.body.appendChild(s)}

// ספירה לאחור להשקה: שבת 12/12/2026 ב־17:30, שעון ישראל
(function(){const T=new Date('2026-12-12T17:30:00+02:00').getTime(),el=document.getElementById('cd');if(!el)return;
const q=u=>el.querySelector('[data-u="'+u+'"]'),p=n=>String(n).padStart(2,'0');
function t(){let d=Math.max(0,T-Date.now());if(!d){el.classList.add('done');return}
q('d').textContent=Math.floor(d/864e5);q('h').textContent=p(Math.floor(d/36e5)%24);q('m').textContent=p(Math.floor(d/6e4)%60);q('s').textContent=p(Math.floor(d/1e3)%60)}
t();setInterval(t,1000)})();
// אור עוקב + גל זהב בלחיצה
document.querySelectorAll('.lk a,.soon').forEach(b=>{
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')});
 b.addEventListener('pointerdown',e=>{if(b.classList.contains('soon'))return;const host=b.querySelector('.sh')||b,r=host.getBoundingClientRect(),z=Math.max(r.width,r.height)/2,c=document.createElement('span');c.className='rp';c.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;host.appendChild(c);setTimeout(()=>c.remove(),650)})});
// ספירת כניסות ולחיצות (נשמר בגיליון גוגל של לין; בלי עוגיות ובלי פרטים אישיים)
(function(){const U='https://script.google.com/macros/s/AKfycbwvi76e7CJkHfmz652sUwxn2j7gpYCuQFskcqs0bddZMwJHLZ8ELQjGUy5cboDdNVcdYA/exec';if(U.indexOf('https://')!==0||!navigator.sendBeacon)return;
const ua=navigator.userAgent,q=new URLSearchParams(location.search).get('s'),r=document.referrer;
const S=['ig','fb','tt','wa','google'].indexOf(q)>-1?q:/Instagram/i.test(ua)?'ig':/FBAN|FBAV|FB_IAB/.test(ua)?'fb':/musical_ly|Bytedance|TikTok/i.test(ua)?'tt':/instagram\./.test(r)?'ig':/facebook\./.test(r)?'fb':/tiktok\./.test(r)?'tt':/whatsapp\./.test(r)?'wa':/google\./.test(r)?'google':r?'other':'direct';
const D=/Mobi|Android|iPhone|iPad/i.test(ua)?'m':'d';
const send=o=>{try{o.s=S;o.d=D;navigator.sendBeacon(U,JSON.stringify(o))}catch(e){}};
try{if(!sessionStorage.getItem('lv')){sessionStorage.setItem('lv','1');send({t:'v'})}}catch(e){send({t:'v'})}
const K=h=>/\/tipul/.test(h)?'tipul':/wa\.me/.test(h)?'wa':/instagram/.test(h)?'ig':/tiktok/.test(h)?'tt':/facebook/.test(h)?'fb':/^mailto:/.test(h)?'mail':'';
document.querySelectorAll('a[href]').forEach(a=>{const k=K(a.getAttribute('href'));if(k)a.addEventListener('click',()=>send({t:'c',b:k}))});
const so=document.querySelector('.soon');if(so)so.addEventListener('click',()=>send({t:'c',b:'soon'}));})();
