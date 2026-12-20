const E=(title,kind,from,to,where,note,chain,other=[])=>({title,kind,from,to,where,note,chain,other});
const S=(title,url)=>({title,url});
const EB=slug=>S("Equipboard","https://equipboard.com/pros/"+slug);
const A=[];
A.push({id:"stone-gossard",name:"Stone Gossard",ko:"스톤 고사드",alias:["stone gossard","pearl jam","펄 잼","mother love bone","마더 러브 본","스톤 고사드"],role:"기타 · 펄 잼, 마더 러브 본",part:"guitar",country:"intl",rank:"RS250 #124",
blurb:"마더 러브 본을 거쳐 펄 잼을 공동 결성한 리듬 기타리스트로 'Alive' 등의 곡을 썼다.",
eras:[E("Ten 투어 / Pinkpop 1992","live",1992,1992,"네덜란드 핑크팝 페스티벌","레스폴과 마샬 JCM800 2203 조합이 1992년 핑크팝 영상에서 확인된다.",["gibson-les-paul-custom","marshall-jcm800-2203","m412"]),
E("Vitalogy / No Code 시기","live",1995,1996,"펄 잼 투어, 레터맨 출연","1995년 리그로 매치리스 HC-30 헤드가 기록돼 있고, 몇 년간 매치리스 DC-30 2x12 콤보를 썼다(레터맨 쇼 'Hail Hail' 출연). 던컨 알니코 II 프로를 넣은 레스폴 커스텀을 썼다.",["gibson-les-paul-custom",["matchless-hc-30","matchless-dc-30"]])],
sources:[EB("stone-gossard"),S("Stone Gossard - Wikipedia","https://en.wikipedia.org/wiki/Stone_Gossard")]});

A.push({id:"viv-albertine",name:"Viv Albertine",ko:"비브 앨버틴",alias:["viv albertine","the slits","슬리츠","더 슬리츠","비브 알버틴"],role:"기타 · 더 슬리츠, 솔로",part:"guitar",country:"intl",rank:"RS250 #125",
blurb:"1977~1982년 영국 여성 펑크 밴드 더 슬리츠의 기타리스트로, 데뷔작 Cut에서 레게와 펑크를 섞은 기타를 쳤다.",
eras:[E("The Slits - Cut","studio",1977,1979,"런던","1976년 할머니가 남긴 돈으로 일렉트릭 기타를 샀고, 첫 기타는 깁슨 레스폴 주니어로 알려져 있다(본인 트윗 기준, 1977년이 구입 연도인지 제조 연도인지는 불분명). 이 시기 앰프는 확인되지 않는다.",["gibson-les-paul-junior"]),
E("Flesh / The Vermilion Border","studio",2009,2012,"솔로 복귀","본인이 '펜더 트윈 앰프와 오래된 텔레캐스터를 쓴다'고 말한 기록이 있으나 발언 시점은 분명하지 않다.",["fender-telecaster","twin"])],
sources:[S("Viv Albertine - Wikipedia","https://en.wikipedia.org/wiki/Viv_Albertine"),EB("viv-albertine")]});

A.push({id:"kim-thayil",name:"Kim Thayil",ko:"킴 세이일",alias:["kim thayil","soundgarden","사운드가든","킴 타일","킴 세이일"],role:"기타 · 사운드가든",part:"guitar",country:"intl",rank:"RS250 #126",
blurb:"사운드가든의 창립 기타리스트로, 변칙 튜닝과 무거운 리프로 시애틀 그런지 사운드를 만든 한 축이다.",
eras:[E("Ultramega OK / Louder Than Love","studio",1988,1989,"사운드가든 초기","주력인 길드 S-100 폴라라를 마샬 JCM800 2203에 물렸다.",["guild-s-100","marshall-jcm800-2203","m412"]),
E("Superunknown / Down on the Upside","studio",1994,1996,"사운드가든","Superunknown에서는 메사 듀얼 렉티파이어 3채널 헤드가 주 앰프였다. 1996년 Guitar Player 인터뷰에 따르면 'Applebite'에서는 1959년 텔레캐스터와 던롭 로토바이브를 썼다.",[["guild-s-100","fender-telecaster"],"dunlop-rotovibe","mesa-dual-rectifier","mesa-412"]),
E("King Animal 재결성 투어","live",2011,2013,"사운드가든 재결성","MXR 더블샷 디스토션과 보스 NS-2를 리흘 스위치로 쓰고(2011년, 메사 자료), 메사 일렉트라다인 헤드의 루프에 로토스피어를 넣었으며 별도 트렘-오-버브 콤보도 썼다(프리미어 기타 2012). 'Black Hole Sun' 솔로에 T-렉스 렙타일 딜레이를 쓴다. 파이어버드는 EEBBBE 튜닝 곡에 쓴다.",[["guild-s-100","gibson-firebird"],"mxr-doubleshot","boss-ns-2","trex-reptile",["mesa-electra-dyne","mesa-trem-o-verb"],"mesa-412"],["hk-rotosphere"])],
sources:[EB("kim-thayil"),S("Kim Thayil - Wikipedia","https://en.wikipedia.org/wiki/Kim_Thayil")]});

