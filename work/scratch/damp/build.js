const fs=require('fs');
const files=fs.readdirSync(__dirname).filter(f=>/^e\d+\.js$/.test(f)).sort();
let all=[];
for(const f of files){ all=all.concat(require('./'+f)); }
const ids=new Set();
for(const e of all){ if(ids.has(e.id)) throw new Error('dup '+e.id); ids.add(e.id);
  for(const k of ['id','artist','artistName','artistKo','nick','cat','base','mods','by','when','approx','why','used','fate','result','sources']) if(!(k in e)) throw new Error(e.id+' missing '+k);
  if(e.cat!=='amp') throw new Error('cat '+e.id);
  if(!e.sources.length) throw new Error('nosrc '+e.id);
}
const out='/tmp/claude-0/s/355711483429/scratchpad/mod/out-D-amp.json';
fs.writeFileSync(out, JSON.stringify(all,null,2));
JSON.parse(fs.readFileSync(out,'utf8'));
console.log(all.length,'entries'); console.log(all.map(e=>e.id).join(', '));
