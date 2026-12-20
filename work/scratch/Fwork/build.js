const fs=require('fs');const path='/tmp/claude-0/s/355711483429/scratchpad/Fwork/parts/';
let all=[];for(const f of fs.readdirSync(path).sort()){if(f.endsWith('.json')){const a=JSON.parse(fs.readFileSync(path+f,'utf8'));all=all.concat(a);}}
const ids=new Set();for(const e of all){if(ids.has(e.id))throw 'dup '+e.id;ids.add(e.id);
 for(const k of ['id','artist','artistName','artistKo','nick','cat','base','mods','by','when','approx','why','used','fate','result','sources']) if(!(k in e)) throw e.id+' missing '+k;}
const out='/tmp/claude-0/s/355711483429/scratchpad/mod/out-F-keys.json';
fs.writeFileSync(out,JSON.stringify(all,null,1));JSON.parse(fs.readFileSync(out,'utf8'));console.log(all.length,'entries:',[...ids].join(', '));
