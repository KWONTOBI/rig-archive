const {S}=require('./part1.js');
const fs=require('fs');
const P=(name,ko,role)=>({name,ko,role});
const R=(y,what,note)=>({y,what,note});
const E=[];
const add=(o)=>E.push(Object.assign({approx:false,people:[],rivals:[]},o));

// ---------- guitar ----------
add({id:"first-commercial-electric-guitar",group:"guitar",title:"첫 상업용 전기기타",y:1932,
 product:"Rickenbacker A-22 / A-25 \"Frying Pan\"",company:"rickenbacker",companyName:"Ro-Pat-In Corporation (현 Rickenbacker)",
 people:[P("George Beauchamp","조지 비첨","설계"),P("Paul Barth","폴 바스","공동 개발"),P("Harry Watson","해리 왓슨","시제품 제작"),P("Adolph Rickenbacker","아돌프 리켄베커","제조·동업자")],
 t:"George Beauchamp가 1931년 Paul Barth와 함께 설계하고 Harry Watson이 시제품을 만든 하와이언(랩 스틸) 전기기타다. 1931년 말 Ro-Pat-In Corporation이 세워졌고, 1932년 여름부터 A-22·A-25가 전용 앰프와 함께 생산됐다. 상업적으로 성공한 첫 전기기타로 흔히 꼽힌다. 회사는 1933년 Electro String Instrument Corporation으로 이름을 바꾸고 1934년부터 Rickenbacker 상표를 붙였으며, 특허(US 2,089,171)는 1934년 출원해 1937년에야 등록돼 그 사이 다른 회사들도 전기기타를 내놓았다.",
 rivals:[R(1928,"Stromberg-Voisinet Electro","1928년 광고된 전기 악기가 있었지만 상업적으로 성공하지 못했고 남아 있는 실물도 확인되지 않는다.")],
 match:["Frying Pan","A-22","A-25","Lap Steel"],sources:[S.frying,S.ropatin,S.gw50,S.smith]});

add({id:"first-solidbody-electric-guitar",group:"guitar",title:"첫 솔리드바디 스패니시 전기기타",y:1935,
 product:"Electro-Spanish Model B",company:"rickenbacker",companyName:"Electro String Instrument Corporation (Rickenbacker)",
 t:"Electro String(Rickenbacker)이 1935년 내놓은 베이클라이트 몸통의 스패니시(일반 연주 자세) 전기기타로, 양산된 첫 솔리드바디 기타로 흔히 소개된다. 다만 몸통 안에 빈 공간이 있어 완전한 솔리드바디는 아니었고, 같은 소재의 하와이언 모델보다 판매가 저조했다. 나무 솔리드바디로는 Slingerland Songster 401이 초기 사례로 꼽히고, Les Paul의 'The Log'와 Paul Bigsby가 Merle Travis를 위해 만든 기타를 거쳐 Fender의 양산형 솔리드바디로 이어진다.",
 rivals:[R(1934,"Vivi-Tone","늦어도 1934년에는 합판 몸통의 전기기타를 만든 것으로 알려져 있다."),
  R(1936,"Slingerland Songster 401","1936~39년 생산된 모델로, 나무로 된 스패니시 솔리드바디 가운데 가장 이른 것으로 거론된다."),
  R(1940,"Les Paul 'The Log'","소나무 각재에 Epiphone 몸통 날개를 붙인 실험작으로, 제작 연도는 1939~1941년으로 자료마다 다르다. 지금은 컨트리 음악 명예의 전당 박물관에 있다."),
  R(1948,"Bigsby–Merle Travis 솔리드바디","Paul Bigsby가 Merle Travis를 위해 만든 기타로, Telecaster 디자인에 영향을 준 것으로 알려졌다.")],
 match:["Electro Spanish","Electro-Spanish"],sources:[S.modelb,S.pg35,S.sling,S.pglog,S.bigsby]});

add({id:"first-mass-produced-solidbody",group:"guitar",title:"첫 양산형 솔리드바디 전기기타",y:1950,
 product:"Fender Esquire / Broadcaster (→ Telecaster)",company:"fender",companyName:"Fender",
 people:[P("Leo Fender","레오 펜더","설계·창업자"),P("George Fullerton","조지 풀러턴","시제품 공동 제작")],
 t:"Leo Fender가 George Fullerton과 1949년 시제품을 만들고, 1950년 3월 싱글 픽업 Esquire를, 같은 해 가을 투 픽업 Broadcaster를 내놓았다. Gretsch가 자사 드럼 'Broadkaster'와 이름이 겹친다고 문제를 삼자 한동안 모델명 없이 팔렸고(이른바 Nocaster), 1951년 Telecaster라는 이름이 붙었다. 처음으로 대량생산되어 상업적으로 성공한 솔리드바디 전기기타로 꼽힌다.",
 rivals:[R(1935,"Rickenbacker Electro-Spanish Model B","베이클라이트로 만든 양산 솔리드바디가 먼저 있었지만 판매는 저조했다."),
  R(1948,"Bigsby–Merle Travis 솔리드바디","주문 제작 기타로, Telecaster 디자인에 영향을 준 것으로 알려졌다.")],
 match:["Esquire","Broadcaster","Telecaster"],sources:[S.tele,S.esq,S.eg,S.gw50]});

