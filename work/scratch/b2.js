const S=(t,u)=>({title:t,url:u});
const E=(title,kind,from,to,where,note,chain,other=[])=>({title,kind,from,to,where,note,chain,other});
const eb=s=>S(`Equipboard: ${s[0]}'s Gear`,`https://equipboard.com/pros/${s[1]}`);
const wk=(n,p)=>S(`${n} (Wikipedia)`,`https://en.wikipedia.org/wiki/${p}`);
const A=[];
A.push({id:"bill-black",name:"Bill Black",ko:"빌 블랙",alias:["bill black","빌 블랙","bill black's combo","빌 블랙스 콤보","elvis presley","엘비스 프레슬리","blue moon boys"],role:"베이스 · 엘비스 프레슬리 밴드, 빌 블랙스 콤보",part:"bass",country:"intl",rank:"RS50Bass #40",
blurb:"1954년 선 레코드 시절부터 엘비스 프레슬리의 초기 녹음에서 베이스를 맡았고 이후 빌 블랙스 콤보를 이끈 멤피스 출신 베이시스트입니다.",
eras:[E("Sun Records sessions (Elvis Presley, \"That's All Right\")","studio",1954,1955,"멤피스 선 스튜디오","업라이트 더블 베이스를 슬랩 주법으로 연주했습니다. 정확한 제조사·모델은 위키백과에 나오지 않으며, 그의 주 업라이트 베이스는 1970년대 말 폴 매카트니에게 선물로 넘어갔습니다.",["upright-double-bass"]),
E("\"Jailhouse Rock\" (Elvis Presley)","studio",1957,1957,"할리우드 라디오 레코더스","대중음악에서 펜더 프레시전 베이스를 가장 먼저 쓴 연주자 중 한 명으로, 이 곡에서 프레시전을 연주했다고 전해집니다. 앰프 기록은 남아 있지 않습니다.",["fender-precision-bass"])],
sources:[wk("Bill Black","Bill_Black"),eb(["Bill Black","bill-black"])]});

A.push({id:"george-porter-jr",name:"George Porter Jr.",ko:"조지 포터 주니어",alias:["george porter","조지 포터","the meters","미터스","더 미터스","runnin' pardners","러닌 파드너스"],role:"베이스 · 더 미터스, 러닌 파드너스",part:"bass",country:"intl",rank:"RS50Bass #41",
blurb:"1960년대 중반 결성된 뉴올리언스 펑크 밴드 더 미터스의 베이시스트로, 수많은 세션에도 참여했습니다.",
eras:[E("Sneakin' Sally Through the Alley (Robert Palmer)","studio",1974,1974,"뉴올리언스 세션","Premier Guitar에 따르면 이 앨범에서 들리는 베이스는 그의 펜더 프레시전(1970년 바디에 1973년 넥)입니다. 앰프는 자료에 나오지 않습니다.",["fender-precision-bass"]),
E("Nightbirds — \"Lady Marmalade\" (Labelle)","studio",1974,1974,"뉴올리언스 시 사운드 스튜디오","\"Lady Marmalade\"에서도 같은 프레시전 베이스가 쓰였다고 Premier Guitar가 전합니다.",["fender-precision-bass"]),
E("Runnin' Pardners 라이브","live",2010,2023,"미국 공연(브루클린 볼 등)","최근 무대에서는 원래 프레시전을 본뜬 레이클랜드 밥 글라우브 44-64와 어귈라 톤 해머 700 헤드, EBS 페달을 씁니다. 초기 펜더 텔레캐스터 베이스도 2016년 공연에서 쓴 사진이 있습니다.",["lakland-bob-glaub-4464","ebs-octabass","ebs-unichorus","aguilar-tone-hammer-700","aguilar-db410"],["fender-telecaster-bass"])],
sources:[S("George Porter Jr.: Top Dog of New Orleans Funk Bass (Premier Guitar)","https://www.premierguitar.com/artists/bassists/george-porter-jr-top-dog-of-new-orleans-funk-bass"),S("The Meters' George Porter Jr. bass history (Guitar World)","https://www.guitarworld.com/features/the-meters-george-porter-jr-bass-history"),eb(["George Porter Jr.","george-porter-jr"]),wk("George Porter Jr.","George_Porter_Jr.")]});

A.push({id:"mike-watt",name:"Mike Watt",ko:"마이크 와트",alias:["watt","와트","minutemen","미니트멘","firehose","fIREHOSE","파이어호스","the stooges","스투지스"],role:"베이스 · 미니트멘, 파이어호스, 스투지스",part:"bass",country:"intl",rank:"RS50Bass #43",
blurb:"미국 하드코어 펑크 밴드 미니트멘과 파이어호스의 베이시스트이며 2003년부터 재결성 스투지스에서도 활동했습니다.",
eras:[E("What Makes a Man Start Fires?","studio",1983,1983,"미니트멘 2집 녹음","피어(Fear)의 베이시스트 데프 스크래치가 쓰던 펜더 프레시전 베이스로 녹음했습니다. 앰프는 기록이 없습니다.",["fender-precision-bass"]),
E("Minutemen 투어","live",1980,1985,"미국 클럽 투어","미니트멘 시절 사진에서 피비 베이스 마크 III 헤드와 어쿠스틱 406 2x15 캐비닛이 확인됩니다(이퀴프보드 커뮤니티 자료).",["fender-precision-bass","peavey-bass-mark-iii","acoustic-406"]),
E("fIREHOSE 투어","live",1986,1994,"미국·유럽 투어","파이어호스 시절 대부분 1956년형 펜더 프레시전을 썼고, 중반기에는 갤리엔-크루거 800RB 프리앰프를 크라운 파워앰프로 받쳐 썼다고 합니다.",["fender-precision-bass","gk-800rb","crown-power-amp"]),
E("The Stooges 재결성 투어","live",2003,2013,"세계 투어","2000년 투병 이후 라이브에선 쇼트 스케일을 택해 1963년 깁슨 EB-3를 주로 썼고, 이것이 투어 중 도난당한 뒤 1969년 EB-3와 EB-0을 받았습니다.",["gibson-eb-3"])],
sources:[wk("Mike Watt","Mike_Watt"),eb(["Mike Watt","mike-watt"])]});

