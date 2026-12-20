const W=t=>({title:t.replace(/_/g,' ')+' - Wikipedia',url:'https://en.wikipedia.org/wiki/'+t});
const E=(s,n)=>({title:n+' - Equipboard',url:'https://equipboard.com/pros/'+s});
const e=(title,kind,from,to,where,note,chain,other)=>{const o={title,kind,from,to,where,note,chain};if(other&&other.length)o.other=other;return o};
module.exports=[
{id:"ray-charles",name:"Ray Charles",ko:"레이 찰스",alias:["ray charles","레이 찰스","레이찰스"],role:"피아노 · 보컬, 솔로",part:"keys",country:"intl",rank:"MusicRadar27 #9",
blurb:"가스펠·블루스·R&B를 결합한 미국의 가수이자 피아니스트로, 'What'd I Say'에서 워리처 전기 피아노를 앞세웠습니다.",
eras:[
e("Ray Charles at Newport","live",1958,1958,"뉴포트 재즈 페스티벌 (1958년 7월)","라이브 앨범 크레딧에 키보드·피아노와 알토 색소폰을 연주한 것으로 적혀 있습니다. 피아노 기종은 자료에 없습니다.",["acoustic-grand-piano"]),
e("What'd I Say","studio",1959,1959,"애틀랜틱 레코드 녹음 (1959년)","1956년부터 공연장 피아노의 조율 상태를 믿지 못해 워리처 전기 피아노를 투어에 가지고 다녔고, 이 곡은 전기 피아노 리프로 시작해 일반 피아노로 넘어갑니다.",["wurlitzer-electric-piano"],["acoustic-grand-piano"]),
e("Modern Sounds in Country and Western Music","studio",1962,1962,"1962년 녹음","크레딧은 피아노와 보컬이며, 피아노 블루스 위에 현악 편곡을 얹은 앨범입니다. 피아노 기종은 자료에 없습니다.",["acoustic-grand-piano"])],
sources:[W("Ray_Charles"),W("What'd_I_Say"),W("Ray_Charles_at_Newport"),W("Modern_Sounds_in_Country_and_Western_Music")]},

{id:"richard-barbieri",name:"Richard Barbieri",ko:"리처드 바비에리",alias:["japan","재팬","porcupine tree","포큐파인 트리","바비에리"],role:"키보드 · 재팬, 포큐파인 트리",part:"keys",country:"intl",rank:"MusicRadar27 #12",
blurb:"재팬과 포큐파인 트리에서 아날로그 신시사이저로 질감 위주의 사운드를 만든 영국 키보디스트입니다.",
eras:[
e("Gentlemen Take Polaroids","studio",1980,1980,"1980년 녹음, 프로듀서 존 펀터","크레딧에 롤랜드 시스템 700, 마이크로무그, 폴리무그, 프로펫-5, 오버하임 OB-X, 롤랜드 주피터-4, 시퀀서, 피아노가 적혀 있습니다.",["roland-system-700","prophet-5","oberheim-ob-x"],["micromoog","polymoog","roland-jupiter-4"]),
e("Tin Drum","studio",1981,1981,"옥스퍼드셔 매너 스튜디오 (1981년 6월부터)","앨범에 프로펫-5, 오버하임 OB-X, 롤랜드 시스템 700이 쓰였다고 기록되어 있습니다. 개별 연주자별 배분은 자료에 명시되지 않았습니다.",["prophet-5","oberheim-ob-x","roland-system-700"]),
e("Fear of a Blank Planet","live",2007,2007,"포큐파인 트리 공연","'Way Out of Here' 공연 영상에서 롤랜드 V-신스를 연주하는 모습이 확인됩니다. 액세스 바이러스 인디고와 JV-2080 랙도 포큐파인 트리 라이브 장비로 소개되었으나 정확한 시기는 자료에 없습니다.",["roland-v-synth"],["access-virus-indigo","roland-jv-2080"])],
sources:[W("Richard_Barbieri"),W("Gentlemen_Take_Polaroids"),W("Tin_Drum_(album)"),E("richard-barbieri","Richard Barbieri")]},

{id:"steve-winwood",name:"Steve Winwood",ko:"스티브 윈우드",alias:["spencer davis group","스펜서 데이비스 그룹","traffic","트래픽","blind faith","블라인드 페이스","윈우드"],role:"키보드·기타·보컬 · 스펜서 데이비스 그룹, 트래픽, 블라인드 페이스, 솔로",part:"keys",country:"intl",rank:"MusicRadar27 #17",
blurb:"10대에 스펜서 데이비스 그룹에서 해먼드 오르간을 연주했고 트래픽·블라인드 페이스를 거쳐 솔로로 성공한 영국 음악가입니다.",
eras:[
e("Gimme Some Lovin'","studio",1966,1966,"스펜서 데이비스 그룹 (1966년)","크레딧에 오르간·피아노·리드 기타·보컬로 적혀 있습니다. 버밍엄 시절 해먼드 C-3를 연주했다는 기록이 있지만, 이 곡의 오르간 기종은 명시되지 않았습니다.",["hammond-organ"]),
e("Blind Faith in Hyde Park","live",1969,1969,"런던 하이드 파크 (1969년 6월 7일)","공연 영상에서 RMI 록-시-코드를 연주하는 모습이 확인된다고 이퀴프보드에 정리되어 있습니다.",["rmi-rock-si-chord"]),
e("Arc of a Diver","studio",1980,1980,"글로스터셔 자택 넷허터크도닉 스튜디오","모든 악기를 혼자 연주했고, 크레딧에 프로펫-5, 미니무그, 야마하 CS-80, 해먼드 B3, 스타인웨이 피아노, 멀티무그가 적혀 있습니다. 리드 대부분은 프로펫-5로 연주했다고 밝혔습니다.",["prophet-5","multimoog","yamaha-cs80"],["hammond-b3","minimoog-model-d","steinway-grand-piano"]),
e("Back in the High Life","studio",1985,1986,"뉴욕 유니크 레코딩 스튜디오 등","여러 신시사이저를 시험한 끝에 해먼드 B3, 미니무그, 야마하 DX7, 롤랜드 주노-60을 주로 썼습니다.",["hammond-b3","yamaha-dx7","roland-juno-60"],["minimoog-model-d"])],
sources:[W("Steve_Winwood"),W("Arc_of_a_Diver"),W("Back_in_the_High_Life"),W("Gimme_Some_Lovin'"),E("steve-winwood","Steve Winwood")]},

{id:"george-duke",name:"George Duke",ko:"조지 듀크",alias:["frank zappa","프랭크 자파","mothers of invention","마더스 오브 인벤션","듀크"],role:"키보드 · 프랭크 자파, 솔로",part:"keys",country:"intl",rank:"MusicRadar27 #19",
blurb:"프랭크 자파 밴드와 재즈 퓨전·펑크·브라질 음악을 오가며 신시사이저와 로즈를 함께 쓴 미국 키보디스트입니다.",
eras:[
e("Mothers of Invention 투어","live",1970,1970,"프랭크 자파와의 첫 투어 (1970년)","자파의 파르피사 오르간을 썼다고 본인이 인터뷰에서 확인했습니다. 정확한 모델은 이퀴프보드에 파르피사 프로페셔널로 분류되어 있습니다.",["farfisa-organ"]),
e("The Aura Will Prevail","studio",1975,1975,"1975년 발매 솔로 앨범","라이너 노트에 ARP 솔리나 스트링 앙상블과 워리처 200A가 적혀 있습니다.",["wurlitzer-electric-piano"],["arp-solina-string-ensemble"]),
e("Contemporary Keyboard 인터뷰 시기 라이브 셋업","live",1977,1977,"1977년 7월 인터뷰 기준","클라비넷 D6에 컬러사운드 와와를 걸었고, 미니무그와 ARP 오디세이를 용도별로 나눠 썼으며 새로 산 오버하임 4보이스를 선호한다고 말했습니다. 하모나이저는 H949로 정리되어 있으나 H910일 가능성도 있습니다.",["hohner-clavinet-d6","colorsound-wah"],["minimoog-model-d","arp-odyssey","oberheim-polyphonic","eventide-h949"]),
e("A Brazilian Love Affair","studio",1979,1980,"1979~1980년 녹음","로즈 피아노, 프로펫-5, 오버하임 폴리포닉, 미니무그, ARP 오디세이, 야마하 CP-70 등을 썼다고 기록되어 있습니다.",["fender-rhodes","prophet-5"],["oberheim-polyphonic","minimoog-model-d","arp-odyssey","yamaha-cp70"])],
sources:[W("George_Duke"),W("A_Brazilian_Love_Affair"),W("Roxy_&_Elsewhere"),E("george-duke","George Duke")]},

{id:"nicky-hopkins",name:"Nicky Hopkins",ko:"니키 홉킨스",alias:["rolling stones","롤링 스톤스","the kinks","킹크스","the who","더 후","홉킨스"],role:"피아노 · 세션 (롤링 스톤스, 킹크스, 더 후 등)",part:"keys",country:"intl",rank:"MusicRadar27 #21",
blurb:"1960~70년대 롤링 스톤스·킹크스·더 후·비틀스 녹음에 참여한 영국 세션 피아니스트입니다.",
eras:[
e("She's a Rainbow","studio",1967,1967,"롤링 스톤스 《Their Satanic Majesties Request》 세션 (1967년)","크레딧에 첼레스타·피아노·하프시코드로 적혀 있고, 곡 첫머리의 상승하는 피아노 런이 반복 모티프로 쓰입니다. 악기 제조사는 자료에 없습니다.",["acoustic-grand-piano"],["celesta","harpsichord"]),
e("Exile on Main St.","studio",1971,1972,"프랑스 넬코트 저택 지하 등","넬코트 세션의 기본 밴드 멤버로 피아노를 맡았습니다. 피아노 기종은 자료에 없습니다.",["acoustic-grand-piano"])],
sources:[W("Nicky_Hopkins"),W("She's_a_Rainbow"),W("Exile_on_Main_St."),W("Revolution_(Beatles_song)")]},

{id:"vadim-pruzhanov",name:"Vadim Pruzhanov",ko:"바딤 프루자노프",alias:["dragonforce","드래곤포스","vadim","바딤"],role:"키보드 · 드래곤포스",part:"keys",country:"intl",rank:"MusicRadar27 #23",
blurb:"드래곤포스에서 빠른 키타 솔로와 게임음악풍 신스 소리를 맡았던 우크라이나 출신 키보디스트입니다.",
eras:[
e("Inhuman Rampage","studio",2005,2006,"드래곤포스 3집","크레딧에 키보드·피아노·백 보컬로 적혀 있습니다. 앨범별 사용 기종은 자료에 명시되지 않아, 이퀴프보드에 정리된 당시 무렵의 주력 워크스테이션을 참고로만 표시합니다.",["korg-triton-extreme"]),
e("드래곤포스 라이브","live",2006,2010,"드래곤포스 공연 (정확한 투어명 미상)","무대에서 롤랜드 AX-7 키타를 메고 연주했고, 코르그 카오스 패드 3로 일부 신스 소리를 냈다고 합니다. 테레민을 록트론 멀티 이펙터에 통과시켜 쓰기도 했습니다. 시기 구분은 자료에 명확하지 않습니다.",["roland-ax-7","korg-triton-extreme"],["korg-kaoss-pad-3","theremin","rocktron-utopia-g200"])],
sources:[W("Vadim_Pruzhanov"),W("Inhuman_Rampage"),E("vadim-pruzhanov","Vadim Pruzhanov")]},

{id:"billy-currie",name:"Billy Currie",ko:"빌리 커리",alias:["ultravox","울트라복스","커리"],role:"키보드·바이올린 · 울트라복스",part:"keys",country:"intl",rank:"MusicRadar27 #24",
blurb:"울트라복스에서 ARP 오디세이 리드와 비올라·바이올린을 함께 연주한 영국 음악가입니다.",
eras:[
e("Vienna","studio",1980,1980,"프로듀서 코니 플랑크 (1980년)","곡 'Vienna'는 그랜드 피아노와 비올라 솔로가 중심이고, 엘카 스트링 신시사이저와 미니무그 베이스, 롤랜드 CR-78 드럼 머신이 쓰였습니다. 미니무그 베이스는 크리스 크로스의 파트로 보입니다.",["acoustic-grand-piano"],["elka-rhapsody","arp-odyssey"]),
e("Quartet","studio",1982,1982,"울트라복스 전성기 (1980년대 초)","전성기 키보드 셋업에는 야마하 CP-70, SS-30 스트링 머신, CS-80, 오버하임 OB-X, RMI 368, PPG 웨이브 2.2, 프로펫-T8, 그리고 대표 악기 ARP 오디세이가 있었다고 기록되어 있습니다. 이 앨범만의 기종 구분은 자료에 없습니다.",["arp-odyssey"],["yamaha-cp70","yamaha-ss30","yamaha-cs80","oberheim-ob-x","rmi-368-electra-piano","ppg-wave-2-2","sequential-prophet-t8"]),
e("Revelation 투어","live",1993,1993,"재결성 울트라복스 투어 (구소련, 몰타 등)","기존 신시사이저 대부분을 빼고 코르그 웨이브스테이션과 T 시리즈로 바꿨으며, OSCar와 미니무그만 남겼습니다.",["korg-wavestation","osc-oscar"],["minimoog-model-d"])],
sources:[W("Billy_Currie"),W("Vienna_(Ultravox_song)")]},

{id:"ramsey-lewis",name:"Ramsey Lewis",ko:"램지 루이스",alias:["ramsey lewis trio","램지 루이스 트리오","루이스"],role:"피아노 · 램지 루이스 트리오, 솔로",part:"keys",country:"intl",rank:"MusicRadar27 #25",
blurb:"'The In Crowd'로 대중적 성공을 거둔 미국 재즈 피아니스트로, 1970년대에는 전기 피아노를 자주 연주했습니다.",
eras:[
e("The In Crowd","live",1965,1965,"워싱턴 D.C. 보헤미안 캐번스 (1965년 5월 13~15일)","트리오 편성의 라이브 녹음으로, 루이스는 피아노를 맡았습니다. 피아노 기종은 자료에 없습니다.",["acoustic-grand-piano"]),
e("Sun Goddess","studio",1973,1974,"모리스 화이트 공동 프로듀스","크레딧에 신시사이저, 피아노, 전기 피아노, 펜더 로즈, 워리처, 스트링 머신이 적혀 있고, 어스 윈드 & 파이어 멤버들이 참여했습니다. 신시사이저 기종은 명시되지 않았습니다.",["fender-rhodes"],["wurlitzer-electric-piano","acoustic-grand-piano"])],
sources:[W("Ramsey_Lewis"),W("The_In_Crowd_(Ramsey_Lewis_album)"),W("Sun_Goddess_(album)")]},

{id:"lonnie-liston-smith",name:"Lonnie Liston Smith",ko:"로니 리스턴 스미스",alias:["cosmic echoes","코즈믹 에코스","pharoah sanders","파로아 샌더스"],role:"피아노·키보드 · 파로아 샌더스, 코즈믹 에코스",part:"keys",country:"intl",rank:"MusicRadar27 #26",
blurb:"파로아 샌더스·마일스 데이비스와 연주한 뒤 코즈믹 에코스를 이끌며 로즈 중심의 재즈 펑크를 만든 미국 키보디스트입니다.",
eras:[
e("Karma","studio",1969,1969,"파로아 샌더스 앨범","크레딧에 피아노로 적혀 있습니다.",["acoustic-grand-piano"]),
e("Thembi","studio",1971,1971,"캘리포니아 녹음 (파로아 샌더스)","스튜디오 구석에 있던 펜더 로즈를 이때 처음 만져 봤다고 본인이 회고했습니다.",["fender-rhodes"]),
e("Expansions","studio",1975,1975,"로니 리스턴 스미스 & 코즈믹 에코스","크레딧에 피아노, 전기 피아노, 전자 건반 텍스처가 적혀 있습니다. 전기 피아노 기종은 명시되지 않았습니다.",["acoustic-grand-piano"])],
sources:[W("Lonnie_Liston_Smith"),W("Expansions_(Lonnie_Liston_Smith_album)"),W("Karma_(Pharoah_Sanders_album)")]}
];
