const fs=require('fs'),D='/home/user/rig-archive/data/';
const F={
'yamaha-sg-karuizawa':{maker:'야마하 SG 개조 · 2024~2025년',desc:'팬이 꾸린 전문가 팀이 기존 야마하 SG 두 대를 다카나카용으로 가볍게 손본 기타다. 2024년 신록은 바디 뒷면을 얇게 깎고 시모어 던컨 \'59 험버커를 달았고, 2025년 단풍은 바디 일부를 비우고 고토 트레몰로와 OPG 험버커를 달았다.'},
'mosrite-us-custom':{desc:'나가오카 료스케의 희망에 따라 실버 메탈릭으로 칠하고 볼륨을 온·오프 스위치로 바꾼 모즈라이트 숍 프로토타입이다.'},
'dean-from-hell':{maker:'Dean · 1981~82년(자료 엇갈림)',desc:'다임백이 기타 경연 상품으로 받은 적갈색 Dean ML이다. 버디 블레이즈가 파란 번개 무늬로 다시 칠하고 Floyd Rose를 달았고, 이 기타가 다임백에게 돌아와 상징 기타가 됐다.'},
'lynch-tiger':{desc:'샤벨에서 산 부품으로 조립한 타이거 줄무늬 스트랫형 기타로, ESP 카미카제 모델의 바탕이 됐다.'},
'ibanez-mc150-4string':{desc:'6현 기타에 줄을 네 개만 걸도록 개조해, 가장 낮은 줄에 베이스 현을 건 F# F# B E로 낮게 조율했다.'},
'ibanez-talman':{desc:'이베트 영이 쓰는 아이바니즈의 오프셋 바디 기타다.'},
'evh-frankenstrat':{maker:'에디 밴 헤일런 자작 · 1977년',desc:'웨인 샤벨에게서 산 스트랫형 애시 바디에 Boogie Bodies 넥과 깁슨 PAF 험버커 하나를 단 자작 기타다. 처음엔 흑백 줄무늬였고 1979년 빨간색이 더해졌다.'},
'summers-63-telecaster':{maker:'펜더 · 1961/1963년(설 엇갈림)',desc:'앤디 서머스가 더 폴리스 시절 주로 쓴 바인딩 바디 텔레캐스터다. 넥 쪽 깁슨 험버커와 위상 스위치·부스트 회로는 서머스가 손에 넣기 전 이전 주인이 단 것이다.'},
'lifeson-hentor-sportscaster':{name:'"Hentor Sportscaster"',maker:'Veneman Music 복제 · 1980년대',desc:'라이프슨이 1978년에 개조한 스트랫 \'Hentor Porkflapsocaster\'를 본떠 Veneman Music이 만든 흰색 스트랫형 기타로, 샤크 핀 넥·Floyd Rose·Bill Lawrence L500 픽업을 달았다.'},
'buckley-1983-telecaster':{desc:'제프 버클리의 주력 텔레캐스터다. 원래 주인 재닌 니컬스가 거울 픽가드를 달았고, 버클리가 브리지에 시모어 던컨 스택형 험버커를 달았다. 2020년 매튜 벨라미가 샀다.'},
'muddy-hoss-telecaster':{maker:'펜더 · 1957~58년경',desc:'머디 워터스가 1960년대 중반부터 1983년까지 주력으로 쓴 텔레캐스터로, 원래 블론드였던 바디를 1965년 무렵 빨갛게 다시 칠했다.'},
'richards-micawber':{desc:'6번 줄을 빼고 5현 오픈 G로 세팅한 키스 리처즈의 대표 텔레캐스터로, 「Brown Sugar」·「Honky Tonk Women」 등에 쓰였다.'},
'robertson-bronze-strat':{maker:'펜더 · 1954년, 청동 도금',desc:'1954년 스트랫 바디에 청동을 입힌 기타로 The Last Waltz에서 썼다. 로버트슨은 MusicRadar 인터뷰에서 이 기타를 아직 갖고 있다고 말했다.'},
'beck-oxblood':{desc:'멤피스 악기점에서 산 1954년형 레스폴을 어두운 적갈색으로 재도장하고 험버커로 바꾼 기타다. 2025년 1월 크리스티 경매에서 팔렸다.'},
'gretsch-copper-triple-jet':{maker:'랜디 파슨스 제작',desc:'랜디 파슨스가 잭 화이트를 위해 만든 구리색 기타로, MXR Micro Amp를 내장했다. 구리 프렛은 한 공연 만에 닳아 잠깐만 썼다.'},
'iommi-monkey-sg':{maker:'깁슨 · 1964/1965년(설 엇갈림, 왼손용)'},
'zappa-roxy-sg':{maker:'깁슨'},
'green-greeny':{desc:'넥 픽업 자석이 뒤집혀 독특한 아웃오브페이즈 소리를 내는 레스폴로(공장 실수인지 나중에 뒤집혔는지는 불분명), 피터 그린→게리 무어→커크 해밋으로 이어졌다.'},
'mesa-boogie-mark-i':{desc:'랜들 스미스가 배리 멜턴의 펜더 프린스턴을 개조한 데서 시작한 고게인 소형 콤보 앰프로, 산타나가 ‘정말 부기한다’고 말한 데서 이름이 나왔다.'},
'marshall-modded-head':{desc:'호세 아레돈도가 개조한 제임스 헷필드의 마샬 헤드로, 메탈리카 초창기에 썼다.'},
'peavey-mace':{desc:'피비의 1970년대 진공관 앰프다.'},
'premier-71':{name:'Premier (Multivox) amp',maker:'프리미어(멀티복스) · 1950년대, 모델 미상',desc:'링크 레이가 스피커에 구멍을 뚫어 찌그러진 소리를 낸 미국 프리미어 소형 진공관 앰프다.'},
'entwistle-frankenstein':{desc:'엔트위슬이 부서진 여러 프레시전의 부품을 모아 조립한 베이스로, 1970년대 초까지 주력 무대 악기였다.'},
'ampeg-amub-1':{desc:'앰페그의 프렛리스 일렉트릭 베이스로, 릭 댄코는 1971년 무렵 프레시전 픽업 두 개를 달고 바디를 검게 다시 칠해 썼다. AUB-1로도 표기된다.'},
};
const files=fs.readdirSync(D).filter(f=>/^(rigs|batch-.*)\.json$/.test(f));let n=0;const hit={};
for(const f of files){const j=JSON.parse(fs.readFileSync(D+f,'utf8'));if(!j.gear)continue;let ch=0;
 for(const [id,p] of Object.entries(F))if(j.gear[id]){Object.assign(j.gear[id],p);ch++;hit[id]=(hit[id]||0)+1}
 if(ch){fs.writeFileSync(D+f,JSON.stringify(j,null,f==='rigs.json'?0:1));n+=ch;console.log(f,ch)}}
console.log('missing',Object.keys(F).filter(k=>!hit[k]));
