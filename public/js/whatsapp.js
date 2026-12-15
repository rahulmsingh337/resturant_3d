// WhatsApp booking + ordering (opens a pre-filled chat; no backend needed)
(()=>{const NUM='918989805836',$=s=>document.querySelector(s),fmt=n=>'₹'+n.toLocaleString('en-IN'),url=t=>`https://wa.me/${NUM}?text=${encodeURIComponent(t)}`;
const items=()=>Object.keys(O).filter(k=>O[k]),lines=()=>items().map(k=>`${O[k]}× ${P[k][0]} - ${fmt(O[k]*P[k][1])}`),total=()=>items().reduce((a,k)=>a+O[k]*P[k][1],0);
const open=u=>{const w=window.open(u,'_blank','noopener');return !!w};
// booking
const rq=$('#rq');if(rq){rq.innerHTML='💬 Book on WhatsApp';rq.style.cssText='background:#25D366;color:#06381b;box-shadow:0 8px 20px #25d36655';
rq.onclick=()=>{const n=$('#nm').value.trim(),ph=$('#ph').value.trim();if(!n||ph.replace(/\D/g,'').length<7){$('#tkt').innerHTML='Add your name and a phone number so we can confirm on WhatsApp.';return}
const m=['Hi Café Hideout! I would like to book a table.','',`Name: ${n}`,`Phone: ${ph}`,`Date: ${dy[st.d].toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}`,`Time: ${st.t}`,`Guests: ${st.g}`,`Seating: ${st.z}`];
if(items().length)m.push('','Pre-order:',...lines(),`Total: ${fmt(total())}`);m.push('','Please confirm availability. Thank you!');
const u=url(m.join('\n'));open(u);$('#tkt').innerHTML+=`<br><b style="color:#128c4a">Opening WhatsApp…</b> <a href="${u}" target="_blank" rel="noopener">Tap here if it did not open</a><br><a href="tel:+918989805836">Prefer a call? +91 89898 05836</a>`}}
// order from the ticket
const ob=$('#ob');if(ob){const wo=document.createElement('button');wo.id='wo';wo.className='btn';wo.type='button';wo.innerHTML='💬 Send order on WhatsApp';wo.style.cssText='background:#25D366;color:#06381b';ob.insertAdjacentElement('afterend',wo);
wo.onclick=()=>{if(!items().length){wo.textContent='Add a dish first';setTimeout(()=>wo.innerHTML='💬 Send order on WhatsApp',1600);if(window.gsap)gsap.fromTo(wo,{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.3)'});return}
open(url(['Hi Café Hideout! I would like to place an order.','',...lines(),'',`Total: ${fmt(total())}`,'','Please confirm availability and timing. Thank you!'].join('\n')))}}
// floating chat button
const a=document.createElement('a');a.className='wa-fab';a.href=`https://wa.me/${NUM}?text=${encodeURIComponent('Hi Café Hideout!')}`;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Chat on WhatsApp');a.innerHTML='<span>💬</span><b>Chat on WhatsApp</b>';document.body.append(a);
if(window.gsap)gsap.from(a,{scale:0,rotation:-90,delay:2.4,duration:.8,ease:'back.out(2)'});
})();
