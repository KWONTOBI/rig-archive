const fs=require('fs');
let all=[];
for (const f of fs.readdirSync(__dirname).filter(x=>/^e\d+\.js$/.test(x)).sort()) all=all.concat(require(__dirname+'/'+f));
const have=new Set(fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/mod/have-ids.txt','utf8').split('\n').map(l=>l.split('|')[0].trim()).filter(Boolean));
const ids=new Set();
for (const e of all){ if(have.has(e.id)) console.log('DUP have:',e.id); if(ids.has(e.id)) console.log('DUP self:',e.id); ids.add(e.id);
  for (const k of ['id','artist','artistName','artistKo','nick','cat','base','mods','by','when','approx','why','used','fate','result','sources']) if(!(k in e)) console.log('missing',k,e.id);
  if(!e.sources.length) console.log('nosrc',e.id);
  if(e.base.year!==null && typeof e.base.year!=='string') console.log('year type',e.id);
}
const out='/tmp/claude-0/s/355711483429/scratchpad/mod/out-R3-asiakeys.json';
fs.writeFileSync(out, JSON.stringify(all,null,2));
const back=JSON.parse(fs.readFileSync(out,'utf8'));
console.log('wrote',back.length,'entries');
