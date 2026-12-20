const fs=require('fs'),path=require('path');const dir=__dirname;
let all=[];for(const f of fs.readdirSync(dir).filter(f=>/^e\d+\.js$/.test(f)).sort()) all=all.concat(require(path.join(dir,f)));
const ids=new Set();for(const e of all){if(ids.has(e.id))throw "dup "+e.id;ids.add(e.id);}
const out='/tmp/claude-0/s/355711483429/scratchpad/mod/out-R2-kr.json';
fs.writeFileSync(out,JSON.stringify(all,null,1));const chk=JSON.parse(fs.readFileSync(out,'utf8'));console.log('saved',chk.length,chk.map(x=>x.id).join(' '));
