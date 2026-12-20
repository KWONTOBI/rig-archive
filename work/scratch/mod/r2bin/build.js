const fs=require('fs');const dir='/tmp/claude-0/s/355711483429/scratchpad/mod/r2bin/';
let all=[];for(const f of fs.readdirSync(dir).filter(f=>/^e\d+\.js$/.test(f)).sort()){all=all.concat(require(dir+f));}
const have=new Set(fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/mod/have-ids.txt','utf8').split(/\s+/));
const ids=new Set();for(const e of all){if(have.has(e.id)||ids.has(e.id))throw 'dup '+e.id;ids.add(e.id);}
const out='/tmp/claude-0/s/355711483429/scratchpad/mod/out-R2-ampcym.json';
fs.writeFileSync(out,JSON.stringify(all,null,2));JSON.parse(fs.readFileSync(out,'utf8'));console.log('ok',all.length,[...ids].join(' '));
