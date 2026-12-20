import json
W="https://en.wikipedia.org/wiki/"
E="https://equipboard.com/pros/"
def era(title,kind,f,t,where,note,chain,other=None):
    return {"title":title,"kind":kind,"from":f,"to":t,"where":where,"note":note,"chain":chain,"other":other or []}
def src(t,u): return {"title":t,"url":u}
A=[]
A.append({"id":"aphex-twin","name":"Aphex Twin","ko":"에이펙스 트윈","alias":["richard d. james","리처드 d. 제임스","afx","polygon window","에이펙스트윈"],
"role":"신시사이저·프로듀서 · 솔로","part":"keys","country":"intl",
"blurb":"아일랜드 태생 영국 전자음악가 리처드 D. 제임스의 활동명으로, 워프 레코드에서 앰비언트부터 정교한 드럼 프로그래밍까지 폭넓은 작품을 냈습니다.",
"eras":[
 era("Selected Ambient Works 85–92","studio",1985,1992,"카세트 녹음 (1985~1992년)","직접 개조한 신시사이저와 드럼머신으로 만들었으며, 샘플은 카시오 FZ-10M으로 받았을 것으로 위키백과가 설명합니다. 1993년 인터뷰에서 개조한 808 소리를 썼고, 손대지 않은 건 코르그 MS-20(세 대 보유)뿐이라고 말했습니다.",["korg-ms-20","casio-fz-10m"],["roland-tr-808"]),
 era("Drukqs","studio",2000,2001,"미상","에퀴프보드가 인용한 본인 코멘트에 따르면 대부분 맥용 트래커 PlayerPro로 작곡했습니다. 위키백과는 컴퓨터로 제어하는 피아노를 썼다고 적고 있으나 기종은 밝히지 않습니다.",["playerpro-tracker"],[]),
 era("Analord","studio",2003,2005,"미상 (2004년 12월~2005년 7월 레플렉스 발매)","전부 아날로그 장비로 만든 EP 시리즈로, TR-606·808·909 드럼머신과 MC-4 시퀀서, SH-101·TB-303, 신톤 페닉스 모듈러가 쓰였습니다. 본인은 대부분을 MC-4 등 아날로그 시퀀서로 시퀀싱했다고 말했습니다.",["roland-mc-4","roland-sh-101","roland-tb-303"],["roland-tr-606","roland-tr-808","roland-tr-909","synton-fenix"]),
 era("Syro","studio",2007,2014,"스코틀랜드 자택 스튜디오 등 6곳","앨범 포장에 138개 장비 목록이 실렸고, 야마하·SSL·보스·롤랜드·코르그 등의 장비 일부는 본인이 개조했습니다. 에퀴프보드는 이 목록에서 카시오 FZ-10M, 롤랜드 R-8/R-8M, 시퀀틱스 서클론을 확인합니다.",["sequentix-cirklon","casio-fz-10m"],["roland-r-8"])],
"sources":[src("Aphex Twin - Wikipedia",W+"Aphex_Twin"),src("Selected Ambient Works 85–92 - Wikipedia",W+"Selected_Ambient_Works_85%E2%80%9392"),src("Analord - Wikipedia",W+"Analord"),src("Syro - Wikipedia",W+"Syro"),src("Aphex Twin's Gear - Equipboard",E+"aphex-twin")]})

A.append({"id":"giorgio-moroder","name":"Giorgio Moroder","ko":"조르조 모로더","alias":["moroder","모로더"],
"role":"신시사이저·프로듀서 · 솔로, 도나 서머 프로듀서","part":"keys","country":"intl",
"blurb":"이탈리아 쥐트티롤 출신 작곡가·프로듀서로, 뮌헨 뮤직랜드 스튜디오에서 도나 서머의 'I Feel Love'를 만들고 영화 '미드나잇 익스프레스'로 아카데미 음악상을 받았습니다.",
"eras":[
 era("I Feel Love (Donna Summer)","studio",1976,1977,"서독 뮌헨 뮤직랜드 스튜디오 (1976년)","작곡가 에버하르트 셰너에게 빌린 무그 신시사이저를 조수 로비 베델의 도움으로 시퀀싱했고, 하이햇은 무그의 화이트 노이즈에 엔벨로프를 걸어 만들었습니다. 자료에는 '무그 신시사이저'로만 적혀 있으며, 킥은 키스 포시가 실제 드럼으로 쳤습니다.",["moog-modular"],[]),
 era("From Here to Eternity","studio",1977,1977,"서독 뮌헨 뮤직랜드 스튜디오 (1977년 6월)","라이너 노트에 '전자 건반악기만 사용했다'고 적힌 앨범으로, 롤랜드 MC-8 시퀀서, 시스템 700, 폴리무그, EMS 보코더, ARP/솔리나 스트링 앙상블이 쓰였습니다. 무그 프로그래밍은 로비 베델이 맡았습니다.",["roland-mc8","roland-system-700"],["polymoog","ems-vocoder","arp-solina-string-ensemble"])],
"sources":[src("Giorgio Moroder - Wikipedia",W+"Giorgio_Moroder"),src("I Feel Love - Wikipedia",W+"I_Feel_Love"),src("From Here to Eternity (Giorgio Moroder album) - Wikipedia",W+"From_Here_to_Eternity_(Giorgio_Moroder_album)")]})