A.push({id:"peter-hook",name:"Peter Hook",ko:"피터 훅",alias:["hooky","후키","joy division","조이 디비전","new order","뉴 오더","peter hook and the light","피터 훅 앤 더 라이트"],role:"베이스 · 조이 디비전, 뉴 오더",part:"bass",country:"intl",rank:"RS50Bass #46",
blurb:"조이 디비전과 뉴 오더에서 높은 음역의 멜로디 베이스 라인을 연주한 맨체스터 출신 베이시스트입니다.",
eras:[E("Unknown Pleasures","studio",1979,1979,"스톡포트 스트로베리 스튜디오","1978~80년 녹음엔 혼도(Hondo)의 리켄배커 4001 카피 베이스를 썼습니다. 이퀴프보드에 따르면 앨범 곡들은 베이스용으로 배선한 마샬 리드 100 헤드로 쓰고 연주했다고 합니다.",["hondo-rickenbacker-copy","marshall-lead-100"]),
E("Joy Division 라이브","live",1978,1980,"영국·유럽 클럽 공연","초기엔 하이와트 커스텀 100 헤드와 사운드 시티 L120 헤드, 복스 1x18 캐비닛을 썼고, 하이와트는 이후 마샬 4x15 캐비닛과 짝을 이뤘습니다.",["hondo-rickenbacker-copy","hiwatt","marshall-4x15"]),
E("Closer","studio",1980,1980,"런던 브리타니아 로 스튜디오","이 무렵 셔골드 마라톤 6현 베이스를 들였고, 프로듀서 마틴 해닛이 알렘빅 F-2B 프리앰프와 앰크론 DC300A 파워앰프로 녹음 체인을 꾸렸습니다. EHX 클론 시어리 코러스가 그의 음색의 핵심입니다.",["shergold-marathon-6","ehx-clone-theory","alembic-f2b","amcron-dc300a"]),
E("New Order 투어 (1990년대)","live",1990,1993,"세계 투어","1980년대 뉴 오더에서도 클론 시어리를 계속 썼고, 1990년부터는 하이와트 200W 헤드와 하이와트·페인 캐비닛을 썼습니다. 야마하 BB1200S는 그가 아끼는 베이스입니다(정확한 사용 시기는 자료에 없음).",["yamaha-bb1200s","ehx-clone-theory","hiwatt-200w"])],
sources:[wk("Peter Hook","Peter_Hook"),eb(["Peter Hook","peter-hook"])]});

A.push({id:"leland-sklar",name:"Leland Sklar",ko:"릴랜드 스클라",alias:["lee sklar","리 스클라","스클라","the section","더 섹션","james taylor","제임스 테일러","phil collins","필 콜린스"],role:"베이스 · 세션, 더 섹션, 필 콜린스 밴드",part:"bass",country:"intl",rank:"RS50Bass #47",
blurb:"제임스 테일러, 필 콜린스 등 수많은 음반에 참여한 LA 세션 베이시스트로, 긴 흰 수염으로도 알려져 있습니다.",
eras:[E("One Man Dog (James Taylor)","studio",1972,1972,"미국","위키백과에 따르면 이 앨범에서 '피스/러브' 장식의 펜더 재즈 베이스를 연주했습니다.",["fender-jazz-bass"]),
E("No Jacket Required (Phil Collins)","studio",1984,1985,"런던 타운하우스 스튜디오 등","1973년 존 캐러더스가 1962년 프레시전 넥과 샤벨 바디로 조립한 '프랑켄슈타인' 베이스는 그의 녹음 대부분(약 85~90%)에 쓰였고 1983년경부터 주력이었습니다. 이 앨범의 구체적 장비 기록은 없습니다.",["sklar-frankenstein"]),
E("Phil Collins·투어 (2004년 이후)","live",2004,2019,"세계 투어","2004년부터 팬드 프렛 딩월 시그니처 5현이 주 투어 베이스였고, 무대에선 유포닉 오디오 iAMP 헤드와 NL-410 캐비닛을 썼습니다.",["dingwall-sklar","ea-iamp","ea-nl410"])],
sources:[wk("Leland Sklar","Leland_Sklar"),eb(["Leland Sklar","leland-sklar"])]});

A.push({id:"kim-deal",name:"Kim Deal",ko:"킴 딜",alias:["mrs. john murphy","pixies","픽시스","the breeders","브리더스","the amps","앰프스"],role:"베이스·보컬 · 픽시스, 브리더스",part:"bass",country:"intl",rank:"RS50Bass #48",
blurb:"픽시스의 베이시스트이자 보컬로, 1990년대 브리더스를 이끌며 \"Cannonball\"을 히트시켰습니다.",
eras:[E("Surfer Rosa","studio",1987,1988,"보스턴 Q 디비전 스튜디오","동생 켈리 딜의 아리아 프로 II 카디널 베이스를 빌려 Come On Pilgrim과 이 앨범을 녹음했습니다.",["aria-pro-ii-cardinal"]),
E("Doolittle","studio",1988,1989,"보스턴 다운타운 레코더스 등","프로듀서 길 노턴의 권유로 1962년형 펜더 프레시전 리이슈를 마련해 이 앨범을 녹음했습니다. 앰프는 기록이 없습니다.",["fender-62-precision-reissue"]),
E("Trompe le Monde 투어","live",1991,1991,"브릭스턴 아카데미(1991.6.26) 등","스타인버거 XM-2 헤드리스 베이스를 자주 썼습니다. 1993년 인터뷰에서 평소 쓰는 헤드는 마샬 JCM900 4100이라 밝혔습니다.",["steinberger-xm2","marshall-jcm900"]),
E("Pixies 재결성 투어","live",2004,2013,"세계 투어","2004년 Bass Player 인터뷰에서 주력은 62 리이슈 프레시전을 앰페그 SVT에 연결하는 것이었다고 했고, 음반 소리를 내야 한다며 썬더버드는 쓰지 않았습니다.",["fender-62-precision-reissue","ampeg-svt"])],
sources:[wk("Kim Deal","Kim_Deal"),eb(["Kim Deal","kim-deal"])]});

