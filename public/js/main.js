const $=s=>document.querySelector(s),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),R=n=>'₹'+n.toLocaleString('en-IN');
const D=[["Hideout loaded veg pizza",340,"Continental","🍕","#a8321a","Hideout’s signature pizza, fully loaded with veggies and cheese."],
["Paneer tikka masala",290,"Main course","🍛","#c2701a","Cubed cottage cheese cooked in tandoor and prepared in mild Indian gravy with butter."],
["Dal makhani",250,"Main course","🥘","#5a2a14","Black lentils simmered overnight with spices and tomatoes, finished with cream and butter."],
["Hideout signature coffee",229,"Cold coffee","☕","#4a2a14","The signature cold coffee of Café Hideout. Discover it to love it."],
["Chilly paneer",275,"Chinese","🌶️","#7a2410","Cubes of fried paneer tossed in sweet, sour and spicy chilli sauce."],
["Hideout freak shake",269,"Shakes","🥤","#8a3a5a","Hideout’s original delight with Nutella and ice cream, topped with whipped cream, gems and chocolate."],
["Hideout special chicken biryani",330,"Biryani","🍚","#8a6a1a","Basmati rice cooked with chicken and special herbs."],
["Death by chocolate sundae",220,"Desserts","🍨","#5a2a3a","A decadent brownie with hot chocolate sauce and vanilla ice cream, topped with peanuts and choco chips."]];
$('#tk').innerHTML=Array(2).fill('Café Hideout · Coffee &amp; food ✦ 200+ dishes every day ✦ 10+ outlets ✦ 1 lakh+ guests every month ✦ Veg and non-veg clearly marked ✦ Introducing healthy food ✦ ').join('');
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
const RAW=`#Coffee & tea|☕|#4a2a14
Filter Coffee 99 v
Cappuccino 99 v
Latte 99 v
Mocha 109 v
Flavoured Latte 119 v
Flat White 119 v
Classic Hot Chocolate 149 v
Espresso 99 v
Espresso Doppio 129 v
Americano 99 v
Irish Coffee 119 v
Regular Milk Tea 99 v
Masala / Green / Lemon Tea 120 v
Select Leaf Tea 120 v
Hot Lime Water With Honey 99 v
Cup of Hot Milk 99 v
#Cold drinks|🥤|#1f4a5a
Chill-O-Coffee 189 v
Cafe Frappe 189 v
Irish Frappe 210 v
Choco Frappe 210 v
Hazel Frappe 210 v
Cold Volcano 210 v
Classic Cold Chocolate 179 v
Hideout Signature Coffee 229 v
Iced Mocha 210 v
Iced Latte 210 v
Iced Americano 189 v
Classic Mint Mojito 189 v
Fresh Lime Soda 169 v
Lemon Ice Tea 159 v
Green Apple Soda 169 v
Lemon Spicy 169 v
Litchi Cooler 179 v
Mint Cooler 179 v
Classic Lemonade 159 v
Mango Smoothie 199 v
Strawberry Smoothie 199 v
Blackcurrant Smoothie 199 v
Pineapple Smoothie 199 v
Regular Milk Shake 199 v
Choco Brownie Shake 219 v
Oreo Cookie Shake 219 v
Ferrero Rocher Shake 249 v
Kitkat Shake 219 v
Hideout Freak Shake 269 v
Classic Thick Milk Shake 229 v
Mango Bloom 229 v
Fresh Juice (Pineapple / Watermelon / Orange) 169 v
Redbull 190 v
Packaged Drinking Water 500ml 20 v
Packaged Drinking Water 750ml 50 v
#Snacks & bites|🍟|#7a4a10
Jalapeno Cheesy Nachos 190 v
Veg Nuggets 140 v
Potato Wedges 140 v
French Fries 140 v
Masala Fries 150 v
Chicken Nuggets 170 n
Cheese Special Omelette 180 n
Honey Chilly Potato 279 v
Classic Garlic Bread 140 v
Chilly Cheese Garlic Bread 159 v
Cheese & Corn Garlic Bread 159 v
Masala Garlic Bread 159 v
Plain Maggi 149 v
Cheese Special Maggi 199 v
Mushroom Corn Maggi 199 v
Veg Supreme Maggi 199 v
Chicken Maggi 229 n
Eggy Maggi 199 n
Mumbai Street Sandwich 190 v
Mexican Veg Sandwich 220 v
Mushroom Cheese Grilled Sandwich 220 v
Tandoori Paneer Sandwich 220 v
Classic Cheese Grilled Sandwich 199 v
Mexican Chicken Sandwich 240 n
Smoky Grilled Chicken Sandwich 240 n
Tandoori Chicken Sandwich 250 n
Country Road Chicken Sandwich 270 n
Veg Tikki Burger 139 v
Mexican Veg Burger 159 v
Mexican Chicken Burger 189 n
Kings Veg Burger 199 v
Kings Chicken Burger 220 n
#Starters|🍢|#8a3a10
Cheese Corn Roll 199 v
Spring Roll 199 v
Garlic Paneer Dry 249 v
Chicken Spring Roll 259 n
Lemon Chicken 259 n
Veg Seekh Kabab (8 pcs) 220 v
Dahi Kebab (8 pcs) 220 v
Hara Bhara Kebab (8 pcs) 250 v
Tandoori Soya Chaap (8 pcs) 250 v
Dahi ke Sholay (8 pcs) 250 v
Tandoori Malai Soya Chaap (8 pcs) 270 v
Paneer Tikka (8 pcs) 260 v
Malai Paneer Tikka (8 pcs) 270 v
Chicken Seekh Kabab (8 pcs) 350 n
Chicken Achari Tikka (8 pcs) 350 n
Chicken Lahsuni Tikka (8 pcs) 350 n
Chicken Kali Mirch Tikka (8 pcs) 350 n
Do-Nali Mutton Kebab (8 pcs) 425 n
Tandoori Chicken (4 pcs / half) 375 n
Chicken Reshmi Kebab (8 pcs) 375 n
Chicken Tikka (8 pcs) 375 n
Malai Chicken Tikka (8 pcs) 375 n
Stuffed Tangdi Kabab (4 pcs) 390 n
Mutton Seekh Kabab (8 pcs) 425 n
Tandoori Fish Tikka (8 pcs) 410 n
Ajwaini Fish Tikka (8 pcs) 410 n
Amritsari Fish (8 pcs) 410 n
Kasturi Chicken Kabab (8 pcs) 390 n
#Soups & salads|🥗|#2f5a30
Manchow Soup 175 v
Sweet Corn Soup 175 v
Hot & Sour Soup 175 v
Cream of Tomato Soup 175 v
Cream of Mushroom Soup 175 v
Chicken Manchow Soup 190 n
Hot & Sour Chicken Soup 190 n
Chicken Sweet Corn Soup 190 n
Smoked Chicken & Broccoli Salad 249 n
Classic Fruit Salad 249 v
Caesar Salad Veg 249 v
Caesar Salad Chicken 249 n
Watermelon Feta Cheese Salad 249 v
Onion Salad 100 v
Green Salad 150 v
Russian Salad 190 v
Macaroni Salad 190 v
Cherry Pineapple Salad 190 v
Onion Cucumber Raita 120 v
Boondi Raita 145 v
Pineapple Raita 145 v
#Main course|🍛|#7a2a10
Yellow Dal 210 v
Dal Fry 230 v
Dal Tadka 230 v
Dal Makhani 250 v
Dal Amritsari 270 v
Mix Veg 250 v
Dum Aloo 250 v
Veg Kofta 275 v
Palak Corn 275 v
Mushroom Do Pyaza 275 v
Soya Chaap Curry 290 v
Malai Kofta 290 v
Matar Methi Malai 290 v
Kadhai Paneer 290 v
Mutter Paneer 290 v
Paneer Tikka Masala 290 v
Paneer Butter Masala 290 v
Paneer Lababdar 290 v
Lahori Paneer 290 v
Paneer Do Pyaza 290 v
Egg Curry (2 pcs) 220 n
Kadhai Chicken (4 pcs) 385 n
Chicken Rara (4 pcs) 385 n
Chicken Butter Masala (4 pcs) 385 n
Chicken Tikka Masala (6 pcs) 385 n
Chicken Lababdar (6 pcs) 385 n
Murgh Musallam (4 pcs) 385 n
Handi Lazeez Chicken (4 pcs) 385 n
Murg Banjara (4 pcs) 385 n
Mutton Rogan Josh (4 pcs) 425 n
Mutton Rara (4 pcs) 425 n
Bhuna Mutton (4 pcs) 450 n
Handi Mutton (4 pcs) 450 n
Fish Curry (6 pcs) 450 n
Fish Tawa (6 pcs) 450 n
#Chinese|🥡|#7a1a1a
Manchurian Veg 275 v
Chilly Babycorn 250 v
Corn Salt & Pepper 275 v
Fried Garlic Mushroom 275 v
Chilly Paneer 275 v
Kung Pao Paneer 275 v
Chicken Lollypop 299 n
Kung Pao Chicken 299 n
Chilly Chicken 299 n
Prawn Chilly 410 n
Veg Noodles 199 v
Veg Chilli Garlic Noodles 199 v
Chicken Noodles 220 n
Chicken Chilli Garlic Noodles 220 n
Egg Noodles 199 n
Veg Burnt Garlic Rice 199 v
Veg Fried Rice 199 v
Chicken Burnt Garlic Rice 220 n
Chicken Fried Rice 220 n
Egg Fried Rice 199 n
#Continental|🍕|#a8321a
Queen Margherita Pizza 199 v
Mushroom Corn Pizza 249 v
Tandoori Paneer Pizza 299 v
Mexican Veg Pizza 299 v
Mexican Chicken Pizza 340 n
Tandoori Chicken Pizza 340 n
Hideout Loaded Veg Pizza 340 v
Hideout Loaded Chicken Pizza 360 n
Penne Arrabiata Veg Pasta 240 v
Alfredo Veg Pasta 240 v
Aglio-e-Olio Veg Pasta 270 v
Bolognese Veg Pasta 270 v
Lasagne Veg Pasta 270 v
Penne Arrabiata Chicken Pasta 270 n
Alfredo Chicken Pasta 270 n
Bolognese Chicken Pasta 270 n
Lasagne Chicken Pasta 270 n
Chinese Sizzler Veg 380 v
Continental Sizzler Veg 380 v
Chinese Sizzler Chicken 399 n
Continental Sizzler Chicken 399 n
Gym Lovers Non Veg Protein Bowl 260 n
Gym Lovers Veg Protein Bowl 260 v
Asian Chicken Bowl 260 n
Veg Burrito Bowl 260 v
Teriyaki Chicken Bowl 260 n
Crispy Mushroom Rice Bowl 260 v
Tawa Fried Chicken Tikka Bowl 260 n
Tawa Fried Paneer Tikka Bowl 260 v
#Biryani, rice & breads|🍚|#8a6a1a
Plain Biryani 200 v
Veg Biryani 275 v
Chicken Biryani 290 n
Mutton Biryani 390 n
Hideout Special Chicken Biryani 330 n
Steamed Rice 150 v
Jeera Rice 175 v
Peas Pulao 199 v
Veg Pulao 199 v
Tandoori Roti 40 v
Butter Roti 50 v
Plain Naan 60 v
Butter Naan 65 v
Garlic Naan 75 v
Cheese Naan 85 v
Laccha Paratha 75 v
Pudina Paratha 75 v
Mirchi Paratha 75 v
Paneer Kulcha 80 v
Onion Kulcha 70 v
Mix Kulcha 80 v
#Desserts|🍨|#5a2a3a
Choco Brownie 120 v
Death By Chocolate Sundae 220 v
Brownie Delight 175 v
Fruity Blast 175 v
Choco Fantasy 150 v
Choco Fantasy with Ice Cream 190 v
Brownie Sizzler 240 v`;
const TB=[],P=[];RAW.split('\n').forEach(l=>{if(l[0]=='#'){const[t,e,c]=l.slice(1).split('|');TB.push({t,e,c,i:[]})}else if(l.trim()){const m=l.match(/^(.*) (\d+) ([vn])$/),T=TB[TB.length-1];P.push([m[1],+m[2],T.t,T.e,T.c,'',m[3]]);T.i.push(P.length-1)}});
let tb0=0;const CI={'Cold drinks':'shake','Desserts':'brownie'};
function rows(){$('#ls').innerHTML=TB[tb0].i.map(i=>{const d=P[i];return`<div class="li"><div class="pl" style="--f:${d[4]}">${d[3]}</div><h3><i class="vg ${d[6]}"></i>${d[0]}</h3><span class="pp">${R(d[1])}</span><button data-i="${i}" aria-label="Add ${d[0]}">+</button></div>`}).join('')}
function tabs(){$('#tabs').innerHTML=TB.map((t,i)=>`<button type="button" data-t="${i}" class="${i==tb0?'o':''}">${t.e} ${t.t}</button>`).join('')}
function selTab(i){tb0=i;tabs();rows();if(window.gsap&&typeof rm!=='undefined'&&!rm)gsap.from('#ls .li',{y:24,opacity:0,stagger:.03,duration:.5,clearProps:'all'})}
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)selTab(+b.dataset.t)};
const O={};
function ord(){const ks=Object.keys(O).filter(k=>O[k]);
$('#rt').innerHTML=ks.map((k,j)=>{const a=j/Math.max(ks.length,1)*6.283-1.57,r=ks.length>1?30:0;return`<div class="sp" style="left:${50+Math.cos(a)*r}%;top:${50+Math.sin(a)*r}%"><div class="pl" style="--f:${P[k][4]}">${P[k][3]}</div>${O[k]>1?`<i>×${O[k]}</i>`:''}</div>`}).join('');
$('#tl').innerHTML=ks.length?ks.map(k=>`<li><span>${O[k]}× ${P[k][0]}</span><span>${R(O[k]*P[k][1])}</span></li>`).join(''):'<li>Tap + to place a dish on the table.</li>';
const n=ks.reduce((s,k)=>s+O[k],0),t=ks.reduce((s,k)=>s+O[k]*P[k][1],0);$('#cn').textContent=n+(n==1?' item':' items');$('#tot').textContent=R(t);
$('#ls').querySelectorAll('.q').forEach(e=>e.textContent=O[e.dataset.i]||'')}
tabs();rows();
$('#ls').onclick=e=>{const b=e.target.closest('button');if(b){O[b.dataset.i]=(O[b.dataset.i]||0)+1;ord()}};
$('#tl').onclick=()=>{};
$('#ob').onclick=()=>{const ks=Object.keys(O).filter(k=>O[k]);if(!ks.length)return;$('#po').textContent='Pre-order · '+$('#tot').textContent+' · '+ks.map(k=>O[k]+'× '+P[k][0]).join(', ');document.getElementById('book').scrollIntoView({behavior:'smooth'})};ord();
// combos
$('#cg').innerHTML=TB.map((t,i)=>`<article class="cd" data-t="${i}" tabindex="0"><div class="im" style="--g:${CI[t.t]?`linear-gradient(#0000 40%,#0007),url(images/cafe/${CI[t.t]}.webp) center/cover`:t.c}"><span class="wide">${t.i.length} items</span>${CI[t.t]?'':t.e}</div><div><h3>${t.t}</h3><p>${t.i.slice(0,3).map(k=>P[k][0]).join(' · ')}</p><b>From ${R(Math.min(...t.i.map(k=>P[k][1])))}</b><em>Order</em></div></article>`).join('');
$('#cg').onclick=e=>{const c=e.target.closest('.cd,.nc,.tl');if(c){selTab(+c.dataset.t);document.getElementById('ord').scrollIntoView({behavior:'smooth'})}};
// strips
const S=[["Our café","#4a2a14","","front"],["Inside","#4a2a14","","inside"],["Shakes","#7a3a5a","","shake"],["Desserts","#5a2a3a","","brownie"],["Long table","#4a2a14","","table"],["Biryani","#8a6a1a","🍚"],["Tandoori","#9a3a10","🍢"],["Main course","#6a2a10","🍛"]];
$('#st').innerHTML=S.map((s,i)=>`<div class="${i==1?'o':''}" style="--g:${s[3]?`linear-gradient(#0000 55%,#000a),url(images/cafe/${s[3]}.webp) center/cover`:s[1]}" tabindex="0"><i>${s[2]}</i><span>${s[0]}</span></div>`).join('');
const sts=[...$('#st').children],op=e=>sts.forEach(x=>x.classList.toggle('o',x==e));
sts.forEach(e=>{e.onmouseenter=()=>matchMedia('(hover:hover)').matches&&op(e);e.onclick=()=>op(e);e.onkeydown=k=>k.key=='Enter'&&op(e)});
// reel
const K=[["Hideout Signature Coffee","#5a3a1a",229,"☕"],["Hideout Freak Shake","#8a3a5a",269,"🥤"],["Ferrero Rocher Shake","#6a3a1a",249,"🍫"],["Classic Mint Mojito","#1f6a4a",189,"🍃"],["Litchi Cooler","#a84a6a",179,"🍹"],["Cold Volcano","#4a2a1a",210,"🌋"],["Mango Smoothie","#c2701a",199,"🥭"],["Irish Frappe","#3a4a5a",210,"🧋"]];
$('#trk').innerHTML=K.map((k,i)=>`<div class="cc" style="--g:${k[1]};--r:${(i%2?1:-1)*2}deg"><b>${String(i+1).padStart(2,'0')}</b><i>${k[3]}</i><p>₹${k[2]}</p><h3>${k[0]}</h3></div>`).join('');
$('#rb').innerHTML=Array(2).fill(K.map(k=>k[0]+' ◆ ').join('')).join('');
// offers
const F=[["Introducing","Healthy","food","Salads from ₹249 · Fit bowls ₹260","🥗","Fresh and filling"],["Our signature","Hideout","signature coffee","Cold coffee at ₹229","☕","Discover it to love it"],["Sweet finish","Desserts &","sundaes","From ₹120","🍨","Brownies, sundaes and more"]];
$('#sl').innerHTML=F.map((f,i)=>`<div class="of ${i?'':'o'}"><div><p class="an">${f[0]}</p><h2>${f[1]}<em>${f[2]}</em></h2><p class="an" style="margin:.8rem 0">${f[3]} · ${f[5]}</p><a class="btn" href="#ord" style="text-decoration:none;display:inline-block">See the menu</a></div><div class="big">${f[4]}</div></div>`).join('')+'<button style="left:12px" id="sp" aria-label="Previous offer">‹</button><button style="right:12px" id="sn" aria-label="Next offer">›</button>';
let oi=0;const os=[...document.querySelectorAll('.of')];$('#dt').innerHTML=F.map(()=>'<i></i>').join('');
function offer(n){oi=(n+3)%3;os.forEach((e,i)=>e.classList.toggle('o',i==oi));[...$('#dt').children].forEach((e,i)=>e.classList.toggle('o',i==oi))}offer(0);
$('#sp').onclick=()=>offer(oi-1);$('#sn').onclick=()=>offer(oi+1);setInterval(()=>offer(oi+1),6000);
// book: real menu pages
const im=n=>`images/menu/${String(n).padStart(2,'0')}.webp`,FR=[19,1,3,5,7,9,11,13,15,17],BK=[0,2,4,6,8,10,12,14,16,18],NL=10;
const CH=['Cover','Coffee','Shakes','Pizza','Soup','Healthy','Tandoori','Mains','Biryani','Salad','Sweets'];
const MOB=matchMedia('(max-width:760px)').matches;let lv=[],bp=0;
$('#ch').innerHTML=CH.map((c,i)=>`<button data-i="${i}">${c}</button>`).join('');
if(MOB){document.body.classList.add('mob');const o=[19,0,...Array.from({length:18},(_,i)=>i+1)];$('#bb').insertAdjacentHTML('afterend',`<div class="pgs" id="pgs">${o.map(n=>`<img src="${im(n)}" alt="Menu page" loading="lazy">`).join('')}</div>`);
$('#ch').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;const g=$('#pgs').children[Math.min(2*i,19)];$('#pgs').scrollTo({left:g.offsetLeft-(innerWidth-g.offsetWidth)/2,behavior:'smooth'})}}
else{$('#bb').innerHTML=FR.map((f,i)=>`<div class="lf"><div class="fc"><img src="${im(f)}" alt="Menu page" ${i<2?'':'loading="lazy"'}></div><div class="fc bz"><img src="${im(BK[i])}" alt="Menu page" ${i<2?'':'loading="lazy"'}></div></div>`).join('');lv=[...document.querySelectorAll('.lf')];
$('#ch').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;const s=$('#bk'),h=s.offsetHeight-innerHeight;scrollTo({top:s.offsetTop+h*i/NL+2,behavior:'smooth'})}}
// fire/steam
const fx=$('#fx');let touched=0,xv=50;const sx=v=>{xv=cl(v,3,97);fx.style.setProperty('--x',xv+'%');$('#hdl').setAttribute('aria-valuenow',Math.round(xv))};
fx.onpointerdown=e=>{touched=1;fx.setPointerCapture(e.pointerId);mv(e)};const mv=e=>{if(touched==1&&e.buttons!==0||e.pointerType=='touch'&&touched)sx((e.clientX-fx.getBoundingClientRect().left)/fx.offsetWidth*100)};fx.onpointermove=mv;
$('#hdl').onkeydown=e=>{touched=1;if(e.key=='ArrowLeft')sx(xv-5);if(e.key=='ArrowRight')sx(xv+5)};
// nights
const N=[["10+ outlets","Growing","#2a1a12","Built with love and passion, one café at a time.","-3deg","🏪"],["1 lakh+ guests","Every month","#8a5a1e","Thank you for the love and support.","2deg","👥"],["200+ dishes","Every day","#a8321a","Prepared in any of our kitchens.","-1deg","🍽️"],["Feedback","Write to us","#2f6b45","rs826748@gmail.com · +91 89898 05836","3deg","💬"],["Great experience","Wishing you","#5a1a1a","From the management, Café Hideout.","-2deg","☕"]];['front','inside','shake',null,'table'].forEach((x,i)=>{N[i][6]=x});
const nh=N.map(n=>`<div class="nc" style="--r:${n[4]}" tabindex="0"><div class="im" style="--g:${n[6]?`url(images/cafe/${n[6]}.webp) center/cover`:n[2]}">${n[6]?'':n[5]}<span>${n[1]}</span></div><h3>${n[0]}<i>↗</i></h3><p>${n[3]}</p></div>`).join('');$('#mt').innerHTML=nh+nh;
$('#mt').onclick=e=>{const c=e.target.closest('.nc');if(!c)return;const w=c.classList.contains('o');document.querySelectorAll('.nc.o').forEach(x=>x.classList.remove('o'));if(!w)c.classList.add('o')};
// booking
const st={d:0,t:'7:30 pm',z:'No preference',g:2},dy=[];for(let i=0;i<7;i++){const x=new Date();x.setDate(x.getDate()+i);dy.push(x)}
const ch=(id,arr,key,fmt,dis)=>{$(id).innerHTML=arr.map((a,i)=>`<button type="button" data-v="${i}" ${dis&&dis(a)?'disabled':''} class="${(key=='d'?st.d==i:st[key]==a)?'o':''}">${fmt(a)}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;st[key]=key=='d'?+b.dataset.v:arr[b.dataset.v];draw()}};
function draw(){ch('#bd',dy,'d',x=>x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),x=>x.getDay()==1);
ch('#bt',['6:00 pm','7:30 pm','9:00 pm','10:30 pm'],'t',x=>x);ch('#bz',['No preference','Quiet corner','Group table'],'z',x=>x);$('#gn').textContent=st.g;
$('#tkt').innerHTML=`<b>${dy[st.d].toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</b> · ${st.t}<br>${st.g} guests · ${st.z}`}
if(dy[0].getDay()==1)st.d=1;draw();
$('#gm').onclick=()=>{st.g=cl(st.g-1,1,20);draw()};$('#gp').onclick=()=>{st.g=cl(st.g+1,1,20);draw()};
$('#rq').onclick=()=>{if(!$('#nm').value.trim()||$('#ph').value.replace(/\D/g,'').length<7){$('#tkt').innerHTML='Add your name and a phone number we can reach you on.';return}$('#tkt').innerHTML+='<br><a href="tel:+918989805836"><b>Call +91 89898 05836 to confirm</b></a>'};
// loop
let rx=0,rw=0;const rl=$('#rl'),tk=$('#trk'),bkS=$('#bk'),rm=false;
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function loop(){const r=rl.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){const p=cl(-r.top/(r.height-innerHeight),0,1),mx=Math.max(0,tk.scrollWidth-innerWidth),tg=-p*mx;rw=(tg-rx)*.1;rx+=rw;tk.style.transform=`translateX(${rx}px)`;tk.style.setProperty('--w',cl(rw*-.05,-6,6)+'deg');$('#pb').style.width=p*100+'%';$('#pn').textContent=String(Math.min(8,Math.floor(p*8)+1)).padStart(2,'0')+' / 08'}
const b=bkS.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>0){const t=cl(-b.top/(b.height-innerHeight),0,1)*10;bp+=(t-bp)*.09;lv.forEach((l,i)=>{const q=ease(cl(bp-i,0,1));l.style.transform=q==0||q==1?`rotateY(${-180*q}deg)`:`rotateY(${-180*q}deg) translateZ(${Math.sin(Math.PI*q)*20}px)`;l.style.zIndex=q>.5?i:20-i;l.style.pointerEvents='none'});
const bx=$('#bb');bx.style.translate=(bp<.5?-25*(1-bp*2):bp>9.5?25*(bp-9.5)*2:0)+'% 0';[...$('#ch').children].forEach((c,i)=>c.classList.toggle('o',Math.round(bp)==i))}
if(!touched&&!rm){sx(50+Math.sin(performance.now()/1500)*40)}
requestAnimationFrame(loop)}loop();
const cu=document.createElement('div');cu.className='cur';document.body.append(cu);let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;const t=e.target;if(!t.closest)return;cu.classList.toggle('h',!!t.closest('a,button,.cd,.nc,.st div'));const c=t.closest('.cd,.nc,.tl');if(c){const b=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*16+'deg');c.style.setProperty('--rx',-((e.clientY-b.top)/b.height-.5)*16+'deg');c.style.setProperty('--sc',1.06)}});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.cd,.nc,.tl');if(c){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg');c.style.setProperty('--sc',1)}});
$('#a0').innerHTML=D.map(d=>`<div class="ac" style="--g:${d[4]}">${d[3]}<p>₹${d[1]}</p><h3>${d[0]}</h3></div>`).join('');
$('#fz').innerHTML=TB.map((t,i)=>`<div data-t="${i}" style="--g:${CI[t.t]?`linear-gradient(#0000 30%,#0009),url(images/cafe/${CI[t.t]}.webp) center/cover`:t.c}">${CI[t.t]?'':t.e}<h3>${t.t}</h3><p>${t.i.length} items</p></div>`).join('');$('#fz').onclick=e=>{const c=e.target.closest('[data-t]');if(c){selTab(+c.dataset.t);document.getElementById('ord').scrollIntoView({behavior:'smooth'})}};
const pxs=[...document.querySelectorAll('.px')],rvs=[...document.querySelectorAll('.rv')],acs=[...document.querySelectorAll('.ac')],dls=[...$('#dl').children],fzs=[...$('#fz').children],cbx=$('#cb');
const pr=id=>{const r=$(id).getBoundingClientRect();return[r,cl(-r.top/(r.height-innerHeight),0,1)]};
function loop2(){cx+=(mx-cx)*.2;cy+=(my-cy)*.2;cu.style.transform=`translate(${cx}px,${cy}px)`;
const y=scrollY,ox=mx/innerWidth-.5,oy=my/innerHeight-.5;
if(!rm)pxs.forEach(e=>{const s=+e.dataset.s;e.style.translate=`${-ox*s*60}px ${-oy*s*60}px`});
let r,p;
[r,p]=pr('#arcS');if(r.top<innerHeight&&r.bottom>0){const t=p*(acs.length-1),R=innerHeight*.95;acs.forEach((e,i)=>{const a=(i-t)*17;e.style.transform=`rotate(${a}deg) translateY(${-R}px) scale(${1+Math.max(0,1-Math.abs(a)/17)*.22})`;e.style.opacity=cl(1.2-Math.abs(a)/60,0,1)})}
[r,p]=pr('#dmS');if(r.top<innerHeight&&r.bottom>0){const s=Math.min(3,Math.floor(p*4));dls.forEach((e,i)=>e.classList.toggle('o',i==s));$('#rg').style.setProperty('--p',p*100);$('#rge').textContent=['📋','👨‍🍳','🍽️','☕'][s];window.rcpt&&rcpt(s)}
const f=$('#fw').getBoundingClientRect();if(f.top<innerHeight&&f.bottom>0){const m=innerWidth/2;fzs.forEach(e=>{const b=e.getBoundingClientRect(),d=Math.min(1,Math.abs(b.left+b.width/2-m)/(innerWidth/2));e.style.setProperty('--k',1.08-d*.35);e.style.setProperty('--o',1-d*.6)})}
requestAnimationFrame(loop2)}loop2();