add({id:"first-electric-spanish-hollowbody",group:"guitar",title:"첫 성공한 일렉트릭 스패니시(할로우바디) 기타",y:1936,
 product:"Gibson ES-150",company:"gibson",companyName:"Gibson",
 people:[P("Walt Fuller","월트 풀러","픽업 설계")],
 t:"Gibson이 1936년 내놓은 할로우바디 전기기타로, 상업적으로 성공한 첫 스패니시 스타일 전기기타로 평가된다. Walt Fuller가 설계한 바(bar) 픽업은 1935년 E-150 랩 스틸에 먼저 쓰였고, 기타는 앰프를 포함해 155달러에 팔렸다. 첫 출하 기록은 1936년 11월 20일이다. 1936년 이 기타를 산 Charlie Christian이 1939년 8월부터 Benny Goodman 섹스텟에서 연주하면서 이 픽업은 'Charlie Christian 픽업'으로 불리게 됐다.",
 rivals:[R(1932,"Ro-Pat-In Electro-Spanish","나무 몸통의 스패니시 전기기타를 Gibson보다 먼저 내놓았다."),
  R(1928,"Stromberg-Voisinet Electro","더 이른 시도가 있었지만 상업적으로 성공하지 못했다.")],
 match:["ES-150"],sources:[S.es150,S.eg,S.ropatin]});

// ---------- amp ----------
add({id:"first-guitar-amplifier",group:"amp",title:"첫 기타 앰프",y:1932,
 product:"Ro-Pat-In / Electro String 앰프 (Frying Pan용)",company:"rickenbacker",companyName:"Ro-Pat-In / Electro String (Rickenbacker)",
 t:"1932년 Ro-Pat-In(이후 Electro String)이 Frying Pan 랩 스틸과 함께 판매한 작은 나무 상자형 앰프가 전기기타용 앰프의 출발점으로 꼽히며, 2차 세계대전 이전 기타 앰프의 틀이 됐다. 다만 1928년 Stromberg-Voisinet와 Vega가 내놓은 앰프를 첫 상업용 앰프로 보는 서술도 있어 '최초'는 분명하지 않다. 1933년 Dobro가 앰프를 내놓았고, 1934년부터는 Rickenbacker 상표의 앰프가 나왔다.",
 rivals:[R(1928,"Stromberg-Voisinet / Vega 앰프","Wikipedia는 첫 상업용 앰프로 소개하지만 PA에 가까운 형태였고 판매 규모는 확인되지 않는다."),
  R(1933,"Dobro 앰프","Electro String 바로 다음 해 기타 앰프를 내놓았다.")],
 match:["Electro String"],sources:[S.gamp,S.ropatin,S.frying]});

// ---------- bass ----------
add({id:"first-electric-bass",group:"bass",title:"첫 일렉트릭 베이스",y:1936,approx:true,
 product:"Audiovox Model 736",company:null,companyName:"Audiovox Manufacturing Co. (시애틀)",
 people:[P("Paul Tutmarc","폴 터트마크","발명·제작")],
 t:"시애틀의 Paul Tutmarc가 1930년대 중반 만든 프렛 달린 일렉트릭 베이스로, 기타처럼 가로로 들고 연주하는 오늘날 형태의 일렉트릭 베이스 가운데 가장 이른 것으로 여겨진다. 1936년 제작이 흔히 언급되며(1935년설도 있음), 베이스용 앰프 Audiovox Model 236과 함께 팔렸다. 남은 실물은 3~4대로 알려졌고 2018년 한 대가 23,850달러에 팔렸다. Fender Precision Bass보다 약 15년 앞선다.",
 rivals:[R(1951,"Fender Precision Bass","대량생산으로 상업적 성공을 거둔 첫 일렉트릭 베이스다.")],
 match:["Audiovox"],sources:[S.tutmarc,S.bass,S.mr736]});

add({id:"first-mass-produced-electric-bass",group:"bass",title:"첫 양산 일렉트릭 베이스",y:1951,
 product:"Fender Precision Bass",company:"fender",companyName:"Fender",
 people:[P("Leo Fender","레오 펜더","설계·창업자"),P("George Fullerton","조지 풀러턴","공동 개발")],
 t:"Leo Fender가 1950년 시제품을 만들고 1951년 10월 판매를 시작한 솔리드바디 일렉트릭 베이스다. 프렛 덕분에 업라이트 베이스보다 정확한 음정을 짚을 수 있다는 데서 'Precision'이라는 이름이 붙었다. 처음으로 대량생산되어 상업적으로 성공한 일렉트릭 베이스로 꼽힌다. 1957년에는 Stratocaster 풍 헤드스톡과 스플릿 코일 픽업으로 디자인이 바뀌었다.",
 rivals:[R(1936,"Audiovox Model 736","Paul Tutmarc가 먼저 만든 일렉트릭 베이스지만 소량만 팔렸다.")],
 match:["Precision"],sources:[S.pbass,S.bass,S.gw50]});