A.push({id:"bob-stinson",name:"Bob Stinson",ko:"밥 스틴슨",alias:["bob stinson","the replacements","리플레이스먼츠","더 리플레이스먼츠","밥 스틴슨"],role:"기타 · 더 리플레이스먼츠",part:"guitar",country:"intl",rank:"RS250 #128",
blurb:"미니애폴리스 밴드 더 리플레이스먼츠의 원년 리드 기타리스트로, 1986년 밴드를 떠났다.",
eras:[E("Sorry Ma, Forgot to Take Out the Trash 시기","live",1981,1983,"미니애폴리스 7th St. Entry","1981년 공연 영상에서 펜더 텔레캐스터 디럭스, 1983년 공연에선 스트랫이 보인다. 기여자 한 명이 영상으로 정리한 기록이라 검증은 제한적이다.",[["fender-telecaster-deluxe","fender-stratocaster"]]),
E("Tim 시기 공연","live",1986,1986,"뉴저지 호보컨 맥스웰스, 1986년 2월 4일","이 공연 영상에서 깁슨 파이어버드 V를 쓴다.",["gibson-firebird"])],
sources:[EB("bob-stinson"),S("Bob Stinson - Wikipedia","https://en.wikipedia.org/wiki/Bob_Stinson")]});

A.push({id:"nita-strauss",name:"Nita Strauss",ko:"니타 스트라우스",alias:["nita strauss","alice cooper","앨리스 쿠퍼","니타 스트라우스","controlled chaos"],role:"기타 · 앨리스 쿠퍼 밴드, 솔로",part:"guitar",country:"intl",rank:"RS250 #129",
blurb:"앨리스 쿠퍼 밴드의 리드 기타리스트로 활동한 슈레드 기타리스트이며 아이바네즈 지바 시그니처를 갖고 있다.",
eras:[E("Alice Cooper 투어","live",2014,2022,"앨리스 쿠퍼 월드 투어","시그니처 아이바네즈 지바10을 주로 쓰고, '클래식한 소리'를 이유로 블랙스타 시리즈 원 104EL34 헤드를 골랐다. 공간계는 대부분 TC 일렉트로닉 G-포스, 이전엔 록트론 프로페시를 썼다.",["ibanez-jiva10","rocktron-prophesy","blackstar-series-one-104el34"],["tc-g-force"]),
E("Controlled Chaos / 솔로 밴드","live",2018,2022,"솔로 앨범과 솔로 밴드 공연","Controlled Chaos 세션 톤은 록트론 프로세서 톤을 켐퍼로 프로파일링한 것이고, 2022년 솔로 밴드 공연은 보스 GT-1000에서 바로 FOH로 보냈다(프리미어 기타 2022).",["ibanez-jiva10","boss-gt-1000"],["kemper-profiler"])],
sources:[EB("nita-strauss"),S("Nita Strauss - Wikipedia","https://en.wikipedia.org/wiki/Nita_Strauss")]});

