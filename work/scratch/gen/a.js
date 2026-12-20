const W=n=>`https://en.wikipedia.org/wiki/${n}`, E=s=>`https://equipboard.com/pros/${s}`;
const S=(t,u)=>({title:t,url:u});
const era=(title,kind,from,to,where,note,chain,other=[])=>({title,kind,from,to,where,note,chain,other});
const A=[];
A.push({id:"t-bone-walker",name:"T-Bone Walker",ko:"티본 워커",alias:["t-bone walker","tbone walker","t bone walker","aaron thibeaux walker","티본워커"],role:"기타·보컬 · 솔로",part:"guitar",country:"intl",rank:"RS250 #65",
blurb:"일렉트릭 기타로 블루스 솔로를 연주한 초기 연주자로, 1947년 'Call It Stormy Monday'를 남겼다.",
eras:[era("Call It Stormy Monday (Black & White Records)","studio",1947,1947,"미국 로스앤젤레스","1940년대 녹음에는 깁슨 ES-250을 썼다고 알려져 있다. 녹음에 쓴 앰프는 확인되지 않았다.",["gibson-es-250"]),
era("Imperial Records 녹음","studio",1950,1954,"미국","이 시기 녹음에는 깁슨 EH-150 앰프를 썼다는 기록이 있다. 기타는 ES-250과 1949년에 나온 ES-5가 함께 거론되며, 곡별 구분은 확인되지 않는다.",["gibson-es-250","gibson-eh-150"],["gibson-es-5"])],
sources:[S("T-Bone Walker – Wikipedia",W("T-Bone_Walker")),S("T-Bone Walker's Gear – Equipboard",E("t-bone-walker"))]});
A.push({id:"ry-cooder",name:"Ry Cooder",ko:"라이 쿠더",alias:["ry cooder","ryland cooder","라이쿠더"],role:"기타 · 솔로, 세션",part:"guitar",country:"intl",rank:"RS250 #66",
blurb:"슬라이드 기타로 잘 알려진 미국 기타리스트·작곡가로, 영화 음악과 여러 나라 전통 음악가들과의 협업으로도 활동했다.",
eras:[era("Paris, Texas (영화 사운드트랙)","studio",1984,1984,"미국","메인 테마에 1950년대 마틴 00-18을 썼다고 알려져 있으나 확정된 기록은 아니다. 쿠더는 이 기타를 지금도 갖고 있다고 한다.",["martin-00-18"],["gibson-roy-smeck"])],
sources:[S("Ry Cooder – Wikipedia",W("Ry_Cooder")),S("Ry Cooder's Gear – Equipboard",E("ry-cooder"))]});
A.push({id:"les-paul",name:"Les Paul",ko:"레스 폴",alias:["les paul","lester polsfuss","les paul and mary ford","레스폴","the log"],role:"기타 · 솔로, 레스 폴 & 메리 포드",part:"guitar",country:"intl",rank:"RS250 #68",
blurb:"솔리드바디 일렉트릭 기타 '더 로그'를 만들고 테이프 다중 녹음을 개척한 미국 기타리스트로, 2009년 세상을 떠났다.",
eras:[era("How High the Moon (Les Paul & Mary Ford)","studio",1951,1951,"미국 (자택 녹음)","1949년 빙 크로스비에게 받은 Ampex 200A 테이프 녹음기로 소리를 겹쳐 녹음하던 시기다. 연주 기타는 직접 만든 '더 로그'와 개조 기타들로 알려졌으나 곡별 기종은 확인되지 않는다.",["les-paul-the-log","ampex-200a"]),
era("Iridium Jazz Club 월요일 정기 공연","live",1996,2009,"미국 뉴욕, 이리디엄 재즈 클럽","세상을 떠날 때까지 매주 월요일 공연했고, 2008년 사진에서 깁슨 레스 폴을 연주하고 있다. 세부 모델과 앰프는 확인되지 않았다.",["gibson-les-paul"])],
sources:[S("Les Paul – Wikipedia",W("Les_Paul")),S("Gibson Les Paul – Wikipedia",W("Gibson_Les_Paul"))]});
A.push({id:"robbie-robertson",name:"Robbie Robertson",ko:"로비 로버트슨",alias:["robbie robertson","the band","더 밴드","the hawks","로비로버트슨"],role:"기타 · 더 밴드",part:"guitar",country:"intl",rank:"RS250 #69",
blurb:"더 밴드의 기타리스트이자 주요 작곡가로, 밥 딜런과도 활동한 캐나다 음악가다. 2023년 세상을 떠났다.",
eras:[era("Rock of Ages","live",1971,1971,"미국 뉴욕, 아카데미 오브 뮤직 (1971년 12월)","1965년형 텔레캐스터를 썼고 이 기타에는 나중에 빅스비가 달렸다. 더 밴드 시절 주력 앰프는 와이드 패널 트위드 트윈이었다.",["fender-telecaster","fender-twin-tweed"]),
era("The Last Waltz","live",1976,1976,"미국 샌프란시스코, 윈터랜드 볼룸 (1976년 11월 25일)","청동을 입힌 스트라토캐스터를 썼고, 이 기타는 1995년 로큰롤 명예의 전당에 기증됐다. 'The Weight'에서는 깁슨 더블넥 EMS-1235를 들었다.",["robertson-bronze-strat","fender-twin-tweed"],["gibson-ems-1235"]),
era("Stage Fright / Cahoots","studio",1970,1971,"미국","유니복스 유니바이브를 Stage Fright, Cahoots, Moondog Matinee에 썼다고 알려졌다. 이 시기 녹음 기타는 확인되지 않았다.",["univibe"])],
sources:[S("Robbie Robertson – Wikipedia",W("Robbie_Robertson")),S("Robbie Robertson's Gear – Equipboard",E("robbie-robertson"))]});
A.push({id:"django-reinhardt",name:"Django Reinhardt",ko:"장고 라인하르트",alias:["django reinhardt","django","quintette du hot club de france","장고","장고라인하르트"],role:"기타 · 퀸텟 뒤 오 클뤼브 드 프랑스",part:"guitar",country:"intl",rank:"RS250 #70",
blurb:"집시 재즈를 대표하는 벨기에 태생 프랑스 기타리스트로, 화상으로 왼손 두 손가락을 거의 못 쓰는 상태에서 연주했다. 1953년 세상을 떠났다.",
eras:[era("Quintette du Hot Club de France 녹음","studio",1934,1939,"프랑스 파리","스테판 그라펠리와 함께한 시기로, 1930년대 중반부터 셀머 어쿠스틱 기타를 썼다.",["selmer-modele-jazz"]),
era("Nouvelle Quintette 마지막 녹음","studio",1953,1953,"프랑스 파리","1946년 무렵부터 어쿠스틱 셀머에 스티메르 전기 픽업을 달아 썼고, 생애 마지막 녹음에서도 픽업을 단 셀머를 자주 썼다. 앰프는 확인되지 않았다.",["selmer-modele-jazz","stimer-pickup"])],
sources:[S("Django Reinhardt – Wikipedia",W("Django_Reinhardt")),S("Selmer guitar – Wikipedia",W("Selmer_guitar"))]});
A.push({id:"joan-jett",name:"Joan Jett",ko:"조앤 제트",alias:["joan jett","joan jett and the blackhearts","the runaways","더 런어웨이즈","블랙하츠","조안 제트"],role:"기타·보컬 · 더 런어웨이즈, 조앤 제트 앤드 더 블랙하츠",part:"guitar",country:"intl",rank:"RS250 #76",
blurb:"더 런어웨이즈 출신으로 'I Love Rock 'n' Roll'을 히트시킨 미국 록 기타리스트·가수다.",
eras:[era("The Runaways 활동","live",1976,1979,"미국 외","런어웨이즈 시절부터 깁슨 멜로디 메이커를 썼고, 앰프는 마셜 JMP 2203을 쓴 것으로 알려졌다.",["gibson-melody-maker","marshall-2203"]),
era("I Love Rock 'n Roll","studio",1981,1981,"미국","기타 테크에 따르면 타이틀곡은 뮤직맨 212 HD-130 콤보로 녹음했다. 뮤직비디오에는 마셜 JMP 2203이 보인다.",["gibson-melody-maker","musicman-212-hd130"],["marshall-2203"]),
era("2015 투어 (Premier Guitar Rig Rundown)","live",2015,2015,"미국 아이오와주 시더래피즈 (2015년 3월 21일)","약 20년간 써온 스티커투성이 멜로디 메이커(레드 로즈 벨벳 해머 험버커)가 주력이다. 튜너 다음에 TS9DX 튜브 스크리머를 거쳐 뮤직맨 앰프로 간다.",["gibson-melody-maker","ibanez-ts9dx","musicman-212-hd130"],["musicman-hd130-head"])],
sources:[S("Rig Rundown: Joan Jett and the Blackhearts – Premier Guitar","https://www.premierguitar.com/gear/rig-rundown-joan-jett-and-the-blackhearts"),S("Joan Jett's Gear – Equipboard",E("joan-jett")),S("Joan Jett – Wikipedia",W("Joan_Jett"))]});
A.push({id:"willie-nelson",name:"Willie Nelson",ko:"윌리 넬슨",alias:["willie nelson","trigger","트리거","윌리넬슨"],role:"기타·보컬 · 솔로",part:"guitar",country:"intl",rank:"RS250 #77",
blurb:"컨트리 음악을 대표하는 미국 싱어송라이터로, 1969년부터 나일론 기타 '트리거'를 써 왔다.",
eras:[era("My Own Peculiar Way","studio",1969,1969,"미국 내슈빌","볼드윈 기타가 망가진 뒤 셧 잭슨에게서 마틴 N-20을 사서 볼드윈 픽업을 옮겨 달았다. 트리거를 처음 쓴 녹음이지만 현악·관악 더빙에 묻혔다.",["nelson-trigger"]),
era("Red Headed Stranger","studio",1975,1975,"미국 텍사스주 갈랜드","1969년 이후 트리거가 그의 주력 기타였다. 공연에서는 볼드윈 픽업에 맞는 Baldwin C1 Professional 콤보를 썼다고 알려졌지만 시기는 확인되지 않는다.",["nelson-trigger"],["baldwin-c1-professional"])],
sources:[S("Trigger (guitar) – Wikipedia",W("Trigger_(guitar)")),S("Willie Nelson – Wikipedia",W("Willie_Nelson")),S("Willie Nelson's Gear – Equipboard",E("willie-nelson"))]});
A.push({id:"charlie-christian",name:"Charlie Christian",ko:"찰리 크리스천",alias:["charlie christian","benny goodman sextet","베니 굿맨 섹스텟","찰리크리스천"],role:"기타 · 베니 굿맨 섹스텟",part:"guitar",country:"intl",rank:"RS250 #78",
blurb:"베니 굿맨 섹스텟에서 일렉트릭 기타를 솔로 악기로 끌어올린 미국 재즈 기타리스트로, 1942년 25세에 세상을 떠났다.",
eras:[era("Benny Goodman Sextet","studio",1939,1941,"미국 뉴욕 외","1936년에 산 깁슨 ES-150으로 널리 알려졌고, 같은 바 픽업은 '찰리 크리스천 픽업'으로 불린다. 앰프는 ES-150과 짝을 이루던 EH-150이 주로 거론된다. ES-250도 썼다.",["gibson-es-150","gibson-eh-150"],["gibson-es-250"])],
sources:[S("Charlie Christian – Wikipedia",W("Charlie_Christian")),S("Gibson ES-150 – Wikipedia",W("Gibson_ES-150"))]});
A.push({id:"ernie-isley",name:"Ernie Isley",ko:"어니 아이슬리",alias:["ernie isley","the isley brothers","아이슬리 브라더스","isley-jasper-isley"],role:"기타 · 아이슬리 브라더스",part:"guitar",country:"intl",rank:"RS250 #79",
blurb:"아이슬리 브라더스의 기타리스트로, 'That Lady'의 퍼즈 리드 기타로 알려진 미국 연주자다.",
eras:[era("3 + 3","studio",1973,1973,"미국","'That Lady'에 대해 본인은 마에스트로 퍼즈와 페이저, 펜더 트윈을 썼다고 말했다. 같은 곡에 빅 머프나 옥타비아를 썼다는 증언도 있어 엇갈린다. 기타는 스트라토캐스터로 알려졌다.",["fender-stratocaster","maestro-fuzz-tone","maestro-phase-shifter","twin"],["bigmuff"]),
era("Go for Your Guns","studio",1977,1977,"미국","'Voyage to Atlantis' 등에 램스 헤드 빅 머프를 썼다고 알려졌다.",["fender-stratocaster","bigmuff","twin"])],
sources:[S("Ernie Isley – Wikipedia",W("Ernie_Isley")),S("Ernie Isley's Gear – Equipboard",E("ernie-isley"))]});
A.push({id:"bert-jansch",name:"Bert Jansch",ko:"버트 잰시",alias:["bert jansch","pentangle","펜탱글","버트얀시"],role:"기타·보컬 · 펜탱글, 솔로",part:"guitar",country:"intl",rank:"RS250 #81",
blurb:"영국 포크 기타의 핵심 인물로 펜탱글의 창립 멤버였던 스코틀랜드 음악가다. 2011년 세상을 떠났다.",
eras:[era("Bert Jansch","studio",1965,1965,"영국 런던","데뷔 앨범은 마틴 카시에게 빌린 마틴 000-28로 녹음했다고 전해진다.",["martin-000-28"])],
sources:[S("Bert Jansch – Wikipedia",W("Bert_Jansch")),S("Bert Jansch's Gear – Equipboard",E("bert-jansch"))]});
module.exports=A;
