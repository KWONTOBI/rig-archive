// merge data/batch-*.json into data/rigs.json and report problems
const fs=require('fs'),path=require('path');const dir='/home/user/rig-archive/data';
const PRE=['fuzzface','voxwah','univibe','marshall','m412','hiwatt','bigmuff','ts808','echoplex','ds1','ds2','smallclone','twin','bassman','crybaby'];
const CORE=['hendrix','gilmour','srv','page','cobain','frusciante','jaco','jimi-hendrix','david-gilmour','stevie-ray-vaughan','jimmy-page','kurt-cobain','john-frusciante','jaco-pastorius'];
const CATS='guitar acoustic bass pedal round rack amp cab rotary mic keys synth drum console other'.split(' ');
function rk(r){r=String(r);let m;
 if(/supplement/i.test(r))return null;
 if(m=r.match(/^RS250 #(\d+)/))return '롤링스톤 기타리스트 250 · '+m[1]+'위';
 if(m=r.match(/^RS50Bass #(\d+)/))return '롤링스톤 베이시스트 50 · '+m[1]+'위';
 if(m=r.match(/^RS100Drums #(\d+)/))return '롤링스톤 드러머 100 · '+m[1]+'위';
 if(m=r.match(/^MusicRadar27 #(\d+)/))return 'MusicRadar 위대한 키보디스트 · '+m[1]+'위';
 if(m=r.match(/^MusicRadar21stC #(\d+)/))return 'MusicRadar 21세기 키보디스트 · '+m[1]+'위';
 if(m=r.match(/^MusicRadar80s90s #(\d+)/))return 'MusicRadar 80·90년대 키보디스트 · '+m[1]+'위';
 if(/^RS\d/.test(r))return null; return r}
const out={artists:[],gear:{}};const probs=[];const seen=new Set(CORE);
for(const f of fs.readdirSync(dir).filter(f=>/^batch-.*\.json$/.test(f)).sort()){
 let d;try{d=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'))}catch(e){probs.push(f+': parse '+e.message);continue}
 for(const[k,v]of Object.entries(d.gear||{})){if(!out.gear[k]){if(!CATS.includes(v.cat))v.cat='other';out.gear[k]=v}}
 for(const a of d.artists||[]){
  if(seen.has(a.id)){probs.push(f+': dup '+a.id);continue}seen.add(a.id);
  a.id=String(a.id).toLowerCase().replace(/[^a-z0-9-]/g,'-');
  a.eras=(a.eras||[]).filter(e=>e&&+e.from);
  if(!a.eras.length){probs.push(f+': no eras '+a.id);continue}
  for(const e of a.eras){e.chain=e.chain||[];e.other=e.other||[];for(const id of [...e.chain.flat(),...e.other]){if(!(d.gear||{})[id]&&!out.gear[id]&&!PRE.includes(id)){probs.push(f+': missing gear '+id+' in '+a.id)}}}
  if(a.rank){const r=rk(a.rank);if(r)a.rank=r;else delete a.rank}
  a.file=f;out.artists.push(a);
 }
}
// second pass for missing gear defined in later batches
const miss=[];for(const a of out.artists)for(const e of a.eras)for(const id of [...e.chain.flat(),...e.other])if(!out.gear[id]&&!PRE.includes(id))miss.push(a.id+':'+id);
for(const a of out.artists)delete a.file;
fs.writeFileSync(path.join(dir,'rigs.json'),JSON.stringify(out));
const by={};for(const a of out.artists){const k=a.country+'/'+a.part;by[k]=(by[k]||0)+1}
console.log('artists',out.artists.length,'gear',Object.keys(out.gear).length,by,'bytes',fs.statSync(path.join(dir,'rigs.json')).size);
console.log('unresolved gear',miss.length,miss.slice(0,30));console.log(probs.filter(p=>!p.includes('missing gear')).slice(0,30));
