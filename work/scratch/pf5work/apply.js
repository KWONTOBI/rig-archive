// usage: node apply.js <editsfile.json> <outfile>
const fs=require('fs');
const inp=fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/pf/in-5.jsonl','utf8').trim().split('\n').map(l=>JSON.parse(l));
const map=new Map(inp.map(o=>[o.i,o.s]));
const edits=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const out=[];let bad=0;
for(const [i,pairs] of edits){
  let s=map.get(i); if(s===undefined){console.error('missing id',i);bad++;continue;}
  for(const [a,b] of pairs){ if(!s.includes(a)){console.error('not found',i,a);bad++;continue;} s=s.replace(a,b);}
  if(s!==map.get(i)) out.push({i,after:s});
}
fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));
console.log('wrote',out.length,'bad',bad);
