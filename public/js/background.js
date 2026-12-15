// Background: three.js scene (flowing shader gradient + 3D coffee beans), CSS fallback
(()=>{
let mx=0,my=0,vel=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
if(window.ScrollTrigger)ScrollTrigger.create({onUpdate:s=>vel=s.getVelocity()});
function fallback(){const E=['☕','🌶️','🥐','🍕','🫘','🍃','⭐','🍋','🍰','🥤','🍜','🧄'];const bg=document.createElement('div');bg.id='bgfx';bg.setAttribute('aria-hidden','true');
bg.innerHTML='<i class="bl b1"></i><i class="bl b2"></i><i class="bl b3"></i>'+Array.from({length:18},(_,i)=>`<span class="dd" style="left:${(i*37+11)%96}%;top:${(i*53+7)%94}%">${E[i%E.length]}</span>`).join('');document.body.prepend(bg);
if(window.gsap)bg.querySelectorAll('.dd').forEach((e,i)=>gsap.to(e,{y:`+=${30+i%4*10}`,rotation:(i%2?-1:1)*30,duration:5+i%6,yoyo:true,repeat:-1,ease:'sine.inOut'}))}
function three(){
const cv=document.createElement('canvas');cv.id='bgfx';cv.setAttribute('aria-hidden','true');
const rn=new THREE.WebGLRenderer({canvas:cv,antialias:true});if(!rn.getContext())throw new Error('no webgl');
rn.setPixelRatio(Math.min(devicePixelRatio,1.75));rn.setSize(innerWidth,innerHeight);document.body.prepend(cv);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,innerWidth/innerHeight,.1,100);cam.position.z=16;
const bgm=new THREE.ShaderMaterial({uniforms:{t:{value:0},s:{value:0}},depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.999,1.);}',fragmentShader:'varying vec2 v;uniform float t,s;void main(){vec2 p=v*2.-1.;float a=sin(p.x*2.+t*.3+s)+sin(p.y*3.-t*.25-s*.5)+sin((p.x+p.y)*2.5+t*.2);vec3 c=mix(vec3(.965,.925,.86),vec3(.95,.70,.24),smoothstep(-1.,2.2,a)*.40);c=mix(c,vec3(.93,.54,.41),smoothstep(1.,3.,a)*.35);gl_FragColor=vec4(c,1.);}'});
const pl=new THREE.Mesh(new THREE.PlaneGeometry(2,2),bgm);pl.frustumCulled=false;pl.renderOrder=-1;sc.add(pl);
sc.add(new THREE.AmbientLight(0xfff1dc,.85));const dl=new THREE.DirectionalLight(0xffd9a0,1.15);dl.position.set(5,8,6);sc.add(dl);const pt=new THREE.PointLight(0xf2b33d,1.2,40);pt.position.set(-6,-3,6);sc.add(pt);
const N=innerWidth<760?34:72,g=new THREE.SphereGeometry(.5,20,14);g.scale(1,.68,.52);
const bm=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0x4b2a17,roughness:.4,metalness:.15}),N),cm=new THREE.InstancedMesh(new THREE.BoxGeometry(.9,.05,.07),new THREE.MeshStandardMaterial({color:0x1a0d06,roughness:.8}),N);sc.add(bm,cm);
const B=Array.from({length:N},()=>({x:(Math.random()-.5)*36,y:(Math.random()-.5)*22,z:-6+Math.random()*10,s:.5+Math.random()*.9,rx:Math.random()*6,ry:Math.random()*6,vx:(Math.random()-.5)*.4,vy:.15+Math.random()*.3,vr:(Math.random()-.5)*.8}));
const d=new THREE.Object3D(),d2=new THREE.Object3D();
addEventListener('resize',()=>{rn.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});
const tick=(t,dt)=>{const q=Math.min(dt/1000,.05);bgm.uniforms.t.value=t;bgm.uniforms.s.value=scrollY*.0015;
cam.position.x+=(mx*2.4-cam.position.x)*.05;cam.position.y+=(-my*1.6-cam.position.y)*.05;cam.lookAt(0,0,0);
B.forEach((b,i)=>{b.y+=b.vy*q+vel*q*.0006*(b.z+8)/10;b.x+=b.vx*q;if(b.y>12)b.y=-12;if(b.y<-12)b.y=12;if(b.x>19)b.x=-19;if(b.x<-19)b.x=19;
d.position.set(b.x,b.y,b.z);d.rotation.set(b.rx+=b.vr*q+vel*q*.0004,b.ry+=b.vr*.7*q,0);d.scale.setScalar(b.s);d.updateMatrix();bm.setMatrixAt(i,d.matrix);
d2.position.copy(d.position);d2.rotation.copy(d.rotation);d2.scale.copy(d.scale);d2.translateY(.33*b.s);d2.updateMatrix();cm.setMatrixAt(i,d2.matrix)});
bm.instanceMatrix.needsUpdate=true;cm.instanceMatrix.needsUpdate=true;rn.render(sc,cam)};
if(window.gsap)gsap.ticker.add(tick);else{let l=0;const f=t=>{tick(t/1000,l?t-l:16);l=t;requestAnimationFrame(f)};requestAnimationFrame(f)}}
try{if(!window.THREE)throw 0;three()}catch(e){fallback()}
})();