A.push({id:"nils-lofgren",name:"Nils Lofgren",ko:"닐스 로프그렌",alias:["nils lofgren","e street band","이 스트리트 밴드","crazy horse","크레이지 호스","neil young","닐 영","grin","닐스 로프그렌"],role:"기타 · E 스트리트 밴드, 닐 영 & 크레이지 호스, 솔로",part:"guitar",country:"intl",rank:"RS250 #132",
blurb:"10대 때 닐 영의 After the Gold Rush에 참여했고 1984년부터 브루스 스프링스틴의 E 스트리트 밴드에서 기타를 맡았다.",
eras:[E("Neil Young - Tonight's the Night","studio",1973,1973,"LA (1975년 발매)","1961년 스트랫 두 대를 무대와 Tonight's the Night에서 썼다. After the Gold Rush에서 쳤던 마틴 D-18은 이후 닐 영이 그에게 선물했다.",["fender-stratocaster"],["martin-d18"]),
E("Neil Young - Trans Tour","live",1982,1982,"닐 영 유럽 투어","1952년 레스폴 골드톱을 썼다.",["gibson-les-paul-goldtop"]),
E("E Street Band (Born in the U.S.A. ~ Tunnel of Love 이후)","live",1984,1990,"브루스 스프링스틴 투어","초기 E 스트리트 리그는 블랙패널 슈퍼 리버브(4x10)였고 뒤에 뮤직맨 앰프 두 대로 바꿨다. Tunnel of Love 투어 뒤 롤랜드 GP-8 랙을 들였다.",["fender-stratocaster","roland-gp-8","fender-super-reverb"]),
E("Neil Young & Crazy Horse - Barn","studio",2021,2021,"콜로라도 헛간","1961년 스트랫과, 래리 크래그가 빅스비를 단 1952년 골드톱을 썼다.",[["fender-stratocaster","gibson-les-paul-goldtop"]])],
sources:[EB("nils-lofgren"),S("Nils Lofgren - Wikipedia","https://en.wikipedia.org/wiki/Nils_Lofgren")]});

A.push({id:"robert-cray",name:"Robert Cray",ko:"로버트 크레이",alias:["robert cray","robert cray band","로버트 크레이 밴드","로버트 크레이"],role:"기타·보컬 · 로버트 크레이 밴드",part:"guitar",country:"intl",rank:"RS250 #133",
blurb:"1980년대 Strong Persuader로 블루스를 대중에 다시 알린 블루스 기타리스트이자 가수로, 하드테일 시그니처 스트랫으로 유명하다.",
eras:[E("Live on Sunday Night / 'Consequences'","live",1989,1991,"TV 출연·뮤직비디오","1989년 방송에서 알더 바디·로즈우드 지판·하드테일 브리지의 커스텀숍 시그니처 스트랫을 쓴다. 이 시기 앰프는 기록에 없다.",["fender-robert-cray-strat"]),
E("로버트 크레이 밴드 라이브 (인터뷰 기준)","live",1993,2010,"투어 (인터뷰 시점 불명, 바이브로킹 출시 1993년 이후)","본인 인터뷰에서 매치리스 클럽맨 35(4x10)가 주 앰프이고 3x10 펜더 바이브로킹을 함께 쓴다고 했다. 슈퍼 리버브는 녹음에 가끔 쓴다.",["fender-robert-cray-strat",["matchless-clubman-35","fender-vibro-king"]],["fender-super-reverb"])],
sources:[EB("robert-cray"),S("Robert Cray - Wikipedia","https://en.wikipedia.org/wiki/Robert_Cray")]});

