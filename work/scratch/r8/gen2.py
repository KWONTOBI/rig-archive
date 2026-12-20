import json
W="https://en.wikipedia.org/wiki/"
E="https://equipboard.com/pros/"
def era(title,kind,f,t,where,note,chain,other=None):
    return {"title":title,"kind":kind,"from":f,"to":t,"where":where,"note":note,"chain":chain,"other":other or []}
def src(t,u): return {"title":t,"url":u}
A=[]
A.append({"id":"deadmau5","name":"Deadmau5","ko":"데드마우스","alias":["joel zimmerman","조엘 짐머먼","mau5trap","데드마우스","deadmouse"],
"role":"프로듀서·신시사이저 · 솔로","part":"keys","country":"intl",
"blurb":"쥐 머리 헬멧과 'Cube' 무대로 알려진 캐나다 프로듀서 조엘 짐머먼의 활동명으로, 레이블 마우스트랩을 운영합니다.",
"eras":[
 era("Movement Electronic Music Festival 2008","live",2008,2008,"미국 디트로이트 (2008년 5월)","비트포트에 공개된 기술 라이더 사진에 아포지 앙상블 인터페이스가 보이며, 당시 그는 맥북 프로의 에이블턴 라이브를 파이오니어 DJM-800 믹서로 내보내는 구성을 썼다고 에퀴프보드가 정리합니다.",["ableton-live","apogee-ensemble","pioneer-djm-800"],["apple-macbook-pro"]),
 era("Cube 공연 (코첼라 첫 공개)","live",2010,2011,"코첼라 (2010년 4월) 이후 투어","첫 'Cube' 무대를 2010년 코첼라에서 공개했습니다. 2010년 무렵 사진에는 앨런 앤드 히스 Xone:4D를 쓰는 모습이 많지만, 라이브 구성은 자주 바뀌었다고 합니다.",["ableton-live","allen-heath-xone-4d"],[])
],
"sources":[src("Deadmau5 - Wikipedia",W+"Deadmau5"),src("Deadmau5's Gear - Equipboard",E+"deadmau5")]})

A.append({"id":"skrillex","name":"Skrillex","ko":"스크릴렉스","alias":["sonny moore","소니 무어","from first to last","프롬 퍼스트 투 라스트","jack ü","owsla"],
"role":"프로듀서 · 솔로, 프롬 퍼스트 투 라스트 보컬 출신","part":"keys","country":"intl",
"blurb":"록밴드 프롬 퍼스트 투 라스트의 보컬 출신으로, 2010년대 초 덥스텝 열풍을 이끈 미국 프로듀서 소니 무어의 활동명입니다.",
"eras":[
 era("Scary Monsters and Nice Sprites","studio",2010,2010,"자택 아파트 (2010년)","노트북 한 대로 아파트에서 만든 EP입니다. 2011년 뮤직레이더 인터뷰에서 그는 맥북 프로의 에이블턴 라이브, 포커스라이트 Saffire Pro 14, KRK 모니터, SM58로 작업하며 매시브와 FM8을 가장 좋아한다고 말했습니다.",["apple-macbook-pro","ableton-live","focusrite-saffire-pro-14"],["native-instruments-massive","native-instruments-fm8"]),
 era("초기 라이브 세트","live",2010,2011,"클럽·페스티벌 공연","에퀴프보드에 따르면 초기 라이브에는 M-오디오 트리거 핑거를 썼고, 2012년부터 CDJ로 바꿨습니다.",["m-audio-trigger-finger","ableton-live"],["apple-macbook-pro"])],
"sources":[src("Skrillex - Wikipedia",W+"Skrillex"),src("Scary Monsters and Nice Sprites - Wikipedia",W+"Scary_Monsters_and_Nice_Sprites"),src("Skrillex's Gear - Equipboard",E+"skrillex")]})

