// Animated background: colour glows, floating doodles, hero steam, scroll tint
(()=>{
const rmq=matchMedia('(prefers-reduced-motion:reduce)').matches,E=['☕','🌶️','🥐','🍕','🫘','🍃','⭐','🍋','🍰','🥤','🍜','🧄','🍪','🥑','🍩','🧁','🥨','🍓'];
const bg=document.createElement('div');bg.id='bgfx';bg.setAttribute('aria-hidden','true');
bg.innerHTML='<i class="bl b1"></i><i class="bl b2"></i><i class="bl b3"></i>'+Array.from({length:22},(_,i)=>`<span class="dd" style="left:${(i*37+11)%96}%;top:${(i*53+7)%94}%;font-size:${2+((i*7)%5)*.45}rem">${E[i%E.length]}</span>`).join('');
document.body.prepend(bg);
const h=document.getElementById('hero');
if(h)for(let i=0;i<7;i++){const s=document.createElement('span');s.className='sm';s.style.cssText=`left:${8+i*13}%;--d:${12+i*2}s;--l:${-i*2.3}s;--x:${(i%2?-1:1)*4}vw`;h.append(s)}
if(rmq||!window.gsap)return;
const dd=[...bg.querySelectorAll('.dd')],bl=[...bg.querySelectorAll('.bl')];
dd.forEach((e,i)=>{gsap.to(e,{y:`+=${24+(i%4)*10}`,x:`+=${(i%2?-1:1)*14}`,rotation:(i%2?-1:1)*(18+i%5*6),duration:5+(i%6),yoyo:true,repeat:-1,ease:'sine.inOut'});
if(window.ScrollTrigger)gsap.to(e,{yPercent:-(60+(i%5)*35),ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:.8}})});
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
gsap.ticker.add(()=>bl.forEach((b,i)=>{b.style.translate=`${-mx*(30+i*20)}px ${-my*(30+i*20)}px`}));
if(window.ScrollTrigger)gsap.timeline({scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:1}}).to('body',{backgroundColor:'#f3dcbc'}).to('body',{backgroundColor:'#efe6d2'}).to('body',{backgroundColor:'#f6e0cc'}).to('body',{backgroundColor:'#f6ecdc'});
})();
