const W=t=>({title:t.replace(/_/g,' ')+' - Wikipedia',url:'https://en.wikipedia.org/wiki/'+t});
const E=(s,n)=>({title:n+' - Equipboard',url:'https://equipboard.com/pros/'+s});
const e=(title,kind,from,to,where,note,chain,other)=>{const o={title,kind,from,to,where,note,chain};if(other&&other.length)o.other=other;return o};
module.exports=[
{id:"howard-jones",name:"Howard Jones",ko:"하워드 존스",alias:["howard jones","하워드 존스"],role:"신시사이저·보컬 · 솔로",part:"keys",country:"intl",rank:"MusicRadar80s90s #7",
blurb:"1980년대 중반 신시사이저와 드럼 머신으로 혼자 무대를 꾸린 영국 신스팝 싱어송라이터입니다.",
eras:[
e("New Song","studio",1983,1983,"데뷔 싱글 (1983년)","롤랜드 주노-60, 메모리무그 신시사이저와 이뮤 드러뮬레이터 드럼 머신을 썼습니다.",["roland-juno-60","memorymoog"],["emu-drumulator"]),
e("Human's Lib","studio",1983,1984,"데뷔 앨범, 프로듀서 루퍼트 하인","주피터-8, 주노-60, DX7 두 대, 프로-원, DX7 두 대를 MIDI로 연결한 프로펫-T8, 무그 프로디지, 메모리무그와 TR-808·드러뮬레이터 등을 썼습니다.",["sequential-prophet-t8","yamaha-dx7"],["roland-jupiter-8","roland-juno-60","sequential-pro-one","moog-prodigy","memorymoog","roland-tr-808","emu-drumulator"]),
e("Roland V-Piano UK 발표회","live",2009,2009,"영국 브리스틀 (2009년 2월 26일)","롤랜드 V-피아노의 영국 첫 공개 행사에서 'Hide and Seek'를 연주했습니다.",["roland-v-piano"])],
sources:[W("Howard_Jones_(English_musician)"),W("Human's_Lib"),W("New_Song_(Howard_Jones_song)")]},

{id:"david-paich",name:"David Paich",ko:"데이비드 페이치",alias:["toto","토토","페이치"],role:"키보드·보컬 · 토토",part:"keys",country:"intl",rank:"MusicRadar80s90s #8",
blurb:"토토의 창립 멤버로 'Hold the Line'과 'Africa'를 쓰고 피아노·신시사이저를 맡은 미국 키보디스트입니다.",
eras:[
e("Toto","studio",1977,1978,"토토 1집","'Hold the Line'의 피아노 리프로 곡을 시작해 후렴까지 이끌었습니다. 피아노 기종은 자료에 없습니다.",["acoustic-grand-piano"]),
e("Toto IV","studio",1981,1982,"토토 4집","'Africa'의 브라스풍 첫 리프는 페이치가 야마하 CS-80으로 찾은 소리이고, 칼림바 리프는 스티브 포카로가 야마하 GS1으로 프로그래밍했습니다.",["yamaha-cs80"],["yamaha-gs1"]),
e("토토 투어","live",2010,2014,"토토 재결성 공연","2010~2014년 투어에서 커즈와일 PC3X를 썼습니다.",["kurzweil-pc3x"]),
e("토토 투어","live",2014,2019,"토토 공연 (2019년 은퇴까지)","2014년부터 은퇴까지 야마하 CP4 스테이지 피아노를 썼다고 정리되어 있습니다.",["yamaha-cp4"])],
sources:[W("David_Paich"),W("Africa_(Toto_song)"),W("Hold_the_Line"),E("david-paich","David Paich")]},

{id:"thomas-dolby",name:"Thomas Dolby",ko:"토머스 돌비",alias:["thomas dolby","토머스 돌비","토마스 돌비"],role:"신시사이저·보컬 · 솔로",part:"keys",country:"intl",rank:"MusicRadar80s90s #9",
blurb:"'She Blinded Me with Science'로 알려진 영국 음악가로, 초기 샘플러와 웨이브테이블 신시사이저를 적극적으로 썼습니다.",
eras:[
e("The Golden Age of Wireless","studio",1981,1982,"런던 태피스트리·어드비전 등 (1981년 9월~1982년 1월)","PPG 웨이브 컴퓨터와 새로 들인 페어라이트 CMI를 썼습니다. 첫 건반은 롤랜드 주피터-4와 무그 마이크로무그였다고 본인이 말했습니다.",["ppg-wave-computer","fairlight-cmi"],["roland-jupiter-4","micromoog"]),
e("1980년대 후반 라이브 셋업","live",1986,1989,"솔로 공연 (정확한 투어명 미상)","어깨에 멘 야마하 KX5로 페어라이트 시리즈 III 샘플을 옮긴 아카이 S900과 롤랜드 슈퍼 주피터, MKS-20을 연주했다고 인터뷰에서 설명했습니다.",["yamaha-kx5",["akai-s900","roland-mks-80","roland-mks-20"]])],
sources:[W("Thomas_Dolby"),W("The_Golden_Age_of_Wireless"),E("thomas-dolby","Thomas Dolby")]},

{id:"martin-gore",name:"Martin Gore",ko:"마틴 고어",alias:["depeche mode","디페시 모드","고어"],role:"신시사이저·기타·작곡 · 디페시 모드",part:"keys",country:"intl",rank:"MusicRadar80s90s #10",
blurb:"빈스 클라크 탈퇴 후 디페시 모드의 곡 대부분을 쓰며 신시사이저와 기타를 맡아 온 영국 음악가입니다.",
eras:[
e("Speak & Spell","studio",1980,1981,"디페시 모드 결성기","클라크와 플레처는 펍 공연에서 고어가 무그 프로디지를 연주하는 것을 보고 함께하게 되었습니다. 그 전에는 코르그 700S를 빌려 쓰다 야마하 CS-5를 샀습니다.",["moog-prodigy"],["yamaha-cs5"]),
e("Music for the Masses","studio",1987,1987,"파리 스튜디오 기욤 텔 등","녹음 장비로 ARP 2600, 미니무그, RSF 코볼, 에뮬레이터 II, 싱클라비어, 페어라이트 CMI 시리즈 3, EMS 신시 AKS와 고어의 그레치 기타가 기록되어 있습니다. 밴드 전체 장비입니다.",["emu-emulator-ii","synclavier"],["arp-2600","minimoog-model-d","fairlight-cmi","ems-synthi-aks"]),
e("Devotional Tour","live",1993,1993,"디페시 모드 투어 (1993년)","롤랜드 A-50으로 에뮬레이터 II 두 대를 연주했고, 기타는 메사/부기 트라이액시스와 줌 9002를 거쳐 무대 앰프 없이 PA로 보냈습니다.",["knight-gretsch-copy","mesa-triaxis","zoom-9002"],["roland-a-50","emu-emulator-ii"]),
e("Delta Machine Tour","live",2013,2014,"디페시 모드 투어","켐퍼 프로파일러 랙의 스테레오 출력을 리베라 비너스 5 헤드들로 보냈고, 딕 나이트가 만든 그레치 복제 기타를 오래 썼습니다.",["knight-gretsch-copy","kemper-profiler","rivera-venus-5"])],
sources:[W("Martin_Gore"),W("Speak_&_Spell_(album)"),W("Music_for_the_Masses"),E("martin-gore","Martin Gore")]},

{id:"dave-greenfield",name:"Dave Greenfield",ko:"데이브 그린필드",alias:["the stranglers","스트랭글러스","그린필드"],role:"키보드 · 스트랭글러스",part:"keys",country:"intl",rank:"supplement",
blurb:"스트랭글러스에서 빠른 오르간 아르페지오와 'Golden Brown'의 하프시코드로 알려진 영국 키보디스트입니다.",
eras:[
e("Rattus Norvegicus","studio",1977,1977,"스트랭글러스 1집","초기 녹음에서 호너 쳄발렛, 해먼드 L-100, 미니무그를 썼습니다. 쳄발렛은 《Black and White》까지 피아노 소리용으로 썼습니다.",["hammond-l100"],["hohner-cembalet","minimoog-model-d"]),
e("The Raven","studio",1979,1979,"스트랭글러스 4집","이 앨범부터 《Aural Sculpture》까지 코르그 VC-10 보코더를 썼습니다.",["korg-vc10"]),
e("La Folie","studio",1981,1981,"매너 스튜디오, 'Golden Brown'","'Golden Brown'은 하프시코드 소리로 유명하며 그린필드가 드러머 제트 블랙과 함께 곡을 썼습니다. 녹음에 쓴 하프시코드(또는 신시사이저)의 기종은 자료에 명시되지 않았습니다.",["harpsichord"]),
e("Rockpalast","live",1983,1983,"독일 WDR 록팔라스트 공연 (1983년)","해먼드 L-222와 롤랜드 EP-10, 그 위에 오버하임 신시사이저(기종 미상)를 놓고 연주했습니다. 이후 PPG 웨이브 2.2가 투어에서 해먼드와 피아노를 대신했다고 합니다.",["hammond-l222"],["roland-ep-10"])],
sources:[W("Dave_Greenfield"),W("Golden_Brown"),E("dave-greenfield","Dave Greenfield")]},

{id:"al-kooper",name:"Al Kooper",ko:"알 쿠퍼",alias:["blood sweat & tears","블러드 스웨트 앤드 티어스","blues project","블루스 프로젝트","bob dylan","밥 딜런"],role:"오르간·키보드 · 블루스 프로젝트, 블러드 스웨트 & 티어스, 세션",part:"keys",country:"intl",rank:"supplement",
blurb:"밥 딜런 'Like a Rolling Stone'의 오르간 리프를 즉흥으로 연주한 미국 음악가이자 프로듀서입니다.",
eras:[
e("Like a Rolling Stone","studio",1965,1965,"뉴욕 컬럼비아 스튜디오 A (1965년 6월)","세션 막내였던 쿠퍼가 프로듀서 톰 윌슨에게 오르간 파트가 있다고 말하고 해먼드 오르간 리프를 즉흥 연주했습니다. 정확한 기종은 자료에 없으며, 이퀴프보드는 B-3로 분류합니다.",["hammond-organ"]),
e("뉴포트 포크 페스티벌","live",1965,1965,"로드아일랜드 뉴포트 (1965년 7월)","딜런의 첫 일렉트릭 무대에서 해먼드 오르간을 연주했습니다.",["hammond-organ"]),
e("블루스 프로젝트","live",1965,1966,"뉴욕 등","1965년 척 베리 공연 오프닝에서 호너 피아넷을, 1966년 무렵 블루스 프로젝트 공연에서 워리처 전기 피아노와 파르피사 오르간을 쓴 사진이 있습니다.",["wurlitzer-electric-piano"],["hohner-pianet","farfisa-organ"]),
e("Super Session","studio",1968,1968,"마이크 블룸필드·스티븐 스틸스와의 세션","크레딧에 피아노, 해먼드 오르간, 온디올린, 일렉트릭·12현 기타가 적혀 있습니다.",["hammond-organ"],["ondioline","acoustic-grand-piano"])],
sources:[W("Al_Kooper"),W("Like_a_Rolling_Stone"),W("Super_Session"),E("al-kooper","Al Kooper")]},

{id:"dr-john",name:"Dr. John",ko:"닥터 존",alias:["mac rebennack","맥 레베낙","dr john","닥터존"],role:"피아노·보컬 · 솔로",part:"keys",country:"intl",rank:"supplement",
blurb:"뉴올리언스 R&B 피아노와 부두 이미지를 결합한 미국 가수이자 피아니스트입니다.",
eras:[
e("In the Right Place","studio",1972,1973,"마이애미 크라이테리아 스튜디오 (1972년)","미터스가 반주한 앨범으로, 맥 레베낙 명의로 'Qualified'의 피아노와 'Peace Brother Peace'의 오르간이 크레딧에 있습니다.",["acoustic-grand-piano"],["hammond-organ"]),
e("The Midnight Special","live",1973,1973,"미국 NBC TV 공연 (1973년)","RMI 일렉트라-피아노 앤드 하프시코드(300 시리즈)를 연주하는 모습이 영상에 남아 있습니다.",["rmi-electra-piano-300"])],
sources:[W("Dr._John"),W("In_the_Right_Place"),E("dr-john","Dr. John")]},

{id:"jens-johansson",name:"Jens Johansson",ko:"옌스 요한손",alias:["stratovarius","스트라토바리우스","yngwie malmsteen","잉베이 맘스틴","rising force","라이징 포스"],role:"키보드 · 잉베이 맘스틴, 디오, 스트라토바리우스",part:"keys",country:"intl",rank:"supplement",
blurb:"잉베이 맘스틴의 라이징 포스와 디오를 거쳐 1995년부터 스트라토바리우스에서 활동하는 스웨덴 키보디스트입니다.",
eras:[
e("Odyssey","studio",1987,1988,"잉베이 맘스틴 앨범","1987년부터 쓴 오버하임 매트릭스-12와 DPX-1 샘플 플레이어, 야마하 DX7을 이 앨범에 썼다고 정리되어 있습니다.",["oberheim-matrix-12","yamaha-dx7"],["oberheim-dpx-1"]),
e("Lock Up the Wolves 투어","live",1990,1990,"디오 투어 (1990년)","코르그가 빌려준 T3EX를 썼고, 공중에 매단 DX7을 매일 밤 부수는 연출이 있었다고 합니다.",["korg-t3ex","yamaha-dx7"]),
e("Visions","studio",1997,1997,"스트라토바리우스 앨범","크레딧은 키보드와 하프시코드입니다. 본인은 롤랜드 JV-1080 계열을 1990년대부터 무대의 주력으로, DX7을 MIDI 컨트롤러로 썼고, 코르그 CX-3를 투어용 해먼드로 썼다고 밝혔습니다. 이 앨범의 기종별 사용 내역은 명시되지 않았습니다.",["yamaha-dx7","roland-jv-1080"],["korg-cx-3","korg-polysix"])],
sources:[W("Jens_Johansson"),W("Visions_(Stratovarius_album)"),E("jens-johansson","Jens Johansson")]},

{id:"patrick-moraz",name:"Patrick Moraz",ko:"패트릭 모라즈",alias:["yes","예스","moody blues","무디 블루스","refugee","레퓨지"],role:"키보드 · 레퓨지, 예스, 무디 블루스",part:"keys",country:"intl",rank:"supplement",
blurb:"릭 웨이크먼의 후임으로 예스의 《Relayer》에 참여했고 이후 무디 블루스에서 활동한 스위스 키보디스트입니다.",
eras:[
e("Relayer","studio",1974,1974,"서리주 버지니아 워터, 크리스 스콰이어 자택 스튜디오 뉴 파이퍼스","크레딧에 피아노, 전기 피아노, 해먼드 오르간, 미니무그, 멜로트론이 적혀 있습니다. 본인은 무그 솔로를 가장 만족스러운 부분으로 꼽았지만 건반이 믹스에 묻혔다고 느꼈습니다.",["minimoog-model-d"],["hammond-organ","mellotron","acoustic-grand-piano"]),
e("Relayer Tour","live",1974,1975,"북미·영국 (1974년 11월~1975년 8월)","건반 14대로 레퓨지 시절의 두 배 규모였습니다. 투어 프로그램에는 ARP 프로 솔로이스트, 클라비넷 D6, 해먼드 C3, 펜더 로즈 73, EMS 신시 AKS가 적혀 있습니다.",["hammond-c3","arp-pro-soloist"],["hohner-clavinet-d6","fender-rhodes","ems-synthi-aks"])],
sources:[W("Patrick_Moraz"),W("Relayer"),E("patrick-moraz","Patrick Moraz")]},

{id:"geoff-downes",name:"Geoff Downes",ko:"제프 다운스",alias:["buggles","버글스","yes","예스","asia","에이시아"],role:"키보드 · 버글스, 예스, 에이시아",part:"keys",country:"intl",rank:"supplement",
blurb:"버글스의 'Video Killed the Radio Star'로 데뷔해 예스와 에이시아에서 활동한 영국 키보디스트입니다.",
eras:[
e("Video Killed the Radio Star","studio",1979,1979,"런던 버진 타운하우스, 믹싱은 사암 이스트","오케스트라풍 오버더빙을 솔리나, 미니무그, 프로펫-5로 만들었습니다.",["prophet-5","minimoog-model-d"],["arp-solina-string-ensemble"]),
e("Drama","studio",1980,1980,"예스 앨범","페어라이트 CMI로 샘플링을 시험했고, 해먼드 오르간 패드와 페어라이트 파트를 겹쳤으며 보코더도 썼습니다.",["fairlight-cmi","hammond-organ"]),
e("에이시아 공연","live",1983,1983,"에이시아 무대 (1983년)","1983년 에이시아 무대 사진에서 야마하 CS-80이 확인됩니다. 데뷔 앨범 《Asia》(1981~82년 녹음)의 크레딧에는 건반 기종이 적혀 있지 않습니다.",["yamaha-cs80"])],
sources:[W("Geoff_Downes"),W("Video_Killed_the_Radio_Star"),W("Drama_(Yes_album)"),W("Asia_(Asia_album)"),E("geoff-downes","Geoff Downes")]}
];