A.append({"id":"richie-hawtin","name":"Richie Hawtin","ko":"리치 호틴","alias":["plastikman","플라스틱맨","f.u.s.e.","minus","m_nus","호틴"],
"role":"DJ·프로듀서 · 플라스틱맨","part":"keys","country":"intl",
"blurb":"영국에서 태어나 캐나다 윈저에서 자란 테크노 DJ·프로듀서로, 플라스틱맨 이름의 미니멀 테크노와 레이블 마이너스로 알려졌습니다.",
"eras":[
 era("Sheet One (Plastikman)","studio",1993,1993,"캐나다 온타리오주 윈저 UTK 스튜디오","뮤직레이더 회고 기사에서 그는 시퀀셜 서킷 장비 일체와 코르그 웨이브스테이션이 '이 음반 곳곳에' 쓰였다고 말했습니다. 앨런 앤드 히스 믹서, 야마하 SPX90 등도 함께 언급됩니다.",["korg-wavestation"],["yamaha-spx90"]),
 era("Decks, EFX & 909","studio",1999,1999,"DJ 믹스 앨범","38곡을 이펙트와 드럼머신으로 섞은 믹스 앨범으로, 제목대로 턴테이블·이펙트·TR-909를 함께 썼습니다.",["roland-tr-909"],[]),
 era("Plastikman Live","live",2010,2010,"플라스틱맨 부활 공연 (2010년)","2010년 플라스틱맨 부활 공연을 위해 Liine과 함께 라이브 세트 상태를 저장·호출하는 Max for Live 장치 'Kapture'를 만들었습니다. 재즈뮤턴트 레머의 초기 사용자이기도 합니다.",["jazzmutant-lemur","ableton-live"],[])],
"sources":[src("Richie Hawtin - Wikipedia",W+"Richie_Hawtin"),src("Sheet One - Wikipedia",W+"Sheet_One"),src("30 of the best electronic albums of the past 30 years - MusicRadar","https://musicradar.com/news/30-electronic-albums-30-years"),src("Richie Hawtin's Gear - Equipboard",E+"richie-hawtin")]})

A.append({"id":"jeff-mills","name":"Jeff Mills","ko":"제프 밀스","alias":["the wizard","위저드","underground resistance","언더그라운드 레지스탕스","axis records","밀스"],
"role":"DJ·프로듀서 · 언더그라운드 레지스탕스 공동 창립","part":"keys","country":"intl",
"blurb":"디트로이트 테크노 DJ·프로듀서로, 언더그라운드 레지스탕스를 공동 창립했고 TR-909를 곁들인 빠른 3덱 믹스로 알려졌습니다.",
"eras":[
 era("Live at the Liquid Room","live",1995,1995,"도쿄 리퀴드룸 (1995년 10월 28일)","위키백과에 따르면 턴테이블 두 대와 릴 테이프 레코더 두 대로 믹스를 만들었습니다. 에퀴프보드는 당시 영상에서 테크닉스 SL-1200MK2를 확인합니다.",["technics-sl-1200mk2"],["reel-to-reel-tape"]),
 era("Exhibitionist","live",2004,2004,"스튜디오 촬영 DVD","턴테이블 세 대와 CD 플레이어로 라이브 믹싱하는 모습을 담았습니다. 위키백과는 그의 DJ 세트에 보통 TR-909가 포함된다고 설명합니다.",["technics-sl-1200mk2","roland-tr-909"],[])],
"sources":[src("Jeff Mills - Wikipedia",W+"Jeff_Mills"),src("Live at the Liquid Room - Wikipedia",W+"Live_at_the_Liquid_Room"),src("Jeff Mills's Gear - Equipboard",E+"jeff-mills")]})

