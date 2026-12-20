const E=(title,kind,from,to,where,note,chain,other=[])=>({title,kind,from,to,where,note,chain,other});
const S=(title,url)=>({title,url});
const EB=n=>S(`${n}'s Gear - Equipboard`,`https://equipboard.com/pros/${n.toLowerCase().replace(/[ .]+/g,'-').replace(/-+/g,'-')}`);
const A=[];
A.push({id:"kelly-johnson",name:"Kelly Johnson",ko:"켈리 존슨",alias:["kelly johnson","girlschool","걸스쿨","켈리 존슨"],role:"기타 · 걸스쿨",part:"guitar",country:"intl",rank:"RS250 #111",
blurb:"영국 여성 헤비메탈 밴드 걸스쿨의 리드 기타리스트이자 보컬로, 밴드의 첫 네 장 앨범에서 리드 기타를 맡았다.",
eras:[E("Demolition / Hit and Run / Screaming Blue Murder / Play Dirty","studio",1980,1983,"걸스쿨 첫 재적기 (영국)","DiMarzio 픽업과 금도금 헤드머신으로 개조한 1980년형 레스폴 골드톱과 아이바네즈 디스트로이어 II를 마샬 50W·100W 헤드에 물렸고, 이 시기에는 페달이나 이펙트를 쓰지 않았다고 전해진다.",[["gibson-les-paul-goldtop","ibanez-destroyer-ii"],["marshall-50w","marshall"],"m412"]),
E("로스앤젤레스 거주기 ~ 1990년대","live",1984,1999,"미국 LA 체류 이후, 1990년대","LA 거주 시절부터 1990년대까지 호랑이 줄무늬 아리아 RS를 썼고, 1990년대에는 깁슨 SG도 사용했다. 이 시기 앰프 기록은 확인되지 않는다.",[["aria-rs","gibson-sg-standard"]])],
sources:[S("Kelly Johnson (guitarist) - Wikipedia","https://en.wikipedia.org/wiki/Kelly_Johnson_(guitarist)")]});

A.push({id:"rowland-s-howard",name:"Rowland S. Howard",ko:"롤랜드 S. 하워드",alias:["rowland howard","the birthday party","버스데이 파티","boys next door","these immortal souls","롤랜드 하워드"],role:"기타 · 더 버스데이 파티, 디즈 이모털 솔즈, 솔로",part:"guitar",country:"intl",rank:"RS250 #112",
blurb:"닉 케이브와 함께한 호주 밴드 더 보이즈 넥스트 도어·더 버스데이 파티에서 피드백 섞인 불협 기타로 이름을 알린 기타리스트다.",
eras:[E("The Boys Next Door ~ The Birthday Party","studio",1978,1983,"호주 멜버른·영국 런던","동생 해리 하워드에 따르면 초기엔 아이바네즈 파이어버드 카피(No. 2348)를 쓰다가 1978년 무렵 산 펜더 재규어로 거의 전적으로 바꿨다. 호주 공연예술 컬렉션에 1979년형 135W 트윈 리버브가 그의 앰프로 남아 있다.",[["fender-jaguar","ibanez-2348"],"twin"]),
E("Teenage Snuff Film / Pop Crimes","studio",1999,2009,"솔로 앨범 시기","프리미어 기타 기사에 고장 난 MXR 블루 박스와 MXR 디스토션+, '65 트윈 리버브가 그의 장비로 언급되지만 어느 앨범에 썼는지는 밝혀져 있지 않다. 재규어에는 2002~2005년 사이 장미 스티커가 붙었다.",["fender-jaguar","mxr-blue-box","mxr-distortion-plus","twin"])],
sources:[S("Rowland S. Howard - Wikipedia","https://en.wikipedia.org/wiki/Rowland_S._Howard"),EB("Rowland S Howard")]});