A.append({"id":"edgar-froese","name":"Edgar Froese","ko":"에드가 프뢰제","alias":["tangerine dream","탠저린 드림","froese","프뢰제"],
"role":"키보드·기타 · 탠저린 드림","part":"keys","country":"intl",
"blurb":"독일 전자음악 그룹 탠저린 드림을 이끈 창립 멤버로, 멜로트론과 신시사이저, 기타를 오가며 베를린 스쿨 사운드를 만들었습니다.",
"eras":[
 era("Phaedra","studio",1973,1973,"영국 십턴온셔웰 더 매너 스튜디오 (1973년 11~12월)","선금으로 산 무그 모듈러(크리스토퍼 프랑케 담당)의 시퀀서가 베이스를 대신했고, 프뢰제는 멜로트론·기타·베이스·VCS3·오르간을 맡았습니다. 'Mysterious Semblance at the Strand of Nightmares'는 이중 건반 멜로트론으로 한 번에 녹음했습니다.",["mellotron"],["ems-vcs3","moog-modular"]),
 era("Rubycon","studio",1975,1975,"영국 십턴온셔웰 더 매너 스튜디오 (1975년 1월)","프뢰제는 멜로트론·기타·VCS3, 2부에서는 오르간과 공(gong)까지 맡았고, 프랑케는 더블 무그와 신시 A를, 바우만은 로즈와 ARP 2600 등을 연주했습니다.",["mellotron"],["ems-vcs3"])],
"sources":[src("Edgar Froese - Wikipedia",W+"Edgar_Froese"),src("Phaedra (album) - Wikipedia",W+"Phaedra_(album)"),src("Rubycon (album) - Wikipedia",W+"Rubycon_(album)")]})

A.append({"id":"klaus-schulze","name":"Klaus Schulze","ko":"클라우스 슐체","alias":["tangerine dream","탠저린 드림","ash ra tempel","아슈 라 템펠","슐체"],
"role":"신시사이저 · 솔로","part":"keys","country":"intl",
"blurb":"베를린 출신 전자음악가로, 1970년대부터 긴 시퀀서 곡 중심의 솔로 작품을 다수 남겼습니다.",
"eras":[
 era("Timewind","studio",1975,1975,"녹음 장소 미상 (1975년 3월·6월)","시퀀서를 쓴 첫 솔로 앨범으로, ARP 2600·ARP 오디세이·EMS 신시 A, 엘카 스트링 신시, 파르피사 프로페셔널 듀오 오르간·피아노, 신타노르마 시퀀서를 혼자 연주했습니다. 'Bayreuth Return'은 2트랙 장비에 한 번에 녹음했습니다.",["synthanorma-sequenzer","arp-2600"],["arp-odyssey","ems-synthi-a","farfisa-professional-duo"]),
 era("Moondawn","studio",1976,1976,"녹음 장소 미상 (1976년 1월)","무그 신시사이저를 처음 쓴 앨범으로, ARP 2600·오디세이, EMS 신시 A, 파르피사 신토케스트라, 크루마 건반, 신타노르마 3-12 시퀀서를 썼고 하랄트 그로스코프가 드럼을 쳤습니다. 무그는 자료에 기종 없이 '무그 신시사이저'로 적혀 있습니다.",["moog-modular","synthanorma-sequenzer"],["arp-2600","arp-odyssey","ems-synthi-a","farfisa-syntorchestra"]),
 era("Angst","studio",1983,1984,"영화 사운드트랙","페어라이트 신시와 린 전자 드럼이 이 시기 특유의 소리를 낸다고 위키백과가 설명합니다(린 드럼 기종은 미상).",["fairlight-cmi"],[])],
"sources":[src("Klaus Schulze - Wikipedia",W+"Klaus_Schulze"),src("Timewind - Wikipedia",W+"Timewind"),src("Moondawn - Wikipedia",W+"Moondawn")]})

