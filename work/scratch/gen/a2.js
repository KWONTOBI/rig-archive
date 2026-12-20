const W=t=>({title:t.replace(/_/g,' ')+' - Wikipedia',url:'https://en.wikipedia.org/wiki/'+t});
const E=(s,n)=>({title:n+' - Equipboard',url:'https://equipboard.com/pros/'+s});
const e=(title,kind,from,to,where,note,chain,other)=>{const o={title,kind,from,to,where,note,chain};if(other&&other.length)o.other=other;return o};
module.exports=[
{id:"derek-sherinian",name:"Derek Sherinian",ko:"데릭 셰리니언",alias:["dream theater","드림 시어터","sons of apollo","선즈 오브 아폴로","셰리니언"],role:"키보드 · 드림 시어터, 선즈 오브 아폴로",part:"keys",country:"intl",rank:"MusicRadar21stC #1",
blurb:"드림 시어터와 선즈 오브 아폴로 등에서 기타처럼 왜곡된 신스 리드를 연주해 온 미국 키보디스트입니다.",
eras:[
e("Falling into Infinity","studio",1997,1997,"드림 시어터 4집 (1997년)","코르그 트리니티를 1996년 출시 때부터 썼고 'Monster Lead' 패치가 이 기종과 연결된다고 알려져 있습니다. 다만 이 앨범의 기종별 사용 내역은 자료에 명시되지 않았습니다.",["korg-trinity"]),
e("Sons of Apollo 투어","live",2017,2019,"선즈 오브 아폴로 공연","투어에서 덱시벨 비보 S7을 스테이지 피아노로 썼고, 노드 리드 3를 스튜디오와 무대에서 함께 쓴다고 공식 사이트에 적었습니다. 자택 스튜디오에는 1962년형 해먼드 B3와 레슬리 147이 있습니다.",["nord-lead-3","dexibell-vivo-s7"],["hammond-b3","leslie-147","minimoog-voyager-xl","memorymoog"])],
sources:[W("Falling_into_Infinity"),E("derek-sherinian","Derek Sherinian")]},

{id:"jacob-collier",name:"Jacob Collier",ko:"제이콥 콜리어",alias:["jacob collier","제이콥 콜리어","djesse","제시"],role:"멀티 악기 · 솔로",part:"keys",country:"intl",rank:"MusicRadar21stC #3",
blurb:"화면 분할 다중녹음 영상으로 알려진 뒤 거의 모든 악기를 직접 연주해 앨범을 만드는 영국 음악가입니다.",
eras:[
e("In My Room","studio",2015,2016,"런던 가족 집의 음악실","모든 악기를 혼자 연주·녹음·제작했습니다. 이 방의 가족 피아노는 야마하 U3 업라이트라고 이퀴프보드에 정리되어 있습니다.",["yamaha-u3"]),
e("In My Room 월드 투어","live",2015,2017,"유럽·미국 등 (2015년 7월~2017년 12월)","루프 스테이션 여러 대와 맞춤 제작한 보컬 '하모나이저'가 공연의 중심이었습니다. 노베이션 임펄스 61을 보컬과 함께 거의 모든 공연에서 썼고, 노드 스테이지 2도 자주 등장합니다.",["novation-impulse-61","collier-harmonizer"],["nord-stage-2"]),
e("Djesse Vol. 1–2","studio",2018,2019,"메트로폴 오르케스트 등 협업","《Djesse》 1·2편의 주력 6현 기타는 타카미네 P1NC로, 주로 DAEGAD 튜닝을 썼다고 합니다. 스나키 퍼피와의 'Don't You Know' 녹음에서는 프로펫 '08을 하모나이저와 함께 썼습니다.",["takamine-p1nc"],["prophet-08","collier-harmonizer"])],
sources:[W("Jacob_Collier"),W("Djesse_Vol._1"),E("jacob-collier","Jacob Collier")]},

{id:"woody-goss",name:"Woody Goss",ko:"우디 고스",alias:["vulfpeck","벌프펙","woody","우디"],role:"키보드 · 벌프펙",part:"keys",country:"intl",rank:"MusicRadar21stC #4",
blurb:"펑크 밴드 벌프펙의 창립 멤버로, 워리처·로즈·클라비넷 같은 빈티지 건반을 주로 연주하는 미국 키보디스트입니다.",
eras:[
e("Thrill of the Arts","studio",2015,2015,"벌프펙 앨범","'Soft Parade' 뮤직비디오에서 워리처 206A(또는 거의 같은 206)를 연주합니다.",["wurlitzer-206a"]),
e("Outside Lands Festival","live",2016,2016,"샌프란시스코 (2016년 8월 5일)","해먼드 C-3 위에 호너 클라비넷 D6를 올려 연주했습니다. 같은 해 6월 앤아버 공연에서는 로즈 마크 I 스테이지 73을 썼습니다.",["hohner-clavinet-d6"],["hammond-c3","fender-rhodes"]),
e("MSG II","live",2025,2025,"뉴욕 매디슨 스퀘어 가든 (벌프펙)","'Memories' 연주 영상에서 노드 스테이지 3 HA88을 연주합니다.",["nord-stage-3"])],
sources:[W("Woody_Goss"),E("woody-goss","Woody Goss")]},

{id:"shaun-martin",name:"Shaun Martin",ko:"숀 마틴",alias:["snarky puppy","스나키 퍼피","kirk franklin","커크 프랭클린"],role:"키보드 · 스나키 퍼피, 커크 프랭클린",part:"keys",country:"intl",rank:"MusicRadar21stC #8",
blurb:"스나키 퍼피 멤버이자 가스펠 가수 커크 프랭클린의 음악감독으로 활동한 미국 키보디스트입니다.",
eras:[
e("We Like It Here","live",2013,2014,"네덜란드 공개 녹음 (스나키 퍼피)","크레딧에 '무그 토크박스, 키보드'로 적혀 있습니다. 무그 리틀 패티를 여러 공연에서 썼고 MXR 토크박스를 쓰는 영상도 있으나, 이 앨범과 기종을 직접 연결한 자료는 없습니다.",["moog-little-phatty","mxr-talk-box"]),
e("스나키 퍼피 라이브","live",2014,2020,"공연 영상 (정확한 공연명 미상)","공연 영상에서 코르그 크로노스 88과 롤랜드 판톰 G8을 연주하는 모습이 확인됩니다.",["korg-kronos"],["roland-fantom-g8"])],
sources:[W("Shaun_Martin"),W("We_Like_It_Here"),E("shaun-martin","Shaun Martin")]},

{id:"ben-folds",name:"Ben Folds",ko:"벤 폴즈",alias:["ben folds five","벤 폴즈 파이브","폴즈"],role:"피아노·보컬 · 벤 폴즈 파이브, 솔로",part:"keys",country:"intl",rank:"MusicRadar21stC #9",
blurb:"기타 없는 피아노 트리오 벤 폴즈 파이브를 이끈 뒤 솔로로 활동하는 미국 싱어송라이터 피아니스트입니다.",
eras:[
e("Whatever and Ever Amen","studio",1996,1997,"벤 폴즈 파이브 2집","크레딧은 피아노, 전기 피아노, 멜로디카입니다. 본인은 'Brick'을 오래된 업라이트 피아노로 녹음했다고 말했습니다.",["upright-piano"]),
e("Sessions at West 54th","live",1997,1997,"미국 PBS 공연 프로그램","'The Last Polka' 공연 영상에서 볼드윈 베이비 그랜드를 연주합니다.",["baldwin-baby-grand"]),
e("Live at MySpace","live",2006,2006,"2006년 10월 24일 공연 이후 투어","이 공연 무렵부터 빨간 노드 리드 II를 투어에서 많은 곡에 썼고, 공연 중 미니무그 모델 D의 노브를 조절하는 장면이 있습니다.",["acoustic-grand-piano"],["nord-lead-2","minimoog-model-d"])],
sources:[W("Ben_Folds"),W("Whatever_and_Ever_Amen"),E("ben-folds","Ben Folds")]},

{id:"alicia-keys",name:"Alicia Keys",ko:"앨리샤 키스",alias:["alicia keys","앨리샤 키스","알리샤 키스"],role:"피아노·보컬 · 솔로",part:"keys",country:"intl",rank:"MusicRadar21stC #10",
blurb:"클래식 피아노를 바탕으로 R&B·소울을 노래하는 미국 싱어송라이터입니다.",
eras:[
e("Songs in A Minor","studio",1998,2001,"데뷔 앨범 (2001년 발매)","베토벤 피아노 소나타로 시작하는 'Piano & I' 등 클래식 피아노를 R&B에 결합한 앨범입니다. 녹음에 쓴 피아노 기종은 자료에 없습니다. 본인 피아노로는 야마하 C3 NEO를 영상에서 소개했으나 시기는 불명확합니다.",["acoustic-grand-piano"])],
sources:[W("Alicia_Keys"),W("Songs_in_A_Minor"),E("alicia-keys","Alicia Keys")]},

{id:"mark-kelly",name:"Mark Kelly",ko:"마크 켈리",alias:["marillion","마릴리온","켈리"],role:"키보드 · 마릴리온",part:"keys",country:"intl",rank:"MusicRadar80s90s #3",
blurb:"1981년부터 영국 프로그레시브 록 밴드 마릴리온의 키보디스트로 활동하고 있습니다.",
eras:[
e("Misplaced Childhood","studio",1985,1985,"마릴리온 3집 (1985년)","PPG 웨이브 2.3을 이 앨범과 투어에 썼다고 정리되어 있습니다. 'Kayleigh' 뮤직비디오에서는 주피터-8을 연주하고, 뒤쪽 스택에 에뮬레이터, 프로-원, DX7, 주노-106이 보입니다.",["ppg-wave-2-3","roland-jupiter-8"],["emu-emulator","sequential-pro-one","yamaha-dx7","roland-juno-106"]),
e("Marillion Weekend","live",2009,2009,"몬트리올 (2009년)","뒤쪽 모니터에 뮤즈 리서치 리셉터가 보이며, 소프트웨어 음원을 무대에서 돌린 것으로 보입니다.",["muse-receptor"]),
e("최근 무대 셋업","live",2015,2022,"마릴리온 공식 사이트 장비 목록 기준","공식 사이트에 노드 일렉트로 4D 등을 쓴다고 적혀 있습니다. 정확한 투어명은 자료에 없습니다.",["nord-electro-4d"])],
sources:[W("Mark_Kelly_(keyboardist)"),E("mark-kelly","Mark Kelly")]},

{id:"vince-clarke",name:"Vince Clarke",ko:"빈스 클라크",alias:["depeche mode","디페시 모드","yazoo","야주","yaz","erasure","이레이저","클라크"],role:"신시사이저 · 디페시 모드, 야주, 이레이저",part:"keys",country:"intl",rank:"MusicRadar80s90s #4",
blurb:"디페시 모드를 결성한 뒤 야주와 이레이저를 만든 영국 작곡가로, 아날로그 신시사이저 수집가로도 알려져 있습니다.",
eras:[
e("Speak & Spell","studio",1981,1981,"디페시 모드 1집, 프로듀서 대니얼 밀러","대니얼 밀러가 ARP 2600과 시퀀서를 스튜디오에 가져와 녹음에 썼습니다. 베이스 드럼도 ARP 2600으로 만들었다는 설은 간접 증언입니다.",["arp-2600"]),
e("Upstairs at Eric's","studio",1982,1982,"야주 1집","시퀀셜 프로-원(‘Don't Go’, ‘Only You’), 롤랜드 주피터-4, MC-4 마이크로컴포저, TR-808을 썼다고 정리되어 있습니다. 클라크는 MC-4가 야주 시절 매우 유용했다고 말했습니다.",["roland-mc-4","sequential-pro-one"],["roland-jupiter-4","roland-tr-808"]),
e("이레이저 초기 라이브","live",1986,1989,"이레이저 공연 (정확한 투어명 미상)","카시오 CZ 시리즈와 프로-원, 야마하 TX 랙을 시퀀서로 돌리고 야마하 RX11·롤랜드 TR-727로 드럼을 냈다는 증언이 있습니다.",["sequential-pro-one","casio-cz-101"])],
sources:[W("Vince_Clarke"),W("Speak_&_Spell_(album)"),W("Upstairs_at_Eric's"),E("vince-clarke","Vince Clarke")]},

{id:"nick-rhodes",name:"Nick Rhodes",ko:"닉 로즈",alias:["duran duran","듀란 듀란","arcadia","아카디아","로즈"],role:"키보드 · 듀란 듀란",part:"keys",country:"intl",rank:"MusicRadar80s90s #5",
blurb:"듀란 듀란의 창립 멤버로, 아날로그 신시사이저로 뉴 로맨틱 사운드를 만든 영국 키보디스트입니다.",
eras:[
e("Duran Duran","studio",1980,1981,"듀란 듀란 1집","첫 두 앨범에 롤랜드 주피터-4를 썼고, 크루마 퍼포머도 사용했습니다. 첫 신시사이저는 롤랜드 시스템-100이었다고 합니다.",["roland-jupiter-4","crumar-performer"]),
e("Rio","studio",1982,1982,"듀란 듀란 2집","주피터-8을 첫 세 앨범에 많이 썼고, 'Save a Prayer'와 'The Chauffeur'에서는 롤랜드 SH-2를 CSQ-100 시퀀서로 움직였다고 본인이 말했습니다.",["roland-csq-100","roland-sh-2"],["roland-jupiter-8"]),
e("Paper Gods 투어","live",2015,2017,"듀란 듀란 투어","무대에서 롤랜드 JD-XA 네 대와 JD-Xi를 썼습니다. 앨범 《Paper Gods》 녹음에서는 미니무그 보이저를 많이 썼다고 합니다.",["roland-jd-xa"],["roland-jd-xi","minimoog-voyager"])],
sources:[W("Nick_Rhodes"),W("Duran_Duran_(1981_album)"),W("Rio_(album)"),E("nick-rhodes","Nick Rhodes")]}
];