A.push({id:"allen-collins",name:"Allen Collins",ko:"앨런 콜린스",alias:["allen collins","lynyrd skynyrd","레너드 스키너드","rossington collins band","앨런 콜린스"],role:"기타 · 레너드 스키너드, 로싱턴 콜린스 밴드",part:"guitar",country:"intl",rank:"RS250 #113",
blurb:"레너드 스키너드의 창립 기타리스트로, 'Free Bird' 후반부 솔로를 연주했다.",
eras:[E("(Pronounced 'Lĕh-'nérd 'Skin-'nérd) / Second Helping / Nuthin' Fancy","studio",1973,1975,"미국 애틀랜타·LA 등","로니 밴 잰트 시절 대부분 브리지에 크롬 커버 P-90을 단 깁슨 파이어버드를 주로 썼다. 미니 험버커 레스폴 골드톱은 1973년 도난당했다. 에퀴프보드의 장비 이력 문서는 1958년 익스플로러를 초기 앨범에 썼다고 하나 위키백과는 1976년부터로 적어 증언이 엇갈린다. 펠비 딜 이전엔 마샬 1959T 슈퍼 트레몰로를 썼다.",["gibson-firebird","marshall-1959t","m412"]),
E("Gimme Back My Bullets / One More from the Road / Street Survivors","live",1976,1977,"레너드 스키너드 투어","1976년부터 내추럴 코리나 1958년 익스플로러를 주로 들었고, 에드 킹 탈퇴 뒤에는 선버스트 스트랫도 썼다. 앰프는 JBL E-120을 넣고 마샬처럼 개조한 피비 메이스로 바꿨고, 1970년대 복스 와우를 썼다.",[["gibson-explorer-1958","fender-stratocaster"],"voxwah","peavey-mace","peavey-412m"]),
E("Anytime, Anyplace, Anywhere / This Is the Way","studio",1980,1981,"로싱턴 콜린스 밴드","1977년 말부터 가끔 쓰던 더블컷 레스폴 스페셜(P-90, 선버스트)을 로싱턴 콜린스 밴드에서도 썼다.",["gibson-les-paul-special-dc"])],
sources:[S("Allen Collins - Wikipedia","https://en.wikipedia.org/wiki/Allen_Collins"),EB("Allen Collins")]});

A.push({id:"gary-rossington",name:"Gary Rossington",ko:"게리 로싱턴",alias:["gary rossington","lynyrd skynyrd","레너드 스키너드","rossington collins band","bernice","게리 로싱턴"],role:"기타 · 레너드 스키너드",part:"guitar",country:"intl",rank:"RS250 #113",
blurb:"레너드 스키너드의 창립 멤버로 2023년 세상을 떠날 때까지 밴드에 남은 마지막 원년 멤버이며, 'Free Bird'의 슬라이드 기타를 연주했다.",
eras:[E("(Pronounced 'Lĕh-'nérd 'Skin-'nérd) / Second Helping","studio",1973,1974,"미국 애틀랜타·LA","어머니 이름을 붙인 1959년 레스폴 '버니스'가 주력이었고, 'Free Bird' 슬라이드는 1961년 SG 레스폴 스탠더드로 쳤다. 첫 세 앨범에는 마샬 1959T 슈퍼 트레몰로를 썼고 'Call Me the Breeze'에서는 유니복스 유니바이브를 썼다고 전해진다.",[["rossington-bernice","gibson-sg-standard-61"],"univibe","marshall-1959t","m412"],["coricidin-slide"]),
E("Nuthin' Fancy ~ Street Survivors 투어","live",1975,1977,"레너드 스키너드 투어","1974년 말 마샬을 하이와트 DR103으로 바꿨고, 이후 JBL E-120을 넣은 피비 메이스로 옮기면서 스크립트 로고 MXR 페이즈 90을 쓰기 시작했다.",["rossington-bernice","mxr-phase-90",["hiwatt","peavey-mace"]]),
E("Vicious Cycle","studio",2003,2003,"재결성 레너드 스키너드","이 앨범부터 맥슨 PT-999 페이즈 톤을 쓰기 시작했다.",["gibson-les-paul-standard","maxon-pt-999"])],
sources:[S("Gary Rossington - Wikipedia","https://en.wikipedia.org/wiki/Gary_Rossington"),EB("Gary Rossington")]});