A.push({id:"bob-mould",name:"Bob Mould",ko:"밥 몰드",alias:["bob mould","hüsker dü","husker du","허스커 두","sugar","슈가","밥 몰드"],role:"기타·보컬 · 허스커 두, 슈가, 솔로",part:"guitar",country:"intl",rank:"RS250 #134",
blurb:"하드코어 밴드 허스커 두와 1990년대 밴드 슈가를 이끈 기타리스트·작곡가로, 두꺼운 디스토션 위의 멜로디로 얼터너티브 록에 영향을 줬다.",
eras:[E("Hüsker Dü - Metal Circus ~ New Day Rising","live",1983,1985,"허스커 두 투어","플라잉 V 모양의 아이바네즈 로켓 롤이 주력이었고, 야마하 G100 헤드와 마샬·소닉 4x12를 썼다. 1983년 가을 Metal Circus 뒤 실버페이스 트윈 리버브를 더한 스테레오 셋업으로 바꿨고, 1985년엔 아이바네즈 CS9과 EHX 스몰 클론을 썼다.",["ibanez-rocket-roll",["ibanez-cs9","smallclone"],["yamaha-g100-head","twin"],"m412"]),
E("Sugar - Copper Blue / 1993 리그","live",1992,1993,"슈가 투어","허스커 두 해체 후 1988년에 산 파우더 블루 스트랫 플러스를 썼고, 1993년 기타 긱 다이어그램에 롤랜드 JC-120과 TC 라인 부스터가 있다. JBL을 넣은 펜더 콘서트 두 대도 썼다고 프리미어 기타가 전한다.",["fender-strat-plus","tc-line-booster",["roland-jc-120","fender-concert"]]),
E("Silver Age 이후 솔로","live",2012,2020,"솔로 트리오 투어","스트랫 플러스에 왐플러 에고, 시그니처 팀 기타즈 뷰티 앤 루인 디스토션, TC 플래시백, EHX 프리즈를 쓰고 블랙스타 아티산 100을 썼다.",["fender-strat-plus","wampler-ego","tym-beauty-and-ruin","tc-flashback","ehx-freeze","blackstar-artisan-100"])],
sources:[EB("bob-mould"),S("Bob Mould - Wikipedia","https://en.wikipedia.org/wiki/Bob_Mould")]});

A.push({id:"roger-mcguinn",name:"Roger McGuinn",ko:"로저 맥귄",alias:["roger mcguinn","jim mcguinn","the byrds","버즈","더 버즈","로저 맥귄"],role:"기타·보컬 · 더 버즈, 솔로",part:"guitar",country:"intl",rank:"RS250 #135",
blurb:"더 버즈의 리더로, 리켄배커 12현의 찰랑이는 소리로 포크 록을 대중화했다.",
eras:[E("Mr. Tambourine Man","studio",1965,1965,"LA 컬럼비아 스튜디오","1965년 초 산 리켄배커 360/12를 스튜디오에서 컴프레서를 거쳐 콘솔에 직접 녹음했다. 공연에서는 펜더 듀얼 쇼맨을 썼다.",["rickenbacker-360-12","direct-box"],["fender-dual-showman"]),
E("Fifth Dimension / 'Eight Miles High'","studio",1966,1966,"버즈","1966년 기타에 픽업과 컴프레서를 하나 더 달았고, 폴 캔트너의 권유로 복스 트레블 부스터를 기타 안에 넣었다. 그해 포덤 대학 공연에서 이 기타를 도난당해 370-12를 새로 주문했다.",["rickenbacker-360-12","vox-treble-booster","fender-dual-showman"]),
E("솔로 공연 (Back from Rio 이후)","live",1991,2020,"솔로 투어","컴프레서 내장 시그니처 370/12RM이 'Back from Rio'(1991)의 소리를 냈다. 존 세바스천 권유로 오랫동안 JC-120을 쓰다가 지금은 젠더 무선 → 쟁글박스 → DI로 바로 보낸다.",["rickenbacker-370-12rm","janglebox",["roland-jc-120","direct-box"]])],
sources:[EB("roger-mcguinn"),S("Roger McGuinn - Wikipedia","https://en.wikipedia.org/wiki/Roger_McGuinn")]});

A.push({id:"liz-phair",name:"Liz Phair",ko:"리즈 페어",alias:["liz phair","exile in guyville","리즈 페어"],role:"기타·보컬 · 솔로",part:"guitar",country:"intl",rank:"RS250 #137",
blurb:"1993년 데뷔작 Exile in Guyville로 알려진 미국 싱어송라이터 겸 기타리스트다.",
eras:[E("Liz Phair","studio",2003,2003,"앨범 및 2003년 투어","2003년 셀프 타이틀 앨범 표지에 1969년 흰색 듀오소닉을 들고 있고, 같은 해 애틀랜타 공연 사진에서도 듀오소닉을 쓴다. 피치포크 인터뷰에서 듀오소닉이 주력이라고 말했다.",["fender-duo-sonic"]),
E("Soberish","studio",2021,2021,"앨범 녹음","Guitar World 2021 기사에 따르면 야마하 AC3M, AC3R, FG730S 어쿠스틱으로 녹음했다.",[["yamaha-ac3m","yamaha-ac3r","yamaha-fg730s"]])],
sources:[EB("liz-phair"),S("Liz Phair - Wikipedia","https://en.wikipedia.org/wiki/Liz_Phair")]});

