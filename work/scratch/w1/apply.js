const fs=require('fs');const D='/tmp/claude-0/s/355711483429/scratchpad/pf/';
const part=process.argv[2];const edits=JSON.parse(fs.readFileSync(0,'utf8'));
const inp=new Map(fs.readFileSync(D+'in-1.jsonl','utf8').trim().split('\n').map(l=>{const o=JSON.parse(l);return [o.i,o.s]}));
const out=new Map();
for(const [i,from,to] of edits){let s=out.has(i)?out.get(i):inp.get(i);if(s===undefined)throw 'no id '+i;
 const n=s.split(from).length-1;if(n!==1)throw `id ${i}: "${from}" occurs ${n}`;s=s.replace(from,()=>to);out.set(i,s);}
const arr=[...out].map(([i,after])=>({i,after}));fs.writeFileSync(D+`out-1.part${part}.json`,JSON.stringify(arr,null,0));
for(const {i,after} of arr)console.log(i,'|',inp.get(i),'\n  =>',after);
