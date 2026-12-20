const fs=require('fs');const path=require('path');
const dir=__dirname;let all=[];
for(const f of fs.readdirSync(dir).filter(f=>/^e\d+\.js$/.test(f)).sort()){all=all.concat(require(path.join(dir,f)));}
const ids=new Set();for(const e of all){if(ids.has(e.id))throw new Error('dup '+e.id);ids.add(e.id);
 for(const k of ['id','artist','artistName','artistKo','nick','cat','base','mods','by','when','approx','why','used','fate','result','sources']) if(!(k in e)) throw new Error(e.id+' missing '+k);
 if(!e.sources.length) throw new Error(e.id+' no sources');}
const out='/tmp/claude-0/s/355711483429/scratchpad/mod/out-A-fender.json';
fs.writeFileSync(out,JSON.stringify(all,null,1));JSON.parse(fs.readFileSync(out,'utf8'));console.log('wrote',all.length,[...ids].join(' '));
