const CO=require('./companies.js');const R=require("/home/user/rig-archive/data/rigs.json");R.gear={...require("./coregear.js"),...R.gear};
const A=new Map();for(const c of CO)for(const a of c.aliases){if(A.has(a)&&A.get(a)!==c.id)console.error('dup alias',a,A.get(a),c.id);A.set(a,c.id)}
const latin=[...A.keys()].filter(a=>/^[a-z0-9]/.test(a)&&a.length>=3).sort((x,y)=>y.length-x.length);
function co(g){const m=(g.maker||'').split(' · ')[0].trim().toLowerCase();
 const c=[m,m.replace(/\s*\(.*?\)\s*/g,'').trim(),(m.match(/\((.*?)\)/)||[])[1]||''];
 for(const x of c)if(x&&A.has(x))return [A.get(x),'maker'];
 const n=(g.name||'').toLowerCase();
 for(const a of latin)if(n.startsWith(a+' ')||n.startsWith(a+'-')||n===a)return [A.get(a),'name'];
 return [null,m];}
const out={},un={},cnt={};
for(const [k,g] of Object.entries(R.gear)){const [c,how]=co(g);if(c){out[k]=c;cnt[c]=(cnt[c]||0)+1}else un[how]=(un[how]||0)+1}
console.log('mapped',Object.keys(out).length,'of',Object.keys(R.gear).length);
console.log(Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(x=>x.join(':')).join(' '));
console.log('UNMAPPED top:',Object.entries(un).sort((a,b)=>b[1]-a[1]).slice(0,150).map(x=>x.join(':')).join(' | '));
require('fs').writeFileSync('gearco.json',JSON.stringify(out));
