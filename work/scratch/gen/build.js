const fs=require('fs');
const artists=[...require('./a1.js'),...require('./a2.js'),...require('./a3.js')];
const gear=require('./gear.js');
const rigs=require('/home/user/rig-archive/data/rigs.json');
const pre=['fuzzface','voxwah','univibe','marshall','m412','hiwatt','bigmuff','ts808','echoplex','ds1','ds2','smallclone','twin','bassman','crybaby'];
const used=new Set();let bad=[];
for(const a of artists){for(const e of a.eras){for(const x of [...e.chain.flat(),...(e.other||[])]){used.add(x);if(!gear[x]&&!rigs.gear[x]&&!pre.includes(x))bad.push(a.id+':'+x)}}}
// drop unused new gear and gear already in rigs
const out={};for(const k of Object.keys(gear)){if(used.has(k)&&!rigs.gear[k])out[k]=gear[k];}
const unused=Object.keys(gear).filter(k=>!used.has(k));
const dupRigs=Object.keys(gear).filter(k=>rigs.gear[k]);
const ids=artists.map(a=>a.id);const dupIds=ids.filter((x,i)=>ids.indexOf(x)!==i);
const existing=(rigs.artists||[]).map(a=>a.id).filter(x=>ids.includes(x));
console.log('artists',artists.length,'newgear',Object.keys(out).length,'bad',bad,'unused',unused,'dupRigs',dupRigs,'dupIds',dupIds,'alreadyInRigs',existing);
fs.writeFileSync('/home/user/rig-archive/data/batch-k1.json',JSON.stringify({artists,gear:out},null,1));
