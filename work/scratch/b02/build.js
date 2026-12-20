const fs=require('fs'),path=require('path');
const dir='/tmp/claude-0/s/355711483429/scratchpad/b02';
const order=JSON.parse(fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/co/in-b02.json','utf8')).map(c=>c.id);
const out=[];
for(const id of order){const f=path.join(dir,id+'.json'); if(fs.existsSync(f)) out.push(JSON.parse(fs.readFileSync(f,'utf8')));}
const dest='/home/user/rig-archive/data/co-b02.json';
fs.writeFileSync(dest,JSON.stringify(out,null,1));
JSON.parse(fs.readFileSync(dest,'utf8'));
console.log('wrote',out.length,'companies:',out.map(c=>c.id+'('+c.timeline.length+')').join(' '));
