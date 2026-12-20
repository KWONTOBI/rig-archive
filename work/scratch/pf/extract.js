const fs=require('fs');const H=/[가-힣]/;const KEYS=new Set(['note','t','blurb','desc','firsts','intro']);
const set=new Map();
function walk(o,k){if(typeof o==='string'){if(KEYS.has(k)&&H.test(o)&&o.length>=15&&!set.has(o))set.set(o,k)}else if(Array.isArray(o))o.forEach(x=>walk(x,k));else if(o&&typeof o==='object')for(const kk in o)walk(o[kk],kk)}
for(const f of ['data/rigs.json','data/companies.json'])walk(JSON.parse(fs.readFileSync(f)),'');
const all=[...set.keys()].map((s,i)=>({i,s}));let tot=all.reduce((a,b)=>a+b.s.length,0);
const N=9,per=tot/N;let ch=[],cur=[],c=0;for(const x of all){cur.push(x);c+=x.s.length;if(c>=per&&ch.length<N-1){ch.push(cur);cur=[];c=0}}ch.push(cur);
fs.writeFileSync(__dirname+'/all.json',JSON.stringify(all));
ch.forEach((a,k)=>{fs.writeFileSync(__dirname+`/in-${k+1}.jsonl`,a.map(x=>JSON.stringify(x)).join('\n')+'\n');console.log(k+1,a.length,a.reduce((p,q)=>p+q.s.length,0))});console.log('total',all.length,tot)
