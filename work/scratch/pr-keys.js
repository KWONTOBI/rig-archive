const fs=require('fs');const H=/[가-힣]/;const cnt={};
function walk(o,k){if(typeof o==='string'){if(H.test(o)&&o.length>=12){cnt[k]=cnt[k]||{n:0,c:0,ex:''};cnt[k].n++;cnt[k].c+=o.length;if(!cnt[k].ex)cnt[k].ex=o.slice(0,60)}}else if(Array.isArray(o))o.forEach(x=>walk(x,k));else if(o&&typeof o==='object')for(const kk in o)walk(o[kk],kk)}
for(const f of ['data/rigs.json','data/companies.json'])walk(JSON.parse(fs.readFileSync(f)),'');
console.log(Object.entries(cnt).sort((a,b)=>b[1].c-a[1].c).map(([k,v])=>k+'\t'+v.n+'\t'+v.c+'\t'+v.ex).join('\n'))
