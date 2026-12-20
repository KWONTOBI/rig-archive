import json
W="https://en.wikipedia.org/wiki/"
E="https://equipboard.com/pros/"
def era(title,kind,f,t,where,note,chain,other=None):
    return {"title":title,"kind":kind,"from":f,"to":t,"where":where,"note":note,"chain":chain,"other":other or []}
def src(t,u): return {"title":t,"url":u}
A=[]
A.append({"id":"jimmy-smith","name":"Jimmy Smith","ko":"지미 스미스","alias":["the incredible jimmy smith"],
"role":"해먼드 오르간 · 솔로","part":"keys","country":"intl",
"blurb":"1950~60년대 블루노트와 버브에서 활동하며 해먼드 B-3 오르간을 재즈의 주요 악기로 끌어올린 미국 오르가니스트입니다.",
"eras":[
 era("The Sermon!","studio",1957,1958,"뉴욕 맨해튼 타워스 호텔 볼룸 (1957년 8월 25일, 1958년 2월 25일), 엔지니어 루디 반 겔더","리 모건, 케니 버렐, 아트 블레이키 등과 녹음했습니다. 위키백과는 드로바 설정과 단일 속도의 레슬리, 앰프 오버드라이브를 설명하지만 오르간 모델명은 적지 않으며, 위키백과 본문은 그가 해먼드 B-3를 대중화했다고 설명합니다.",["hammond-b3","leslie-speaker"],[]),
 era("Back at the Chicken Shack","studio",1960,1960,"뉴저지 잉글우드 클리프스 반 겔더 스튜디오 (1960년 4월 25일)","스탠리 터렌틴, 케니 버렐, 도널드 베일리와 녹음했습니다. 크레디트에는 '오르간'으로만 적혀 있으며, 발라드에서는 베이스 페달로 워킹 베이스를 쳤다고 위키백과가 설명합니다.",["hammond-b3","leslie-speaker"],[])],
"sources":[src("Jimmy Smith (musician) - Wikipedia",W+"Jimmy_Smith_(musician)"),src("The Sermon! - Wikipedia",W+"The_Sermon!"),src("Back at the Chicken Shack - Wikipedia",W+"Back_at_the_Chicken_Shack")]})

A.append({"id":"lyle-mays","name":"Lyle Mays","ko":"라일 메이스","alias":["pat metheny group","팻 메시니 그룹","mays","메이스"],
"role":"키보드 · 팻 메시니 그룹","part":"keys","country":"intl",
"blurb":"팻 메시니 그룹의 공동 작곡가이자 키보디스트로, 피아노와 오버하임 신시사이저를 엮은 넓은 음향으로 그룹 사운드를 만든 미국 음악가입니다.",
"eras":[
 era("Pat Metheny Group","studio",1978,1978,"노르웨이 오슬로 탈렌트 스튜디오 (1978년 1월)","크레디트상 피아노, 오버하임 신시사이저, 오토하프를 연주했습니다. 오버하임의 정확한 모델은 이 앨범 문서에 나오지 않습니다.",["acoustic-grand-piano"],["autoharp"]),
 era("As Falls Wichita, So Falls Wichita Falls","studio",1980,1980,"노르웨이 오슬로 탈렌트 스튜디오 (1980년 9월)","팻 메시니와 공동 명의 앨범으로, 피아노, 프로펫-5와 오버하임 FVS 신시사이저, 전자 오르간, 오토하프를 썼습니다. 타이틀곡에서 그의 오버하임 소리가 두드러집니다.",["oberheim-polyphonic","prophet-5"],["acoustic-grand-piano","autoharp"]),
 era("Offramp","studio",1981,1981,"뉴욕 파워 스테이션 (1981년 10월)","크레디트상 피아노, 신시사이저, 오토하프, 전자 오르간, 싱클라비어를 맡았습니다. 신시사이저 모델은 문서에 명시되어 있지 않습니다.",["synclavier"],["acoustic-grand-piano","autoharp"])],
"sources":[src("Lyle Mays - Wikipedia",W+"Lyle_Mays"),src("Pat Metheny Group (album) - Wikipedia",W+"Pat_Metheny_Group_(album)"),src("As Falls Wichita, So Falls Wichita Falls - Wikipedia",W+"As_Falls_Wichita,_So_Falls_Wichita_Falls"),src("Offramp (album) - Wikipedia",W+"Offramp_(album)")]})

