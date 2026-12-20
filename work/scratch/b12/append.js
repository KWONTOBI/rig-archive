const fs=require('fs');const out='/home/user/rig-archive/data/co-b12.json';
const arr=JSON.parse(fs.readFileSync(out,'utf8'));
const c=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const i=arr.findIndex(x=>x.id===c.id); if(i>=0)arr[i]=c; else arr.push(c);
const tl=c.timeline; for(let k=1;k<tl.length;k++) if(tl[k].y<tl[k-1].y) console.log('ORDER WARN',c.id,tl[k].y);
fs.writeFileSync(out,JSON.stringify(arr,null,2)+'\n');
JSON.parse(fs.readFileSync(out,'utf8'));
console.log('ok',arr.length,arr.map(x=>x.id+':'+x.timeline.length).join(' '));
