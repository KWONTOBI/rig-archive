const d=require('/home/user/rig-archive/data/mods.json').mods;
for(const id of process.argv.slice(2)){const m=d.find(x=>x.id===id); if(!m){console.log('NO',id);continue}
console.log('=== '+id, JSON.stringify({nick:m.nick,base:m.base,mods:m.mods,when:m.when,fate:m.fate,by:m.by}).slice(0,900));}