A.append({"id":"bob-james","name":"Bob James","ko":"밥 제임스","alias":["fourplay","포플레이","밥제임스"],
"role":"키보드·편곡 · 솔로, 포플레이","part":"keys","country":"intl",
"blurb":"CTI 레이블에서 'One'(1974) 등을 발표한 미국 재즈 키보디스트로, 드라마 '택시' 주제곡 'Angela'를 썼고 포플레이를 결성했습니다.",
"eras":[
 era("Two","studio",1974,1975,"뉴저지 잉글우드 클리프스 반 겔더 스튜디오 (1974년 12월~1975년 1월)","크레디트상 일렉트릭 피아노, 클라비넷, ARP 오디세이, 야마하 YC-30 콤보 오르간을 연주했습니다. 일렉트릭 피아노 기종은 적혀 있지 않습니다.",["hohner-clavinet","arp-odyssey"],["yamaha-yc-30"]),
 era("Touchdown","studio",1978,1978,"뉴욕 CBS 스튜디오, 사운드 믹서스, A&R 레코딩","'Angela (Theme from Taxi)'가 실린 앨범으로, 어쿠스틱 피아노, 야마하 일렉트릭 그랜드, 펜더 로즈, 오버하임 폴리포닉 신시사이저를 연주했습니다. 야마하 일렉트릭 그랜드의 모델명은 문서에 없습니다.",["fender-rhodes","oberheim-polyphonic"],["acoustic-grand-piano"])],
"sources":[src("Bob James (musician) - Wikipedia",W+"Bob_James_(musician)"),src("Two (Bob James album) - Wikipedia",W+"Two_(Bob_James_album)"),src("Touchdown (Bob James album) - Wikipedia",W+"Touchdown_(Bob_James_album)")]})

A.append({"id":"roy-bittan","name":"Roy Bittan","ko":"로이 비탄","alias":["e street band","이 스트리트 밴드","bruce springsteen","브루스 스프링스틴","비탄"],
"role":"피아노·키보드 · E 스트리트 밴드","part":"keys","country":"intl",
"blurb":"1974년 E 스트리트 밴드에 합류해 'Born to Run' 이후 브루스 스프링스틴의 대부분 앨범에서 피아노와 신시사이저를 맡은 미국 키보디스트입니다.",
"eras":[
 era("Born to Run","studio",1974,1975,"뉴욕 블라우벨트 914 사운드, 맨해튼 레코드 플랜트","1974년 8월 합류 후 피아노(1~4, 6~8번 곡), 오르간, 글로켄슈필(1·3번), 하프시코드(3·6번)를 연주했습니다. 스프링스틴은 비탄의 피아노가 앨범 소리를 '정의했다'고 말했습니다.",["acoustic-grand-piano"],["glockenspiel","harpsichord"]),
 era("Bat Out of Hell (Meat Loaf)","studio",1975,1976,"뉴욕 우드스톡 베어스빌 스튜디오 등","미트 로프의 1977년 히트 앨범에서 피아노(7번 곡 솔로 포함)와 키보드를 맡았습니다.",["acoustic-grand-piano"],[]),
 era("Born in the U.S.A.","studio",1982,1984,"뉴욕 파워 스테이션, 히트 팩토리","타이틀곡 첫머리의 신시사이저 리프를 야마하 CS-80으로 즉흥적으로 만들었습니다(1982년 4월 녹음). 라이브에서는 밴드 사운드를 뚫고 나오는 밝은 소리 때문에 야마하 그랜드 피아노를 선호했다고 위키백과가 설명합니다.",["yamaha-cs80"],["acoustic-grand-piano"])],
"sources":[src("Roy Bittan - Wikipedia",W+"Roy_Bittan"),src("Born to Run - Wikipedia",W+"Born_to_Run"),src("Born in the U.S.A. (song) - Wikipedia",W+"Born_in_the_U.S.A._(song)"),src("Bat Out of Hell - Wikipedia",W+"Bat_Out_of_Hell")]})

