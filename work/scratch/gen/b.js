const W=n=>`https://en.wikipedia.org/wiki/${n}`, E=s=>`https://equipboard.com/pros/${s}`;
const S=(t,u)=>({title:t,url:u});
const era=(title,kind,from,to,where,note,chain,other=[])=>({title,kind,from,to,where,note,chain,other});
const A=[];
A.push({id:"adrian-smith",name:"Adrian Smith",ko:"에이드리언 스미스",alias:["adrian smith","iron maiden","아이언 메이든","smith/kotzen","스미스/코첸"],role:"기타 · 아이언 메이든",part:"guitar",country:"intl",rank:"RS250 #83",
blurb:"아이언 메이든의 기타리스트로, 데이브 머리와의 트윈 리드 하모니로 알려진 영국 연주자다.",
eras:[era("Seventh Son of a Seventh Son","studio",1988,1988,"독일 뮌헨, 무지크란트 스튜디오","Somewhere in Time의 톤과 이 앨범 녹음에 갈리엔-크루거 250ML을 썼다. 녹음 기타는 확인되지 않았다.",["gk-250ml"]),
era("Maiden England (Seventh Son 투어)","live",1988,1988,"영국 버밍엄, NEC (1988년 11월)","영상에서 1986년 잭슨 슈퍼스트랫 프로토타입을 쓰는 모습이 보인다. 앰프 구성은 확인되지 않았다.",["jackson-smith-1986-prototype"]),
era("The Final Frontier World Tour","live",2010,2011,"월드 투어","2010년 투어 기타는 브리지에 디마지오 슈퍼 디스토션을 단 1972년 레스 폴 디럭스 골드톱, 시그니처 잭슨 등이었다. 재결합 이후 JCM2000 DSL100을 써 왔고, 캐비닛은 마셜 1960A였다.",["smith-1972-les-paul-deluxe","digitech-whammy","marshall-jcm2000-dsl100","marshall-1960a"],["jackson-san-dimas-smith","lexicon-mx200"])],
sources:[S("Adrian Smith – Wikipedia",W("Adrian_Smith_(musician)")),S("Adrian Smith's Gear – Equipboard",E("adrian-smith"))]});
A.push({id:"dave-murray",name:"Dave Murray",ko:"데이브 머리",alias:["dave murray","iron maiden","아이언 메이든","데이브머레이"],role:"기타 · 아이언 메이든",part:"guitar",country:"intl",rank:"RS250 #83",
blurb:"아이언 메이든 결성 초기부터 함께한 기타리스트로, 레가토 위주의 리드 연주로 알려진 영국 연주자다.",
eras:[era("The Number of the Beast","studio",1982,1982,"영국 런던, 배터리 스튜디오","1976년에 산 폴 코소프 소유였던 검은 스트라토캐스터를 1978~1988년쯤 주력으로 썼다. 앰프는 거의 줄곧 마셜이었다. 초기 메이든 장비 기사에서 MXR 디스토션+도 거론된다.",["murray-kossoff-strat","mxr-distortion-plus","marshall","m412"]),
era("Somewhere in Time","studio",1986,1986,"바하마 나소, 컴퍼스 포인트 / 네덜란드 힐버쉼","이 앨범과 Seventh Son 시기에만 마셜 대신 갈리엔-크루거 앰프를 썼다. 머리가 쓴 GK 모델명은 확인되지 않았다.",["murray-kossoff-strat","gallien-krueger-amp"]),
era("The Book of Souls","studio",2015,2015,"프랑스 파리, 기욤 텔 스튜디오","2002년 레스 폴 클래식(세이머 덩컨 '59·JB)을 주로 썼고, 녹음에는 빅토리 V100 헤드와 V412 캐비닛을 썼다.",["murray-2002-les-paul-classic","victory-v100","victory-v412"]),
era("The Future Past World Tour","live",2023,2024,"월드 투어","오랫동안 쓰던 마셜 JMP-1 프리앰프를 프랙털 Axe-Fx III로 바꿨다. 주력 기타는 앤디 힉스가 만든 올림픽 화이트 커스텀숍 스트라토캐스터다.",["fender-stratocaster","fractal-axe-fx-iii"])],
sources:[S("Dave Murray (musician) – Wikipedia",W("Dave_Murray_(musician)")),S("Dave Murray's Gear – Equipboard",E("dave-murray"))]});
A.push({id:"muddy-waters",name:"Muddy Waters",ko:"머디 워터스",alias:["muddy waters","mckinley morganfield","the hoss","머디워터스"],role:"기타·보컬 · 솔로",part:"guitar",country:"intl",rank:"RS250 #84",
blurb:"미시시피 델타 블루스를 시카고에서 전기 밴드 사운드로 바꾼 미국 블루스 음악가로, 1983년 세상을 떠났다.",
eras:[era("At Newport 1960","live",1960,1960,"미국 로드아일랜드, 뉴포트 재즈 페스티벌 (1960년 7월 3일)","1958년부터 세상을 떠날 때까지 빨간 텔레캐스터 '더 호스'가 주력이었다. 앰프는 확인되지 않았다.",["muddy-hoss-telecaster"]),
era("Hard Again","studio",1977,1977,"미국","조니 윈터가 프로듀스한 앨범으로, 이 시기에도 텔레캐스터를 주로 썼다. 앰프는 확인되지 않았다.",["muddy-hoss-telecaster"])],
sources:[S("Muddy Waters – Wikipedia",W("Muddy_Waters")),S("Muddy Waters' Gear – Equipboard",E("muddy-waters"))]});
A.push({id:"poison-ivy",name:"Poison Ivy",ko:"포이즌 아이비",alias:["poison ivy","poison ivy rorschach","kristy wallace","the cramps","더 크램프스","크램프스"],role:"기타 · 더 크램프스",part:"guitar",country:"intl",rank:"RS250 #87",
blurb:"사이코빌리 밴드 더 크램프스를 공동 결성한 미국 기타리스트다.",
eras:[era("A Date with Elvis","studio",1986,1986,"미국","1985년부터 주로 1958년형 그레치 6120을 썼다. 스튜디오에서는 소형 밸코·앨런 앰프를 썼다고 하나 앨범별 모델은 확인되지 않는다.",["gretsch-6120","valco-amp"]),
era("The Cramps 공연","live",1985,2006,"미국·유럽 투어","이펙터는 적게 썼고 유니복스 슈퍼 퍼즈가 중심이다. 무대 앰프는 펜더 프로 리버브였다. 이펙터 순서는 확인되지 않았다.",["gretsch-6120","univox-super-fuzz","fulltone-supa-trem","fender-pro-reverb"],["boss-tr-2","maxon-ad80"])],
sources:[S("Poison Ivy (musician) – Wikipedia",W("Poison_Ivy_(musician)"))]});
A.push({id:"lou-reed",name:"Lou Reed",ko:"루 리드",alias:["lou reed","the velvet underground","벨벳 언더그라운드","velvet underground","루리드"],role:"기타·보컬 · 벨벳 언더그라운드, 솔로",part:"guitar",country:"intl",rank:"RS250 #89",
blurb:"벨벳 언더그라운드를 이끈 미국 록 음악가로, 노이즈와 피드백을 적극적으로 썼다. 2013년 세상을 떠났다.",
eras:[era("White Light/White Heat","studio",1968,1968,"미국 뉴욕","벨벳 언더그라운드 시절 주력 기타는 스트랫 픽업·트레몰로·스테레오 출력·프리앰프를 더해 크게 개조한 1964년 그레치 컨트리 젠틀맨이었다. 복스 V828 톤 벤더도 이 시기 장비로 기록돼 있다. 앰프는 확인되지 않았다.",["reed-country-gentleman","vox-v828-tone-bender"]),
era("The Velvet Underground","studio",1969,1969,"미국 로스앤젤레스, TTG 스튜디오","세 번째 앨범을 위해 스털링 모리슨과 함께 펜더 일렉트릭 XII 12현 기타를 샀다.",["fender-electric-xii"]),
era("Metal Machine Trio 공연","live",2008,2008,"미국 로스앤젤레스 외","피트 코니시가 만든 LouTone, EHX 마이크로 신스·POG2를 썼다. 기타와 이펙터 순서는 확인되지 않았다. 후기에는 릭 켈리가 만든 커스텀 텔레캐스터 등을 썼다.",["cornish-loutone","ehx-micro-synth","ehx-pog2"],["rick-kelly-lou-reed-t"])],
sources:[S("Lou Reed – Wikipedia",W("Lou_Reed")),S("Lou Reed's Gear – Equipboard",E("lou-reed"))]});
A.push({id:"leo-nocentelli",name:"Leo Nocentelli",ko:"레오 노센텔리",alias:["leo nocentelli","the meters","더 미터스","미터스"],role:"기타 · 더 미터스",part:"guitar",country:"intl",rank:"RS250 #93",
blurb:"뉴올리언스 펑크 밴드 더 미터스의 기타리스트로, 'Cissy Strut'의 리프로 알려졌다.",
eras:[era("The Meters","studio",1969,1969,"미국 뉴올리언스","초기에는 깁슨 ES-175를 썼고 'Cissy Strut'과 연결된다. 다만 본인은 2002년 인터뷰에서 초기 미터스 녹음에 텔레캐스터를 썼다고도 말해 엇갈린다.",["gibson-es-175"],["fender-telecaster"]),
era("New Directions","studio",1977,1977,"미국","1970년대 중반 세미할로 펜더 스타캐스터로 바꿨다. 스타캐스터는 지금 그의 시그니처 모델로도 나온다.",["fender-starcaster"])],
sources:[S("Leo Nocentelli – Wikipedia",W("Leo_Nocentelli")),S("Leo Nocentelli's Gear – Equipboard",E("leo-nocentelli"))]});
A.push({id:"mary-timony",name:"Mary Timony",ko:"메리 티모니",alias:["mary timony","helium","wild flag","ex hex","헬리움","와일드 플래그","엑스 헥스"],role:"기타·보컬 · 헬리움, 와일드 플래그, 엑스 헥스",part:"guitar",country:"intl",rank:"RS250 #95",
blurb:"헬리움·와일드 플래그·엑스 헥스에서 활동한 미국 인디 록 기타리스트·가수다.",
eras:[era("Wild Flag","live",2011,2012,"미국","공연 사진에서 다이아몬드 J-드라이브 MK3를 쓰는 모습이 확인된다. 본인이 '가장 손이 가는 기타'라고 한 1965년 재즈마스터를 썼는지는 이 시기 기준으로 확인되지 않았다.",["diamond-j-drive-mk3"],["fender-jazzmaster"]),
era("Rips (Ex Hex)","studio",2014,2014,"미국","P-90 레스 폴 스페셜이 이 앨범의 소리를 만들었다. 엑스 헥스에서는 오렌지 AD30 헤드를 오렌지 캐비닛에 연결한다고 직접 밝혔다.",["gibson-les-paul-special","orange-ad30"]),
era("It's Real (Ex Hex)","studio",2019,2019,"미국","대학에서 재즈 기타를 배울 때 산 1989년 PRS 스탠더드 24를 썼다. 앰프는 확인되지 않았다.",["prs-standard-24"])],
sources:[S("Mary Timony – Wikipedia",W("Mary_Timony")),S("Mary Timony's Gear – Equipboard",E("mary-timony"))]});
A.push({id:"stephen-malkmus",name:"Stephen Malkmus",ko:"스티븐 맬크머스",alias:["stephen malkmus","pavement","페이브먼트","the jicks","the hard quartet","말크무스"],role:"기타·보컬 · 페이브먼트, 스티븐 맬크머스 앤드 더 직스",part:"guitar",country:"intl",rank:"RS250 #97",
blurb:"페이브먼트의 리더이자 기타리스트로, 이후 더 직스와 더 하드 쿼텟에서 활동한 미국 음악가다.",
eras:[era("Slanted and Enchanted (Pavement)","studio",1992,1992,"미국 캘리포니아주 스톡턴","본인은 이 앨범이 '거의 랫 하나였다'고 했고, 솔로에는 EHX 마이크로 신스를 썼다. 주 앰프는 작은 에피폰 앰프였고 트윈 리버브도 있었다고 한다. 기타 기종은 확인되지 않았다.",["proco-rat","ehx-micro-synth","twin"]),
era("KCRW 세션 (Stephen Malkmus and the Jicks, Mirror Traffic)","live",2011,2011,"미국 로스앤젤레스, 더 빌리지 스튜디오 (2011년 8월 24일)","보드는 다이아몬드 J-드라이브와 티렉스 레플리카만 둔 단출한 구성이었다. 2010년쯤 산 길드 S-100을 이 무렵 주력으로 썼다고 하지만, 이 세션에서 쓴 기타인지는 확인되지 않는다.",["diamond-j-drive-mk3","trex-replica"],["guild-s-100"]),
era("The Hard Quartet","studio",2024,2024,"미국","Premier Guitar 기사에 러브페달 하이 파워 트위드 트윈과 로저 메이어 액시스 퍼즈가 언급된다. 연결 순서는 확인되지 않았다.",["roger-mayer-axis-fuzz","lovepedal-hp-tweed-twin"])],
sources:[S("Stephen Malkmus – Wikipedia",W("Stephen_Malkmus")),S("Stephen Malkmus's Gear – Equipboard",E("stephen-malkmus"))]});
module.exports=A;