A.push({id:"john-deacon",name:"John Deacon",ko:"존 디콘",alias:["deaky","디키","queen","퀸"],role:"베이스 · 퀸",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"1971년부터 퀸의 베이시스트로 활동했고 \"Another One Bites the Dust\" 등을 작곡했습니다.",
eras:[E("Queen 초기 녹음·공연","live",1971,1974,"런던 드 레인 리 스튜디오, 영국 공연","오디션과 초기 공연, 1971년 드 레인 리 세션에 리켄배커 4001을 썼고, 1971~74년엔 오렌지 헤드(ORS100, AD200B)를 오렌지·사운드 시티 캐비닛과 썼다고 합니다(이퀴프보드).",["rickenbacker-4001","orange-ad200b"]),
E("Queen 라이브 (1975년경)","live",1975,1976,"영국·일본 투어","1965년 선버스트 프레시전과 하이와트 DR103 헤드 조합이 기록돼 있습니다. 퀸 활동 대부분 펜더 프레시전을 썼습니다.",["fender-precision-bass","hiwatt"]),
E("Hot Space — \"Under Pressure\"","studio",1981,1982,"스위스 몽트뢰 마운틴 스튜디오","플랫와운드 줄을 건 펜더 프레시전 스페셜이 이 곡과 연결됩니다(이퀴프보드).",["fender-precision-special"]),
E("A Kind of Magic — \"One Vision\"","studio",1985,1986,"뮌헨 뮤직랜드 등","1980년대 캔디 애플 레드 프레시전 엘리트가 \"One Vision\"과 \"I Want It All\"에 쓰였다고 합니다.",["fender-precision-elite"])],
sources:[wk("John Deacon","John_Deacon"),eb(["John Deacon","john-deacon"])]});

A.push({id:"adam-clayton",name:"Adam Clayton",ko:"애덤 클레이턴",alias:["u2","유투"],role:"베이스 · U2",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"1976년 결성된 아일랜드 밴드 U2의 원년 베이시스트입니다.",
eras:[E("Boy ~ War","studio",1980,1983,"더블린 윈드밀 레인 스튜디오","첫 베이스인 월넛 브라운 아이바네즈 뮤지션을 Boy부터 War까지 주로 썼습니다. 1982년 U2 Magazine에 따르면 이펙트 없이 앰페그 SVT-400T를 DI와 마이크로 함께 받았습니다.",["ibanez-musician-bass","ampeg-svt-400t"]),
E("Joshua Tree·Rattle and Hum 투어","live",1987,1989,"세계 투어","펜더 프레시전이 Rattle and Hum 투어에서 확인되며, 조슈아 트리 시기 이전 투어에서 무그 토러스 베이스 페달을 썼다고 합니다.",["fender-precision-bass"],["moog-taurus"]),
E("Achtung Baby","studio",1990,1991,"베를린 한자 스튜디오, 더블린","깁슨 레스폴 트라이엄프 베이스를 이 세션에서 썼고, \"The Fly\" 뮤직비디오에선 논리버스 썬더버드가 보입니다.",["gibson-les-paul-triumph-bass"]),
E("Elevation Tour","live",2001,2001,"세계 투어","셔우드 그린 1965년 재즈 베이스를 연주했고(이후 시그니처 모델의 원형), dbx 160A 컴프레서를 썼습니다.",["fender-jazz-bass","dbx-160a"])],
sources:[wk("Adam Clayton","Adam_Clayton"),eb(["Adam Clayton","adam-clayton"])]});

A.push({id:"nathan-east",name:"Nathan East",ko:"네이선 이스트",alias:["fourplay","포플레이","eric clapton","에릭 클랩튼"],role:"베이스 · 세션, 포플레이, 에릭 클랩튼 밴드",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"1980년대부터 에릭 클랩튼의 밴드와 포플레이에서 활동했고 Daft Punk \"Get Lucky\"의 베이스를 녹음한 세션 연주자입니다.",
eras:[E("Toto 투어","live",2011,2011,"유럽·미국 투어","TC 일렉트로닉 블랙스미스 헤드를 썼습니다. 베이스는 그의 야마하 시그니처 5현으로 보이나 투어 자료에 명시돼 있지 않습니다.",["yamaha-bbne2","tc-blacksmith"]),
E("Fourplay 공연","live",2014,2014,"미국 샬럿(2014.6.8) 등","포플레이 무대에서 야마하 SLB200 사일런트 업라이트 베이스를 썼습니다.",["yamaha-slb200"]),
E("Eric Clapton 투어","live",2014,2023,"세계 투어(부도칸, 로열 앨버트 홀 등)","레이니 영상에 따르면 클랩튼 공연에서 레이니 디그베스 DB500H 헤드를 썼습니다. 베이스는 2001년 나온 시그니처 BBNE2 5현이 주력입니다.",["yamaha-bbne2","laney-digbeth-db500h"])],
sources:[wk("Nathan East","Nathan_East"),eb(["Nathan East","nathan-east"])]});

A.push({id:"anthony-jackson",name:"Anthony Jackson",ko:"앤서니 잭슨",alias:["contrabass guitar","콘트라베이스 기타","michel camilo","미셸 카밀로"],role:"베이스 · 세션",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"6현 '콘트라베이스 기타'를 정착시킨 뉴욕 세션 베이시스트로, 오제이스 \"For the Love of Money\"의 베이스 라인으로 유명합니다.",
eras:[E("\"For the Love of Money\" (The O'Jays, Ship Ahoy)","studio",1973,1973,"필라델피아 시그마 사운드 스튜디오(1973.10.3)","리허설에서 엔지니어 조 타시아가 그의 펜더 프레시전에 와우 페달이 연결된 것을 보고, 베이스를 페이저에 통과시키고 나중에 에코를 섞었습니다. 와우·페이저의 모델은 기록이 없습니다.",["fender-precision-bass","generic-wah-pedal"]),
E("Roberta Flack 투어","live",1975,1975,"미국","1975년 칼 톰슨이 만든 첫 6현 베이스를 받아 카를로스 가넷 녹음과 로버타 플랙 투어에서 처음 썼습니다.",["carl-thompson-6"]),
E("Steve Gadd 공연","live",1980,1980,"미국","1970년대 말~80년대 초 주력은 펜더 재즈 베이스였고, 1980년 스티브 개드 공연 영상에서 확인됩니다. 1982년부터는 거의 콘트라베이스 기타만 썼습니다.",["fender-jazz-bass"])],
sources:[wk("Anthony Jackson","Anthony_Jackson_(musician)"),wk("For the Love of Money","For_the_Love_of_Money"),eb(["Anthony Jackson","anthony-jackson"])]});