add({id:"first-bass-amplifier",group:"amp",title:"첫 양산 베이스 앰프",y:1952,
 product:"Fender Bassman (5B6)",company:"fender",companyName:"Fender",
 people:[P("Leo Fender","레오 펜더","설계·창업자")],
 t:"Precision Bass에 맞춰 Fender가 1952년 내놓은 앰프로, 15인치 Jensen 스피커 1개에 약 26와트 출력이었다. 그전까지 Precision Bass에는 Fender Pro 앰프가 쓰였다. 1954년 10인치 스피커 4개 구성(5D6)으로 바뀌었고, 1958년 5F6-A 회로는 Marshall JTM45의 바탕이 됐으며 기타리스트들도 널리 썼다. 베이스용 앰프로는 Audiovox Model 236과 Ampeg의 Bassamp가 먼저 있었으므로 '양산 베이스 앰프의 대표적 초기작'으로 보는 편이 정확하다.",
 rivals:[R(1936,"Audiovox Model 236","Paul Tutmarc의 Model 736 베이스와 함께 팔린 베이스용 앰프다(1930년대, 연도는 추정)."),
  R(1946,"Michael-Hull Bassamp (Ampeg)","1946년 나온 Bassamp로 출발했고, 1949년 회사 이름이 Ampeg Bassamp Company로 바뀌었다.")],
 match:["Bassman"],sources:[S.bassman,S.gwbassman,S.ampeg]});

// ---------- effects ----------
add({id:"first-guitar-effect",group:"effect",title:"첫 상업용 기타 이펙터",y:1946,
 product:"DeArmond Tremolo Control (Model 601) / Trem-Trol (Model 800)",company:"dearmond",companyName:"Rowe Industries (DeArmond)",
 t:"오하이오주 Toledo의 Rowe Industries가 DeArmond 이름으로 내놓은 트레몰로 장치로, 앰프와 따로 연결해 쓰는 독립형 이펙터 가운데 가장 이른 것으로 꼽힌다. 원래 1941년 오르간용으로 계획됐다가 전쟁으로 미뤄졌고, 1946년 소개되어 1948년 무렵 널리 팔렸다. 모터가 전해액이 든 통을 흔들어 신호 크기를 주기적으로 바꾸는 방식이며, Muddy Waters, Bo Diddley, Duane Eddy, Billy Gibbons 등이 썼다.",
 match:["DeArmond 601","Tremolo Control","Trem-Trol"],sources:[S.dearmond,S.gwdearmond,S.pgdearmond]});

add({id:"first-rotary-speaker",group:"effect",title:"첫 회전 스피커",y:1941,
 product:"Leslie speaker (Vibratone 30A)",company:"leslie",companyName:"Electro Music (Leslie)",
 people:[P("Donald Leslie","도널드 레슬리","발명·창업자")],
 t:"1937년 Hammond 오르간을 산 Don Leslie가 그 소리를 바꾸려고 만든 회전 스피커다. 1940년 Hammond에 시연했다가 거절당한 뒤 1941년 Pasadena에서 Electro Music을 세워 Vibratone 30A라는 이름으로 팔았다. 회사는 1965년 CBS에 팔렸고 1980년 Hammond가 인수했다. 기타에도 쓰여, The Beatles는 1965년 6월 「It's Only Love」에서 George Harrison의 기타를 Leslie로 처음 녹음했다.",
 match:["Leslie"],sources:[S.leslie,S.dleslie]});

add({id:"first-spring-reverb",group:"effect",title:"첫 스프링 리버브",y:1939,
 product:"Hammond 스프링 리버브 (특허 US 2,230,836)",company:"hammond",companyName:"Hammond Organ Company",
 people:[P("Laurens Hammond","로런스 해먼드","발명")],
 t:"Laurens Hammond가 1939년 7월 출원해 1941년 2월 등록한 특허(US 2,230,836)에서 스프링을 지연선으로 써 잔향을 만드는 방식을 제시했다. 초기 장치는 높이 약 4피트(약 1.2m)에 이르는 대형이었고, 1960년 서류가방 크기의 Type 4 탱크가 나오면서 여러 앰프 회사에 라이선스됐다. Fender는 이를 바탕으로 1961년 6G15 Reverb Unit을 내놓았다. Wikipedia 리버브 문서에는 Bell Labs가 스프링 리버브를 도입했다는 서술도 있어 출처 간 차이가 있다.",
 rivals:[R(1961,"Fender 6G15 Reverb Unit","Hammond 방식 탱크를 쓴 기타용 별도 리버브로, Dick Dale 등 서프 기타 사운드와 연결된다."),
  R(1963,"Fender Vibroverb","Fender가 리버브를 내장한 첫 앰프다.")],
 match:["Reverb Unit","6G15"],sources:[S.patent,S.reverb,S.pg6g15,S.gwreverb]});