A.append({"id":"ian-mclagan","name":"Ian McLagan","ko":"이언 매클레이건","alias":["small faces","스몰 페이시스","faces","페이시스","mac","매클레이건"],
"role":"오르간·피아노 · 스몰 페이시스, 페이시스","part":"keys","country":"intl",
"blurb":"1965년 스몰 페이시스에 합류하고 이어 페이시스에서 활동한 영국 키보디스트로, 해먼드 오르간과 피아노를 연주했습니다.",
"eras":[
 era("Ogdens' Nut Gone Flake","studio",1968,1968,"런던 반스 올림픽 스튜디오, 트라이던트 스튜디오 (1968년 2~4월)","크레디트상 오르간·피아노·하프시코드·멜로트론을 맡았습니다. 앨범 문서는 오르간 모델을 밝히지 않지만, 매슈 피셔는 1960년대 중반 매클레이건의 소리에 반해 같은 해먼드 M-102와 레슬리를 샀다고 회고했습니다.",["hammond-m102","leslie-speaker"],["mellotron","harpsichord"]),
 era("A Nod Is as Good as a Wink... to a Blind Horse","studio",1971,1971,"런던 올림픽 스튜디오 (1971년 3~9월)","페이시스 3집으로 피아노와 오르간을 연주했습니다. 에퀴프보드가 인용한 팬클럽 기사에 따르면 1969년부터 '베치(Betsy)'라는 이름의 해먼드 B-3를 썼습니다.",["hammond-b3"],["acoustic-grand-piano"])],
"sources":[src("Ian McLagan - Wikipedia",W+"Ian_McLagan"),src("Ogdens' Nut Gone Flake - Wikipedia",W+"Ogdens%27_Nut_Gone_Flake"),src("A Nod Is as Good as a Wink... to a Blind Horse - Wikipedia",W+"A_Nod_Is_as_Good_as_a_Wink..._to_a_Blind_Horse"),src("Matthew Fisher (musician) - Wikipedia",W+"Matthew_Fisher_(musician)"),src("Ian McLagan's Gear - Equipboard",E+"ian-mclagan")]})

A.append({"id":"rod-argent","name":"Rod Argent","ko":"로드 아전트","alias":["the zombies","좀비스","argent","아전트"],
"role":"키보드 · 좀비스, 아전트","part":"keys","country":"intl",
"blurb":"좀비스를 결성해 'She's Not There'와 'Time of the Season'을 쓰고, 이후 밴드 아전트로 'Hold Your Head Up'을 히트시킨 영국 키보디스트입니다.",
"eras":[
 era("She's Not There","studio",1964,1964,"런던 웨스트 햄프스테드 데카 스튜디오 (1964년 6월)","곡의 특징인 일렉트릭 피아노 소리는 호너 피아넷입니다. 녹음일은 문서 안에서 6월 12일과 22일로 엇갈립니다.",["hohner-pianet"],[]),
 era("Odessey and Oracle","studio",1967,1967,"런던 EMI(애비 로드) 3스튜디오, 올림픽 스튜디오 (1967년 6~11월)","크레디트상 해먼드 L100 오르간, 멜로트론, 피아노, 하프시코드, 펌프 오르간을 연주했습니다.",["hammond-l100"],["mellotron","harpsichord"]),
 era("All Together Now (Argent)","studio",1971,1972,"런던 애비 로드 (1971년)","'Hold Your Head Up'의 해먼드 B3 솔로는 릭 웨이크먼이 '가장 위대한 오르간 솔로'라고 불렀습니다. 앨범 크레디트에는 오르간·일렉트릭 피아노로만 적혀 있습니다.",["hammond-b3"],[])],
"sources":[src("Rod Argent - Wikipedia",W+"Rod_Argent"),src("She's Not There - Wikipedia",W+"She%27s_Not_There"),src("Odessey and Oracle - Wikipedia",W+"Odessey_and_Oracle"),src("All Together Now (Argent album) - Wikipedia",W+"All_Together_Now_(Argent_album)")]})