A.push({id:"robert-quine",name:"Robert Quine",ko:"로버트 콰인",alias:["robert quine","richard hell and the voidoids","보이도이즈","lou reed","루 리드","로버트 콰인"],role:"기타 · 리처드 헬 앤 더 보이도이즈, 루 리드",part:"guitar",country:"intl",rank:"RS250 #114",
blurb:"리처드 헬 앤 더 보이도이즈와 루 리드의 The Blue Mask 등에서 날카롭고 불규칙한 리드로 뉴욕 펑크 기타에 영향을 준 기타리스트다.",
eras:[E("Blank Generation","studio",1977,1977,"리처드 헬 앤 더 보이도이즈, 뉴욕","스트랫을 썼고, 솔로에는 피그노즈 7-100과 펜더 챔프를 썼으며 앰프 앞에 MXR 다이나 콤프를 걸 때도 있었다.",["fender-stratocaster","mxr-dyna-comp",["pignose-7-100","fender-champ"]]),
E("The Blue Mask / Legendary Hearts","studio",1982,1983,"루 리드 밴드, 뉴욕","1970년대 말형 피비 밴딧 112(EV 스피커 교체)가 루 리드 앨범 세 장에 쓴 유일한 앰프였다고 본인 Q&A에 적혀 있으나 어떤 세 장인지는 특정되지 않는다. 로버트 고든과 일하며 알게 된 일렉트로 하모닉스 디럭스 메모리 맨을 약 21년간 썼다.",["fender-stratocaster","ehx-deluxe-memory-man","peavey-bandit-112"]),
E("Matthew Sweet - Girlfriend","studio",1991,1991,"매슈 스위트 앨범 세션","스트랫과 펜더 앰프에 테크21 샌즈앰프 클래식을 썼다. 1996년부터는 시모어 던컨 앤티쿼티 픽업을 단 텔레캐스터로 바꿨다.",["fender-stratocaster","tech21-sansamp-classic","fender-deluxe-reverb"])],
sources:[S("Robert Quine - Wikipedia","https://en.wikipedia.org/wiki/Robert_Quine"),EB("Robert Quine")]});
// fix: Girlfriend amp unspecified -> remove deluxe
A[A.length-1].eras[2].chain=["fender-stratocaster","tech21-sansamp-classic"];
A[A.length-1].eras[2].note="스트랫과 펜더 앰프(기종 미상)에 테크21 샌즈앰프 클래식을 썼다. 1996년부터는 시모어 던컨 앤티쿼티 픽업을 단 텔레캐스터로 바꿨다.";

A.push({id:"nels-cline",name:"Nels Cline",ko:"넬스 클라인",alias:["nels cline","wilco","윌코","geraldine fibbers","넬스 클라인"],role:"기타 · 윌코, 솔로",part:"guitar",country:"intl",rank:"RS250 #115",
blurb:"2004년부터 윌코의 기타리스트로 활동하며 재즈·노이즈·록을 넘나드는 즉흥 연주로 알려졌다.",
eras:[E("The Geraldine Fibbers - Butch","studio",1997,1997,"제럴딘 피버스","1995년 여름 마이크 와트에게서 산 1959년 재즈마스터가 이후 그의 주력이 됐다.",["fender-jazzmaster"]),
E("Wilco - Sky Blue Sky 및 투어","live",2007,2012,"윌코 투어·로프트","1959년 재즈마스터에 클론 센토어, Z.벡스 퍼즈 팩토리, 제프 트위디에게 받은 풀톤 '69를 쓰고, 마샬 JTM45 앞에 크라우더 핫 케이크를 붙였다. 코르그 KP2 카오스 패드로 에코플렉스·스페이스 에코식 효과를 냈다. 각 장비의 정확한 사용 연도는 자료마다 다르다.",["fender-jazzmaster","fulltone-69","zvex-fuzz-factory","crowther-hot-cake","klon-centaur","boss-dd-3","korg-kaoss-pad-kp2","marshall-jtm45"])],
sources:[S("Nels Cline - Wikipedia","https://en.wikipedia.org/wiki/Nels_Cline"),EB("Nels Cline")]});

A.push({id:"albert-collins",name:"Albert Collins",ko:"앨버트 콜린스",alias:["albert collins","the iceman","master of the telecaster","아이스맨","앨버트 콜린스"],role:"기타 · 솔로 (텍사스 블루스)",part:"guitar",country:"intl",rank:"RS250 #117",
blurb:"'텔레캐스터의 달인'으로 불린 텍사스 블루스 기타리스트로, 오픈 F 마이너 튜닝과 카포를 쓴 차가운 톤으로 유명하다.",
eras:[E("초기 싱글 ('Frosty' 등)","studio",1958,1965,"미국 휴스턴","클래런스 '게이트마우스' 브라운을 보고 산 1952년 에스콰이어에 휴스턴 파커 뮤직에서 텔레캐스터 넥 픽업을 추가해 썼다. 오픈 F 마이너(FCFA♭CF) 튜닝에 5~7프렛 카포를 썼다.",["fender-esquire"]),
E("Ice Pickin' ~ Cold Snap (앨리게이터 레코드 시기)","live",1978,1986,"앨리게이터 레코드 앨범·투어","노브 넥 메이플 캡 1966년 커스텀 텔레캐스터에 깁슨 PAF 험버커를 넥에 단 기타가 주력이었고, 앰프는 펜더 쿼드 리버브로 알려져 있다. 아주 긴 케이블로 관객 사이를 걸으며 연주했다. 앰프와 시기 연결은 팬·기어 사이트 기록에 기댄다.",["collins-1966-telecaster","fender-quad-reverb"])],
sources:[S("Albert Collins - Wikipedia","https://en.wikipedia.org/wiki/Albert_Collins"),EB("Albert Collins")]});

