// מושן גרפיקס: קשר שנפתח לטבעת, שיחה שמתירה סבך ללב, וסערה שנרגעת בחמישה צעדים
(function(){const R=document.documentElement,$=s=>document.querySelector(s),B=$('#calm'),cl=x=>Math.min(1,Math.max(0,x)),ez=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10)},sp=x=>{x=cl(x);return x>=1?1:1-Math.pow(2,-9*x)*Math.cos(x*9)},P=Math.PI*2;
const path=(n,f,z)=>{let d='';for(let i=0;i<=n;i++){const p=f(i/n);d+=(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}return d+(z?'Z':'')};
let calm=matchMedia('(prefers-reduced-motion:reduce)').matches;R.classList.add('js');
const rv=[...document.querySelectorAll('.card,.lk a')];rv.forEach(e=>e.classList.add('rv'));
const seen=new Set,io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');e.isIntersecting?seen.add(e.target):seen.delete(e.target)}),{rootMargin:'0px 0px -4% 0px'});
setTimeout(()=>rv.forEach(e=>io.observe(e)),calm?0:1100);const hero=$('.hero');io.observe(hero);
const k1=$('#k1'),k2=$('#k2'),k3=$('#k3'),tg=$('#tg'),bA=$('#bA'),bB=$('#bB'),dt=[...$('#dt').children],st=$('#st'),cm=$('#cm'),bl=$('#bl'),bg=$('#bg'),nd=$('#nd'),NS='http://www.w3.org/2000/svg';
const nodes=[0,1,2,3,4].map(i=>{const g=document.createElementNS(NS,'g');g.innerHTML='<circle r="13" fill="#121b17" stroke="#7d978b" stroke-width="2"/><circle class="f" r="13" fill="#f5c26b"/><path d="M-5 .5l3.5 3.8L5.5-4" fill="none" stroke="#121b17" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';nd.append(g);return{g,x:290-i*65,f:g.children[1],c:g.children[2]}});
// טבעת סביב התמונה
const ring=t=>{const k=1-ez((t-.1)/1.7),w=2.4+Math.sin(t*1.1)*1.2,q=(ph,r)=>u=>{const a=u*P-P/4;return[Math.cos(a)*(r+Math.sin(a*3+t*1.2+ph)*w)+k*(Math.sin(a*5+t*1.5+ph)*70+Math.cos(a*3-ph)*38),Math.sin(a)*(r+Math.cos(a*2-t+ph)*w)+k*(Math.cos(a*4-t*1.2+ph)*66+Math.sin(a*7+ph)*30)]};
const d=path(180,q(0,93),1);k1.setAttribute('d',d);k2.setAttribute('d',path(180,q(2.1,104),1));k3.setAttribute('d',d);const L=600;k1.style.strokeDasharray=k>0?`${cl(t/.9)*3000} 3000`:'';k2.style.opacity=cl(t-.6);k3.style.strokeDasharray=`34 ${L-34}`;k3.style.strokeDashoffset=-(t*95)%L;k3.style.opacity=cl((t-2.6)*1.5)};
// שיחה: סבך הופך ללב
const pop=(e,x,y,s)=>e.setAttribute('transform',`translate(${x} ${y}) scale(${Math.max(.001,s)}) translate(${-x} ${-y})`);
const talk=t=>{const T=t%8.5,out=1-ez((T-7.9)/.5),m=ez((T-3)/1.7),b=m>=1?1+.08*Math.max(0,Math.sin((T-4.7)*5.2)):1;pop(bA,304,122,sp(T/.9)*out);pop(bB,34,118,sp((T-1.4)/.9)*out);
tg.setAttribute('d',path(130,u=>{const a=u*P,h=[16*Math.sin(a)**3,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))],x=Math.sin(a*3+.6)*44+Math.cos(a*8)*12,y=Math.cos(a*5)*24+Math.sin(a*7+1)*9;return[248+x*(1-m)+h[0]*1.95*b*m,64+y*(1-m)+h[1]*1.95*b*m]},1));tg.style.strokeDasharray=`${cl((T-.4)/1.4)*1400} 1400`;tg.style.opacity=T>.42?1:0;tg.style.fill=`rgba(245,194,107,${cl((T-4.4)*2)})`;
dt.forEach((c,i)=>c.setAttribute('cy',69-Math.max(0,Math.sin(T*5-i*.75))*8))};
// חמישה צעדים: הכדור עובר, והסערה שאחריו נרגעת
const cy=x=>66+Math.sin(x/65*Math.PI)*9;
const steps=t=>{const T=t%9,o=ez(T/.5)*(1-ez((T-8.3)/.6)),p=cl((T-.6)/5.6),s=p*5.4,i=Math.floor(s),x=336-(Math.min(5.4,i+ez((s-i)*1.25)))*61.5,jag=q=>{const n=Math.sin(q*.31+t*7)*.5+Math.sin(q*.83-t*11)*.5;return 66+n*44*cl((x-q)/40)};
const X=Math.max(8,x);st.setAttribute('d',X>10?path(90,u=>[6+u*(X-6),jag(6+u*(X-6))]):'');cm.setAttribute('d',path(60,u=>[334-u*(334-X),cy(334-u*(334-X))]));const y=cy(X)-9-Math.abs(Math.sin((s-i)*Math.PI))*13;[bl,bg].forEach(e=>{e.setAttribute('cx',X);e.setAttribute('cy',y)});
for(const n of nodes){const k=sp((n.x-X+6)/46);n.g.setAttribute('transform',`translate(${n.x} ${cy(n.x)}) scale(${(.8+.3*k).toFixed(3)})`);n.f.setAttribute('transform',`scale(${k.toFixed(3)})`);n.c.setAttribute('transform',`scale(${k.toFixed(3)})`)}$('.c2 .scene').style.opacity=o};
let last=0,a=0,b=0,c=0;const A=$('.c1'),C=$('.c2');
const set=()=>{R.classList.toggle('still',calm);B.setAttribute('aria-pressed',calm);B.textContent=calm?'הפעלת התנועה':'עצירת התנועה';if(calm){ring(6);k3.style.opacity=0;talk(6);steps(7)}};B.addEventListener('click',()=>{calm=!calm;set()});
set();requestAnimationFrame(function f(n){requestAnimationFrame(f);const d=Math.min(.05,(n-last)/1000||.016);last=n;if(calm)return;if(seen.has(hero)||a<3)ring(a+=d);if(seen.has(A))talk(b+=d);if(seen.has(C))steps(c+=d)})})();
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