add({id:"first-reverb-amp",group:"amp",title:"첫 리버브 내장 기타 앰프 중 하나",y:1961,
 product:"Ampeg Reverberocket",company:"ampeg",companyName:"Ampeg",
 t:"1960년 Hammond가 소형 Type 4 리버브 탱크를 여러 회사에 라이선스하자, 1961년 Ampeg, Danelectro, Magnatone, Premier 등이 리버브를 내장한 앰프를 내놓았다. 그중 Ampeg Reverberocket은 상업적으로 성공한 첫 리버브 기타 앰프로 평가되며, Fender Vibroverb보다 약 2년 앞섰다. 다만 같은 해 여러 회사가 비슷한 제품을 내놓아 정확히 어느 것이 최초인지는 가리기 어렵다.",
 rivals:[R(1961,"Danelectro·Magnatone·Premier 리버브 앰프","같은 해 Hammond 탱크를 쓴 리버브 앰프를 내놓았다."),
  R(1963,"Fender Vibroverb","Fender가 리버브를 내장한 첫 앰프다.")],
 match:["Reverberocket","Reverb Rocket"],sources:[S.gwrocket,S.ampeg,S.pg6g15]});

add({id:"first-tape-echo",group:"effect",title:"첫 테이프 에코 (앰프 내장형)",y:1952,
 product:"Ray Butts EchoSonic",company:"ray-butts",companyName:"Ray Butts",
 people:[P("Ray Butts","레이 버츠","설계·제작")],
 t:"Ray Butts가 테이프 루프 에코 장치를 앰프 안에 넣어 만든 콤보 앰프로, 1952년 Bill Gwaltney를 위해 처음 제작됐다. Chet Atkins가 1954년 두 번째 기기를 받았고 Scotty Moore가 1955년부터 썼다. Wikipedia 딜레이 문서는 상업용 테이프 에코 가운데 EchoSonic(1952)을 가장 먼저 꼽지만 1954년으로 적는 자료도 있다. 이 설계는 Echoplex의 바탕이 됐고, Butts는 이후 Gretsch용 Filter'Tron 험버커도 설계했다.",
 rivals:[R(1949,"Les Paul의 테이프 에코 기법","스튜디오 테이프 레코더로 에코를 만들었지만 별도 제품은 아니었다."),
  R(1954,"Sam Phillips의 슬랩백 에코","Ampex 350 테이프 레코더 두 대로 만든 녹음실 기법이다.")],
 match:["EchoSonic"],sources:[S.butts,S.delay,S.echoplex]});

add({id:"first-portable-tape-echo",group:"effect",title:"첫 휴대용 테이프 에코 중 하나",y:1958,
 product:"Watkins Copicat",company:"wem",companyName:"Watkins Electric Music (WEM)",
 people:[P("Charlie Watkins","찰리 왓킨스","공동 창업자")],
 t:"1949년 런던에서 Charlie Watkins와 Reg Watkins가 세운 Watkins Electric Music이 1958년 내놓은 테이프 에코로, 앰프와 따로 들고 다닐 수 있는 초기 테이프 에코 가운데 하나다. 첫 Copicat은 Johnny Kidd & the Pirates의 기타리스트에게 팔린 것으로 전해진다. 미국에서는 이듬해 Echoplex가 나왔다.",
 rivals:[R(1952,"Ray Butts EchoSonic","테이프 에코를 앰프에 내장한 형태로 먼저 나왔다."),
  R(1959,"Echoplex","Mike Battle이 설계한 미국의 독립형 테이프 에코다.")],
 match:["Copicat"],sources:[S.wem,S.delay,S.echoplex]});

add({id:"echoplex",group:"effect",title:"첫 미국산 독립형 테이프 에코 중 하나",y:1959,
 product:"Echoplex",company:"echoplex",companyName:"Echoplex (Market Electronics / Maestro 유통)",
 people:[P("Mike Battle","마이크 배틀","설계")],
 t:"Mike Battle이 설계한 테이프 에코로, 1959년 첫 500대가 Chicago Musical Instruments(CMI)에 팔렸다. 1962년 Market Electronics가 특허를 사들여 생산하고 Maestro 이름으로 유통됐으며, 1970년 트랜지스터식 EP-3가 나왔다. 테이프식 Echoplex 생산은 1991년에 끝났다.",
 rivals:[R(1958,"Watkins Copicat","영국에서 한 해 먼저 나온 휴대용 테이프 에코다.")],
 match:["Echoplex"],sources:[S.echoplex,S.delay,S.cmi]});

add({id:"first-fuzz-pedal",group:"effect",title:"첫 양산 퍼즈 페달",y:1962,
 product:"Maestro FZ-1 Fuzz-Tone",company:"maestro",companyName:"Maestro (Gibson)",
 people:[P("Glenn Snoddy","글렌 스노디","개발"),P("Revis V. Hobbs","레비스 V. 홉스","개발")],
 t:"1961년 Grady Martin이 Marty Robbins의 「Don't Worry」를 녹음할 때 고장 난 프리앰프에서 찌그러진 소리가 났고, 이를 재현하려 WSM 엔지니어 Glenn Snoddy와 Revis V. Hobbs가 회로를 만들어 Gibson에 넘겼다. Gibson은 1962년 Maestro 이름으로 FZ-1 Fuzz-Tone을 출시했다. 1965년 5월 Rolling Stones의 「(I Can't Get No) Satisfaction」에 쓰인 뒤 그해 말까지 매진됐다. 이후 FZ-1A(1965)와 Robert Moog가 관여한 FZ-1B(1968)로 이어졌다.",
 match:["Fuzz-Tone","FZ-1"],sources:[S.fz1,S.fuzz,S.gw50,S.cmi]});

