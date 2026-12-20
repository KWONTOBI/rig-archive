const A=[...require('./g3a.js'),...require('./g3b.js')];const gear=require('./gear.js');
const ex=require('/home/user/rig-archive/data/rigs.json').gear;
const pre="fuzzface voxwah univibe marshall m412 hiwatt bigmuff ts808 echoplex ds1 ds2 smallclone twin bassman crybaby".split(' ');
const used=new Set();let bad=[];
for(const a of A)for(const e of a.eras){for(const c of [...e.chain.flat(),...e.other]){used.add(c);if(!gear[c]&&!ex[c]&&!pre.includes(c))bad.push(a.id+':'+c);}}
for(const k in gear){if(ex[k])bad.push('dup-existing:'+k);if(!used.has(k))bad.push('unused:'+k);}
console.log('bad',bad);console.log('artists',A.length,'gear',Object.keys(gear).length);
require('fs').writeFileSync('/home/user/rig-archive/data/batch-g3.json',JSON.stringify({artists:A,gear},null,1));