A.append({"id":"matthew-fisher","name":"Matthew Fisher","ko":"매슈 피셔","alias":["procol harum","프로콜 하럼","피셔"],
"role":"오르간 · 프로콜 하럼","part":"keys","country":"intl",
"blurb":"프로콜 하럼의 오르가니스트로 'A Whiter Shade of Pale'의 바흐풍 오르간 선율을 연주했고, 2009년 영국 상원 판결로 공동 작곡자로 인정받았습니다.",
"eras":[
 era("A Whiter Shade of Pale","studio",1967,1967,"런던 올림픽 스튜디오 (1967년 4월)","바흐풍 오르간 파트를 해먼드 M-102로 연주했고, 두 테이크 만에 오버더빙 없이 완성했습니다. 그는 이언 매클레이건의 소리를 듣고 같은 M-102와 레슬리 스피커를 샀다고 합니다.",["hammond-m102","leslie-speaker"],[]),
 era("Procol Harum","studio",1967,1967,"런던 올림픽 스튜디오 (1967년 4~6월)","데뷔 앨범으로, 'Repent Walpurgis'에서 클래식풍 오르간 선율을 들려줍니다. 앨범 크레디트에는 '해먼드 오르간'으로만 적혀 있으나, 위키백과는 M-102를 초기 프로콜 하럼 사운드의 특징으로 꼽습니다.",["hammond-m102"],[]),
 era("A Salty Dog","studio",1969,1969,"런던 EMI 스튜디오 (1969년 1~3월)","직접 프로듀싱한 첫 음반으로, 오르간·피아노·마림바·기타·리코더를 연주했습니다. 이 앨범의 오르간 모델은 문서에 나오지 않습니다.",["hammond-organ"],["acoustic-grand-piano"])],
"sources":[src("Matthew Fisher (musician) - Wikipedia",W+"Matthew_Fisher_(musician)"),src("A Whiter Shade of Pale - Wikipedia",W+"A_Whiter_Shade_of_Pale"),src("Procol Harum (album) - Wikipedia",W+"Procol_Harum_(album)"),src("A Salty Dog - Wikipedia",W+"A_Salty_Dog")]})

A.append({"id":"steve-porcaro","name":"Steve Porcaro","ko":"스티브 포카로","alias":["toto","토토","porcaro","포카로"],
"role":"신시사이저 · 토토","part":"keys","country":"intl",
"blurb":"토토의 창립 멤버로 신시사이저 프로그래밍을 맡았고, 마이클 잭슨의 'Human Nature'를 쓴 미국 키보디스트입니다.",
"eras":[
 era("보즈 스캑스 투어","live",1977,1977,"보즈 스캑스 백밴드 투어 (1977년)","ARP 2600, 미니무그 두 대, 해먼드 오르간 등으로 꾸린 장비였다고 위키백과가 정리합니다.",["arp-2600","minimoog-model-d"],["hammond-organ"]),
 era("토토 라이브","live",1979,1980,"토토 공연","1979년 공연에는 워리처 200A를, 1980년에는 야마하 CP-70을 써서 피아노 파트도 맡았습니다.",["wurlitzer-200a","yamaha-cp70"],[]),
 era("Toto IV / Human Nature","studio",1981,1982,"할리우드 선셋 사운드 (1981년 6월), LA 웨스트레이크 스튜디오 (1982년)","'Africa'의 칼림바 리프를 야마하 GS-1으로 프로그래밍했고, 데이비드 페이치에게 CS-80을 소개했습니다. 'Human Nature'에서는 GS-1, 주피터-8, CS-80, 린 LM-1을 연주했습니다.",["yamaha-gs1","yamaha-cs80"],["roland-jupiter-8","linn-lm-1"])],
"sources":[src("Steve Porcaro - Wikipedia",W+"Steve_Porcaro"),src("Africa (Toto song) - Wikipedia",W+"Africa_(Toto_song)"),src("Human Nature (Michael Jackson song) - Wikipedia",W+"Human_Nature_(Michael_Jackson_song)"),src("Toto IV - Wikipedia",W+"Toto_IV")]})