A.push({id:"abraham-laboriel",name:"Abraham Laboriel",ko:"에이브러햄 라보리엘",alias:["abe laboriel","에이브 라보리엘","koinonia","코이노니아"],role:"베이스 · 세션",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"멕시코 출신으로 버클리 음대를 거쳐 LA에서 수천 건의 녹음에 참여한 세션 베이시스트입니다.",
eras:[E("LA 세션 초기 — \"French Roast\" (Lee Ritenour), \"Carmel\" (Joe Sample)","studio",1976,1979,"로스앤젤레스","1971년 400달러에 산 고야 베이스가 LA에서의 첫 4년 동안 유일한 베이스였고 이 곡들에 쓰였습니다. 당시 로토사운드 줄을 썼다고 합니다.",["goya-panther-ii"]),
E("\"The Teacher\" (Paul Simon, Surprise)","studio",2006,2006,"미국","야마하 프렛리스 어쿠스틱 베이스로 연주했습니다.",["yamaha-fretless-acoustic-bass"])],
sources:[S("Abraham Laboriel: The Soundtrack of Our Lives (Bass Magazine)","https://bassmagazine.com/issues/issue-3/abraham-laboriel-the-soundtrack-of-our-lives/"),eb(["Abe Laboriel Sr.","abe-laboriel-sr"]),wk("Abraham Laboriel","Abraham_Laboriel")]});

A.push({id:"jeff-ament",name:"Jeff Ament",ko:"제프 어먼트",alias:["pearl jam","펄 잼","mother love bone","마더 러브 본","green river","그린 리버"],role:"베이스 · 펄 잼",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"그린 리버, 마더 러브 본을 거쳐 펄 잼을 결성한 베이시스트로 프렛리스와 12현 베이스를 즐겨 씁니다.",
eras:[E("Ten","studio",1991,1991,"시애틀 런던 브리지 스튜디오","\"Even Flow\", \"Alive\", \"Black\" 등 대부분 곡은 마이크 럴이 조립한 워목/ESP 커스텀 프렛리스로, \"Jeremy\"와 \"Why Go\"는 해머 12현 베이스로 녹음했습니다(이퀴프보드).",["ament-custom-fretless"],["hamer-12-string-bass"]),
E("MTV Unplugged","live",1992,1992,"뉴욕 MTV 스튜디오(1992.3.16)","워시번 AB 시리즈 어쿠스틱 베이스를 썼습니다.",["washburn-ab-acoustic-bass"]),
E("Yield","studio",1997,1998,"시애틀 스튜디오 리소","1998년 장비 도표에 따르면 그해 주 스튜디오 베이스는 1959년 선버스트 펜더 재즈 베이스였습니다.",["fender-jazz-bass"])],
sources:[eb(["Jeff Ament","jeff-ament"]),wk("Jeff Ament","Jeff_Ament")]});

A.push({id:"mike-dirnt",name:"Mike Dirnt",ko:"마이크 던트",alias:["dirnt","던트","green day","그린 데이"],role:"베이스 · 그린 데이",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"1987년 빌리 조 암스트롱과 그린 데이를 결성한 베이시스트입니다.",
eras:[E("39/Smooth","studio",1989,1990,"캘리포니아 오클랜드","1990년 중반까지 피비 패트리엇이 주 베이스였고, 초기 EP와 데뷔 LP에 쓰였습니다.",["peavey-patriot-bass"]),
E("Dookie","studio",1993,1994,"버클리 판타지 스튜디오","주로 1985년 펜더 프레시전(SIR에서 빌린 프레시전 플러스로 기록됨)으로 녹음했고 \"Longview\"는 깁슨 그래버 G3로 쳤습니다. 이클레어 이블 트윈 진공관 DI를 거쳐 앰페그 SVT와 6x10 캐비닛을 썼습니다.",["fender-precision-bass-plus","eclair-evil-twin","ampeg-svt"],["gibson-grabber-g3"]),
E("American Idiot","studio",2004,2004,"오클랜드 스튜디오 880, 할리우드 오션 웨이","워닝과 이 앨범 사이 개발한 시그니처 프레시전을 썼고, 1972~75년 '블랙라인' 앰페그 SVT로 대부분을 녹음했습니다.",["fender-dirnt-precision","ampeg-svt"]),
E("99 Revolutions Tour","live",2013,2013,"북미·유럽 투어","2012년부터 펜더 슈퍼 베이스맨 프로 300W가 주 앰프였습니다.",["fender-dirnt-precision","fender-super-bassman-pro"])],
sources:[wk("Mike Dirnt","Mike_Dirnt"),eb(["Mike Dirnt","mike-dirnt"])]});

A.push({id:"chris-wolstenholme",name:"Chris Wolstenholme",ko:"크리스 볼스텐홈",alias:["muse","뮤즈"],role:"베이스 · 뮤즈",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"영국 밴드 뮤즈의 베이시스트로 퍼즈·옥타버·베이스 신스를 겹친 두꺼운 소리로 알려져 있습니다.",
eras:[E("Origin of Symmetry","studio",2000,2001,"영국 리지 팜 등","페둘라 랩처 베이스가 녹음에 쓰였고, 아카이 딥 임팩트 베이스 신스는 \"Plug In Baby\"부터 쓰였습니다. \"Plug In Baby\"엔 크라우더 프룬즈 앤 커스터드도 쓰였다고 합니다(이퀴프보드).",["pedulla-rapture","crowther-prunes-custard","akai-deep-impact","ehx-black-russian-big-muff"]),
E("Absolution — \"Hysteria\"","studio",2003,2003,"LA 그랜드 마스터, 영국 등","이 앨범부터 펜더 아메리칸 스탠다드 재즈 베이스를 썼고, \"Hysteria\"의 베이스 라인엔 아카이 딥 임팩트가 쓰였습니다.",["fender-jazz-bass","akai-deep-impact"]),
E("Resistance Tour","live",2009,2011,"세계 투어","노아 클래식 베이스가 \"Uprising\" 등에서 쓰였고 EHX 마이크로 Q-트론이 이 투어 보드에 있었습니다. 위키백과는 신호를 마샬 세 대(클린, 빅 머프, 애니마토)로 나눠 섞는다고 설명합니다.",["noah-bass","ehx-micro-qtron",["marshall-dbs-7400","ehx-black-russian-big-muff","human-gear-animato"]])],
sources:[eb(["Chris Wolstenholme","chris-wolstenholme"]),wk("Chris Wolstenholme","Chris_Wolstenholme")]});

