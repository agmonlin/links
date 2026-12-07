// ניצוצות זהב עדינים
for(let i=0;i<14;i++){const s=document.createElement('i');s.className='spark';s.style.left=Math.random()*100+'vw';s.style.top=(50+Math.random()*55)+'vh';s.style.animationDelay=(Math.random()*9)+'s';s.style.animationDuration=(7+Math.random()*6)+'s';document.body.appendChild(s)}

// ספירה לאחור להשקה: 12/12/2026 בחצות, שעון ישראל
(function(){const T=new Date('2026-12-12T00:00:00+02:00').getTime(),el=document.getElementById('cd');if(!el)return;
const q=u=>el.querySelector('[data-u="'+u+'"]'),p=n=>String(n).padStart(2,'0');
function t(){let d=Math.max(0,T-Date.now());if(!d){el.classList.add('done');return}
q('d').textContent=Math.floor(d/864e5);q('h').textContent=p(Math.floor(d/36e5)%24);q('m').textContent=p(Math.floor(d/6e4)%60);q('s').textContent=p(Math.floor(d/1e3)%60)}
t();setInterval(t,1000)})();
// אור עוקב + גל זהב בלחיצה
document.querySelectorAll('.lk a,.soon').forEach(b=>{
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')});
 b.addEventListener('pointerdown',e=>{if(b.classList.contains('soon'))return;const host=b.querySelector('.sh')||b,r=host.getBoundingClientRect(),z=Math.max(r.width,r.height)/2,c=document.createElement('span');c.className='rp';c.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;host.appendChild(c);setTimeout(()=>c.remove(),650)})});
