// Highlight the nav link for the section in view and route anchor clicks through Lenis
(()=>{const links=[...document.querySelectorAll('nav a')].map(a=>[a,document.querySelector(a.getAttribute('href'))]).filter(([,s])=>s);
if(!links.length)return;let cur=null;
const hl=[...links].filter(([a])=>!a.classList.contains('btn'));
const upd=()=>{const y=innerHeight*.4;let act=hl[0][0],best=-Infinity;
hl.forEach(([a,s])=>{const t=s.getBoundingClientRect().top;if(t<=y&&t>best){best=t;act=a}});
if(act===cur)return;cur=act;hl.forEach(([a])=>{const on=a===act;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})};
links.forEach(([a,s])=>a.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));
if(window.lenis)window.lenis.scrollTo(s,{offset:0,duration:1.4});else s.scrollIntoView({behavior:'smooth'})}));
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()})();
(()=>{const nav=document.querySelector('nav'),btn=document.getElementById('mn');if(!nav||!btn)return;
const set=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu')};
btn.addEventListener('click',()=>set(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
document.addEventListener('click',e=>{if(!nav.contains(e.target))set(false)});
matchMedia('(min-width:761px)').addEventListener('change',e=>{if(e.matches)set(false)})})();
