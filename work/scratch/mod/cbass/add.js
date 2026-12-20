// usage: node add.js entryfile.json  -> merges into out-C-bass.json by id
const fs=require('fs');const OUT='/tmp/claude-0/s/355711483429/scratchpad/mod/out-C-bass.json';
let arr=fs.existsSync(OUT)?JSON.parse(fs.readFileSync(OUT,'utf8')):[];
const add=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
for(const e of (Array.isArray(add)?add:[add])){const i=arr.findIndex(x=>x.id===e.id); if(i>=0)arr[i]=e; else arr.push(e);}
fs.writeFileSync(OUT,JSON.stringify(arr,null,2));JSON.parse(fs.readFileSync(OUT,'utf8'));console.log('total',arr.length,arr.map(x=>x.id).join(' '));
