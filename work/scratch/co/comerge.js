// Merge agent outputs into /home/user/rig-archive/data/companies.json
const fs=require('fs');const D='/home/user/rig-archive/data/';
const CO=require('./companies.js');const KN=new Map(CO.map(c=>[c.id,c]));
const R=require(D+'rigs.json');const GEAR={...require('./coregear.js'),...R.gear};
const GCO=JSON.parse(fs.readFileSync(__dirname+'/gearco.json','utf8'));
const https=u=>{u=String(u||'').trim();if(/^http:\/\//.test(u))u='https://'+u.slice(7);return /^https:\/\/[^\s]+$/.test(u)?u:''};
const str=(x,n=600)=>String(x??'').replace(/\s+/g,' ').trim().slice(0,n);
const num=x=>Number.isFinite(+x)&&+x>0?Math.round(+x):null;
const arr=x=>Array.isArray(x)?x:[];
const out=[],warn=[],seen=new Set();
const files=fs.readdirSync(D).filter(f=>/^co-b\d+\.json$/.test(f)).sort();
for(const f of files){let a;try{a=JSON.parse(fs.readFileSync(D+f,'utf8'))}catch(e){warn.push(f+' PARSE '+e.message);continue}
 if(!Array.isArray(a)&&Array.isArray(a.companies))a=a.companies;
 for(const c of a){const k=KN.get(c.id);if(!k){warn.push(f+' unknown id '+c.id);continue}if(seen.has(c.id)){warn.push('dup '+c.id);continue}seen.add(c.id);
  const tl=arr(c.timeline).map(t=>({y:num(t.y),approx:!!t.approx||undefined,t:str(t.t,500),kind:['corp','product','first'].includes(t.kind)?t.kind:'corp',match:arr(t.match).map(m=>str(m,60)).filter(m=>m.length>=2).slice(0,6),by:t.by?str(t.by,120):undefined})).filter(t=>t.y&&t.t).sort((x,y)=>x.y-y.y);
  for(const t of tl)if(!t.match.length)delete t.match;
  const links=arr(c.links).map(l=>({to:String(l.to||''),rel:String(l.rel||''),y:num(l.y),note:str(l.note,300)})).filter(l=>{const ok=KN.has(l.to)&&l.to!==c.id&&['parent','child','people','influence','oem'].includes(l.rel);if(!ok)warn.push(c.id+' bad link '+JSON.stringify(l));return ok});
  out.push({id:c.id,name:str(c.name||k.name,80),ko:str(c.ko||k.ko,60),kinds:k.kinds,country:str(c.country,30),city:str(c.city,60),founded:num(c.founded),ended:num(c.ended),status:['active','defunct','revived'].includes(c.status)?c.status:(c.ended?'defunct':'active'),
   founders:arr(c.founders).map(x=>str(x,80)).filter(Boolean),blurb:str(c.blurb,700),
   owners:arr(c.owners).map(o=>({from:num(o.from),to:num(o.to),name:str(o.name,80)})).filter(o=>o.name),
   people:arr(c.people).map(p=>({name:str(p.name,80),ko:str(p.ko,60),role:str(p.role,60),note:str(p.note,300)})).filter(p=>p.name),
   timeline:tl,links,firsts:arr(c.firsts).map(x=>str(x,200)).filter(Boolean),
   sources:arr(c.sources).map(s=>({title:str(s.title,160),url:https(s.url)})).filter(s=>s.url).slice(0,8)});
 }}
const missing=CO.filter(c=>!seen.has(c.id)).map(c=>c.id);
let firsts=[];
for(const f of ['firsts-a.json','firsts-b.json']){if(!fs.existsSync(D+f)){warn.push('missing '+f);continue}let a;try{a=JSON.parse(fs.readFileSync(D+f,'utf8'))}catch(e){warn.push(f+' PARSE');continue}
 for(const x of a){if(!x.title||!num(x.y))continue;firsts.push({id:str(x.id,80)||('f'+firsts.length),group:str(x.group,20),title:str(x.title,80),y:num(x.y),approx:!!x.approx||undefined,product:str(x.product,160),company:KN.has(x.company)?x.company:null,companyName:str(x.companyName,120),
  people:arr(x.people).map(p=>({name:str(p.name,80),ko:str(p.ko,60),role:str(p.role,60)})).filter(p=>p.name),t:str(x.t,900),
  rivals:arr(x.rivals).map(r=>({y:num(r.y),what:str(r.what,160),note:str(r.note,300)})).filter(r=>r.what),
  match:arr(x.match).map(m=>str(m,60)).filter(m=>m.length>=2).slice(0,6),sources:arr(x.sources).map(s=>({title:str(s.title,160),url:https(s.url)})).filter(s=>s.url).slice(0,6)})}}
firsts.sort((a,b)=>a.y-b.y);
// unique first ids
const fid=new Set();for(const f of firsts){while(fid.has(f.id))f.id+='-2';fid.add(f.id)}
// gearco limited to existing companies with data
const gearco={};for(const [g,c] of Object.entries(GCO))if(seen.has(c))gearco[g]=c;
// match diagnostics
const byCo={};for(const [g,c] of Object.entries(gearco))(byCo[c]=byCo[c]||[]).push(g);
let hit=0,miss=0;const missT=[];
for(const c of out)for(const t of c.timeline)if(t.match){const ts=t.match.map(m=>m.toLowerCase());const n=(byCo[c.id]||[]).filter(g=>ts.some(m=>(GEAR[g].name||'').toLowerCase().includes(m))).length;if(n)hit++;else{miss++;}}
// coverage of archive gear by timeline matches
let covered=0;for(const c of out){const ms=c.timeline.flatMap(t=>t.match||[]).map(m=>m.toLowerCase());for(const g of byCo[c.id]||[])if(ms.some(m=>(GEAR[g].name||'').toLowerCase().includes(m)))covered++}
const ids=new Set(out.map(c=>c.id));const rd=f=>{try{return JSON.parse(fs.readFileSync(D+f,'utf8'))}catch(e){return null}};
const S=l=>arr(l).map(x=>({title:str(x&&x.title,200),url:https(x&&x.url)})).filter(x=>x.url);
const coF=(o,k,nk)=>{if(o[k]&&!ids.has(o[k])){o[nk]=o[nk]||o[k];o[k]=null}};
const circuits=[...arr((rd('x-circuits-a.json')||{}).families),...arr((rd('x-circuits-b.json')||{}).families)].filter(f=>f&&f.id&&arr(f.nodes).length).map(f=>{
 f.nodes=arr(f.nodes).filter(n=>n&&n.id&&n.name).map(n=>{coF(n,'co','coName');n.sources=S(n.sources);n.by=arr(n.by).filter(x=>typeof x==='string');if(!n.sources.length)warn.push('circuit node no src '+f.id+'/'+n.id);return n});
 f.edges=arr(f.edges).filter(e=>e&&f.nodes.some(n=>n.id===e.from)&&f.nodes.some(n=>n.id===e.to)).map(e=>{e.sources=S(e.sources);return e});f.sources=S(f.sources);return f});
const groups=arr((rd('x-groups.json')||{}).groups).filter(g=>g&&g.id&&arr(g.holdings).length).map(g=>{coF(g,'co','coName');g.holdings=arr(g.holdings).map(h=>{coF(h,'co','coName');h.sources=S(h.sources);if(!h.sources.length)warn.push('group holding no src '+g.id+'/'+(h.co||h.coName));return h});g.sources=S(g.sources);return g});
let korea=rd('x-korea.json');if(korea){for(const k of ['chapters','timeline','oem','companies','people'])korea[k]=arr(korea[k]).map(x=>{x.sources=S(x.sources);if(x.co&&typeof x.co==='string')coF(x,'co','coName');if(Array.isArray(x.co))x.co=x.co.filter(i=>ids.has(i));coF(x,'maker','makerName');coF(x,'brand','brandName');return x});korea.sources=S(korea.sources)}
console.log('circuits',circuits.length,'nodes',circuits.reduce((n,f)=>n+f.nodes.length,0),'groups',groups.length,'holdings',groups.reduce((n,g)=>n+g.holdings.length,0),'korea',korea?korea.chapters.length+' ch '+korea.timeline.length+' tl '+korea.oem.length+' oem':'-');
fs.writeFileSync(D+'companies.json',JSON.stringify({companies:out,firsts,gearco,circuits,groups,korea}));
console.log('companies',out.length,'missing',missing.join(' ')||'-','firsts',firsts.length);
console.log('timeline items',out.reduce((s,c)=>s+c.timeline.length,0),'links',out.reduce((s,c)=>s+c.links.length,0),'people',out.reduce((s,c)=>s+c.people.length,0));
console.log('match items hitting archive',hit,'not',miss,'| archive gear covered by some timeline item',covered,'/',Object.keys(gearco).length);
console.log('size',fs.statSync(D+'companies.json').size);
if(warn.length)console.log('WARN\n'+warn.join('\n'));
