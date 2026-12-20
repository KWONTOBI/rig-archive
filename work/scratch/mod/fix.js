const fs=require('fs');const f='/tmp/claude-0/s/355711483429/scratchpad/mod/out-G-japan.json';
const d=JSON.parse(fs.readFileSync(f,'utf8'));const g=id=>d.find(e=>e.id===id);
let e=g('hotei-esp-navigator-tele');
e.result="위키백과는 이 기타를 흰 바탕에 검은 선이 들어간 G무늬라고 적는다. 기타 매거진은 TE-HT의 무늬가 '예전에 가지고 있던 다른 브랜드 기타에 그린 무늬'에서 왔다고만 적고, 그 기타가 이 ESP인지는 밝히지 않는다.";
e=g('kameda-bb2000-fretless');e.why=null;e.when="재즈 베이스를 산 무렵(1984년)";
e=g('yamashita-telecaster');
e.mods[0].what="기타 테크 시노하라(SHINOS, 篠原勝)가 손으로 감은 프런트 픽업으로 바꿨다. 원래 두 픽업의 극성이 같아 믹스 포지션에서 험이 상쇄되지 않았기 때문이다.";
e.by="기타 테크 시노하라(SHINOS, 篠原勝, 픽업)";
e=g('kaoru-esp-vp-sl7');e.when="「LOTUS」 이후";
e=g('hotei-fender-cs-telecaster');e.used=e.used.replace("『バンビーナ』(1999)","『バンビーナ』");
const cats=new Set(['guitar','bass','acoustic','amp','keys','synth','drum','cymbal','pedal','other']);
const types=new Set(['pickup','finish','neck','frets','bridge','wiring','body','assembly','circuit','power','speaker','hardware','other']);
const keys=['id','artist','artistName','artistKo','nick','cat','base','mods','by','when','approx','why','used','fate','result','sources'];
for(const x of d){for(const k of keys)if(!(k in x))console.log('missing',x.id,k);
 if(!cats.has(x.cat))console.log('cat',x.id);for(const m of x.mods)if(!types.has(m.type))console.log('type',x.id,m.type);
 if(!x.sources.length)console.log('nosrc',x.id);}
fs.writeFileSync(f,JSON.stringify(d,null,1));
const r=JSON.parse(fs.readFileSync(f,'utf8'));console.log('ok',r.length,new Set(r.map(x=>x.id)).size);