A.append({"id":"bruce-hornsby","name":"Bruce Hornsby","ko":"브루스 혼즈비","alias":["the range","더 레인지","grateful dead","그레이트풀 데드","the noisemakers","혼즈비"],
"role":"피아노 · 브루스 혼즈비 앤드 더 레인지, 그레이트풀 데드 객원","part":"keys","country":"intl",
"blurb":"'The Way It Is'로 1986년 빌보드 1위를 차지한 미국 피아니스트·싱어송라이터로, 1990~1992년 그레이트풀 데드 투어 멤버로도 활동했습니다.",
"eras":[
 era("The Way It Is","studio",1985,1986,"브루스 혼즈비 앤드 더 레인지 1집","더 레인지 시절 볼드윈 콘서트 그랜드를 썼고, 히트곡들은 린 드럼머신과 베이스용 오버하임 OB-X, 많은 신시사이저 위에 그의 피아노 솔로를 얹은 구성이었습니다(린 드럼 기종은 미상).",["baldwin-concert-grand"],["oberheim-ob-x"]),
 era("Grateful Dead 투어","live",1990,1992,"그레이트풀 데드 공연 (1990년 9월~1992년 3월)","브렌트 마이들랜드 사후 피아노와 아코디언을 맡았고, 그랜드 피아노 위에 코르그 M1을 올려 썼습니다.",["acoustic-grand-piano","korg-m1"],["accordion"])],
"sources":[src("Bruce Hornsby - Wikipedia",W+"Bruce_Hornsby"),src("Bruce Hornsby's Gear - Equipboard",E+"bruce-hornsby")]})

A.append({"id":"j-dilla","name":"J Dilla","ko":"제이 딜라","alias":["jay dee","제이 디","slum village","슬럼 빌리지","dilla","딜라"],
"role":"프로듀서 · 슬럼 빌리지, 솔로","part":"keys","country":"intl",
"blurb":"디트로이트 출신 힙합 프로듀서로, MPC의 퀀타이즈를 끄고 찍은 어긋난 리듬으로 이후 세대에 큰 영향을 주었고 2006년 32세로 세상을 떠났습니다.",
"eras":[
 era("The Shining 세션","studio",2005,2005,"미상 (2005년)","퀀타이즈를 끈 아카이 MPC3000으로 유명하며, 본인은 SP-12→SP-1200→MPC60→MPC3000 순으로 옮겨 왔다고 말했습니다. 2014년 그의 MPC3000과 맞춤 제작 미니무그 보이저가 스미스소니언 박물관에 기증되었습니다.",["akai-mpc3000"],["minimoog-voyager"]),
 era("Donuts","studio",2005,2005,"LA 시더스-사이나이 병원 또는 자택 (증언이 엇갈림)","병원에서 휴대용 턴테이블과 보스 SP-303으로 작업했다는 이야기가 널리 퍼졌지만, 댄 차너스는 원본이 자택에서 프로툴스로 만들어졌다고 설명합니다. 어머니는 MPC, 무그 키보드, 턴테이블, 노트북 등을 병실로 가져다 달라고 했습니다.",["boss-sp-303"],["akai-mpc3000","pro-tools"])],
"sources":[src("J Dilla - Wikipedia",W+"J_Dilla"),src("Donuts (album) - Wikipedia",W+"Donuts_(album)"),src("J Dilla's Gear - Equipboard",E+"j-dilla")]})
json.dump(A,open('/tmp/claude-0/s/355711483429/scratchpad/r8/part3.json','w'),ensure_ascii=False)
