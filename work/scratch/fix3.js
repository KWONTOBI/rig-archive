const fs=require('fs');
const lines=fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/pf/in-9.jsonl','utf8').trim().split('\n').map(JSON.parse);
const m=Object.fromEntries(lines.map(o=>[o.i,o.s]));
const reps={9851:[["양산 모델 생산 공장으로 인천의 공장을","양산 모델 생산처로 인천의 공장을"]]};
const out=[];
for(const [i,rs] of Object.entries(reps)){let s=m[i];for(const [a,b] of rs){if(!s.includes(a))throw i+a;s=s.replace(a,b);}out.push([+i,s]);}
process.stdout.write(JSON.stringify(out));
