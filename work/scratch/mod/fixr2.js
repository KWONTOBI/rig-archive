const fs=require('fs'),D='/home/user/rig-archive/data/';
const S=[
['콘셉트 앨범 \'虹伝説\'(1981) 무대 공연에서 에어브러시 무지개 도장을 한 커스텀 SG1000을 썼다. 앰프 구성은 확인되지 않았다.','1981년 3월 10~11일 부도칸 \'RAINBOW GOBLINS STORY\' 공연 1부에서 레인보 메탈릭 도장의 Yamaha SG를 들었다. 일본어 위키백과는 SG1000 2호기를 이 공연용으로 개조했다고 적었다. 앰프 구성은 확인되지 않았다.'],
['"where":"일본 부도칸 (1981년)"','"where":"일본 부도칸 (1981년 3월 10~11일)"'],
['에코플렉스를 개조한 자작 ‘하이퍼스페이스’ 페달이 1·2집에서 들린다.','직접 만든 \'Space Echo\' 페달(\'하이퍼스페이스 페달\'로도 소개된다)로 음을 끝없이 끌며 음정을 바꿨다. 본인은 두 대만 만들었다고 했고 1집 \'Foreplay/Long Time\'에도 썼다. Guitar Player는 이를 크게 개조한 Echoplex로 설명하며 \'Don\'t Look Back\' 타이틀곡의 피크 슬라이드를 예로 든다.'],
['1974년 초 구입한 미니무그를 개조한 파르피사 리듬 유닛 10, 복스 퍼커션 킹 드럼머신과 함께 썼다.','1974년 초 미니무그를 샀고, 직접 만든 전자 패드로 실시간 연주할 수 있게 크게 개조한 파르피사 리듬 유닛 10, 복스 퍼커션 킹 드럼머신과 함께 썼다.'],
['밴드는 1974년 초 미니무그를 사서 개조한 파르피사 리듬 유닛 10 등과 함께 썼다.','밴드는 1974년 초 미니무그를 사서, 크게 개조한 파르피사 리듬 유닛 10·복스 퍼커션 킹 드럼머신과 함께 썼다.'],
['1993년 인터뷰에서 개조한 808 소리를 썼고, 손대지 않은 건 코르그 MS-20(세 대 보유)뿐이라고 말했다.','1993년 Future Music 인터뷰에서 개조한 Roland TR-808 소리를 썼다고 했고, 건반 가운데 손대지 않은 건 세 대 가진 Korg MS-20뿐이라고 말했다.'],
['링 모듈레이터를 걸어 우주적인 소리를 냈다(링 모듈레이터 기종은 미상).','링 모듈레이터를 걸어 우주적인 소리를 냈다. 존 로드는 1989년 인터뷰에서 해먼드에 단 링 모듈레이터가 Gibson Maestro 제품이라고 했으나, 1972년 공연에 쓴 개체의 정확한 모델명은 확인되지 않는다.'],
['RMI 368 일렉트라 피아노도 썼다고 전해진다.','RMI 368 일렉트라 피아노도 썼다고 전해진다. RMI를 C3 안에 넣어 하나로 묶은 개조는 1973년 무렵 테크니션 마이크 필립스가 했다.'],
['앰프는 JBL E-120을 넣고 마샬처럼 개조한 피비 메이스로 바꿨고','앰프는 피비 메이스로 바꿨고'],
['이후 JBL E-120을 넣은 피비 메이스로 옮기면서','이후 피비 메이스(캐비닛에는 JBL 스피커)로 옮기면서'],
];
const G={'takanaka-rainbow-goblins-sg':{name:"Takanaka 'Rainbow Goblins' Yamaha SG (1981)",maker:'야마하 SG1000 개조 · 1981년',desc:"'虹伝説' 공연(1981년 부도칸)에서 쓴 다카나카의 레인보 메탈릭 도장 Yamaha SG로, SG1000을 개조한 것으로 전해진다."},
'scholz-hyperspace':{name:'"Space Echo" (Hyperspace) pedal (Tom Scholz)',desc:"톰 숄츠가 직접 만든 에코 장치로, 본인은 'Space Echo 페달'이라 부르며 두 대만 만들었다. Echoplex를 크게 개조한 것이라고 전해진다."},
'fender-vibroverb-64':{desc:"블랙페이스 콤보로, 이즈벨의 것은 비브라토 채널 프리앰프 진공관을 뺀 '디아즈 모드'를 했고 15인치 JBL 스피커가 들어 있다."}};
const used=new Set();
for(const f of fs.readdirSync(D).filter(f=>/^(rigs|batch-.*)\.json$/.test(f))){let t=fs.readFileSync(D+f,'utf8'),o=t;for(const [a,b] of S){const a2=JSON.stringify(a).slice(1,-1),b2=JSON.stringify(b).slice(1,-1);const x=a.startsWith('"where')?a:a2;const y=a.startsWith('"where')?b:b2;if(t.includes(x)){t=t.split(x).join(y);used.add(a)}}
 let j=JSON.parse(t),c=0;if(j.gear)for(const [id,p] of Object.entries(G))if(j.gear[id]){Object.assign(j.gear[id],p);c++;used.add(id)}
 if(t!==o||c){fs.writeFileSync(D+f,c?JSON.stringify(j,null,f==='rigs.json'?0:1):t);console.log(f,t!==o,c)}}
console.log('unused',S.map(x=>x[0]).filter(a=>!used.has(a)).map(a=>a.slice(0,30)),Object.keys(G).filter(k=>!used.has(k)));