A.append({"id":"four-tet","name":"Four Tet","ko":"포 텟","alias":["kieran hebden","키어런 헤브든","fridge","프리지","포텟"],
"role":"프로듀서 · 솔로, 프리지","part":"keys","country":"intl",
"blurb":"포스트록 밴드 프리지 출신의 런던 프로듀서 키어런 헤브든의 활동명으로, 샘플을 잘게 다듬은 컴퓨터 기반 작업으로 알려졌습니다.",
"eras":[
 era("Rounds","studio",2002,2003,"런던 북부 자택 (2003년 발매)","크리에이티브 사운드블라스터 라이브 카드를 단 윈도우 PC에서 오디오멀치로 즉흥 연주하고, 쿨 에디트 프로로 샘플을 자르고, 케이크워크 프로 오디오 9로 정리했습니다. 컴퓨터에서 광케이블로 DAT에 바로 담았습니다.",["audiomulch","cool-edit-pro","cakewalk-pro-audio","dat-recorder"],[]),
 era("Rounds 투어","live",2003,2003,"라이브","노트북 두 대로 공연하며 한 대에서는 쿨 에디트 두세 개를 동시에 돌렸고, 샘플러를 내장한 파이오니어 DJM600 믹서를 썼습니다.",["cool-edit-pro","pioneer-djm-600"],[]),
 era("라이브 세트 (레드불 뮤직 아카데미)","live",2013,2013,"뉴욕 레드불 뮤직 아카데미 (2013년)","에이블턴 라이브와 모노미 그리드, 레드 사운드 SoundBITE 루프 샘플러, 보스 SP-303으로 라이브 구성을 설명했습니다.",["ableton-live","monome-grid"],["red-sound-soundbite","boss-sp-303"])],
"sources":[src("Four Tet - Wikipedia",W+"Four_Tet"),src("Four Tet: Recording Rounds - Sound On Sound","https://www.soundonsound.com/people/four-tet"),src("Four Tet / Kieran Hebden - Sound On Sound","https://www.soundonsound.com/people/four-tet-kieran-hebden"),src("Four Tet's Gear - Equipboard",E+"four-tet")]})

A.append({"id":"jon-hopkins","name":"Jon Hopkins","ko":"존 홉킨스","alias":["hopkins","홉킨스"],
"role":"프로듀서·피아노 · 솔로","part":"keys","country":"intl",
"blurb":"왕립음악원 주니어 과정에서 피아노를 배운 영국 프로듀서로, 브라이언 이노와 협업하고 콜드플레이 앨범의 공동 프로듀서로 참여했습니다.",
"eras":[
 era("Insides","studio",2009,2009,"미상 (2009년 발매)","위키백과는 2010년 9월 이전의 모든 발매작이 큐베이스 VST와 오래된 버전의 사운드포지로 만들어졌다고 적고 있습니다. 리뷰들은 현악과 피아노를 쓴 앨범으로 소개하지만 악기 기종은 밝히지 않습니다.",["cubase"],["sound-forge"]),
 era("Immunity","studio",2012,2013,"런던 동부 자택 스튜디오","맥북 프로에서 사운드포지와 로직을 함께 썼고, 신시는 코르그 트리니티 프로, 카시오톤 101, 롤랜드 SH-09, 코르그 MS-20을 갖췄습니다. 'Open Eye Signal'의 리프는 1979년형 MS-20으로 넉 달을 다듬었고, 이븐타이드 DSP4000도 썼습니다. 타이틀곡 일부는 2005년 어머니 집의 피아노로 녹음했습니다.",["korg-ms-20","logic-pro"],["sound-forge","korg-trinity","casiotone-101","roland-sh-09","eventide-dsp4000"])],
"sources":[src("Jon Hopkins - Wikipedia",W+"Jon_Hopkins"),src("In pictures: Jon Hopkins' London studio - MusicRadar","https://www.musicradar.com/news/tech/in-pictures-jon-hopkins-london-studio-585726"),src("Jon Hopkins spent 4 months perfecting the synth riff for Open Eye Signal - MusicRadar","https://musicradar.com/news/jon-hopkins-open-eye-signal-korg-ms-20")]})