A.append({"id":"florian-schneider","name":"Florian Schneider","ko":"플로리안 슈나이더","alias":["kraftwerk","크라프트베르크","schneider","슈나이더"],
"role":"플루트·전자음향·보코더 · 크라프트베르크","part":"keys","country":"intl",
"blurb":"랄프 휘터와 함께 크라프트베르크를 만든 창립 멤버로, 이펙트를 건 플루트에서 출발해 보코더와 음성 합성 등 사운드 디자인을 맡았습니다.",
"eras":[
 era("Autobahn","studio",1974,1974,"뒤셀도르프 클링 클랑, 쾰른 인근 코니 플랑크 스튜디오 (1974년)","크레디트상 목소리·보코더·신시사이저·플루트·전자 드럼을 맡았고, 곡 속 시골 풍경은 그의 플루트로 표현됩니다. 밴드는 1974년 초 미니무그를 사서 개조한 파르피사 리듬 유닛 10 등과 함께 썼습니다.",["flute"],["vocoder","minimoog-model-d","farfisa-rhythm-unit-10"]),
 era("Radio-Activity","studio",1975,1975,"뒤셀도르프 클링 클랑 스튜디오","크레디트상 보컬·보코더·보트랙스·신시사이저·전자음향을 맡았으며, 녹음 내내 보코더가 폭넓게 쓰였습니다. 합창 같은 소리는 휘터의 바코 오케스트론입니다.",["vocoder"],["votrax-speech-synthesizer"]),
 era("Trans-Europe Express","studio",1976,1977,"뒤셀도르프 클링 클랑 스튜디오 (1976년), LA 레코드 플랜트 믹싱","크레디트상 보이스·보코더·보트랙스·신시사이저·전자음향을 맡았습니다. 이 앨범부터 마텐 & 비허스가 만든 32스텝 신타노르마 시퀀서가 쓰였습니다.",["vocoder"],["votrax-speech-synthesizer","synthanorma-sequenzer"]),
 era("Computer World","studio",1979,1981,"뒤셀도르프 클링 클랑 스튜디오","크레디트상 보코더·음성 합성·신시사이저·전자음향을 맡았으며, 제작은 전부 아날로그였다고 위키백과가 설명합니다. 그가 만든 음성 장치 중 하나는 '로보복스'라는 이름으로 특허를 받았습니다.",["vocoder"],[])],
"sources":[src("Florian Schneider - Wikipedia",W+"Florian_Schneider"),src("Autobahn (album) - Wikipedia",W+"Autobahn_(album)"),src("Radio-Activity - Wikipedia",W+"Radio-Activity"),src("Trans-Europe Express (album) - Wikipedia",W+"Trans-Europe_Express_(album)"),src("Computer World - Wikipedia",W+"Computer_World")]})

A.append({"id":"wendy-carlos","name":"Wendy Carlos","ko":"웬디 카를로스","alias":["walter carlos","월터 카를로스","카를로스"],
"role":"신시사이저 · 솔로, 영화음악","part":"keys","country":"intl",
"blurb":"무그 모듈러로 바흐를 연주한 'Switched-On Bach'로 신시사이저를 대중에게 알린 미국 작곡가로, '시계태엽 오렌지'와 '트론' 음악을 맡았습니다.",
"eras":[
 era("Switched-On Bach","studio",1967,1968,"뉴욕 맨해튼 웨스트엔드 애비뉴 410번지 스튜디오 아파트","한 번에 한 음만 내는 무그 모듈러로 파트를 하나씩 쌓았고, 앰펙스 부품으로 직접 만든 8트랙 레코더에 녹음했습니다. 약 5개월, 1천 시간이 걸렸다고 합니다.",["moog-modular"],[]),
 era("A Clockwork Orange","studio",1971,1971,"영화 사운드트랙 (1971년 녹음, 1972년 발매)","'March from A Clockwork Orange'는 보코더로 노래를 부른 첫 녹음으로 꼽힙니다. 위키백과 사운드트랙 문서는 신시사이저와 보코더 기종을 밝히지 않습니다.",["vocoder"],[]),
 era("Tron","studio",1981,1982,"런던 (런던 필하모닉 오케스트라 협연)","자료에 '아날로그 무그'로만 적힌 무그 신시사이저와 극소수만 만들어진 크루마 GDS 디지털 신시사이저를 오케스트라와 섞었고, 연주하기 어려운 일부 오케스트라 파트는 GDS 연주로 바꿨습니다.",["crumar-gds","moog-modular"],[])],
"sources":[src("Wendy Carlos - Wikipedia",W+"Wendy_Carlos"),src("Switched-On Bach - Wikipedia",W+"Switched-On_Bach"),src("A Clockwork Orange (soundtrack) - Wikipedia",W+"A_Clockwork_Orange_(soundtrack)"),src("Tron (soundtrack) - Wikipedia",W+"Tron_(soundtrack)")]})