A.push({id:"colin-greenwood",name:"Colin Greenwood",ko:"콜린 그린우드",alias:["radiohead","라디오헤드"],role:"베이스 · 라디오헤드",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"라디오헤드의 베이시스트로, 동생 조니 그린우드와 함께 밴드 결성 때부터 활동했습니다.",
eras:[E("Pablo Honey ~ The Bends","studio",1992,1995,"옥스퍼드 코트야드, 런던 애비 로드 등","1990년대 초 주력은 뮤직맨 스털링이었고, 초기부터 2003년경까지 갤리엔-크루거 800RB를 앰페그 8x10 캐비닛에 연결했습니다.",["musicman-sterling","gk-800rb","ampeg-svt-810e"]),
E("OK Computer — \"Exit Music (For a Film)\"","studio",1996,1997,"바스 세인트 캐서린스 코트","1995년경 LA 전당포에서 산 신에이 컴패니언 FY-2 퍼즈가 \"Exit Music\"에 쓰였습니다. 1996년 5월 스털링을 빈티지 화이트 프레시전과 바꿨으나, 이 곡에 쓴 베이스는 자료에 명시돼 있지 않습니다.",["fender-precision-bass","shin-ei-fy2"]),
E("Hail to the Thief Tour","live",2003,2004,"세계 투어","2002년부터 In Rainbows 투어 전까지 NS 디자인 CR4M 일렉트릭 업라이트를 \"Pyramid Song\", \"Sail to the Moon\" 라이브에 썼다고 합니다.",["ns-design-eu"])],
sources:[eb(["Colin Greenwood","colin-greenwood"]),wk("Colin Greenwood","Colin_Greenwood")]});

A.push({id:"jason-newsted",name:"Jason Newsted",ko:"제이슨 뉴스테드",alias:["newkid","metallica","메탈리카","flotsam and jetsam","플롯섬 앤 젯섬","voivod","보이보드"],role:"베이스 · 메탈리카, 플롯섬 앤 젯섬",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"클리프 버튼 사망 이후 1986년부터 2001년까지 메탈리카의 베이시스트였습니다.",
eras:[E("Damaged Justice Tour (Live Shit: Binge & Purge, 시애틀)","live",1989,1989,"시애틀 콜로세움(1989.8)","\"Blackened\" 연주 때 와우 페달 옆에 테크21 샌즈앰프 클래식이 보입니다. 공연 장비 사진엔 앰페그 SVT 여러 대가 확인됩니다.",["tech21-sansamp-classic","ampeg-svt"]),
E("Metallica (The Black Album)","studio",1990,1991,"LA 원 온 원 스튜디오","스펙터 NS-2를 썼다고 이퀴프보드가 전합니다. 이 앨범과 Load·Reload 녹음에 쓴 베이스 헤드는 2006년 그가 떨어지는 걸 잡다 다친 바로 그 앰프입니다(모델 미상).",["spector-ns2"]),
E("Wherever We May Roam Tour (샌디에이고)","live",1992,1992,"샌디에이고 스포츠 아레나(1992.1)","Live Shit의 샌디에이고 공연에서 알렘빅 스포일러가 두드러지게 보입니다. 1989년부터 1996~97년 새도스키로 바꿀 때까지 써졌습니다.",["alembic-spoiler","ampeg-svt"])],
sources:[eb(["Jason Newsted","jason-newsted"]),wk("Jason Newsted","Jason_Newsted")]});

A.push({id:"paul-simonon",name:"Paul Simonon",ko:"폴 시머넌",alias:["the clash","클래시","더 클래시","the good, the bad & the queen","gorillaz","고릴라즈"],role:"베이스 · 더 클래시",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"더 클래시의 베이시스트로, London Calling 앨범 표지의 베이스를 부수는 사진의 주인공입니다.",
eras:[E("London Calling","studio",1979,1979,"런던 웨섹스 스튜디오","클래시 시절 주로 펜더 프레시전을 앰페그 SVT에 연결해 썼습니다. 같은 해 말 \"London Calling\" 뮤직비디오에선 에피폰 리볼리를 들고 나옵니다.",["fender-precision-bass","ampeg-svt"],["epiphone-rivoli-bass"]),
E("The Clash Take the Fifth Tour (팔라디움)","live",1979,1979,"뉴욕 팔라디움(1979.9.21)","'Pressure'라고 새긴 흰색 프레시전을 무대에서 부쉈고, 이 사진이 London Calling 표지가 됐습니다. 이 베이스는 런던 박물관에 전시돼 있으며 이후엔 CBS 인수 이전 프레시전을 썼습니다.",["fender-precision-bass","ampeg-svt"])],
sources:[wk("Paul Simonon","Paul_Simonon"),eb(["Paul Simonon","paul-simonon"])]});