A.append({"id":"nils-frahm","name":"Nils Frahm","ko":"닐스 프람","alias":["frahm","프람","nonkeen"],
"role":"피아노·신시사이저 · 솔로","part":"keys","country":"intl",
"blurb":"베를린을 거점으로 하는 독일 피아니스트·작곡가로, 그랜드·업라이트 피아노와 빈티지 신시사이저를 함께 쓰는 공연으로 알려졌습니다.",
"eras":[
 era("Spaces","live",2012,2013,"여러 공연장 (카세트·릴 테이프 녹음)","2년간 여러 장소의 공연을 카세트와 릴 테이프로 담은 앨범입니다. 그는 공연 구성을 '보통 딜레이 페달을 건 펜더 로즈가 있고' 그 위에 주노-60을 올린다고 설명했지만, 이 앨범의 곡별 악기는 문서에 나오지 않습니다.",["fender-rhodes","roland-juno-60"],[]),
 era("Solo","studio",2015,2015,"미상 (2015년)","피아노 제작자 다비드 클라빈스가 만든 높이 370cm의 수직형 피아노 '모델 370'으로 녹음했습니다.",["klavins-modell-370"],[]),
 era("Montreux Jazz Festival 2015","live",2015,2015,"스위스 몽트뢰 재즈 페스티벌 (2015년)","클라빈스와 함께 개발한, 건반당 현이 하나뿐인 100kg 미만의 피아노 '우나 코르다'를 썼습니다.",["klavins-una-corda"],[])],
"sources":[src("Nils Frahm - Wikipedia",W+"Nils_Frahm"),src("Spaces (Nils Frahm album) - Wikipedia",W+"Spaces_(Nils_Frahm_album)"),src("Nils Frahm's Gear - Equipboard",E+"nils-frahm")]})

A.append({"id":"moby","name":"Moby","ko":"모비","alias":["richard melville hall","리처드 멜빌 홀","모비"],
"role":"프로듀서·멀티 연주자 · 솔로","part":"keys","country":"intl",
"blurb":"뉴욕 출신 프로듀서 리처드 멜빌 홀의 활동명으로, 앨런 로맥스의 현장 녹음을 샘플링한 'Play'로 세계적인 성공을 거뒀습니다.",
"eras":[
 era("Everything Is Wrong","studio",1994,1995,"뉴욕","에퀴프보드는 이 앨범의 라이너 노트에 야마하 SY85가 적혀 있다고 정리합니다.",["yamaha-sy85"],[]),
 era("Play","studio",1997,1999,"뉴욕 맨해튼 모트 스트리트 자택 스튜디오","'Why Does My Heart Feel So Bad?'의 가스펠 합창 샘플은 아카이 S3200에 담았고, 주 드럼은 TR-909, 피아노는 E-mu 프로포먼스 모듈, 현악 패드는 야마하 SY85·SY22였다고 에퀴프보드가 정리합니다. 기타는 1980년대 초부터 1998년경까지 거의 유일하게 쓴 아이바네즈 로드스타 II였습니다.",["akai-s3200","roland-tr-909"],["emu-proformance","yamaha-sy85","yamaha-sy22","ibanez-roadstar-ii"]),
 era("18","studio",2001,2002,"뉴욕","프로툴스를 익혀 이 앨범을 만들었다고 위키백과가 설명합니다.",["pro-tools"],[])],
"sources":[src("Moby - Wikipedia",W+"Moby"),src("Play (Moby album) - Wikipedia",W+"Play_(Moby_album)"),src("Moby's Gear - Equipboard",E+"moby")]})

