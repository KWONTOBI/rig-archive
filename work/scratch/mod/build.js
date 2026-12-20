const fs=require('fs');const D=__dirname,OUT='/home/user/rig-archive/data/mods.json';
const roster=new Map(fs.readFileSync(D+'/roster.txt','utf8').trim().split('\n').map(l=>l.split('|')).map(([id,name,ko,part,c])=>[id,{id,name,ko,part,c}]));
const rosterByName=new Map([...roster.values()].flatMap(r=>[[r.name.toLowerCase(),r],[String(r.ko||'').toLowerCase(),r]]));
const R=require('/home/user/rig-archive/data/rigs.json');
// index.html GEAR + rigs gear
const GEAR={...require(D+'/../co/coregear.js'),...R.gear};
const C=require('/home/user/rig-archive/data/companies.json').companies;
const coTxt=fs.readFileSync(D+'/../co/companies.js','utf8').match(/`([\s\S]*?)`/)[1].trim().split('\n').filter(l=>l.includes('|'));
const coAl=[];for(const l of coTxt){const [id,name,ko,,al]=l.split('|');if(!C.some(c=>c.id===id))continue;for(const k of [name,ko,...(al||'').split(',')].filter(Boolean))coAl.push([k.trim().toLowerCase(),id])}
coAl.sort((a,b)=>b[0].length-a[0].length);
const coOf=mk=>{if(!mk)return null;const m=String(mk).toLowerCase();for(const [k,id] of coAl)if(m===k||m.startsWith(k+' ')||m.startsWith(k+'/')||m.startsWith(k+'(')||m.startsWith(k+' ('))return id;return null};
// artist gear sets
const ART=[...R.artists];
const idx=fs.readFileSync('/home/user/rig-archive/index.html','utf8');
const gearOfArtist=id=>{const a=ART.find(x=>x.id===id);if(a)return new Set(a.eras.flatMap(e=>[...(e.chain||[]).flat(),...(e.other||[])]));
 // sample artists: parse from index.html crudely
 const i=idx.indexOf(`{id:'${id}'`);if(i<0)return new Set();const seg=idx.slice(i,idx.indexOf('\n {id:',i+5)>0?idx.indexOf('\n {id:',i+5):i+6000);return new Set([...seg.matchAll(/'([a-z0-9_-]+)'/g)].map(x=>x[1]).filter(g=>GEAR[g]))};