add({id:"first-wah-pedal",group:"effect",title:"첫 와우 페달",y:1966,
 product:"Vox V846 Wah-Wah / Clyde McCoy (Cry Baby)",company:"vox",companyName:"Thomas Organ Company (Warwick Electronics, Vox 미국 판권)",
 people:[P("Brad Plunkett","브래드 플렁킷","설계")],
 t:"1966년 Warwick Electronics(Thomas Organ)의 Brad Plunkett가 Vox Continental 오르간의 볼륨 페달에 중음대를 강조하는 트랜지스터 회로를 넣어 만들었다. Del Casher의 제안으로 기타용으로 다듬어졌고, 1967년 2월 트럼펫 연주자 Clyde McCoy의 사진을 붙여 출시됐으며 미국에서는 Cry Baby라는 이름으로도 팔렸다. 1967년 Eric Clapton의 「Tales of Brave Ulysses」와 Jimi Hendrix의 「Burning of the Midnight Lamp」로 널리 알려졌다. 특허(US 3,530,224)는 1970년 등록됐다.",
 rivals:[R(1955,"Peter Van Wood의 Hammond 오르간 페달","와우 페달 이전에 비슷한 효과를 낸 장치로 거론된다.")],
 match:["Clyde McCoy","V846","V847","Wah"],sources:[S.wah,S.gw50]});

add({id:"first-univibe",group:"effect",title:"첫 레슬리 대용 모듈레이션 페달 중 하나",y:1968,approx:true,
 product:"Uni-Vibe (Vibra-Chorus)",company:"shin-ei",companyName:"Shin-ei (신에이)",
 people:[P("Fumio Mieda","미에다 후미오","설계")],
 t:"일본 엔지니어 Fumio Mieda가 회전 스피커(Leslie)의 소리를 흉내 내려고 설계한 장치로, 처음에는 Honey(이후 Shin-ei)의 Vibra-Chorus로 나왔다. 1968년 무렵 Univox를 통해 북미에 Uni-Vibe라는 이름으로 팔렸다. 백열전구와 광저항(LDR)으로 여러 위상 변화 단을 움직이는 방식이며, Jimi Hendrix의 「Machine Gun」과 Robin Trower의 「Bridge of Sighs」로 유명하다. 지금은 Dunlop이 상표를 갖고 있다.",
 rivals:[R(1941,"Leslie 회전 스피커","Uni-Vibe가 흉내 내려 한 원래 효과로, 스피커를 실제로 회전시킨다.")],
 match:["Uni-Vibe","Univibe","Vibra-Chorus"],sources:[S.univibe,S.phaser,S.leslie]});

add({id:"first-phaser-pedal",group:"effect",title:"첫 휴대용 페이저",y:1971,approx:true,
 product:"Maestro PS-1 Phase Shifter",company:"maestro",companyName:"Maestro",
 people:[P("Tom Oberheim","톰 오버하임","설계")],
 t:"Tom Oberheim이 Leslie 스피커 소리를 흉내 내려고 설계하고 Maestro가 판매한 페이저로, Wikipedia는 1970년대 초 나온 첫 휴대용 페이징 이펙트로 소개한다. 3년 동안 약 25,000대가 팔린 것으로 알려졌다. 정확한 출시 연도는 자료로 확인하지 못해 1970년대 초로만 적는다.",
 rivals:[R(1968,"Uni-Vibe","위상 변화 단을 쓴 더 이른 장치지만 레슬리를 흉내 낸 비브라토·코러스형 효과로 분류된다."),
  R(1971,"Eventide Instant Phaser","첫 스튜디오용 페이저로 꼽힌다."),
  R(1974,"MXR Phase 90","1972년 Keith Barr와 Terry Sherwood가 세운 MXR의 첫 제품인 소형 페이저 페달이다.")],
 match:["PS-1","Phase Shifter"],sources:[S.phaser,S.oberheim,S.cmi,S.mxr]});

add({id:"first-chorus-amp",group:"amp",title:"첫 코러스 내장 앰프",y:1975,
 product:"Roland JC-120 Jazz Chorus",company:"roland",companyName:"Roland",
 t:"Roland가 1975년 내놓은 트랜지스터 기타 앰프로, Roland는 코러스 효과가 이 앰프에서 처음 소개됐다고 설명한다. 스테레오 코러스가 특징이며, 이 회로가 이듬해 BOSS CE-1의 바탕이 됐다. Alex Lifeson, Albert King, Andy Summers, Johnny Marr 등이 사용했다.",
 rivals:[R(1976,"BOSS CE-1 Chorus Ensemble","JC-120의 코러스 회로를 바탕으로 만든 별도 장치다.")],
 match:["JC-120","Jazz Chorus"],sources:[S.jc120,S.rolandjc,S.chorus]});