A.push({id:"teenie-hodges",name:"Teenie Hodges",ko:"티니 호지스",alias:["teenie hodges","mabon hodges","hi rhythm section","하이 리듬 섹션","al green","앨 그린","티니 호지스"],role:"기타 · 하이 레코드 하우스 밴드(하이 리듬)",part:"guitar",country:"intl",rank:"RS250 #138",
blurb:"멤피스 하이 레코드의 하우스 기타리스트로 앨 그린의 1970년대 히트곡에서 연주했고 'Take Me to the River'와 'Love and Happiness'를 함께 썼다.",
eras:[E("Al Green - Gets Next to You ~ 1970년대 하이 레코드 히트","studio",1971,1977,"멤피스 로열 스튜디오","Guitar Player에 따르면 고전 녹음의 주력은 1970~71년형 레스폴 '블랙 뷰티'(커스텀)였고, 1960년대 후반 블랙페이스 프린스턴에 거의 바로 꽂았다. Al Green Gets Next to You의 초기 곡 몇 개에만 와우를 썼다.",["gibson-les-paul-custom","fender-princeton-blackface"]),
E("후기 활동","live",1990,2014,"하이 리듬 재결성, 세션","말년에는 가벼운 스타인버거 헤드리스 기타를 즐겨 썼다(모델 미상). 기타를 50대 이상 소유했다.",["steinberger-headless"])],
sources:[S("The Story of Teenie Hodges - Guitar Player","https://www.guitarplayer.com/players/the-story-of-teenie-hodges"),S("Teenie Hodges - Wikipedia","https://en.wikipedia.org/wiki/Teenie_Hodges")]});

A.push({id:"susan-tedeschi",name:"Susan Tedeschi",ko:"수전 테데스키",alias:["susan tedeschi","tedeschi trucks band","테데스키 트럭스 밴드","수잔 테데스키"],role:"기타·보컬 · 테데스키 트럭스 밴드, 솔로",part:"guitar",country:"intl",rank:"RS250 #139",
blurb:"남편 데릭 트럭스와 테데스키 트럭스 밴드를 이끄는 블루스 기타리스트이자 가수다.",
eras:[E("솔로 시기 (Just Won't Burn 등)","studio",1995,2009,"미국 보스턴 출신 솔로 활동","1990년대 초 동네 악기점에서 산 텔레캐스터를 계속 쳤고, 로즈우드 지판을 선호한다(Guitar Player). 이 시기 앰프 기록은 확인되지 않는다.",["fender-telecaster"]),
E("Tedeschi Trucks Band 투어","live",2010,2020,"테데스키 트럭스 밴드 투어","프리미어 기타에 따르면 1965년 슈퍼 리버브 두 대를 쓰며, 페달보드에 보스 TU-2, 물론 오버드라이브, 복스 와우가 있다.",["fender-telecaster","boss-tu-2","moollon-overdrive","voxwah",["fender-super-reverb","fender-super-reverb"]])],
sources:[EB("susan-tedeschi"),S("Susan Tedeschi - Wikipedia","https://en.wikipedia.org/wiki/Susan_Tedeschi")]});

A.push({id:"stephen-stills",name:"Stephen Stills",ko:"스티븐 스틸스",alias:["stephen stills","buffalo springfield","버팔로 스프링필드","crosby stills nash & young","csny","csn","크로스비 스틸스 내시 앤 영","스티븐 스틸스"],role:"기타·보컬 · 버팔로 스프링필드, CSN&Y",part:"guitar",country:"intl",rank:"RS250 #140",
blurb:"버팔로 스프링필드의 'For What It's Worth'를 쓰고 크로스비, 스틸스, 내시 앤 영을 결성한 기타리스트·싱어송라이터다.",
eras:[E("Buffalo Springfield","live",1966,1968,"LA","초기에 깁슨 슈퍼 400 CES를 쓴 것으로 알려져 있다.",["gibson-super-400ces"]),
E("Crosby, Stills & Nash","studio",1969,1969,"LA 월리 하이더 스튜디오","'For What It's Worth' 뒤 얻은 1930년대 헤링본 마틴 D-28을 첫 CSN 앨범에서 썼다(1970년대 도난). 'Wooden Ships'에 브라운페이스 베이스맨이 쓰였다고 에퀴프보드에 등재돼 있다.",[["martin-d28","fender-stratocaster"]],["bassman"]),
E("CSNY 1974 스타디움 투어","live",1974,1974,"런던 웸블리 등","1974년 웸블리 사진에서 깁슨 파이어버드와 SG 스탠더드를 쓴다.",[["gibson-firebird","gibson-sg-standard"]]),
E("2012년 공연","live",2012,2012,"CSN 투어","MusicRadar 2012 인터뷰에서 1954년 스트랫 두 대를 무대에서 쓰고 이븐타이드 피치팩터를 쓴다고 했다.",["fender-stratocaster","eventide-pitchfactor"])],
sources:[EB("stephen-stills"),S("Stephen Stills - Wikipedia","https://en.wikipedia.org/wiki/Stephen_Stills")]});
// CSN era: strat not sourced for 1969 -> remove
A[A.length-1].eras[1].chain=["martin-d28"];