const U=[[/세자르 디아[스즈]/g,'세사르 디아스'],[/마셜/g,'마샬'],[/신시사이저/g,'신디사이저'],[/리켄베커/g,'리켄배커'],[/아이바네즈/g,'아이바니즈'],[/앰펙(?!스)/g,'앰페그'],[/비틀즈/g,'비틀스'],[/드레드노트/g,'드레드넛'],[/핸드릭스/g,'헨드릭스'],[/모그(?=[^가-힣]|$)/g,'무그'],[/에퀴프보드/g,'이퀴프보드'],[/세이모어 덩컨|세이머 덩컨/g,'시모어 던컨'],[/새도스키/g,'사도스키'],[/질쟌|지르잔/g,'질젼'],[/라딕/g,'러드윅'],[/콤프레서/g,'컴프레서'],[/합니다\./g,'한다.'],[/입니다\./g,'이다.']];
const fixS=s=>typeof s==='string'?U.reduce((x,[r,v])=>x.replace(r,v),s.trim()):s;
const deep=o=>Array.isArray(o)?o.map(deep):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k==='url'?v:deep(v)])):fixS(o);
const files=fs.readdirSync(D).filter(f=>/^out-.*\.json$/.test(f)).sort();const all=[],warn=[];const seen=new Map();
const MANUAL={'albert-collins-custom-telecaster':['collins-1966-telecaster'],'strummer-1966-telecaster':['strummer-1966-telecaster'],'gallagher-1961-strat':['gallagher-1961-strat'],'clarence-white-bbender-telecaster':['white-1954-telecaster-bbender'],'white-rice-martin-d28':['white-1935-martin-d28'],'ronson-stripped-lp-custom':['ronson-les-paul-custom'],'squire-rm1999':['squire-rm1999'],'miller-1977-jazz-bass':['miller-1977-jazz-bass'],'hotei-esp-navigator-tele':['esp-navigator-telecaster-hotei'],'greenwood-telecaster-plus':['fender-telecaster-plus'],'kerry-king-jcm800-the-beast':['marshall-jcm800-2203kk'],'auerbach-ibanez-lawsuit-sg':['ibanez-lawsuit-sg'],'hisashi-talbo-platinum-black':['tokai-talbo'],'kaoru-esp-vp-sl7':['esp-vp-sl7'],'blackmore-aiwa-tape-preamp':['aiwa-tp1011'],'davies-elpico-ac55':['elpico-ac55'],'takanaka-sg1000-avatar':['yamaha-sg1000'],'frehley-light-up-les-paul':['frehley-light-up-lp'],'les-paul-ampex-300':['ampex-200a'],'evh-frankenstrat-charvel':['evh-frankenstrat'],'summers-police-telecaster':['summers-63-telecaster'],'lifeson-porkflapsocaster':['lifeson-hentor-sportscaster'],'buckley-grace-telecaster':['buckley-1983-telecaster'],'muddy-waters-hoss':['muddy-hoss-telecaster'],'richards-micawber':['richards-micawber'],'robertson-bronze-strat':['robertson-bronze-strat'],'beck-oxblood-lp':['beck-oxblood'],'iommi-monkey-sg':['iommi-monkey-sg'],'zappa-roxy-sg':['zappa-roxy-sg'],'green-moore-greeny':['green-greeny'],'melton-princeton-boogie':['mesa-boogie-mark-i'],'hetfield-arredondo-marshall-kill-em-all':['marshall-modded-head'],'wray-rumble-premier':['premier-71'],'entwistle-frankenstein':['entwistle-frankenstein'],'danko-ampeg-amub1':['ampeg-amub-1'],'nagaoka-mosrite-silver':['mosrite-us-custom'],'takanaka-sg-karuizawa-shinryoku':['yamaha-sg-karuizawa'],'takanaka-sg-karuizawa-koyo':['yamaha-sg-karuizawa'],'wes-borland-ibanez-musician-4string':['ibanez-mc150-4string'],'sklar-frankenstein':['sklar-frankenstein'],'burton-rickenbacker-4001':['rickenbacker-4001'],'blackmore-marshall-major-280w':['marshall-major'],'slash-sir-rental-marshall':['marshall-100w-rented'],'lemmy-murder-one':['marshall-murder-one'],'neil-young-deluxe-whizzer':['fender-deluxe-tweed'],'dick-dale-showman-jbl':['fender-showman','fender-showman-2x15']};
const cg=c=>({guitar:'g',acoustic:'g',round:'g',bass:'b',amp:'a',cab:'a',pedal:'p',rack:'p',keys:'k',synth:'k',rotary:'k',drum:'d',cymbal:'d'}[c]||'o');
const DROP=new Set(['R3-asiakeys:okuda-1956-les-paul-bigsby','R3-asiakeys:page-mcconnell-wurlitzer-106p','R3-asiakeys:john-cage-prepared-piano-bacchanale','R3-asiakeys:john-cale-paper-clip-piano','R3-asiakeys:brubeck-blues-roots-copper-strips','R3-asiakeys:edgar-winter-strapped-arp-2600','R3-auction:clapton-1989-les-paul-humbuckers','G-japan:hotei-te-ht-main','B-gibson:dimebag-dean-from-hell','F-keys:edgar-winter-arp-2600-strap','F-keys:ringo-tea-towel-kit','F-keys:john-cale-prepared-piano','F-keys:hauschka-prepared-piano','F-keys:brubeck-prepared-piano-blues-roots','H-kr-super:hetfield-electra-flying-v','H-kr-super:vai-onyx-pia-prototype','C-bass:entwistle-fur-precision','C-bass:lesh-gl-l2000e','B-gibson:les-paul-the-log','E-fx:fagen-keeley-phase-90','R2-ampcym:collins-pearl-dlx-concert-toms','R2-ampcym:malcolm-young-1971-super-bass-slave','R2-kr:kwon-han-eol-carvin-modded-pickups']);
const TYPES=new Set(['pickup','finish','neck','frets','bridge','wiring','body','assembly','circuit','power','speaker','hardware','other']);
for(const f of files){let a;try{a=JSON.parse(fs.readFileSync(D+'/'+f,'utf8'))}catch(e){warn.push(f+' PARSE '+e.message);continue}
 for(let m of a){m=deep(m);(m.sources||[]).forEach(x=>{if(/^http:\/\/(www\.)?(newscj\.com|mygoyang\.com|enewstoday\.co\.kr)\//.test(x.url||''))x.url=x.url.replace(/^http:/,'https:')});if(DROP.has(f.replace(/^out-|\.json$/g,'')+':'+m.id))continue;if(!m.id||!Array.isArray(m.mods)||!m.mods.length){warn.push(f+' bad '+m.id);continue}
  if(!(m.sources||[]).filter(s=>/^https:\/\//.test(s.url||'')).length){warn.push(f+' nosrc '+m.id);continue}
  m.sources=m.sources.filter(s=>/^https:\/\//.test(s.url||'')&&!/equipboard/i.test(s.url));if(!m.sources.length){warn.push(f+' only-equipboard '+m.id);continue}
  if(m.artist&&!roster.has(m.artist)){const r=rosterByName.get(String(m.artistName||'').toLowerCase());warn.push(f+' artist? '+m.artist+(r?' -> '+r.id:''));m.artist=r?r.id:null}
  if(!m.artist){const r=rosterByName.get(String(m.artistName||'').toLowerCase());if(r)m.artist=r.id}
  const r=m.artist&&roster.get(m.artist);if(r)m.artistKo=r.ko||r.name;
  m.region=r?(r.c==='kr'?'kr':r.c==='jp'?'jp':'intl'):(/G-japan/.test(f)?'jp':(/[가-힣]/.test(m.artistName||'')||/R2-kr/.test(f))?'kr':m.region||'intl');
  m.mods=m.mods.filter(x=>x&&x.what).map(x=>({type:TYPES.has(x.type)?x.type:'other',what:x.what}));
  m.co=coOf(m.base&&m.base.maker);
  // gear link: artist's gear whose name includes nick or (maker+model)
  if(m.artist){const gs=gearOfArtist(m.artist);const nk=(m.nick||'').toLowerCase();const md=String(m.base&&m.base.model||'').toLowerCase().split(/[\s(]/)[0];
   const parts=nk.split(/[()\/,]| or /).map(x=>x.replace(/["'“”‘’]/g,'').trim()).filter(x=>x.length>2&&!/^(the|bass|guitar|amp)$/.test(x));
   const md2=String(m.base&&m.base.model||'').toLowerCase().replace(/[()]/g,' ').trim();
   let hit=[...gs].filter(g=>{const n=String(GEAR[g].name||'').toLowerCase().replace(/["'“”‘’]/g,'');return parts.some(x=>n.includes(x))&&cg(GEAR[g].cat)===cg(m.cat)});
   if(!hit.length&&MANUAL[m.id])hit=MANUAL[m.id].filter(g=>GEAR[g]);
   m.gear=hit.length?hit:[]}else m.gear=[];
  if(seen.has(m.id)){warn.push('dup id '+m.id+' '+f+' vs '+seen.get(m.id));continue}
  // near dup: same artist + same nick
  const twin=all.find(x=>x.artist&&x.artist===m.artist&&x.nick&&m.nick&&x.nick.toLowerCase()===m.nick.toLowerCase());if(twin){warn.push('twin '+m.id+' ~ '+twin.id);continue}
  seen.set(m.id,f);m.src=f.replace(/^out-|\.json$/g,'');all.push(m)}}
// ---- audit fixes (audit/fix*.json)
{const AD=D+'/audit';let nf=0,nd=0;if(fs.existsSync(AD))for(const f of fs.readdirSync(AD).filter(f=>/^fix\d+\.json$/.test(f)).sort()){let L;try{L=JSON.parse(fs.readFileSync(AD+'/'+f,'utf8'))}catch(e){warn.push('audit parse '+f);continue}
 for(const x of L){const i=all.findIndex(m=>m.id===x.id);if(i<0){warn.push('audit id? '+x.id);continue}const m=all[i];
  if(x.drop){all.splice(i,1);nd++;continue}
  for(const [k,v] of Object.entries(x.set||{})){const ps=k.split('.');let o=m;for(let j=0;j<ps.length-1;j++){if(o[ps[j]]==null){o=null;break}o=o[ps[j]]}if(!o){warn.push('audit path? '+x.id+' '+k);continue}const last=ps[ps.length-1];if(v===null){if(Array.isArray(o))o.splice(+last,1,null);else delete o[last]}else o[last]=deep(v)}
  if(Array.isArray(m.mods))m.mods=m.mods.filter(Boolean);
  if(x.replaceSource&&x.replaceSource.old){m.sources=(m.sources||[]).map(s=>s.url===x.replaceSource.old?(x.replaceSource.new&&/^https:\/\//.test(x.replaceSource.new.url||'')?x.replaceSource.new:null):s).filter(Boolean)}
  for(const s of x.addSources||[])if(s&&/^https:\/\//.test(s.url||'')&&!/equipboard|reverb\.com/i.test(s.url)&&!(m.sources||[]).some(t=>t.url===s.url))(m.sources=m.sources||[]).push(s);
  if(!(m.sources||[]).length||!(m.mods||[]).length){warn.push('audit emptied '+x.id);all.splice(all.indexOf(m),1);nd++;continue}
  nf++}}
 console.log('audit fixed',nf,'dropped',nd)}
{const NF=D+'/audit/notes-out.json';if(fs.existsSync(NF)){const N=JSON.parse(fs.readFileSync(NF,'utf8'));let nc=0;for(const m of all){const x=N[m.id];if(!x||!x.text)continue;if(/rigs\.json|명단|판단이 필요/.test(x.text)){warn.push('caveat meta '+m.id);continue}m.caveat=fixS(x.text);if(x.add&&/^https:\/\//.test(x.add.url||'')&&!/equipboard|reverb/i.test(x.add.url)&&!m.sources.some(s=>s.url===x.add.url))m.sources.push({title:x.add.title,url:x.add.url});nc++}console.log('caveats',nc)}}
const keep=['id','artist','artistName','artistKo','nick','cat','base','mods','by','when','approx','why','used','fate','result','sources','region','co','gear','caveat'];
const out=all.map(m=>Object.fromEntries(keep.filter(k=>m[k]!=null&&m[k]!==''&&!(Array.isArray(m[k])&&!m[k].length&&k==='gear')).map(k=>[k,m[k]])));
const ids=new Set(out.map(m=>m.id)),coIds=new Set(C.map(c=>c.id));
const hs=l=>(l||[]).filter(s=>s&&/^https:\/\//.test(s.url||'')&&!/equipboard|reverb\.com/i.test(s.url));
let techs=[],m2p=[];
try{techs=deep(JSON.parse(fs.readFileSync(D+'/techs.json','utf8')).techs||[]).map(t=>({...t,sources:hs(t.sources),mods:(t.mods||[]).filter(i=>{if(!ids.has(i)){warn.push('tech '+t.id+' mod? '+i);return false}return true}),clients:(t.clients||[]).filter(i=>{if(!roster.has(i)){warn.push('tech '+t.id+' client? '+i);return false}return true})})).filter(t=>{if(!t.sources.length){warn.push('tech nosrc '+t.id);return false}return true})}catch(e){warn.push('techs '+e.message)}
try{m2p=deep(JSON.parse(fs.readFileSync(D+'/m2p.json','utf8')).items||[]).map(x=>{x.sources=hs(x.sources);if(x.mod&&!ids.has(x.mod)){warn.push('m2p '+x.id+' mod? '+x.mod);x.mod=null}if(x.artist&&!roster.has(x.artist)){warn.push('m2p '+x.id+' artist? '+x.artist);x.artist=null}if(!x.artist&&x.mod){const m=out.find(y=>y.id===x.mod);if(m&&m.artist)x.artist=m.artist}if(x.co&&!coIds.has(x.co)){warn.push('m2p '+x.id+' co? '+x.co);x.co=null}if(!x.co)x.co=coOf(x.maker);for(const k of['y_mod','y_prod'])x[k]=Number.isFinite(+x[k])&&+x[k]>1900?+x[k]:null;return x}).filter(x=>{if(!x.sources.length){warn.push('m2p nosrc '+x.id);return false}return true})}catch(e){warn.push('m2p '+e.message)}
try{const mp=JSON.parse(fs.readFileSync(D+'/mphotos.json','utf8'));let np=0;for(const m of out){const x=mp[m.id];if(!x)continue;
 if(!/^img\/m-[0-9a-f]{10}\.(jpg|png)$/.test(x.f||'')||!fs.existsSync('/home/user/rig-archive/'+x.f)){warn.push('photo file? '+m.id+' '+x.f);continue}
 if(!/^(CC0|Public domain|PD|CC BY(-SA)? [0-9.]+( [A-Za-z-]+)?)$/i.test((x.l||'').trim())){warn.push('photo license? '+m.id+' '+x.l);continue}
 if(!/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(x.u||'')||!['exact','model','owner'].includes(x.kind)){warn.push('photo meta? '+m.id);continue}
 m.photo={f:x.f,a:String(x.a||'').trim()||'작자 미상',l:x.l.trim(),u:x.u,t:x.t||'',kind:x.kind};np++}
 console.log('photos',np,'exact',out.filter(m=>m.photo&&m.photo.kind==='exact').length)}catch(e){if(e.code!=='ENOENT')throw e}
fs.writeFileSync(OUT,JSON.stringify({mods:out,techs,m2p}));
console.log('techs',techs.length,'m2p',m2p.length);
const by=k=>out.reduce((a,m)=>(a[m[k]]=(a[m[k]]||0)+1,a),{});
console.log('total',out.length,'withArtist',out.filter(m=>m.artist).length,'gearLinked',out.filter(m=>m.gear).length,'co',out.filter(m=>m.co).length);console.log(by('cat'),by('region'));console.log(warn.join('\n'));