add({id:"first-chorus-pedal",group:"effect",title:"첫 코러스 페달",y:1976,
 product:"BOSS CE-1 Chorus Ensemble",company:"boss",companyName:"BOSS (Roland)",
 t:"BOSS 이름을 단 첫 제품으로, JC-120 앰프의 코러스 회로를 바탕으로 1976년 6월 나왔다(1975년설도 있음). 원래 키보드 연주자를 겨냥했지만 기타리스트들이 더 많이 받아들였고, Guitar World는 세계 첫 코러스 페달로 소개한다. 1979년 소형 페달 CE-2가 뒤를 이었다(1978년설도 있음).",
 rivals:[R(1975,"Roland JC-120 Jazz Chorus","같은 코러스 회로를 먼저 앰프에 넣었다.")],
 match:["CE-1"],sources:[S.chorus,S.gwboss,S.boss]});

add({id:"first-overdrive-pedal",group:"effect",title:"첫 오버드라이브 페달",y:1977,
 product:"BOSS OD-1 OverDrive",company:"boss",companyName:"BOSS (Roland)",
 t:"BOSS가 1977년 첫 컴팩트 페달 가운데 하나로 내놓은 제품으로, Level과 Overdrive 두 노브와 비대칭 클리핑 회로를 갖췄다. BOSS는 과부하된 앰프 소리를 제대로 흉내 낸 첫 페달 중 하나라고 설명하고, '오버드라이브'라는 말을 이 제품이 굳혔다는 평가도 있다. 다만 퍼즈·부스터와의 경계가 모호해 무엇이 첫 오버드라이브 페달인지는 논란이 있다. 1985년 단종됐다(1988년설도 있음).",
 rivals:[R(1978,"DOD 250 Overdrive Preamp","이듬해 나온 미국 DOD의 오버드라이브 페달이다.")],
 match:["OD-1"],sources:[S.boss,S.bosssd1,S.thomann,S.gwboss]});

add({id:"first-compact-pedal-series",group:"effect",title:"첫 통일 규격 컴팩트 페달 시리즈",y:1977,
 product:"BOSS 컴팩트 페달 (OD-1, PH-1, SP-1)",company:"boss",companyName:"BOSS (Roland)",
 t:"BOSS는 1977년 OD-1 OverDrive, PH-1 Phaser, SP-1 Spectrum으로 컴팩트 페달 시리즈를 시작했다(첫 라인업을 GE-6, CS-1, TW-1을 포함한 6종으로 적는 자료도 있음). 같은 크기의 함체 디자인은 이후 거의 바뀌지 않았다. Guitar World에 따르면 약 50년 동안 140종 가까운 모델이 1,800만 대 넘게 팔렸다(2017년 40주년 당시 BOSS 발표는 120종, 1,500만 대 이상).",
 rivals:[R(1974,"MXR 소형 페달 (Phase 90 등)","BOSS보다 먼저 작은 함체의 기타 페달을 팔았다.")],
 match:["OD-1","PH-1","SP-1"],sources:[S.boss40,S.gwboss,S.boss]});

add({id:"first-digital-delay-pedal",group:"effect",title:"첫 디지털 딜레이 페달",y:1983,
 product:"BOSS DD-2 Digital Delay",company:"boss",companyName:"BOSS (Roland)",
 t:"BOSS가 1983년 내놓은 컴팩트 페달로, 디지털 딜레이를 소형 페달에 담아 대량생산한 첫 제품으로 꼽힌다. Guitar World도 세계 첫 디지털 딜레이 페달로 소개한다. Wikipedia 딜레이 문서는 1984년으로 적고 있다.",
 rivals:[R(1971,"Eventide DDL 1745","디지털 딜레이 자체는 스튜디오 장비로 먼저 나왔다.")],
 match:["DD-2 Digital"],sources:[S.boss,S.gwboss,S.delay]});

// ---------- studio ----------
add({id:"first-plate-reverb",group:"studio",title:"첫 플레이트 리버브",y:1957,
 product:"EMT 140",company:"emt",companyName:"Elektromesstechnik (EMT)",
 people:[P("Wilhelm Franz","빌헬름 프란츠","EMT 창업자")],
 t:"독일 Elektromesstechnik(EMT)이 1957년 내놓은 플레이트 리버브로, 약 1×2m 크기의 얇은 강판을 진동시키고 펠트 댐퍼로 잔향 길이를 조절한다. 1961년 스테레오형 140 st가 나왔고 약 25년간 생산됐다. Abbey Road 스튜디오는 1950년대 말 4대를 들였고 1976년에는 7대가 됐다. EMT는 1938년 Wilhelm Franz가 베를린에서 세운 회사다.",
 rivals:[R(1939,"Hammond 스프링 리버브","스프링을 이용한 기계식 잔향 방식이 먼저 특허로 나왔다.")],
 match:["EMT 140","EMT140"],sources:[S.emt,S.reverb,S.uad140]});

