// usage: node check.js  -> merges out-*.json, validates, writes ok.json / flag.json
const fs=require('fs');const D=__dirname;const all=JSON.parse(fs.readFileSync(D+'/all.json'));const byI=new Map(all.map(x=>[x.i,x.s]));
const lat=s=>(s.match(/[A-Za-z0-9]+/g)||[]).join(' ');
const quo=s=>(s.match(/‘[^’]*’|“[^”]*”|「[^」]*」|"[^"]*"|『[^』]*』/g)||[]).sort().join('|');
const HEDGE=['알려져','설이','확인되지','엇갈','전해','추정','증언','주장','듯','가능성','것으로','라고'];
const KEEP=['마샬','신디사이저','리켄배커','아이바니즈','앰페그','비틀스','드레드넛','rig','헨드릭스','일렉트로하모닉스','이븐타이드','무그','사비안','러드윅','질젼','퍼즈 페이스','튜브 스크리머','톤 벤더','메사 부기','도어스','밴 헤일런','잉베이','새트리아니','시모어 던컨'];
const BAN=/마셜|신시사이저|리켄베커|아이바네즈|앰펙|비틀즈|드레드노트|핸드릭스|합니다|입니다|습니다/;
const cnt=(s,w)=>s.split(w).length-1;
const hw=s=>(s.match(/[가-힣]{2,}/g)||[]);
let ok=[],flag=[],files=fs.readdirSync(D).filter(f=>/^out-\d\.json$/.test(f));
for(const f of files){for(const e of JSON.parse(fs.readFileSync(D+'/'+f))){const b=byI.get(e.i);if(b==null){flag.push({f,i:e.i,why:'noid'});continue}const a=e.after;if(typeof a!=='string'||a===b)continue;
 const why=[];if(lat(a)!==lat(b))why.push('latin/num');if(quo(a)!==quo(b))why.push('quote');
 for(const h of HEDGE)if(cnt(a,h)<cnt(b,h))why.push('hedge:'+h);for(const k of KEEP)if(cnt(a,k)!==cnt(b,k))why.push('keep:'+k);
 if(BAN.test(a)&&!BAN.test(b))why.push('ban');const r=a.length/b.length;if(r<0.75||r>1.35)why.push('len');
 // hangul words whose first 2 syllables vanish
 const aw=a;const lost=hw(b).filter(w=>!aw.includes(w.slice(0,2)));if(lost.length)why.push('lost:'+[...new Set(lost)].join(','));
 (why.length?flag:ok).push({f,i:e.i,b,a,why:why.join(' ')})}}
fs.writeFileSync(D+'/ok.json',JSON.stringify(ok,null,0));fs.writeFileSync(D+'/flag.json',JSON.stringify(flag,null,1));
console.log('files',files.join(','),'ok',ok.length,'flag',flag.length);
const t={};flag.forEach(x=>x.why.split(' ').forEach(w=>{w=w.split(':')[0];t[w]=(t[w]||0)+1}));console.log(t);
