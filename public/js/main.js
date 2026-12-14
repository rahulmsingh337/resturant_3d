const $=s=>document.querySelector(s),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),R=n=>'₹'+n.toLocaleString('en-IN');
const D=[["Truffle xiao long bao",595,"To start","🥟","#d8e5a0","Six soup dumplings, eighteen pleats each, a shaving of black truffle."],
["Red oil wontons",475,"To start","🥘","#c2421f","Silky pork wontons in Sichuan chilli oil and black vinegar."],
["Kung pao prawns",895,"From the wok","🍤","#7a2410","Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper."],
["Fire-tossed pak choi",445,"From the wok","🥬","#2f5a20","Baby pak choi charred in the wok with golden fried garlic."],
["Roast duck",1450,"From the roast","🦆","#8a3a12","Lacquered Cantonese duck, plum sauce, cucumber and spring onion."],
["Dan dan noodles",545,"Noodles and rice","🍜","#a8321a","Chilli-sesame sauce, crisp minced chicken, peanuts."],
["Prawn wok fried rice",625,"Noodles and rice","🍚","#d9a93a","Smoky jasmine rice, egg, pink prawns and a spoon of XO sauce."],
["Mango pomelo sago",395,"Something sweet","🥭","#f2b21a","Mango cream, sago pearls, pomelo and mint."]];
$('#tk').innerHTML=Array(2).fill('Sunset tables open from 5:45 pm ✦ Private beach cabanas for celebrations ✦ Tea pairing menu now pouring ✦ Live wok station every evening ✦ Dim sum brunch, Saturday and Sunday ✦ ').join('');
// hero table
let cur=2,tb=$('#tbl');
tb.innerHTML=D.map((d,i)=>`<div class="dish" data-i="${i}"><div class="pl" style="--f:${d[4]}">${d[3]}</div></div>`).join('');
const ds=[...tb.children];
function hero(){ds.forEach((e,i)=>{const a=(i-cur)*45+180;e.style.transform=`rotate(${a}deg) translateX(36vmin) rotate(${-a}deg)`;e.classList.toggle('act',((i-cur)%8+8)%8===0)});
const d=D[((cur%8)+8)%8];$('#hn').textContent=String(((cur%8)+8)%8+1).padStart(2,'0')+' / 08 · '+d[2];
const w=d[0].split(' ');$('#ht').innerHTML=w.slice(0,2).join(' ')+'<em>'+(w.slice(2).join(' ')||'')+'</em>';$('#hd').textContent=d[5];$('#hp').textContent=R(d[1])}
$('#pv').onclick=()=>{cur--;hero()};$('#nx').onclick=()=>{cur++;hero()};
ds.forEach((e,i)=>e.onclick=()=>{cur+=((i-cur)%8+12)%8-4;hero()});
$('#hv').onclick=()=>document.getElementById('ord').scrollIntoView({behavior:'smooth'});hero();
// order
const O={};
function ord(){const ks=Object.keys(O).filter(k=>O[k]);
$('#rt').innerHTML=ks.map((k,j)=>{const a=j/Math.max(ks.length,1)*6.283-1.57,r=ks.length>1?30:0;return`<div class="sp" style="left:${50+Math.cos(a)*r}%;top:${50+Math.sin(a)*r}%"><div class="pl" style="--f:${D[k][4]}">${D[k][3]}</div>${O[k]>1?`<i>×${O[k]}</i>`:''}</div>`}).join('');
$('#tl').innerHTML=ks.length?ks.map(k=>`<li><span>${O[k]}× ${D[k][0]}</span><span>${R(O[k]*D[k][1])}</span></li>`).join(''):'<li>Tap + to place a dish on the table.</li>';
const n=ks.reduce((s,k)=>s+O[k],0),t=ks.reduce((s,k)=>s+O[k]*D[k][1],0);$('#cn').textContent=n+(n==1?' item':' items');$('#tot').textContent=R(t);
$('#ls').querySelectorAll('.q').forEach(e=>e.textContent=O[e.dataset.i]||'')}
$('#ls').innerHTML=D.map((d,i)=>`<div class="li"><div class="pl" style="--f:${d[4]}">${d[3]}</div><h3>${d[0]}<small>${d[5]}</small></h3><span class="pp">${R(d[1])}</span><button data-i="${i}" aria-label="Add ${d[0]}">+</button></div>`).join('');
$('#ls').onclick=e=>{const b=e.target.closest('button');if(b){O[b.dataset.i]=(O[b.dataset.i]||0)+1;ord()}};
$('#tl').onclick=()=>{};
$('#ob').onclick=()=>{const ks=Object.keys(O).filter(k=>O[k]);if(!ks.length)return;$('#po').textContent='Pre-order · '+$('#tot').textContent+' · '+ks.map(k=>O[k]+'× '+D[k][0]).join(', ');document.getElementById('book').scrollIntoView({behavior:'smooth'})};ord();
// combos
const C=[["Chef’s pick","Dim sum party box","4 baskets · 2 teas · for 2",2180,1690,"🥟","#6a3a1a"],["Signature","Roast duck feast","Half duck · fried rice · 2 cocktails",3450,2750,"🦆","#8a3a12"],["Date night","Wok and spritz for two","2 wok mains · noodles · 2 spritz",2690,2190,"🔥","#2a0c08"],["Group","Sunset table for six","Hotpot · 6 mains · pitcher",8900,6990,"🍲","#3a4a5a"]];
$('#cg').innerHTML=C.map(c=>`<article class="cd"><div class="im" style="--g:${c[6]}"><span class="wide">${c[0]}</span>${c[5]}</div><div><h3>${c[1]}</h3><p>${c[2]}</p><s>${R(c[3])}</s><b>${R(c[4])}</b><em>Save ${R(c[3]-c[4])}</em></div></article>`).join('');
// strips
const S=[["Roast duck","#8a3a12","🦆"],["Dim sum","#3a2a1a","🥟"],["Wok station","#c2410c","🔥"],["Hand-pulled noodles","#3a5a20","🍜"],["Oolong service","#10282f","🍵"],["Sichuan pantry","#7a2a10","🌶️"],["The bar","#4a2a0a","🍸"],["Long tables","#4a1a22","🍽️"]];
$('#st').innerHTML=S.map((s,i)=>`<div class="${i==1?'o':''}" style="--g:${s[1]}" tabindex="0"><i>${s[2]}</i><span>${s[0]}</span></div>`).join('');
const sts=[...$('#st').children],op=e=>sts.forEach(x=>x.classList.toggle('o',x==e));
sts.forEach(e=>{e.onmouseenter=()=>matchMedia('(hover:hover)').matches&&op(e);e.onclick=()=>op(e);e.onkeydown=k=>k.key=='Enter'&&op(e)});
// reel
const K=[["Neon sour","#9a1030"],["Jasmine negroni","#a8602a"],["Oolong fashioned","#5a3a1a"],["Yuzu sunset","#c2701a"],["Lychee spritz","#b8506a"],["Champagne nights","#8a6a2a"],["Sichuan rita","#c2300a"],["Plum old fashioned","#4a1a3a"]];
$('#trk').innerHTML=K.map((k,i)=>`<div class="cc" style="--g:${k[1]};--r:${(i%2?1:-1)*2}deg"><b>${String(i+1).padStart(2,'0')}</b><i>🍸</i><h3>${k[0]}</h3></div>`).join('');
$('#rb').innerHTML=Array(2).fill(K.map(k=>k[0]+' ◆ ').join('')).join('');
// offers
const F=[["Hand-folded","Dim sum","brunch feast","Saturday and Sunday","🥟","Up to 30% off"],["Golden hour","Happy hour","at the bar","Weekdays, 5 to 7 pm","🍹","Two cocktails, one price"],["Sunset","Chef’s","tasting menu","Seven courses, nightly","🥢","Pair it with oolong"]];
$('#sl').innerHTML=F.map((f,i)=>`<div class="of ${i?'':'o'}"><div><p class="an">${f[0]}</p><h2>${f[1]}<em>${f[2]}</em></h2><p class="an" style="margin:.8rem 0">${f[3]} · ${f[5]}</p><a class="btn" href="#book" style="text-decoration:none;display:inline-block">Order now</a></div><div class="big">${f[4]}</div></div>`).join('')+'<button style="left:12px" id="sp" aria-label="Previous offer">‹</button><button style="right:12px" id="sn" aria-label="Next offer">›</button>';
let oi=0;const os=[...document.querySelectorAll('.of')];$('#dt').innerHTML=F.map(()=>'<i></i>').join('');
function offer(n){oi=(n+3)%3;os.forEach((e,i)=>e.classList.toggle('o',i==oi));[...$('#dt').children].forEach((e,i)=>e.classList.toggle('o',i==oi))}offer(0);
$('#sp').onclick=()=>offer(oi-1);$('#sn').onclick=()=>offer(oi+1);setInterval(()=>offer(oi+1),6000);
// book
const L=[["cv","Red Lantern",null,"🏮","The menu"],["Dim sum",[["Truffle xiao long bao",595],["Crystal prawn har gow",545],["Red oil wontons",475],["Golden pot stickers",445]],"Folded by hand every morning","🥟","#d8e5a0"],["From the wok",[["Kung pao prawns",895],["Fire-tossed pak choi",445],["Salt and pepper squid",695],["Black bean beef",795]],"Cooked at full flame","🔥","#c2410c"],["Roast",[["Roast duck, half",1450],["Char siu pork",795],["Crispy pork belly",745],["Soy chicken",695]],"Lacquered and rested","🦆","#8a3a12"]];
const pg=(l)=>`<h3>${l[0]}</h3><p>${l[2]}</p><ul style="padding:0">${l[1].map(x=>`<li>${x[0]}<b>${R(x[1])}</b></li>`).join('')}</ul>`;
const bo=[0,1,2];$('#bb').innerHTML=bo.map(i=>{const f=i?pg(L[i]):`<div><h3 style="font-size:3.4rem;color:var(--ye)">${L[0][1]}</h3><p style="color:#fff">The menu</p><div style="font-size:5rem">🏮</div></div>`;
const b=i<2?`<div class="art" style="--g:${L[i+1][4]}">${L[i+1][3]}</div><h3 style="margin-top:1rem">${L[i+1][0]}</h3>`:`<div class="art" style="--g:#4a1a22">🍵</div><h3 style="margin-top:1rem">Bar and tea</h3>`;
const bk=i?`<div class="art" style="--g:${L[i][4]}">${L[i][3]}</div><h3 style="margin-top:1rem">${L[i][0]}</h3>`:`<h3>Welcome</h3><p>Wok hei is the smoky breath a seasoned wok gives food only at full fire. Everything on these pages is cooked for it.</p>`;
return`<div class="lf"><div class="fc${i?'':' cv'}">${f}</div><div class="fc bz">${i?b:bk}</div></div>`}).join('');
const lv=[...document.querySelectorAll('.lf')];let bp=0;
$('#ch').innerHTML=['Cover','Dim sum','From the wok','Roast'].map((c,i)=>`<button data-i="${i}">${c}</button>`).join('');
$('#ch').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;const s=$('#bk'),h=s.offsetHeight-innerHeight;scrollTo({top:s.offsetTop+h*i/3+2,behavior:'smooth'})};
// fire/steam
const fx=$('#fx');let touched=0,xv=50;const sx=v=>{xv=cl(v,3,97);fx.style.setProperty('--x',xv+'%');$('#hdl').setAttribute('aria-valuenow',Math.round(xv))};
fx.onpointerdown=e=>{touched=1;fx.setPointerCapture(e.pointerId);mv(e)};const mv=e=>{if(touched==1&&e.buttons!==0||e.pointerType=='touch'&&touched)sx((e.clientX-fx.getBoundingClientRect().left)/fx.offsetWidth*100)};fx.onpointermove=mv;
$('#hdl').onkeydown=e=>{touched=1;if(e.key=='ArrowLeft')sx(xv-5);if(e.key=='ArrowRight')sx(xv+5)};
// nights
const N=[["Sunset sessions","Daily","#c2701a","Golden-hour spritzes and live percussion on the deck.","-3deg"],["Red room","The lounge","#7a0d2a","Low light, stirred drinks and a short late menu.","2deg"],["Sichuan rita","Signature","#c2300a","Blood orange, chilli salt rim, a sprig of fire.","-1deg"],["Late night","Weekends","#5a3a2a","Kitchen open till 1 am. Wok mains and sharing plates.","3deg"],["Neon Fridays","Friday","#8a1a8a","DJ sets, neon sours, dancing from ten.","-2deg"]];
const nh=N.map(n=>`<div class="nc" style="--r:${n[4]}" tabindex="0"><div class="im" style="--g:${n[2]}">🍸<span>${n[1]}</span></div><h3>${n[0]}<i>↗</i></h3><p>${n[3]}</p></div>`).join('');$('#mt').innerHTML=nh+nh;
$('#mt').onclick=e=>{const c=e.target.closest('.nc');if(!c)return;const w=c.classList.contains('o');document.querySelectorAll('.nc.o').forEach(x=>x.classList.remove('o'));if(!w)c.classList.add('o')};
// booking
const st={d:0,t:'7:30 pm',z:'Terrace',g:2},dy=[];for(let i=0;i<7;i++){const x=new Date();x.setDate(x.getDate()+i);dy.push(x)}
const ch=(id,arr,key,fmt,dis)=>{$(id).innerHTML=arr.map((a,i)=>`<button type="button" data-v="${i}" ${dis&&dis(a)?'disabled':''} class="${(key=='d'?st.d==i:st[key]==a)?'o':''}">${fmt(a)}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;st[key]=key=='d'?+b.dataset.v:arr[b.dataset.v];draw()}};
function draw(){ch('#bd',dy,'d',x=>x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),x=>x.getDay()==1);
ch('#bt',['6:00 pm','7:30 pm','9:00 pm','10:30 pm'],'t',x=>x);ch('#bz',['Bar counter','Terrace','Lounge','Sunset deck'],'z',x=>x);$('#gn').textContent=st.g;
$('#tkt').innerHTML=`<b>${dy[st.d].toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</b> · ${st.t}<br>${st.g} guests · ${st.z}`}
if(dy[0].getDay()==1)st.d=1;draw();
$('#gm').onclick=()=>{st.g=cl(st.g-1,1,20);draw()};$('#gp').onclick=()=>{st.g=cl(st.g+1,1,20);draw()};
$('#rq').onclick=()=>{if(!$('#nm').value.trim()||$('#ph').value.replace(/\D/g,'').length<7){$('#tkt').innerHTML='Add your name and a phone number we can reach you on.';return}$('#tkt').innerHTML+='<br><b style="color:var(--cr)">Requested. We will call to confirm.</b>'};
// loop
let rx=0,rw=0;const rl=$('#rl'),tk=$('#trk'),bkS=$('#bk'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function loop(){const r=rl.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){const p=cl(-r.top/(r.height-innerHeight),0,1),mx=Math.max(0,tk.scrollWidth-innerWidth),tg=-p*mx;rw=(tg-rx)*.1;rx+=rw;tk.style.transform=`translateX(${rx}px)`;tk.style.setProperty('--w',cl(rw*-.05,-6,6)+'deg');$('#pb').style.width=p*100+'%';$('#pn').textContent=String(Math.min(8,Math.floor(p*8)+1)).padStart(2,'0')+' / 08'}
const b=bkS.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>0){const t=cl(-b.top/(b.height-innerHeight),0,1)*3;bp+=(t-bp)*.09;lv.forEach((l,i)=>{const q=ease(cl(bp-i,0,1));l.style.transform=q==0||q==1?`rotateY(${-180*q}deg)`:`rotateY(${-180*q}deg) translateZ(${Math.sin(Math.PI*q)*20}px)`;l.style.zIndex=q>.5?i:9-i;l.style.pointerEvents='none'});
const bx=$('#bb');bx.style.translate=(bp<.5?-25*(1-bp*2):0)+'% 0';[...$('#ch').children].forEach((c,i)=>c.classList.toggle('o',Math.round(bp)==i))}
if(!touched&&!rm){sx(50+Math.sin(performance.now()/1500)*40)}
requestAnimationFrame(loop)}loop();
const cu=document.createElement('div');cu.className='cur';document.body.append(cu);let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;const t=e.target;if(!t.closest)return;cu.classList.toggle('h',!!t.closest('a,button,.cd,.nc,.st div'));const c=t.closest('.cd');if(c){const b=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*16+'deg');c.style.setProperty('--rx',-((e.clientY-b.top)/b.height-.5)*16+'deg');c.style.setProperty('--sc',1.06)}});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.cd');if(c){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg');c.style.setProperty('--sc',1)}});
$('#a0').innerHTML=D.map(d=>`<div class="ac" style="--g:${d[4]}">${d[3]}<h3>${d[0]}</h3></div>`).join('');
$('#fz').innerHTML=S.map(s=>`<div style="--g:${s[1]}">${s[2]}<h3>${s[0]}</h3></div>`).join('');
const pxs=[...document.querySelectorAll('.px')],rvs=[...document.querySelectorAll('.rv')],acs=[...document.querySelectorAll('.ac')],dls=[...$('#dl').children],fzs=[...$('#fz').children],cbx=$('#cb');
const pr=id=>{const r=$(id).getBoundingClientRect();return[r,cl(-r.top/(r.height-innerHeight),0,1)]};
function loop2(){cx+=(mx-cx)*.2;cy+=(my-cy)*.2;cu.style.transform=`translate(${cx}px,${cy}px)`;
const y=scrollY,ox=mx/innerWidth-.5,oy=my/innerHeight-.5;
if(!rm)pxs.forEach(e=>{const s=+e.dataset.s;e.style.translate=`${-ox*s*60}px ${-oy*s*60}px`});
let r,p;
[r,p]=pr('#arcS');if(r.top<innerHeight&&r.bottom>0){const t=p*(acs.length-1),R=innerHeight*.95;acs.forEach((e,i)=>{const a=(i-t)*17;e.style.transform=`rotate(${a}deg) translateY(${-R}px)`;e.style.opacity=cl(1.2-Math.abs(a)/60,0,1)})}
[r,p]=pr('#dmS');if(r.top<innerHeight&&r.bottom>0){const s=Math.min(3,Math.floor(p*4));dls.forEach((e,i)=>e.classList.toggle('o',i==s));$('#rg').style.setProperty('--p',p*100);$('#rge').textContent=['🔪','🔥','🥘','🍤'][s]}
const f=$('#fw').getBoundingClientRect();if(f.top<innerHeight&&f.bottom>0){const m=innerWidth/2;fzs.forEach(e=>{const b=e.getBoundingClientRect(),d=Math.min(1,Math.abs(b.left+b.width/2-m)/(innerWidth/2));e.style.setProperty('--k',1.08-d*.35);e.style.setProperty('--o',1-d*.6)})}
requestAnimationFrame(loop2)}loop2();