add({id:"first-digital-delay",group:"studio",title:"첫 디지털 딜레이",y:1971,
 product:"Eventide DDL 1745",company:"eventide",companyName:"Eventide",
 people:[P("Stephen Katz","스티븐 카츠","공동 창업자"),P("Richard Factor","리처드 팩터","공동 창업자"),P("Orville Greene","오빌 그린","공동 창업자")],
 t:"Stephen Katz, Richard Factor, Orville Greene이 세운 미국 Eventide의 디지털 딜레이로, 두 채널에 최대 200ms 지연을 제공했다. Eventide는 이를 세계 첫 디지털 프로 오디오 장비로 소개하며, 1973년 Watkins Glen Summer Jam 공연에서 처음 실전에 쓰였다. 같은 해 Lexicon의 Delta T-101도 나와 Wikipedia는 '최초의 디지털 딜레이 중 하나'로 적는다. 회사 창립은 보통 1971년으로 적지만 1970년으로 읽히는 자료도 있다.",
 rivals:[R(1971,"Lexicon Delta T-101","Francis Lee의 Lexicon이 같은 해 내놓은 디지털 딜레이다.")],
 match:["DDL 1745","DDL-1745"],sources:[S.eventide,S.delay,S.lexicon]});

add({id:"first-rack-effect",group:"studio",title:"첫 랙마운트 이펙트 장비",y:1971,
 product:"Eventide Instant Phaser (PS 101)",company:"eventide",companyName:"Eventide",
 t:"Eventide가 1971년 내놓은 스튜디오용 페이저로, Wikipedia는 첫 스튜디오 페이저이자 프로 오디오의 첫 랙마운트 이펙트 장비로 소개한다. 1975년에는 같은 계열의 Instant Flanger가 나왔다.",
 match:["Instant Phaser","Instant Flanger"],sources:[S.eventide,S.phaser]});

add({id:"first-harmonizer",group:"studio",title:"첫 상업용 피치 시프터 / 디지털 멀티 이펙트",y:1975,
 product:"Eventide H910 Harmonizer",company:"eventide",companyName:"Eventide",
 t:"Eventide가 1974년 말 AES 컨벤션에서 시연하고 1975년 생산한 장비로, 상업적으로 판매된 첫 피치 체인저이자 첫 디지털 멀티 이펙트 프로세서로 꼽힌다(Eventide 소개 페이지에는 1973년으로 표기된 사진 설명도 있음). 첫 고객은 뉴욕 방송국 Channel 5였다. Frank Zappa, Jimmy Page 등이 썼고, Tony Visconti는 David Bowie의 「Low」 스네어 소리에 사용했다. Harmonizer 이름은 H949(1979), H3000(1986)으로 이어졌다.",
 match:["H910","Harmonizer"],sources:[S.eventide,S.evabout]});

add({id:"first-digital-reverb",group:"studio",title:"첫 상업용 디지털 리버브",y:1976,
 product:"EMT 250",company:"emt",companyName:"Elektromesstechnik (EMT)",
 people:[P("Barry Blesser","배리 블레서","알고리즘 설계"),P("Karl Otto Bäder","카를 오토 베더","EMT 기술 책임자"),P("Peter Bermes","페터 베르메스","외형 설계")],
 t:"EMT가 1976년 내놓은 첫 상업용 디지털 리버브다. Barry Blesser가 알고리즘을 맡았고 EMT 기술 책임자 Karl Otto Bäder가 참여했으며, Peter Bermes가 1974년 외형을 설계했다. 2007년 TEC 명예의 전당에 올랐다.",
 rivals:[R(1978,"Lexicon 224","EMT 250 뒤를 이어 나온 Lexicon의 디지털 리버브다.")],
 match:["EMT 250"],sources:[S.emt,S.reverb,S.lexicon]});

add({id:"first-sound-on-sound",group:"studio",title:"첫 테이프 사운드 온 사운드 녹음",y:1949,
 product:"Ampex 테이프 레코더 (Les Paul 개조, 헤드 추가)",company:"ampex",companyName:"Ampex",
 people:[P("Les Paul","레스 폴","연주자·녹음 기법 개발"),P("Bing Crosby","빙 크로스비","Ampex 녹음기 제공")],
 t:"1949년 Bing Crosby가 Les Paul에게 Ampex 테이프 레코더를 선물했고, Les Paul은 헤드를 하나 더 달아 이미 녹음된 소리를 들으며 새 연주를 겹쳐 녹음하는 사운드 온 사운드를 구현했다. 그전에도 그는 아세테이트 디스크로 겹쳐 녹음한 적이 있다(「Lover」, 1948). 1951년 1월 4일 녹음한 Les Paul & Mary Ford의 「How High the Moon」은 기타 12파트와 보컬 12파트를 겹쳐 9주 동안 1위에 올랐다. 기종은 자료에 따라 Model 200A 또는 Model 300으로 다르게 적힌다.",
 rivals:[R(1948,"Les Paul의 아세테이트 디스크 오버더빙","테이프 이전에 디스크로 여러 파트를 겹쳐 녹음했다.")],
 match:["Ampex"],sources:[S.sos,S.lespaul,S.ampex]});