A.push({id:"tal-wilkenfeld",name:"Tal Wilkenfeld",ko:"탈 윌켄펠드",alias:["tal","jeff beck","제프 벡"],role:"베이스 · 제프 벡 밴드, 솔로",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"호주 출신으로 2007~2008년 제프 벡 밴드에서 연주해 이름을 알렸고 이후 싱어송라이터로도 활동하는 베이시스트입니다.",
eras:[E("Live at Ronnie Scott's (Jeff Beck)","live",2007,2007,"런던 로니 스콧츠 재즈 클럽(2007.11)","2004년부터 새도스키 베이스를 후원받아 썼습니다. 이 공연에 쓴 정확한 모델과 앰프는 자료에 명시돼 있지 않습니다.",["sadowsky-bass"]),
E("Umbria Jazz 2010","live",2010,2010,"이탈리아 페루자","이 공연 페달보드에 뮤트론 III, 말렉코 베이스마스터, 이벤타이드 타임팩터, 보스 RC-50이 있었습니다. 앰프·캐비닛은 EBS를 후원받습니다.",["sadowsky-bass","mutron-iii","malekko-bassmaster","eventide-timefactor","boss-rc50"]),
E("Love Remains","studio",2018,2019,"로스앤젤레스","\"Haunted Love\"는 3프렛 카포를 끼운 새도스키 NYC 5 PJ로, \"One Thing After Another\"는 에피폰 제니스 어쿠스틱 베이스로 녹음했습니다.",["sadowsky-nyc-5-pj"],["epiphone-zenith-bass"])],
sources:[wk("Tal Wilkenfeld","Tal_Wilkenfeld"),eb(["Tal Wilkenfeld","tal-wilkenfeld"])]});

A.push({id:"mononeon",name:"MonoNeon",ko:"모노네온",alias:["dywane thomas jr.","드웨인 토머스 주니어","ghost-note","고스트노트","prince","프린스"],role:"베이스 · 고스트노트, 솔로",part:"bass",country:"intl",rank:"supplement (not in RS50)",
blurb:"멤피스 출신으로 오른손잡이용 베이스를 뒤집어 왼손으로 연주하며, 2015~2016년 프린스와 함께 활동했습니다.",
eras:[E("Ghost-Note 라이브","live",2018,2024,"미국·유럽 투어","고스트노트 공연에서 레이클랜드 스카이라인 55-01을 최소 두 대 썼습니다. 헤드스톡에 양말을 씌우고 형광 테이프를 붙인 외관이 특징입니다.",["lakland-skyline-5501"]),
E("TC Electronic \"Gear Run\" 리그","live",2019,2021,"TC 일렉트로닉 영상","TC 일렉트로닉 RH750 헤드와 RS410 캐비닛, TC 헬릭스 페이저, 어스퀘이커 스페이셜 딜리버리를 소개했습니다.",["fender-mononeon-jazz-v","eqd-spatial-delivery","tc-helix-phaser","tc-rh750","tc-rs410"]),
E("Supermane","studio",2021,2021,"미국","캘로힐 기타스 팀 클루넌이 만든 쿼터톤(미분음) 베이스를 2021년 사진에서 들고 있습니다. 앨범 개별 곡 장비는 자료에 없습니다.",["callowhill-microtonal-bass"],["digitech-whammy","moog-mf102"])],
sources:[wk("MonoNeon","MonoNeon"),eb(["MonoNeon","mononeon"])]});