A.push({id:"adrian-belew",name:"Adrian Belew",ko:"에이드리언 벨류",alias:["adrian belew","king crimson","킹 크림슨","talking heads","토킹 헤즈","frank zappa","프랭크 자파","david bowie","데이비드 보위","에이드리언 벨루"],role:"기타 · 킹 크림슨, 프랭크 자파, 데이비드 보위, 토킹 헤즈, 솔로",part:"guitar",country:"intl",rank:"RS250 #118",
blurb:"이펙터로 코끼리·갈매기 소리 같은 효과음을 만들어 내는 기타리스트로, 자파·보위·토킹 헤즈와 일했고 1981년부터 킹 크림슨 멤버로 활동했다.",
eras:[E("Frank Zappa - Sheik Yerbouti / David Bowie - Lodger","live",1977,1979,"자파·보위 투어 및 녹음","1977년부터 롤랜드 JC-120을 주 앰프로 썼고, 1978~79년 투어에 MXR 다이나 콤프, ADA 플랜저, MXR 10밴드 EQ, 롤랜드 DC-30 아날로그 딜레이를 썼다(Guitar Player).",["fender-stratocaster","mxr-dyna-comp","ada-flanger","mxr-10-band-eq","roland-dc-30","roland-jc-120"]),
E("Talking Heads - Remain in Light / King Crimson - Discipline","studio",1980,1982,"토킹 헤즈·킹 크림슨","JC-120을 계속 쓰며 일렉트로 하모닉스 빅 머프로 보위·킹 크림슨 시기 리드를 냈다. 1982년 프레쥐스 공연에선 롤랜드 G-303 신스 기타를 썼다.",[["fender-stratocaster","roland-g-303"],"bigmuff","roland-jc-120"]),
E("David Bowie - Sound+Vision Tour","live",1990,1990,"보위 월드 투어 음악감독","레이스 센서 픽업 커스텀숍 스트랫 3대를 무대 아래 펜더 트윈 2대에 물리고 롤랜드 GR-50 신스를 썼다(Guitar Player 1990년 4월).",["fender-stratocaster","roland-gr-50",["twin","twin"]]),
E("Power Trio / 2019 투어","live",2014,2019,"솔로 파워 트리오","패커 플라이 시그니처에 키리 컴프를 거쳐 프랙탈 Axe-Fx II와 켐퍼 프로파일러를 쓰고, 롤랜드 VG-99·이븐타이드 H8000도 썼다(2019 투어 엔지니어 설명, Guitar Player 2014).",["parker-fly-belew","keeley-compressor",["fractal-axe-fx-ii","kemper-profiler"]],["roland-vg-99","eventide-h8000"])],
sources:[S("Adrian Belew - Wikipedia","https://en.wikipedia.org/wiki/Adrian_Belew"),EB("Adrian Belew")]});

A.push({id:"donita-sparks",name:"Donita Sparks",ko:"도니타 스파크스",alias:["donita sparks","l7","엘세븐","도니타 스팍스"],role:"기타·보컬 · L7",part:"guitar",country:"intl",rank:"RS250 #119",
blurb:"LA 그런지·펑크 밴드 L7의 보컬 겸 기타리스트로 'Pretend We're Dead'를 썼다.",
eras:[E("L7 - Bricks Are Heavy / Hungry for Stink 시기","live",1992,1994,"L7 투어 (연도는 추정)","기타 긱 리그 다이어그램에 플라잉 V, 보스 FZ-3·HM-3·GE-7 두 대, 1965년경 블랙패널 베이스맨 헤드와 하이와트 4x12가 기록돼 있으나 정확한 시점은 나와 있지 않다. 1993년 기사에는 마에스트로 퍼즈가 언급된다.",[["gibson-flying-v","epiphone-flying-v"],"maestro-fuzz-tone","boss-fz-3","boss-hm-3","boss-ge-7","bassman","hiwatt-412"])],
sources:[EB("Donita Sparks")]});

