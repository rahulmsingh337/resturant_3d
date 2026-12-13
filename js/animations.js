if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
if(!rm&&window.Lenis){const ls=new Lenis({lerp:.09});ls.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>ls.raf(t*1000));gsap.ticker.lagSmoothing(0)}
if(!rm){
// hero intro
gsap.from('.hc>*',{y:70,opacity:0,stagger:.1,duration:1.1,ease:'power4.out'});
gsap.from('#tbl',{rotation:-50,scale:.55,opacity:0,duration:1.8,ease:'power3.out'});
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
document.querySelectorAll('.t').forEach(e=>gsap.from(e,{y:80,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 88%'}}));
// combo cards
gsap.from('.cd',{y:90,opacity:0,stagger:.12,duration:.9,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'#cg',start:'top 88%'}});
// stacking cards scale back
const scs=[...document.querySelectorAll('.sc')];scs.forEach((c,i)=>{if(scs[i+1])gsap.to(c,{scale:.92,filter:'brightness(.65)',ease:'none',scrollTrigger:{trigger:scs[i+1],start:'top 75%',end:'top 20%',scrub:true}})});
// magnetic buttons
document.querySelectorAll('.btn').forEach(b=>{const x=gsap.quickTo(b,'x',{duration:.4,ease:'power3'}),y=gsap.quickTo(b,'y',{duration:.4,ease:'power3'});b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.35);y((e.clientY-r.top-r.height/2)*.35)});b.addEventListener('pointerleave',()=>{x(0);y(0)})});
}
addEventListener('load',()=>ScrollTrigger.refresh())}
// real 3D model: wok over flame
if(window.THREE){const m=document.querySelector('.m3'),W=150,rn=new THREE.WebGLRenderer({alpha:true,antialias:true});rn.setPixelRatio(Math.min(devicePixelRatio,2));rn.setSize(W,W);m.append(rn.domElement);
const sc=new THREE.Scene(),cm=new THREE.PerspectiveCamera(40,1,.1,20);cm.position.set(0,1.4,4.2);cm.lookAt(0,0,0);
sc.add(new THREE.AmbientLight(0xffffff,.6));const dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(2,4,3);sc.add(dl);const pl=new THREE.PointLight(0xff6a1a,2.2,8);pl.position.set(0,-1.2,.5);sc.add(pl);
const g=new THREE.Group(),mt=new THREE.MeshStandardMaterial({color:0x2a2a2e,metalness:.85,roughness:.3,side:THREE.DoubleSide});
g.add(new THREE.Mesh(new THREE.SphereGeometry(1.3,40,20,0,Math.PI*2,Math.PI/2,Math.PI/2),mt));
const rim=new THREE.Mesh(new THREE.TorusGeometry(1.3,.06,12,48),mt);rim.rotation.x=Math.PI/2;g.add(rim);
const hd=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,1.6,12),new THREE.MeshStandardMaterial({color:0x7a3a12,roughness:.7}));hd.rotation.z=Math.PI/2;hd.position.set(2.0,.05,0);g.add(hd);
const fl=[];for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.22,.9,10),new THREE.MeshBasicMaterial({color:i%2?0xffc23a:0xe8481c}));const a=i/5*6.283;c.position.set(Math.cos(a)*.5,-1.55,Math.sin(a)*.5);c.rotation.x=Math.PI;fl.push(c);g.add(c)}
g.rotation.x=.35;sc.add(g);let ry=0,mxn=0;addEventListener('pointermove',e=>mxn=e.clientX/innerWidth-.5);
if(window.ScrollTrigger)ScrollTrigger.create({start:0,end:'max',onUpdate:s=>ry=s.progress*Math.PI*10});
gsap.ticker.add(t=>{g.rotation.y+=((ry+mxn*1.5)-g.rotation.y)*.08;fl.forEach((c,i)=>{c.scale.y=1+Math.sin(t*9+i*2)*.25;c.position.y=-1.55+Math.sin(t*7+i)*.04});pl.intensity=2+Math.sin(t*11)*.4;rn.render(sc,cm)})}
