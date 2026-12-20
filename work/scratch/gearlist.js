const fs=require('fs');const html=fs.readFileSync('/home/user/rig-archive/index.html','utf8');
const src=html.slice(html.indexOf('const GEAR={')+11,html.indexOf('\n};',html.indexOf('const GEAR={'))+2);
const core=eval('('+src+')');const g=require('/home/user/rig-archive/data/rigs.json').gear;
const all={...g,...core};const out=Object.entries(all).map(([id,v])=>({id,name:v.name,maker:v.maker,cat:v.cat}));
fs.writeFileSync('/home/user/rig-archive/img-work/gear.json',JSON.stringify(out));console.log(out.length)
