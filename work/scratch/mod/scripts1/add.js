const fs=require('fs');const f='/tmp/claude-0/s/355711483429/scratchpad/mod/audit/fix1.json';
let a=fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):[];
const n=JSON.parse(fs.readFileSync(0,'utf8'));
for(const x of (Array.isArray(n)?n:[n])){a=a.filter(y=>y.id!==x.id);a.push(x);}
fs.writeFileSync(f,JSON.stringify(a,null,1));console.log(a.length,'entries');
