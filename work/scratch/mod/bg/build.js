const fs=require('fs');const path=require('path');
const dir=__dirname;let all=[];
for(const f of fs.readdirSync(dir).filter(f=>/^b\d+\.js$/.test(f)).sort()){all=all.concat(require(path.join(dir,f)));}
const ids=new Set();for(const e of all){if(ids.has(e.id))throw new Error('dup '+e.id);ids.add(e.id);
 for(const k of ['id','artist','artistName','artistKo','nick','cat','base','mods','by','when','approx','why','used','fate','result','sources']) if(!(k in e)) throw new Error(e.id+' missing '+k);}
const out='/tmp/claude-0/s/355711483429/scratchpad/mod/out-B-gibson.json';
fs.writeFileSync(out,JSON.stringify(all,null,2));JSON.parse(fs.readFileSync(out,'utf8'));
console.log(all.length, all.map(e=>e.id).join(', '));
