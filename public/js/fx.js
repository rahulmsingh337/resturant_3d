// GSAP extras: intro curtain, word-mask headings, velocity skew
(()=>{if(!window.gsap)return;
const c=document.createElement('div');c.id='intro';c.innerHTML='<div><span>☕</span><b>Café Hideout</b><small>Coffee &amp; Food</small></div>';document.body.append(c);
gsap.timeline().from('#intro span',{scale:0,rotation:-200,duration:.9,ease:'back.out(2)'}).from('#intro b',{y:70,opacity:0,duration:.9,ease:'power4.out'},.2).from('#intro small',{opacity:0,y:20,duration:.6},.7).to('#intro',{yPercent:-100,duration:1.1,ease:'power4.inOut',delay:.35}).set('#intro',{display:'none'});
document.querySelectorAll('.t').forEach(h=>{h.innerHTML=h.textContent.trim().split(/\s+/).map(w=>`<span class="wm"><span class="wi">${w}</span></span>`).join(' ');
gsap.from(h.querySelectorAll('.wi'),{yPercent:120,rotation:7,stagger:.07,duration:1,ease:'power4.out',scrollTrigger:window.ScrollTrigger?{trigger:h,start:'top 88%'}:undefined})});
if(window.ScrollTrigger)ScrollTrigger.create({onUpdate:s=>gsap.to('.sw div',{skewX:gsap.utils.clamp(-14,14,s.getVelocity()/-180),duration:.5,ease:'power3.out',overwrite:'auto'})});
})();
