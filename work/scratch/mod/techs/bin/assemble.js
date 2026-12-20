const fs=require('fs');const D='/tmp/claude-0/s/355711483429/scratchpad/mod/techs/parts/';
const roster=new Set(fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/mod/roster.txt','utf8').split('\n').filter(Boolean).map(l=>l.split('|')[0]));
const mods=new Set(JSON.parse(fs.readFileSync('/home/user/rig-archive/data/mods.json','utf8')).mods.map(m=>m.id));
const techs=[];let bad=0;
for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.json')).sort()){
  let t;try{t=JSON.parse(fs.readFileSync(D+f,'utf8'))}catch(e){console.log('PARSE',f,e.message);bad++;continue}
  for(const k of ['id','name','ko','kind','life','base','role','bio','clients','clientNames','products','mods','sources']) if(!(k in t)) {console.log('MISSING',f,k);bad++}
  if(!['amp','guitar','bass','fx','keys','drum','mixed'].includes(t.kind)){console.log('KIND',f);bad++}
  for(const c of t.clients) if(!roster.has(c)){console.log('ROSTER?',t.id,c);bad++}
  for(const m of t.mods) if(!mods.has(m)){console.log('MOD?',t.id,m);bad++}
  for(const s of t.sources) if(!/^https:\/\//.test(s.url)){console.log('URL',t.id,s.url);bad++}
  for(const s of t.bio) if(/[^다.)」』'"]$/.test(s.trim())) console.log('ENDING?',t.id,s.slice(-15));
  techs.push(t);
}
const out=JSON.stringify({techs},null,1);
fs.writeFileSync('/tmp/claude-0/s/355711483429/scratchpad/mod/techs.json',out);
JSON.parse(fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/mod/techs.json','utf8'));
console.log('techs',techs.length,'problems',bad);
