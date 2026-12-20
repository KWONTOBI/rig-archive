const fs=require('fs');
const base='/tmp/claude-0/s/355711483429/scratchpad/mod/';
const arr=[...require(base+'r3s/entries1.js'),...require(base+'r3s/entries2.js'),...require(base+'r3s/entries3.js')];
const have=fs.readFileSync(base+'have-ids.txt','utf8').split('\n').map(l=>l.split('|')[0].trim()).filter(Boolean);
const ids=new Set();
for(const e of arr){ if(ids.has(e.id)) throw 'dup '+e.id; ids.add(e.id); if(have.includes(e.id)) throw 'have '+e.id;
 for(const k of ['id','artist','artistName','artistKo','nick','cat','base','mods','by','when','approx','why','used','fate','result','sources']) if(!(k in e)) throw e.id+' missing '+k;
 if(!['guitar','bass','acoustic','amp','keys','synth','drum','cymbal','pedal','other'].includes(e.cat)) throw 'cat '+e.id;
 for(const m of e.mods) if(!['pickup','finish','neck','frets','bridge','wiring','body','assembly','circuit','power','speaker','hardware','other'].includes(m.type)) throw 'type '+e.id+m.type;
}
const out=base+'out-R3-rr.json';
fs.writeFileSync(out,JSON.stringify(arr,null,2));
const back=JSON.parse(fs.readFileSync(out,'utf8'));
console.log('saved',back.length);
