// Interaction pack: cursor labels + sparkle trail, parallax layers, line reveals, vertical text, 3D entrances, receipt demo
(()=>{if(!window.gsap)return;const ST=window.ScrollTrigger,R2=n=>'₹'+n.toLocaleString('en-IN');
// cursor labels + sparkle trail
const LB=[['.wa-fab,.wa,#rq,#wo','CHAT'],['.li button','ADD'],['#ob,.tk button','GO'],['.cd','ORDER'],['.fz>div','PICK'],['.st div','OPEN'],['.hd','DRAG'],['.nc','TAP'],['.dish','TURN'],['.m3','SPIN'],['.ch button','FLIP'],['.pgs','SWIPE'],['.gal figure','ZOOM']];let lt=0;
addEventListener('pointermove',e=>{const t=e.target;if(!t.closest||typeof cu==='undefined')return;let l='';for(const[s,x]of LB)if(t.closest(s)){l=x;break}cu.dataset.l=l;cu.classList.toggle('lb',!!l);
if(e.pointerType==='mouse'&&t.closest('#hero')&&e.timeStamp-lt>55){lt=e.timeStamp;const s=document.createElement('span');s.className='sp2';s.textContent=['✦','✧','·'][Math.random()*3|0];s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.append(s);gsap.to(s,{x:(Math.random()-.5)*50,y:30+Math.random()*40,rotation:Math.random()*180,scale:0,opacity:0,duration:.9,ease:'power2.out',onComplete:()=>s.remove()})}},{passive:true});
if(!ST)return;
// layered parallax: floating ingredient layers
function layers(sel,list,o){const p=document.querySelector(sel);if(!p)return;p.dataset.lyr=1;if(getComputedStyle(p).position=='static')p.style.position='relative';
list.forEach((e,i)=>{const s=document.createElement('span');s.className='px2';s.textContent=e;s.style.cssText=`left:${(6+i*19)%90}%;top:${(10+i*31)%78}%;font-size:${2+i%3}rem;opacity:${o}`;p.append(s);
gsap.to(s,{y:(i%2?-1:1)*(70+i*40),rotation:(i%2?1:-1)*45,ease:'none',scrollTrigger:{trigger:p,start:'top bottom',end:'bottom top',scrub:true}})})}
layers('#kit .kv',['☕','🌶️','🥐','🍕','🫘'],.9);layers('#din',['🥤','🍰','🍜','🧄'],.3);layers('#book',['🍋','🍃','⭐','🍪'],.3);layers('#ord',['🌶️','🫘','🍃'],.22);
// vertical sideways text
[['#ord','ORDER ✦ ORDER ✦ ORDER'],['#din','COFFEE ✦ FOOD ✦ FRIENDS'],['#sk','HIDEOUT ✦ HIDEOUT']].forEach(([s,t])=>{const p=document.querySelector(s);if(!p)return;if(getComputedStyle(p).position=='static')p.style.position='relative';const v=document.createElement('div');v.className='vt';v.textContent=t;p.prepend(v);
gsap.fromTo(v,{yPercent:0},{yPercent:-45,ease:'none',scrollTrigger:{trigger:p,start:'top bottom',end:'bottom top',scrub:1}})});
// 3D entrances
gsap.from('.nc',{y:80,rotationX:-30,transformPerspective:900,opacity:0,stagger:.1,duration:.9,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'#mt',start:'top 88%'}});
gsap.from('.st>div',{scale:.7,opacity:0,y:60,stagger:.07,duration:.8,ease:'back.out(1.5)',clearProps:'transform,opacity',scrollTrigger:{trigger:'#st',start:'top 85%'}});
gsap.from('#bkg',{y:90,rotationX:12,transformPerspective:1200,opacity:0,duration:1,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'#bkg',start:'top 88%'}});
// gallery: parallax inside frames + clip reveal
document.querySelectorAll('.gal figure').forEach(f=>{gsap.fromTo(f.querySelector('img'),{yPercent:-9},{yPercent:9,ease:'none',scrollTrigger:{trigger:f,start:'top bottom',end:'bottom top',scrub:true}})});
gsap.from('.gal figure',{clipPath:'inset(100% 0% 0% 0%)',stagger:.12,duration:1.1,ease:'power3.out',clearProps:'clipPath',scrollTrigger:{trigger:'.gal',start:'top 85%'}});
// line-by-line paragraph reveal
function lines(el){const w=el.textContent.trim().split(/\s+/);el.innerHTML=w.map(x=>`<span class="w">${x}</span>`).join(' ');let top=-1;const rows=[];el.querySelectorAll('.w').forEach(s=>{if(s.offsetTop!==top){rows.push([]);top=s.offsetTop}rows[rows.length-1].push(s.textContent)});
el.innerHTML=rows.map(r=>`<span class="ln"><span class="li2">${r.join(' ')}</span></span>`).join('');
gsap.from(el.querySelectorAll('.li2'),{yPercent:110,stagger:.14,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}})}
const go=()=>{['.kv p','#din>p','.bh p','#fs .ct p'].forEach(s=>{const e=document.querySelector(s);if(e)lines(e)});ST.refresh()};
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(go,300));
// scroll-triggered receipt demo
const fp=n=>P.find(x=>x[0].toLowerCase()==n.toLowerCase()),it=[fp('Hideout Signature Coffee'),fp('Hideout Loaded Veg Pizza')].filter(Boolean);let last=-1;
window.rcpt=s=>{if(s===last||!it.length)return;last=s;const rc=document.getElementById('rc'),sum=it.reduce((a,x)=>a+x[1],0);
rc.innerHTML=`<ul>${it.slice(0,s==0?1:2).map(x=>`<li><span>1× ${x[0]}</span><span>${R2(x[1])}</span></li>`).join('')}</ul>`+(s>=1?`<div class="tt2"><span>Total</span><span>${R2(sum)}</span></div>`:'')+`<small>${['Picking from the menu…','Sent to the kitchen','Plated and on its way','Served. Enjoy!'][s]}</small>`;
gsap.from('#rc li:last-child,#rc small',{x:-24,opacity:0,duration:.5,ease:'power3.out'})};rcpt(0);
})();
