const fs=require('fs'),path=require('path');
const dir='/tmp/claude-0/s/355711483429/scratchpad/r2tools/e';
const out='/tmp/claude-0/s/355711483429/scratchpad/mod/out-R2-gtrbass.json';
const have=new Set(fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/mod/have-ids.txt','utf8').split(/\s+/).filter(Boolean));
const arr=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort().map(f=>require(path.join(dir,f)));
const ids=new Set();
const keys=["id","artist","artistName","artistKo","nick","cat","base","mods","by","when","approx","why","used","fate","result","sources"];
for(const e of arr){ if(have.has(e.id)||ids.has(e.id)) throw 'dup '+e.id; ids.add(e.id);
 for(const k of keys) if(!(k in e)) throw e.id+' missing '+k; }
fs.writeFileSync(out,JSON.stringify(arr,null,1));
const chk=JSON.parse(fs.readFileSync(out,'utf8')); console.log('ok',chk.length, chk.map(e=>e.id).join(' '));