A.append({"id":"liam-howlett","name":"Liam Howlett","ko":"리엄 하울렛","alias":["the prodigy","프로디지","prodigy","하울렛"],
"role":"프로듀서·키보드 · 프로디지","part":"keys","country":"intl",
"blurb":"영국 에식스 출신으로 프로디지의 거의 모든 곡을 쓰고 프로듀싱한 리더이며, 샘플러 중심의 빅비트·레이브 사운드를 만들었습니다.",
"eras":[
 era("Experience","studio",1990,1992,"런던 스트롱룸, 에식스 브레인트리 어스바운드 스튜디오","모든 시퀀싱을 롤랜드 W-30으로 하고 TR-909 소리와 샘플을 섞었으며, 앨범 버전 'Fire'에는 JD-800을 썼다고 1992년 인터뷰에서 말했습니다. 데모는 W-30의 개별 출력 8개로 녹음했습니다.",["roland-w-30"],["roland-tr-909","roland-jd-800","roland-u-220"]),
 era("Music for the Jilted Generation","studio",1993,1994,"런던 스트롱룸, 브레인트리 어스바운드 스튜디오","W-30을 시퀀서로 썼고, E-mu 빈티지 키스는 '세 곡 정도'에 썼다고 1996년 사운드 온 사운드 인터뷰에서 말했습니다. U-220 현악 음색은 '프로디지의 트레이드마크'라고 했습니다.",["roland-w-30"],["emu-vintage-keys","roland-u-220"]),
 era("The Fat of the Land","studio",1995,1997,"런던 스트롱룸, 브레인트리 어스바운드 스튜디오","시퀀싱을 맥용 큐베이스로 옮겼고, 코르그 프로페시를 '거의 모든 신곡'에 썼으며, 보스 SE-70 이펙트를 많이 썼습니다. 롤랜드 VP-330 보코더는 빌려서 녹음에 썼습니다.",["cubase","korg-prophecy","boss-se-70"],["roland-vp330","roland-w-30"])],
"sources":[src("Liam Howlett: The Prodigy & Firestarter - Sound On Sound (1996)","https://www.soundonsound.com/people/liam-howlett-prodigy-firestarter"),src("Classic interview - The Prodigy's Liam Howlett - MusicRadar","https://www.musicradar.com/news/the-prodigy-liam-howlett-sampling-w30"),src("Experience (The Prodigy album) - Wikipedia",W+"Experience_(The_Prodigy_album)"),src("Liam Howlett's Gear - Equipboard",E+"liam-howlett")]})

A.append({"id":"tom-rowlands","name":"Tom Rowlands","ko":"톰 롤런즈","alias":["the chemical brothers","케미컬 브라더스","chemical brothers","dust brothers","롤런즈"],
"role":"프로듀서·신시사이저 · 케미컬 브라더스","part":"keys","country":"intl",
"blurb":"에드 사이먼스와 함께 케미컬 브라더스를 결성한 영국 프로듀서로, 샘플러와 아날로그 신시사이저를 쓴 빅비트 사운드를 이끌었습니다.",
"eras":[
 era("Exit Planet Dust","studio",1994,1995,"영국","아카이 S1100 네 대로 만든 앨범으로, 롤런즈는 '아카이에 너무 익숙하다. 처음 산 샘플러였다'고 말했습니다.",["akai-s1100"],[]),
 era("1996년 라이브","live",1996,1996,"투어","16채널 맥키 믹서에 아날로그 키보드 두어 대, 롤랜드 SH-101, 아카이 MPC로 시작한 구성이었다고 사운드 온 사운드가 전합니다(믹서 정확한 모델명은 미상).",["roland-sh-101","akai-mpc"],[]),
 era("2011년 투어 (크림필즈 등)","live",2011,2011,"크림필즈 2011 등","무대 중앙의 맥키 32:8 믹서가 중심이며, 로직에서 MIDI로 엘렉트론 모노머신·롤랜드 주노·DSI 폴리 이볼버를 트리거했습니다. 보스 HM-2를 건 주노-106이 'Chemical Beats'의 시그니처 소리이고, 롤랜드 주피터-6와 퓨처 레트로 777도 썼습니다.",["roland-juno-106","boss-hm-2","mackie-32-8"],["roland-jupiter-6","elektron-monomachine","elektron-machinedrum","future-retro-777"])],
"sources":[src("The Chemical Brothers - Wikipedia",W+"The_Chemical_Brothers"),src("Matt Cox: MIDI Tech For The Chemical Brothers - Sound On Sound","https://www.soundonsound.com/node/4904863"),src("30 of the best electronic albums of the past 30 years - MusicRadar","https://musicradar.com/news/30-electronic-albums-30-years"),src("Tom Rowlands' Gear - Equipboard",E+"tom-rowlands")]})

