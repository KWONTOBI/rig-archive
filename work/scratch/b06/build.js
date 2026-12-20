const fs=require('fs');
const order=JSON.parse(fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/co/in-b06.json','utf8')).map(c=>c.id);
const out=[];
for(const id of order){const p=__dirname+'/'+id+'.json'; if(fs.existsSync(p)) out.push(JSON.parse(fs.readFileSync(p,'utf8')));}
const s=JSON.stringify(out,null,1);
JSON.parse(s);
fs.writeFileSync('/home/user/rig-archive/data/co-b06.json', s+'\n');
console.log(out.map(c=>c.id+':'+c.timeline.length).join(' '));
