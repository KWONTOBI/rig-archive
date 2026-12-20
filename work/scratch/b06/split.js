const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('/home/user/rig-archive/data/co-b06.json','utf8'));
for(const c of arr) fs.writeFileSync(__dirname+'/'+c.id+'.json', JSON.stringify(c,null,1));
console.log(arr.map(c=>c.id));