A.append({"id":"kaitlyn-aurelia-smith","name":"Kaitlyn Aurelia Smith","ko":"케이틀린 오릴리아 스미스","alias":["ever isles","에버 아일스","kaitlyn smith"],
"role":"신시사이저 · 솔로","part":"keys","country":"intl",
"blurb":"버클리 음대 출신의 미국 작곡가로, 부클라 신시사이저, 특히 뮤직 이젤을 중심으로 한 작품을 내고 있습니다.",
"eras":[
 era("The Kid","studio",2017,2017,"캘리포니아 글렌데일 Touchtheplants 스튜디오","올뮤직 리뷰는 그녀가 즐겨 쓰는 부클라 뮤직 이젤에 희귀한 EMS 신시 100 등을 더했다고 설명합니다.",["buchla-music-easel"],["ems-synthi-100"])],
"sources":[src("Kaitlyn Aurelia Smith - Wikipedia",W+"Kaitlyn_Aurelia_Smith"),src("The Kid (Kaitlyn Aurelia Smith album) - Wikipedia",W+"The_Kid_(Kaitlyn_Aurelia_Smith_album)"),src("Kaitlyn Aurelia Smith's Gear - Equipboard",E+"kaitlyn-aurelia-smith")]})

A.append({"id":"hans-zimmer","name":"Hans Zimmer","ko":"한스 짐머","alias":["zimmer","짐머","remote control productions","리모트 컨트롤"],
"role":"작곡·신시사이저 · 영화음악","part":"keys","country":"intl",
"blurb":"독일 프랑크푸르트 출신 영화음악 작곡가로, 신시사이저와 오케스트라를 섞은 음악으로 '라이온 킹'과 '듄'에서 아카데미 음악상을 받았습니다.",
"eras":[
 era("Rain Man","studio",1988,1988,"영화음악","신시사이저, 주로 페어라이트 CMI에 스틸 드럼을 섞은 음악입니다.",["fairlight-cmi"],[]),
 era("Driving Miss Daisy","studio",1989,1989,"영화음악","음악 전체가 신시사이저와 샘플러로 이뤄졌고, 피아노 소리는 롤랜드 MKS-20에서 나왔습니다. 짐머는 '피아노 소리는 전혀 아니었지만 피아노처럼 반응했다'고 말했습니다.",["roland-mks-20"],[]),
 era("Interstellar","studio",2014,2014,"런던 템플 교회, 에어 스튜디오 린드허스트 홀 (2014년 늦봄)","오르가니스트 로저 세이어가 템플 교회의 1926년산 4단 해리슨 앤드 해리슨 오르간을 연주했고, 현악 34·목관 24·피아노 4대·합창 60명이 함께했습니다. 짐머는 피아노와 신스 프로그래밍으로 크레디트되었습니다.",["harrison-temple-church-organ"],["acoustic-grand-piano"])],
"sources":[src("Hans Zimmer - Wikipedia",W+"Hans_Zimmer"),src("Interstellar (soundtrack) - Wikipedia",W+"Interstellar_(soundtrack)")]})
json.dump(A,open('/tmp/claude-0/s/355711483429/scratchpad/r8/part2.json','w'),ensure_ascii=False)