A.push({id:"fredrik-thordendal",name:"Fredrik Thordendal",ko:"프레드리크 토르덴달",alias:["fredrik thordendal","meshuggah","메슈가","프레드릭 토덴달"],role:"기타 · 메슈가",part:"guitar",country:"intl",rank:"RS250 #141",
blurb:"스웨덴 메탈 밴드 메슈가의 리드 기타리스트로, 8현 기타와 폴리리듬 리프로 젠트 장르에 영향을 줬다.",
eras:[E("Destroy Erase Improve / Chaosphere","studio",1995,1998,"메슈가 1990년대","1990년대 스튜디오에서는 메사 듀얼 렉티파이어, 라이브에서는 마샬 밸브스테이트 8200을 썼고 'B' 신호로 TC 부스터와 TC 1140, 메사 50 캘리버+를 썼다. 이 시기 기타 기종은 확인되지 않는다.",[["mesa-dual-rectifier","marshall-valvestate-8200","mesa-50-caliber-plus"]],["tc-booster"]),
E("The Violent Sleep of Reason","studio",2016,2017,"앨범 및 투어","이 앨범과 투어를 위해 포틴 메슈가 시그니처 50W 헤드를 만들었고(3대), 포틴 33 부스트를 함께 개발했다. 시그니처 아이바네즈 8현을 썼다.",["ibanez-m8m","fortin-33","fortin-meshuggah"])],
sources:[EB("fredrik-thordendal"),S("Fredrik Thordendal - Wikipedia","https://en.wikipedia.org/wiki/Fredrik_Thordendal")]});

A.push({id:"ira-kaplan",name:"Ira Kaplan",ko:"아이라 캐플런",alias:["ira kaplan","yo la tengo","요 라 텡고","아이라 카플란"],role:"기타·보컬 · 요 라 텡고",part:"guitar",country:"intl",rank:"RS250 #143",
blurb:"뉴저지 인디 록 밴드 요 라 텡고의 기타리스트·보컬로, 피드백과 노이즈 즉흥 연주로 알려졌다.",
eras:[E("I Can Hear the Heart Beating as One 시기","live",1996,1997,"요 라 텡고 투어 (기타 긱 1996 리그)","오랫동안 주력이던 1960년대 내추럴 스트랫을 보스 CS-3, OD-2, GE-7, 프로코 랫, 디지텍 PDS-8000을 거쳐 실버페이스 바이브로럭스 리버브에 물렸다.",["fender-stratocaster","boss-cs-3","boss-od-2","proco-rat","boss-ge-7","digitech-pds-8000","fender-vibrolux-reverb-silverface"]),
E("2023 유럽 투어","live",2023,2023,"유럽 투어 (쾰른 등)","아메리칸 프로 텔레캐스터와 새 보드의 키리 C4, 키리 카타나, 어스퀘이커 듄스, 캐털린브레드 소프트 포커스가 사진으로 확인된다. 앰프는 기록에 없다.",["fender-telecaster","keeley-c4","eqd-dunes","keeley-katana","catalinbread-soft-focus"])],
sources:[EB("ira-kaplan"),S("Ira Kaplan - Wikipedia","https://en.wikipedia.org/wiki/Ira_Kaplan")]});
module.exports=A;