A.append({"id":"suzanne-ciani","name":"Suzanne Ciani","ko":"수잰 치아니","alias":["ciani","치아니"],
"role":"신시사이저 · 솔로","part":"keys","country":"intl",
"blurb":"부클라 모듈러 신시사이저로 공연과 광고 사운드를 만든 미국 작곡가로, 코카콜라 병 따는 소리와 핀볼 '제논'의 보코더 음성으로 알려졌습니다.",
"eras":[
 era("Buchla Concerts 1975","live",1975,1975,"뉴욕 공연 2회 (1975년 4월, 2016년 발매)","부클라 앤드 어소시에이츠에서 일하며 마련한 자신의 부클라 200을 1974년 뉴욕으로 가져가 썼습니다. 이 공연 녹음에 쓰인 부클라 기종은 문서에 명시되어 있지 않습니다.",["buchla-200"],[]),
 era("Seven Waves","studio",1981,1982,"뉴욕 (1982년 일본 발매, 1984년 미국 발매)","롤랜드 MC-8·MC-4 시퀀서로 만들었고, 프로펫-5, TR-808, 보데 보코더, 리리콘, 싱클라비어, 폴리무그, ARP·이븐타이드 프로세싱이 쓰였습니다.",["roland-mc8","prophet-5"],["roland-mc-4","roland-tr-808","bode-vocoder","lyricon","synclavier","polymoog"]),
 era("LIVE Quadraphonic","live",2016,2018,"부클라 4채널 공연 녹음 (2018년 발매)","부클라 227 4채널 출력 모듈에서 착안한 한정 LP로, 부클라 신시사이저를 4채널로 연주했습니다. 에퀴프보드는 근래 스튜디오와 라이브에서 부클라 200e 시스템을 쓴다고 정리하며, 그 밖의 구성은 문서에 나오지 않습니다.",["buchla-200e"],[])],
"sources":[src("Suzanne Ciani - Wikipedia",W+"Suzanne_Ciani"),src("Suzanne Ciani's Gear - Equipboard",E+"suzanne-ciani")]})

A.append({"id":"trent-reznor","name":"Trent Reznor","ko":"트렌트 레즈너","alias":["nine inch nails","나인 인치 네일스","nin","how to destroy angels","레즈너"],
"role":"보컬·신시사이저·프로듀서 · 나인 인치 네일스","part":"keys","country":"intl",
"blurb":"나인 인치 네일스를 사실상 혼자 이끄는 미국 음악가로, 애티커스 로스와 함께 '소셜 네트워크' 등 영화음악도 맡았습니다.",
"eras":[
 era("Pretty Hate Machine","studio",1989,1989,"런던 블랙윙·라운드하우스, 클리블랜드 라이트 트랙 등 (1989년 5~6월)","데모는 매킨토시 플러스로 시퀀싱했고, 주 신시사이저는 E-mu 이맥스, 프로펫 VS, 오버하임 익스팬더, 미니무그였습니다. 이맥스는 음을 낮추면 생기는 고역 잡음 때문에 골랐다고 합니다.",["emu-emax","prophet-vs"],["oberheim-xpander","minimoog-model-d"]),
 era("The Downward Spiral","studio",1992,1993,"LA 베네딕트 캐니언 시엘로 드라이브 10050번지 '르 피그' 스튜디오","TR-808·R-70 드럼 소리를 아카이 S1000과 커즈와일 K2000으로 샘플링했고, 신시는 오버하임 OB-Mx·미니무그·프로펫 VS를 썼습니다. 기타는 마셜 JMP-1 프리앰프와 줌 9030으로 처리했으며 이븐타이드 H3000도 쓰였습니다.",["prophet-vs","akai-s1000"],["oberheim-ob-mx","minimoog-model-d","roland-tr-808","roland-r-70","kurzweil-k2000","zoom-9030","marshall-jmp-1","eventide-h3000","gibson-les-paul-custom"]),
 era("The Social Network","studio",2010,2010,"로스앤젤레스 (애티커스 로스와 공동 작곡)","레즈너는 '전자음 기반이지만 대체로 유기적으로 들리는' 음악이라고 설명했습니다. 에퀴프보드는 그가 시연한 데와나트론 스워머트론이 이 영화음악 일부에 쓰였다고 정리합니다.",["dewanatron-swarmatron"],[])],
"sources":[src("Pretty Hate Machine - Wikipedia",W+"Pretty_Hate_Machine"),src("The Downward Spiral - Wikipedia",W+"The_Downward_Spiral"),src("The Social Network (soundtrack) - Wikipedia",W+"The_Social_Network_(soundtrack)"),src("Trent Reznor's Gear - Equipboard",E+"trent-reznor")]})
json.dump(A,open('/tmp/claude-0/s/355711483429/scratchpad/r8/part1.json','w'),ensure_ascii=False)
