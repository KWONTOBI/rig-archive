const fs=require('fs');
const R=[[/마셜/g,'마샬'],[/신시사이저/g,'신디사이저'],[/리켄베커/g,'리켄배커'],[/퍼즈페이스/g,'퍼즈 페이스'],[/튜브스크리머/g,'튜브 스크리머'],[/메사부기/g,'메사 부기'],[/일렉기타/g,'일렉트릭 기타'],[/핸드릭스/g,'헨드릭스']];
let tot={};
for(const f of process.argv.slice(2)){let s=fs.readFileSync(f,'utf8'),t=s;for(const [re,b] of R){const n=(t.match(re)||[]).length;if(n){tot[b]=(tot[b]||0)+n;t=t.replace(re,b)}}if(t!==s)fs.writeFileSync(f,t)}
console.log(tot);
