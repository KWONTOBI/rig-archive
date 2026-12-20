const fs=require("fs");const OUT="/tmp/claude-0/s/355711483429/scratchpad/mod/out-C-bass.json";let a=JSON.parse(fs.readFileSync(OUT));
const g=id=>a.find(x=>x.id===id);
let e=g("lesh-big-brown");
e.mods[1].what="알렘빅이 빨간 도장을 벗겨 냈다.";
e.result="레시·캐서디의 스타파이어에 달린 하그스트룀 Bi-sonic 픽업의 넓은 주파수 응답이 알렘빅 저임피던스 픽업·회로 설계의 출발점이 됐다(위키백과).";
e=g("mani-rickenbacker-4005-pollock"); e.note="위키백과는 칠한 사람을 밝히지 않고, MusicRadar만 존 스콰이어를 칠한 사람으로 적는다.";
e=g("watt-thunderbird"); e.note="rigs.json의 mike-watt에는 Fender Precision과 Gibson EB-3만 있고 이 썬더버드는 없다.";
e=g("lynott-mirror-precision"); e.artistKo="필 라이넛";
e=g("mccartney-1961-hofner"); e.base.note="매카트니의 첫 회프너 바이올린 베이스. 두 픽업이 붙어 있는 초기형 배치다.";
e=g("jaco-bass-of-doom"); e.used="자코가 'Bass of Doom'이라 부른 대표 프렛리스 베이스다. 자코는 '1962년형쯤 되는 평범한 재즈 베이스에서 프렛을 뺐다'고 말했다(MusicRadar).";
e=g("squire-rm1999"); e.used="1965년부터 예스 시절 내내 쓴 주력 베이스다. 낮은 액션에서 나는 프렛 버즈까지 소리의 일부로 썼다.";
e=g("simonon-precision-pressure"); e.why="넥의 음 표시는 밴드 곡의 베이스 파트를 따라가기 위해서였다.";
e=g("mccartney-1963-hofner"); e.mods[0].what="1966년 8월 15일 DC 스타디움 공연과 16일 JFK 스타디움 공연 사이에 픽가드를 떼어 냈다.";
const keys=["id","artist","artistName","artistKo","nick","cat","base","mods","by","when","approx","why","used","fate","result","note","sources"];
a=a.map(x=>{const o={};for(const k of keys)o[k]=(x[k]===undefined?null:x[k]);return o;});
fs.writeFileSync(OUT,JSON.stringify(a,null,2));
const b=JSON.parse(fs.readFileSync(OUT));const ids=new Set();
for(const x of b){if(ids.has(x.id))console.log("DUP",x.id);ids.add(x.id);if(!x.sources.length)console.log("nosrc",x.id);}
console.log(b.length, b.filter(x=>x.sources.length>=2).length,"with 2+ sources");