const G={
"upright-double-bass":["Upright double bass","bass","#7a4a22","제조사 미상 · 업라이트","콘트라베이스와 같은 어쿠스틱 업라이트 베이스입니다. 빌 블랙의 것은 모델이 문서화돼 있지 않습니다."],
"fender-telecaster-bass":["Fender Telecaster Bass","bass","#e8dcc0","Fender · 1968년 출시","1951년 초기 프레시전 디자인을 되살린 슬랩 바디 베이스입니다."],
"lakland-bob-glaub-4464":["Lakland Bob Glaub 44-64","bass","#3a1a12","Lakland · 미국","밥 글라우브의 프레시전을 본뜬 레이클랜드 시그니처 베이스입니다."],
"aguilar-tone-hammer-700":["Aguilar Tone Hammer 700","amp","#1a1a1a","Aguilar · 미국","700W 출력의 경량 솔리드 스테이트 베이스 헤드입니다."],
"aguilar-db410":["Aguilar DB 410","cab","#1a1a1a","Aguilar · 미국","10인치 스피커 4개를 넣은 베이스 캐비닛입니다."],
"ebs-octabass":["EBS OctaBass","pedal","#d8d8d8","EBS · 스웨덴","한 옥타브 아래 음을 더하는 베이스용 옥타버 페달입니다."],
"ebs-unichorus":["EBS UniChorus","pedal","#4a6fb0","EBS · 스웨덴","코러스·플랜저·피치 모듈레이션을 내는 베이스용 페달입니다."],
"peavey-bass-mark-iii":["Peavey Bass Mark III","amp","#2a2a2a","Peavey · 1970~80년대","피비의 솔리드 스테이트 베이스 헤드입니다."],
"acoustic-406":["Acoustic Control Corporation 406","cab","#1a1a1a","Acoustic · 1970년대","15인치 스피커 2개를 넣은 베이스 캐비닛입니다."],
"crown-power-amp":["Crown power amplifier","rack","#2a2a2a","Crown · 모델 미상","프리앰프 뒤에 연결하는 크라운의 랙형 파워앰프입니다. 정확한 모델은 자료에 없습니다."],
"hondo-rickenbacker-copy":["Hondo II Rickenbacker 4001 copy","bass","#7a1a1a","Hondo · 1970년대","리켄배커 4001을 본뜬 저가형 카피 베이스입니다."],
"marshall-lead-100":["Marshall Lead 100 (bass wired)","amp","#1a1a1a","Marshall · 1970년대","피터 훅이 베이스용으로 배선해 썼다는 마샬 100W 헤드입니다."],
"shergold-marathon-6":["Shergold Marathon 6-string bass","bass","#a01a1a","Shergold · 영국 1970년대","영국 셔골드가 만든 6현 베이스로, 기타보다 한 옥타브 낮게 조율합니다."],
"ehx-clone-theory":["Electro-Harmonix Clone Theory","pedal","#c0c0c0","Electro-Harmonix · 1970년대 말","코러스와 비브라토를 내는 아날로그 페달입니다."],
"alembic-f2b":["Alembic F-2B","rack","#3a2a1a","Alembic · 미국","펜더 듀얼 쇼맨 프리앰프 회로를 바탕으로 한 진공관 스테레오 프리앰프입니다."],
"amcron-dc300a":["Amcron DC300A","rack","#2a2a2a","Crown(Amcron) · 1970년대","스튜디오와 PA에서 널리 쓰인 솔리드 스테이트 파워앰프입니다."],
"yamaha-bb1200s":["Yamaha BB1200S","bass","#1a1a1a","Yamaha · 1980년대","넥 스루 구조의 야마하 BB 시리즈 상위 모델 베이스입니다."],
"hiwatt-200w":["Hiwatt 200W bass head","amp","#1a1a1a","Hiwatt · 영국","하이와트의 200W 진공관 헤드입니다. 정확한 모델명은 자료에 없습니다."],
"sklar-frankenstein":["Leland Sklar 'Frankenstein' bass","bass","#2a2a2a","John Carruthers 조립 · 1973년","1962년 프레시전 넥과 샤벨 P베이스 바디, EMG 픽업을 조합한 스클라의 주력 베이스입니다."],
"dingwall-sklar":["Dingwall Lee Sklar Signature 5","bass","#6a4a2a","Dingwall · 캐나다","팬드 프렛을 적용한 딩월의 스클라 시그니처 5현 베이스입니다."],
"ea-iamp":["Euphonic Audio iAMP","amp","#2a2a2a","Euphonic Audio · 미국","클래식·프로 등으로 나뉘는 유포닉 오디오의 베이스 헤드입니다."],
"ea-nl410":["Euphonic Audio NL-410","cab","#2a2a2a","Euphonic Audio · 미국","10인치 스피커 4개를 넣은 경량 베이스 캐비닛입니다."],
"aria-pro-ii-cardinal":["Aria Pro II Cardinal","bass","#8a1a1a","Aria · 일본 1980년대","아리아 프로 II의 카디널 시리즈 베이스입니다."],
"fender-62-precision-reissue":["Fender '62 Precision Bass reissue","bass","#e8705a","Fender · 1980년대 리이슈","1962년형 프레시전을 재현한 리이슈 모델입니다."],
"steinberger-xm2":["Steinberger XM-2","bass","#1a1a1a","Steinberger · 1980년대 말","헤드가 없는 헤드리스 디자인의 베이스입니다."],
"orange-ad200b":["Orange AD200B","amp","#e07020","Orange · 영국","200W 진공관 베이스 헤드입니다."],
"fender-precision-special":["Fender Precision Special","bass","#2a2a2a","Fender · 1980년대 초","액티브 2밴드 EQ를 단 프레시전 변형 모델입니다."],
"fender-precision-elite":["Fender Precision Bass Elite","bass","#a01020","Fender · 1983~85년","액티브 회로를 넣은 1980년대 엘리트 시리즈 프레시전입니다."],
"ibanez-musician-bass":["Ibanez Musician bass","bass","#5a3a22","Ibanez · 일본 1970년대 말","넥 스루 구조의 아이바네즈 뮤지션 시리즈 베이스입니다."],
"moog-taurus":["Moog Taurus bass pedals","synth","#3a2a1a","Moog · 1976년 출시","발로 연주하는 베이스 신시사이저 페달입니다."],
"gibson-les-paul-triumph-bass":["Gibson Les Paul Triumph Bass","bass","#c89a5a","Gibson · 1970년대","로우 임피던스 픽업을 단 레스폴 형태의 베이스입니다."],
"dbx-160a":["dbx 160A","rack","#2a2a2a","dbx · 미국","스튜디오와 무대에서 흔히 쓰는 랙형 VCA 컴프레서입니다."],
"yamaha-bbne2":["Yamaha BBNE2","bass","#1a1a1a","Yamaha · 2001년","네이선 이스트의 야마하 시그니처 5현 베이스입니다."],
"tc-blacksmith":["TC Electronic Blacksmith","amp","#1a1a1a","TC Electronic · 덴마크","1600W급 솔리드 스테이트 베이스 헤드입니다."],
"yamaha-slb200":["Yamaha SLB200 Silent Bass","bass","#6a3a1a","Yamaha · 일본","몸통을 골격만 남긴 일렉트릭 업라이트 베이스입니다."],
"laney-digbeth-db500h":["Laney Digbeth DB500H","amp","#1a1a1a","Laney · 영국","500W 솔리드 스테이트 베이스 헤드입니다."],
"generic-wah-pedal":["Wah-wah pedal (model unknown)","pedal","#2a2a2a","모델 미상","발로 필터를 여닫는 와우 페달입니다. 정확한 모델은 기록이 없습니다."],
"carl-thompson-6":["Carl Thompson 6-string bass","bass","#7a5a3a","Carl Thompson · 1975년","앤서니 잭슨을 위해 만든 첫 6현 콘트라베이스 기타입니다."],
"goya-panther-ii":["Goya Panther II","bass","#3a2a1a","Goya · 1960년대 말","라보리엘이 1971년 구입해 LA 초기 세션에 쓴 베이스입니다."],
"yamaha-fretless-acoustic-bass":["Yamaha fretless acoustic bass","acoustic","#c89a5a","Yamaha · 모델 미상","프렛이 없는 야마하 어쿠스틱 베이스 기타입니다."],
"ament-custom-fretless":["Jeff Ament custom fretless (Warmoth/ESP parts)","bass","#1a1a1a","Mike Lull 조립","워목·ESP 부품으로 조립한 어먼트의 프렛리스 베이스입니다."],
"hamer-12-string-bass":["Hamer 12-string bass","bass","#3a1a1a","Hamer · 미국","줄마다 옥타브 줄을 더한 12현 베이스입니다."],
"washburn-ab-acoustic-bass":["Washburn AB acoustic bass","acoustic","#c8a070","Washburn · 1990년대","워시번의 어쿠스틱 일렉트릭 베이스 시리즈입니다."],
"peavey-patriot-bass":["Peavey Patriot Bass","bass","#1a1a1a","Peavey · 1980년대","싱글 픽업의 보급형 피비 베이스입니다."],
"fender-precision-bass-plus":["Fender Precision Bass Plus","bass","#2a2a2a","Fender · 1990년대 초","P/J 구성의 액티브 프레시전입니다."],
"gibson-grabber-g3":["Gibson G3 (Grabber G3)","bass","#c89a5a","Gibson · 1970년대 중반","싱글 코일 세 개를 단 깁슨 베이스입니다."],
"eclair-evil-twin":["Eclair Engineering Evil Twin","other","#5a5a5a","Eclair · 미국","진공관 다이렉트 박스입니다."],
"fender-dirnt-precision":["Fender Mike Dirnt Precision Bass","bass","#1a1a1a","Fender · 2004년경","1951년 프레시전 디자인에 후대 사양을 섞은 시그니처 모델입니다."],
"pedulla-rapture":["Pedulla Rapture","bass","#3a1a4a","Pedulla · 미국","볼트온 넥의 페둘라 베이스입니다."],
"crowther-prunes-custard":["Crowther Audio Prunes & Custard","pedal","#d0c060","Crowther Audio · 뉴질랜드","하모닉 생성 성격이 강한 오버드라이브 페달입니다."],
"ehx-black-russian-big-muff":["Electro-Harmonix Black Russian Big Muff","pedal","#1a1a1a","Electro-Harmonix · 러시아(소브텍) 제작","러시아에서 만든 빅 머프 퍼즈입니다."],
"noah-bass":["Noah Guitars Classic Bass","bass","#b0b0b0","Noah · 영국","알루미늄 넥을 단 베이스입니다."],
"ehx-micro-qtron":["Electro-Harmonix Micro Q-Tron","pedal","#c0c0c0","Electro-Harmonix","소형 엔벨로프 필터입니다."],
"marshall-dbs-7400":["Marshall DBS 7400","amp","#1a1a1a","Marshall · 1990년대","마샬의 진공관 프리앰프 베이스 헤드입니다."],
"human-gear-animato":["Human Gear Animato","pedal","#7a2a2a","Human Gear · 일본","디스토션 페달입니다."],
"musicman-sterling":["Music Man Sterling","bass","#1a1a1a","Ernie Ball Music Man · 1993년 출시","스팅레이보다 좁은 넥의 액티브 베이스입니다."],
"shin-ei-fy2":["Shin-ei Companion FY-2","pedal","#c0c0c0","Shin-ei · 일본 1960~70년대","2트랜지스터 빈티지 퍼즈입니다."],
"tech21-sansamp-classic":["Tech 21 SansAmp Classic","pedal","#c0b080","Tech 21 · 1989년","진공관 앰프 소리를 흉내 내는 아날로그 페달입니다."],
"spector-ns2":["Spector NS-2","bass","#2a1a1a","Spector · 미국","곡면 바디와 넥 스루 구조의 베이스입니다."],
"alembic-spoiler":["Alembic Spoiler","bass","#5a3a1a","Alembic · 미국","알렘빅의 보급형 넥 스루 베이스입니다."],
"epiphone-rivoli-bass":["Epiphone Rivoli bass","bass","#7a2a12","Epiphone · 1960년대","EB-2와 같은 계열의 할로우바디 쇼트 스케일 베이스입니다."],
"sadowsky-bass":["Sadowsky bass (model unknown)","bass","#3a2a1a","Sadowsky · 미국","뉴욕 새도스키의 재즈 베이스형 베이스입니다. 정확한 모델은 자료에 없습니다."],
"eventide-timefactor":["Eventide TimeFactor","pedal","#2a2a2a","Eventide · 2007년","여러 딜레이 알고리즘을 담은 듀얼 딜레이 페달입니다."],
"boss-rc50":["Boss RC-50 Loop Station","pedal","#1a1a1a","Boss · 2005년","트랙 세 개를 다루는 플로어형 루퍼입니다."],
"sadowsky-nyc-5-pj":["Sadowsky NYC 5 PJ","bass","#3a2a1a","Sadowsky · 미국","P/J 픽업의 5현 베이스입니다."],
"epiphone-zenith-bass":["Epiphone Zenith acoustic bass","acoustic","#c89a5a","Epiphone · 빈티지","아치톱 어쿠스틱 베이스입니다."],
"lakland-skyline-5501":["Lakland Skyline 55-01","bass","#e8dcc0","Lakland · 미국","5현 레이클랜드 베이스입니다."],
"fender-mononeon-jazz-v":["Fender MonoNeon Jazz Bass V","bass","#d8f020","Fender","형광 노란색 시그니처 5현입니다."],
"eqd-spatial-delivery":["EarthQuaker Devices Spatial Delivery","pedal","#b0d0a0","EarthQuaker Devices · 미국","엔벨로프 필터입니다."],
"tc-helix-phaser":["TC Electronic Helix Phaser","pedal","#4a3a7a","TC Electronic","페이저 페달입니다."],
"tc-rh750":["TC Electronic RH750","amp","#1a1a1a","TC Electronic · 덴마크","750W 베이스 헤드입니다."],
"tc-rs410":["TC Electronic RS410","cab","#1a1a1a","TC Electronic","10인치 4개 캐비닛입니다."],
"callowhill-microtonal-bass":["CallowHill microtonal bass","bass","#e0a020","CallowHill Guitars · 미국","쿼터톤 연주용 미분음 프렛 베이스입니다."],
"moog-mf102":["Moog Moogerfooger MF-102","pedal","#3a2a1a","Moog","링 모듈레이터입니다."]
};
const gear={};for(const[k,v]of Object.entries(G))gear[k]={name:v[0],cat:v[1],color:v[2],maker:v[3],desc:v[4]};
require('fs').writeFileSync('/home/user/rig-archive/data/batch-b2.json',JSON.stringify({artists:A,gear},null,1));
// validate
const rg=require('/home/user/rig-archive/data/rigs.json').gear;const pre=['fuzzface','voxwah','univibe','marshall','m412','hiwatt','bigmuff','ts808','echoplex','ds1','ds2','smallclone','twin','bassman','crybaby'];
const b=JSON.parse(require('fs').readFileSync('/home/user/rig-archive/data/batch-b2.json','utf8'));const ids=new Set();
for(const a of b.artists){if(ids.has(a.id))console.log('dup',a.id);ids.add(a.id);for(const e of a.eras)for(const g of [...e.chain.flat(),...e.other])if(!b.gear[g]&&!rg[g]&&!pre.includes(g))console.log('MISSING',a.id,g);}
const used=new Set(b.artists.flatMap(a=>a.eras.flatMap(e=>[...e.chain.flat(),...e.other])));for(const k in b.gear){if(!used.has(k))console.log('unused',k);if(rg[k])console.log('already',k)}
console.log(b.artists.length,Object.keys(b.gear).length);
