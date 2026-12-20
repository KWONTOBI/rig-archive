// sanity checks on data/companies.json
const d=require('/home/user/rig-archive/data/companies.json');const out=[];
for(const c of d.companies){
 if(!c.founded)out.push(c.id+' no founded');
 if(c.ended&&c.founded&&c.ended<c.founded)out.push(c.id+' ended<founded');
 if(c.status==='active'&&c.ended)out.push(c.id+' active but ended '+c.ended);
 if(c.status==='defunct'&&!c.ended)out.push(c.id+' defunct no ended');
 if(!c.blurb)out.push(c.id+' no blurb');
 if(!c.sources.length)out.push(c.id+' NO SOURCES');
 if(c.timeline.length<3)out.push(c.id+' short timeline '+c.timeline.length);
 for(const t of c.timeline){if(t.y>2026)out.push(c.id+' future '+t.y);if(c.founded&&t.y<c.founded-30)out.push(c.id+' early item '+t.y+' '+t.t.slice(0,40))}
 const pn=new Set(c.people.map(p=>p.name.toLowerCase()));
 for(const t of c.timeline)if(t.by)for(const n of t.by.split(/\s*(?:,|&|·|\/|\s+and\s+)\s*/))if(n&&!pn.has(n.toLowerCase()))out.push(c.id+' by not in people: '+n);
 if(/[a-z]{4,} [a-z]{4,} [a-z]{4,}/i.test(c.blurb)&&!/[가-힣]/.test(c.blurb))out.push(c.id+' blurb not Korean');
}
for(const f of d.firsts){if(!f.sources.length)out.push('first '+f.id+' NO SOURCES');if(f.y>2026||f.y<1500)out.push('first '+f.id+' year '+f.y)}
console.log(out.join('\n')||'clean');console.log('groups',[...new Set(d.firsts.map(f=>f.group))].join(','));
console.log('countries',JSON.stringify(d.companies.reduce((m,c)=>(m[c.country]=(m[c.country]||0)+1,m),{})));
