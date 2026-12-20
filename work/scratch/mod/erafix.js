const fs=require('fs'),D='/home/user/rig-archive/data/';
const S=[
['로디가 개조한 Dallas Rangemaster','다른 밴드 쪽 지인이 개조해 준 Dallas Rangemaster'],
['1974년 무렵부터 트레블 부스터 대신 Aiwa TP-1011 릴 테이프 녹음기의 프리앰프와 에코를 썼다.','블랙모어 본인 말로는 『In Rock』(1970) 이후 모든 녹음에, 무대에서는 딥 퍼플 3기부터 Aiwa TP-1011 릴 테이프 녹음기의 프리앰프를 썼다.'],
['1949년 빙 크로스비에게 받은 Ampex 200A 테이프 녹음기로','1949년 빙 크로스비에게 받은 Ampex Model 300 테이프 녹음기에 헤드를 하나 더 달아'],
];
const G={'ampex-200a':{name:'Ampex Model 300',maker:'암펙스 · 1949년',desc:'미국 초기 업무용 릴 테이프 녹음기로, 레스 폴은 빙 크로스비에게 받은 이 기계에 재생 헤드를 하나 더 달아 사운드 온 사운드 녹음을 했다.'}};
for(const f of fs.readdirSync(D).filter(f=>/^(rigs|batch-.*)\.json$/.test(f))){let t=fs.readFileSync(D+f,'utf8'),o=t;for(const [a,b] of S)t=t.split(a).join(b);let j=JSON.parse(t),c=0;if(j.gear)for(const [id,p] of Object.entries(G))if(j.gear[id]){Object.assign(j.gear[id],p);c++}
 if(t!==o||c){fs.writeFileSync(D+f,f==='rigs.json'?JSON.stringify(j):t===o?JSON.stringify(j,null,1):(c?JSON.stringify(j,null,1):t));console.log(f,t!==o,c)}}