A.push({id:"warren-haynes",name:"Warren Haynes",ko:"워런 헤인스",alias:["warren haynes","gov't mule","거브먼트 뮬","allman brothers band","올맨 브라더스 밴드","워렌 헤인즈"],role:"기타 · 거브먼트 뮬, 올맨 브라더스 밴드",part:"guitar",country:"intl",rank:"RS250 #120",
blurb:"1989년부터 올맨 브라더스 밴드에서 기타를 쳤고 1994년 거브먼트 뮬을 결성한 블루스 록 기타리스트다.",
eras:[E("The Allman Brothers Band","live",1989,2014,"올맨 브라더스 밴드 투어","레스폴(시그니처 'Chester' 포함)과 그레그 올맨이 준 1960년대 ES-355를 썼고, 소르다노 SLO-100은 올맨 시기부터 썼다. 1993~94년경 세자르 디아스가 만든 CD-100이 이후 모든 리그에 들어갔다.",[["gibson-les-paul-standard","gibson-es-355"],["soldano-slo-100","diaz-cd-100"],"m412"]),
E("Gov't Mule 라이브 (Rig Rundown)","live",2019,2019,"거브먼트 뮬 투어 (프리미어 기타 Rig Rundown, 연도는 2019년 전후로 추정)","파이어버드를 디아스 텍사스 레인저로 부스트하고, 클론 센토어, 크라이베이비, CAE 슈퍼 트레몰로, 보스 OC-2, 로토스피어(레슬리 시뮬), 엠마 디스컴보뷸레이터를 거쳐 소르다노·디아스·PRS 'Super Dallas' 헤드와 V30 4x12로 간다. 1961년 도트넥 ES-335가 주 녹음 기타다.",[["gibson-firebird","gibson-les-paul-standard"],"diaz-texas-ranger","klon-centaur","crybaby","emma-discombobulator","cae-super-tremolo","boss-oc-2","hk-rotosphere",["soldano-slo-100","diaz-cd-100","prs-super-dallas"],"m412"],["gibson-es-335"])],
sources:[EB("Warren Haynes"),S("Warren Haynes - Wikipedia","https://en.wikipedia.org/wiki/Warren_Haynes")]});

A.push({id:"dick-dale",name:"Dick Dale",ko:"딕 데일",alias:["dick dale","king of the surf guitar","del-tones","misirlou","딕 데일","서프 기타"],role:"기타 · 딕 데일 앤 히즈 델톤즈",part:"guitar",country:"intl",rank:"RS250 #121",
blurb:"'서프 기타의 왕'으로 불리며 'Misirlou'의 빠른 트레몰로 피킹과 리버브로 서프 록 사운드를 만든 기타리스트다.",
eras:[E("Rendezvous Ballroom / Surfers' Choice","live",1961,1963,"캘리포니아 발보아 랑데부 볼룸","스트랫을 왼손 방향으로 줄을 바꾸지 않고 뒤집어 쳤다. 앰프를 여러 번 날려 먹자 레오 펜더와 프레디 타바레스가 JBL에 의뢰한 15인치 D130F를 넣은 싱글 쇼맨이 나왔다. 휴대용 리버브를 처음 쓴 사람 중 하나로 꼽히나 이 시기 기종은 확인되지 않는다.",["fender-stratocaster","fender-showman"]),
E("Tribal Thunder 이후 라이브","live",1993,2019,"재기 이후 트리오 투어","1950년대 스트랫을 펜더 '63 리버브 리이슈를 거쳐 실버페이스 듀얼 쇼맨 두 대와 레오 펜더가 만든 JBL D130F 2x15 캐비닛으로 쳤다(기타 긱 다이어그램).",["fender-stratocaster","fender-reverb-unit",["fender-dual-showman","fender-dual-showman"],"fender-showman-2x15"])],
sources:[S("Dick Dale - Wikipedia","https://en.wikipedia.org/wiki/Dick_Dale"),EB("Dick Dale")]});
module.exports=A;