add({id:"first-8-track-recorder",group:"studio",title:"첫 8트랙 테이프 레코더",y:1956,approx:true,
 product:"Ampex Sel-Sync 8트랙 (Les Paul의 'Octopus')",company:"ampex",companyName:"Ampex",
 people:[P("Ross Snyder","로스 스나이더","Sel-Sync 고안"),P("Les Paul","레스 폴","첫 구매자"),P("Rein Narma","레인 나르마","콘솔 'The Monster' 제작")],
 t:"Ampex 엔지니어 Ross Snyder가 녹음 헤드로 재생도 해 트랙 사이 싱크를 맞추는 Sel-Sync를 고안했고, 첫 Sel-Sync 기계는 1인치 테이프를 쓰는 8트랙 녹음기로 Les Paul에게 1만 달러에 팔렸다. Les Paul은 이 기계를 'Octopus'라 불렀고, Rein Narma가 함께 쓸 콘솔 'The Monster'를 만들었다. Sound On Sound는 1953년 구상해 1956년 작동했다고 적고, Ampex 문서는 1950년대 후반으로 적는다(Sel-Sync 고안을 1955년으로 보는 자료도 있음).",
 rivals:[R(1949,"Les Paul의 사운드 온 사운드","한 대의 테이프 레코더로 겹쳐 녹음하던 방식이다.")],
 match:["Octopus","Sel-Sync"],sources:[S.multi,S.ampex,S.sos]});

// ---------- modern amp ----------
add({id:"first-cascading-high-gain-amp",group:"amp",title:"첫 캐스케이드 하이게인 앰프로 흔히 꼽히는 모델",y:1972,
 product:"Mesa/Boogie Mark I (당시 이름 Boogie)",company:"mesa",companyName:"Mesa/Boogie",
 people:[P("Randall Smith","랜들 스미스","창업자·설계")],
 t:"Randall Smith는 1969년 수리점을 하며 Fender Princeton을 개조했는데, Barry Melton의 Princeton을 써 본 Carlos Santana가 '정말 부기(boogie)한다'고 말한 데서 이름이 나왔다. Lee Michaels의 프리앰프를 위해 개발한 캐스케이드(직렬) 게인 구조를 담아 1972년 Boogie를 내놓았고, 1978년 Mark II가 나오면서 첫 모델은 Mark I으로 불리게 됐다. 업계 첫 하이게인 앰프로 소개되곤 하지만 이를 뒷받침하는 독립 자료는 많지 않다. Mesa/Boogie는 2021년 1월 Gibson에 인수됐다.",
 match:["Mark I"],sources:[S.mesa,S.mark]});

add({id:"first-amp-simulator",group:"amp",title:"첫 앰프 시뮬레이터 페달",y:1989,
 product:"Tech 21 SansAmp",company:"tech21",companyName:"Tech 21",
 people:[P("Andrew Barta","앤드루 바르타","창업자·설계")],
 t:"Tech 21 창업자 Andrew Barta가 설계해 1989년 내놓은 아날로그 장비로, Fender·Marshall·Mesa/Boogie 같은 앰프 소리를 흉내 내 앰프 없이 콘솔에 바로 녹음할 수 있게 했다. 이름은 '없이'를 뜻하는 프랑스어 sans에서 왔다. Wikipedia는 디지털 앰프 모델링의 전신으로 소개한다. 이후 베이스용 Bass Driver DI와 Geddy Lee 시그니처 모델 등으로 이어졌다.",
 rivals:[R(1996,"Line 6 AxSys 212","디지털 모델링으로 앰프 소리를 흉내 낸 앰프다.")],
 match:["SansAmp"],sources:[S.ampmod,S.tech21]});

add({id:"first-digital-modeling-amp",group:"amp",title:"첫 디지털 모델링 앰프",y:1996,
 product:"Line 6 AxSys 212",company:"line6",companyName:"Line 6",
 people:[P("Marcus Ryle","마커스 라일","공동 창업자"),P("Michel Doidic","미셸 두아딕","공동 창업자")],
 t:"전 Oberheim 엔지니어 Marcus Ryle과 Michel Doidic 등이 1996년 캘리포니아에서 세운 Line 6의 첫 제품으로, 회사는 세계 첫 디지털 모델링 앰프라고 소개한다. 이어 1997년 Flextone, 1998년 15가지 앰프 모델을 담은 POD를 내놓았다. Line 6는 2014년 Yamaha의 자회사가 됐다.",
 rivals:[R(1989,"Tech 21 SansAmp","아날로그 회로로 앰프 소리를 흉내 낸 앞선 장비다.")],
 match:["AxSys","Flextone","POD"],sources:[S.line6,S.ygg,S.ampmod]});

const out='/home/user/rig-archive/data/firsts-a.json';
fs.writeFileSync(out,JSON.stringify(E,null,1)+'\n');
const ids=new Set();E.forEach(e=>{if(ids.has(e.id))throw 'dup '+e.id;ids.add(e.id)});
console.log('wrote',E.length);
