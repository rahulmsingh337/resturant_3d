// Regenerates the "Menu at a glance" table in README.md from the RAW menu in public/js/main.js
const fs=require('fs');
const js=fs.readFileSync('public/js/main.js','utf8');
const raw=(js.match(/const RAW=`([\s\S]*?)`;/)||[])[1];
if(!raw){console.error('RAW menu not found');process.exit(1)}
const tabs=[];
raw.split('\n').forEach(l=>{
  if(l[0]==='#'){const[t,e]=l.slice(1).split('|');tabs.push({t,e,n:0,v:0,min:1e9,max:0});return}
  const m=l.match(/^(.*) (\d+) ([vn])$/);if(!m)return;
  const T=tabs[tabs.length-1],p=+m[2];T.n++;if(m[3]==='v')T.v++;T.min=Math.min(T.min,p);T.max=Math.max(T.max,p);
});
const tot=tabs.reduce((a,t)=>a+t.n,0),veg=tabs.reduce((a,t)=>a+t.v,0);
const rows=tabs.map(t=>`| ${t.e} ${t.t} | ${t.n} | ₹${t.min} | ₹${t.max} | ${t.v} / ${t.n-t.v} |`).join('\n');
const block=`| Category | Items | From | Up to | Veg / Non-veg |\n|---|---:|---:|---:|---:|\n${rows}\n| **Total** | **${tot}** | | | **${veg} / ${tot-veg}** |`;
let r=fs.readFileSync('README.md','utf8');
const a='<!--MENU_STATS_START-->',b='<!--MENU_STATS_END-->';
const i=r.indexOf(a),j=r.indexOf(b);if(i<0||j<0){console.error('markers missing');process.exit(1)}
r=r.slice(0,i+a.length)+'\n'+block+'\n'+r.slice(j);
fs.writeFileSync('README.md',r);console.log(`README menu stats updated: ${tot} items in ${tabs.length} categories`);
