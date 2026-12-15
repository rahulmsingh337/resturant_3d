if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
if(!rm&&window.Lenis){const ls=new Lenis({lerp:.09});ls.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>ls.raf(t*1000));gsap.ticker.lagSmoothing(0)}
if(!rm){
// hero intro
gsap.from('.hc>*',{delay:2.1,y:70,opacity:0,stagger:.1,duration:1.1,ease:'power4.out'});
gsap.from('#tbl',{delay:2,rotation:-50,scale:.55,opacity:0,duration:1.8,ease:'power3.out'});
// parallax layers
pxs.forEach(e=>gsap.to(e,{y:-(+e.dataset.s)*220,rotation:(+e.dataset.s)*40,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}}));
// sideways text
gsap.fromTo('#sw1',{xPercent:0},{xPercent:-55,ease:'none',scrollTrigger:{trigger:'.sw',start:'top bottom',end:'bottom top',scrub:1}});
gsap.fromTo('#sw2',{xPercent:-55},{xPercent:0,ease:'none',scrollTrigger:{trigger:'.sw',start:'top bottom',end:'bottom top',scrub:1}});
// pinned heading: char split + line-by-line scrub
const h=document.querySelector('.ep h2');h.innerHTML=h.textContent.split('').map(c=>c==' '?' ':'<span class="ch1">'+c+'</span>').join('');
gsap.from('.ep h2 .ch1',{yPercent:120,opacity:0,rotation:8,stagger:.03,duration:.9,ease:'back.out(1.7)',scrollTrigger:{trigger:'#et',start:'top 60%'}});
const tl=gsap.timeline({scrollTrigger:{trigger:'#et',start:'top top',end:'bottom bottom',scrub:.6}});
rvs.forEach((e,i)=>tl.fromTo(e,{opacity:.12,y:24,filter:'blur(4px)'},{opacity:1,y:0,filter:'blur(0px)',duration:1},i));
// section titles
// combo cards
gsap.from('.cd',{y:90,rotationX:-40,scale:.88,transformPerspective:900,transformOrigin:'50% 100%',opacity:0,stagger:.12,duration:.9,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'#cg',start:'top 88%'}});
// stacking cards scale back
const scs=[...document.querySelectorAll('.sc')];scs.forEach((c,i)=>{if(scs[i+1])gsap.to(c,{scale:.92,filter:'brightness(.65)',ease:'none',scrollTrigger:{trigger:scs[i+1],start:'top 75%',end:'top 20%',scrub:true}})});
// magnetic buttons
document.querySelectorAll('.btn').forEach(b=>{const x=gsap.quickTo(b,'x',{duration:.4,ease:'power3'}),y=gsap.quickTo(b,'y',{duration:.4,ease:'power3'});b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.35);y((e.clientY-r.top-r.height/2)*.35)});b.addEventListener('pointerleave',()=>{x(0);y(0)})});
}
addEventListener('load',()=>ScrollTrigger.refresh())}
// real 3D model: coffee cup with steam
if(window.THREE){const m=document.querySelector('.m3'),W=150,rn=new THREE.WebGLRenderer({alpha:true,antialias:true});rn.setPixelRatio(Math.min(devicePixelRatio,2));rn.setSize(W,W);m.append(rn.domElement);
const sc=new THREE.Scene(),cm=new THREE.PerspectiveCamera(40,1,.1,20);cm.position.set(0,1.4,4.2);cm.lookAt(0,0,0);
sc.add(new THREE.AmbientLight(0xffffff,.6));const dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(2,4,3);sc.add(dl);const pl=new THREE.PointLight(0xf5b400,1.6,8);pl.position.set(0,1.5,2);sc.add(pl);
const g=new THREE.Group(),mt=new THREE.MeshStandardMaterial({color:0xf4efe6,metalness:.1,roughness:.35,side:THREE.DoubleSide});
const cup=new THREE.Mesh(new THREE.CylinderGeometry(1,.7,1.1,40,1,true),mt);cup.position.y=.1;g.add(cup);
const bs=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,.08,40),mt);bs.position.y=-.45;g.add(bs);
const sa=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.2,.1,48),mt);sa.position.y=-.55;g.add(sa);
const cf=new THREE.Mesh(new THREE.CircleGeometry(.93,40),new THREE.MeshStandardMaterial({color:0x3a1f0e,roughness:.3}));cf.rotation.x=-Math.PI/2;cf.position.y=.5;g.add(cf);
const hd=new THREE.Mesh(new THREE.TorusGeometry(.38,.08,12,24,Math.PI*1.3),mt);hd.position.set(1.0,.1,0);hd.rotation.z=-Math.PI*.65;g.add(hd);
const fl=[];for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.SphereGeometry(.14,12,12),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true}));c.position.x=(i-2)*.2;fl.push(c);g.add(c)}
g.rotation.x=.35;sc.add(g);const sp={v:0};m.style.pointerEvents='auto';m.style.cursor='pointer';m.onclick=()=>{gsap.to(sp,{v:sp.v+Math.PI*4,duration:1.8,ease:'power3.out'});gsap.fromTo(g.scale,{x:1,y:1,z:1},{x:1.35,y:1.35,z:1.35,duration:.3,yoyo:true,repeat:1,ease:'back.out(3)'})};let ry=0,mxn=0;addEventListener('pointermove',e=>mxn=e.clientX/innerWidth-.5);
if(window.ScrollTrigger)ScrollTrigger.create({start:0,end:'max',onUpdate:s=>ry=s.progress*Math.PI*10});
gsap.ticker.add(t=>{g.rotation.y+=((ry+mxn*1.5+sp.v)-g.rotation.y)*.08;fl.forEach((c,i)=>{const u=(t*.5+i*.2)%1;c.position.y=.7+u*1.1;c.position.x=(i-2)*.2+Math.sin(t*2+i)*.1;c.material.opacity=.7*(1-u)});pl.intensity=2+Math.sin(t*11)*.4;rn.render(sc,cm)})}
