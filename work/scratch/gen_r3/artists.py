A = []
def W(t): return {"title": t + " - Wikipedia", "url": "https://en.wikipedia.org/wiki/" + t.replace(" ", "_")}
def EB(name, slug): return {"title": name + " - Equipboard", "url": "https://equipboard.com/pros/" + slug}
def E(title, kind, fr, to, where, note, chain, other=None):
    e = {"title": title, "kind": kind, "from": fr, "to": to, "where": where, "note": note, "chain": chain}
    if other: e["other"] = other
    return e
def art(id, name, ko, alias, role, blurb, eras, sources):
    A.append({"id": id, "name": name, "ko": ko, "alias": alias, "role": role, "part": "guitar", "country": "intl",
              "blurb": blurb, "eras": eras, "sources": sources})

art("graham-coxon","Graham Coxon","그레이엄 콕슨",["graham coxon","그레이엄 콕슨","blur","블러"],"기타 · 블러, 솔로",
 "영국 브릿팝 밴드 블러의 기타리스트로, 텔레캐스터를 중심으로 한 날카로운 연주로 알려졌고 솔로 음반도 꾸준히 내 왔습니다.",
 [E("Modern Life Is Rubbish","studio",1993,1993,"블러 2집 시기 (1993년)","1993년 장비 도해에 텔레캐스터, 보스 VB-2, DD-3, 마셜 앰프와 4x12 캐비닛이 실려 있습니다. 녹음용인지 공연용인지는 자료에 구분되어 있지 않고 마셜 모델명도 없습니다.",
    ["fender-telecaster","boss-vb-2","boss-dd-3","marshall-amp-unspecified","m412"]),
  E("Parklife","studio",1994,1994,"블러 3집 시기 (1994년)","이퀴프보드는 'Girls & Boys'의 플랜저 기타를 보스 BF-2와 연결하고 이 시기 재규어 사용을 기록합니다. 녹음 앰프는 자료에 없습니다.",
    ["fender-jaguar"],["boss-bf-2"]),
  E("Blur reunion – Hyde Park","live",2009,2009,"런던 하이드 파크 재결성 공연 (2009년 7월)","이퀴프보드에 따르면 텔레캐스터 디럭스와 라인 6 FM4·DL4를 썼습니다. 마셜 앰프는 위키백과의 일반적인 장비 설명에 따른 것으로 이 공연에 한정된 기록은 아닙니다.",
    ["fender-telecaster-deluxe","line6-fm4","line6-dl4","marshall-amp-unspecified","m412"])],
 [W("Graham Coxon"), EB("Graham Coxon","graham-coxon")])

art("bernard-butler","Bernard Butler","버나드 버틀러",["bernard butler","버나드 버틀러","suede","스웨이드","mcalmont & butler","맥알몬트 앤드 버틀러"],"기타 · 스웨이드, 맥알몬트 앤드 버틀러",
 "스웨이드의 창단 기타리스트이자 작곡 파트너였고, 탈퇴 후 맥알몬트 앤드 버틀러와 프로듀서로 활동한 영국 음악가입니다.",
 [E("Suede","studio",1993,1993,"스웨이드 데뷔 앨범 (1993년)","이퀴프보드는 'Animal Nitrate' 등 데뷔 앨범 시기에 레스폴 헤리티지 80, 보스 DS-2, 복스 AC30을 기록합니다. 신호 순서는 자료에 명시되어 있지 않습니다.",
    ["gibson-les-paul-heritage-80","ds2","vox-ac30"]),
  E("Dog Man Star","studio",1994,1994,"스웨이드 2집 (1994년)","빅스비를 단 1961년산 빨간 ES-355를 스웨이드 후기부터 썼다는 기록이 있습니다. 이 앨범 녹음에 쓴 앰프가 AC30인지는 자료에 명시되지 않았습니다.",
    ["gibson-es-355","vox-ac30"]),
  E("Here Come the Tears","live",2005,2005,"티어스 공연 (2005년)","이퀴프보드에 ES-355와 다이나 컴프, RAT, GE-7, MM4, DL4가 실려 있으며, 페달 순서와 앰프는 자료에 없습니다.",
    ["gibson-es-355","mxr-dyna-comp","proco-rat","boss-ge-7","line6-mm4","line6-dl4"]),
  E("McAlmont & Butler tour","live",2015,2015,"맥알몬트 앤드 버틀러 재결성 투어 (2015년)","크라이베이비 와우, 레이지 제이 크루저 듀스, 스트라이먼 타임라인을 거쳐 레이지 제이 20과 복스 AC10 트윈 두 앰프로 나눠 보냈다는 기록입니다.",
    ["gibson-es-355","crybaby","lazy-j-cruiser-deuce","strymon-timeline",["lazy-j-20","vox-ac10-twin"]])],
 [W("Bernard Butler"), EB("Bernard Butler","bernard-butler")])

art("jonny-buckland","Jonny Buckland","조니 버클랜드",["jonny buckland","조니 버클랜드","coldplay","콜드플레이"],"기타 · 콜드플레이",
 "콜드플레이의 리드 기타리스트로, 딜레이를 활용한 울림 있는 기타 사운드로 알려진 영국 음악가입니다.",
 [E("Parachutes","studio",2000,2000,"콜드플레이 데뷔 앨범 (2000년)","프로듀서 켄 넬슨에 따르면 딜레이를 건 트윈 리버브 한 대와 드라이 신호의 트윈 한 대를 함께 울렸습니다. 기타 기종은 자료에 없습니다.",
    [["twin","twin"]]),
  E("A Rush of Blood to the Head","studio",2002,2003,"콜드플레이 2집과 그 투어 (2002~2003년)","2003년 인터뷰 기준으로 ES-335와 핫 로드 드빌 212가 기록되어 있고, 재즈마스터와 재규어도 함께 썼습니다. 위키백과는 드빌의 정확한 버전에 대한 보도가 엇갈린다고 적고 있습니다.",
    ["gibson-es-335","fender-hot-rod-deville-212"],["fender-jazzmaster","fender-jaguar"]),
  E("Viva la Vida Tour","live",2009,2009,"웸블리 스타디움 공연 (2009년)","텔레캐스터 신라인, TS9, DL4가 보이는 페달보드 사진을 이퀴프보드가 이 투어의 것으로 '추정'하고 있어 확정된 기록은 아닙니다.",
    ["fender-telecaster-thinline","ibanez-ts9","line6-dl4"]),
  E("Music of the Spheres World Tour","live",2022,2025,"월드 투어 (2022~2025년)","위키백과에 따르면 이 투어에 기타 14대를 썼고 텔레캐스터는 펜더가 아니라 내시 제품이었습니다. 페달 구성은 이 투어에 한정된 자료가 없습니다.",
    ["nash-t-style"])],
 [W("Jonny Buckland"), EB("Jonny Buckland","jonny-buckland-coldplay")])

art("albert-hammond-jr","Albert Hammond Jr.","앨버트 해먼드 주니어",["albert hammond jr.","albert hammond jr","앨버트 해먼드 주니어","the strokes","strokes","더 스트록스","스트록스"],"기타 · 더 스트록스, 솔로",
 "더 스트록스의 리듬 기타리스트로, 흰색 스트라토캐스터를 오랫동안 주력으로 써 온 미국 음악가입니다.",
 [E("Is This It","studio",2001,2001,"더 스트록스 데뷔 앨범 (2001년)","2001년 10월 인터뷰에서 핫 로드 드빌 212를 녹음과 공연의 주 앰프로 꼽았습니다. 기타는 1985년 일본산 '72 리이슈 흰색 스트랫이며, 마이크로 앰프와 지킬 앤드 하이드를 함께 썼다는 기록입니다.",
    ["fender-japan-72-stratocaster-reissue","mxr-micro-amp","visual-sound-jekyll-hyde","fender-hot-rod-deville-212"]),
  E("Isle of Wight Festival","live",2010,2010,"아일 오브 와이트 페스티벌 (2010년)","같은 흰색 스트랫을 연주한 공연으로 기록되어 있습니다. 이 공연의 앰프와 페달 구성은 자료에 없습니다.",
    ["fender-japan-72-stratocaster-reissue"])],
 [W("Albert Hammond Jr."), EB("Albert Hammond Jr.","albert-hammond-jr")])

art("nick-valensi","Nick Valensi","닉 발렌시",["nick valensi","닉 발렌시","the strokes","strokes","더 스트록스","스트록스","crx"],"기타 · 더 스트록스, CRX",
 "더 스트록스의 리드 기타리스트로, 에피폰 리비에라를 주력으로 써 시그니처 모델까지 낸 미국 음악가입니다.",
 [E("Is This It","studio",2001,2001,"더 스트록스 데뷔 앨범 (2001년)","앨버트 해먼드 주니어에게 받은 1995년산 P-94 리비에라를 썼고, 마이크로 앰프와 1세대 지킬 앤드 하이드, 핫 로드 드빌 212가 기록되어 있습니다.",
    ["epiphone-riviera-p94","mxr-micro-amp","visual-sound-jekyll-hyde","fender-hot-rod-deville-212"]),
  E("First Impressions of Earth Tour","live",2006,2006,"더 스트록스 3집 투어 (2006년)","시그니처 리비에라와 드빌에 펜더 4x12 확장 캐비닛을 더했다고 기록됩니다. 페달은 이퀴프보드의 일반 목록이라 이 투어의 정확한 구성과 순서는 확실하지 않습니다.",
    ["epiphone-nick-valensi-riviera","visual-sound-jekyll-hyde","boss-bd-2","boss-tr-2","ehx-deluxe-memory-man","fender-hot-rod-deville-212"],["gibson-les-paul-custom","fender-telecaster-custom"]),
  E("The New Abnormal","studio",2020,2020,"더 스트록스 6집 (2020년)","'The Adults Are Talking'에 디지텍 신스 와우를 썼다는 기록이 있고, 같은 해 SNL 무대에서는 JC-120과 매그너톤 트와일라이터가 보였습니다.",
    ["epiphone-riviera-p94","digitech-synth-wah"],["roland-jc-120","magnatone-twilighter"])],
 [W("Nick Valensi"), EB("Nick Valensi","nick-valensi-the-strokes")])

art("alex-turner","Alex Turner","알렉스 터너",["alex turner","알렉스 터너","arctic monkeys","악틱 몽키스","the last shadow puppets","라스트 섀도 퍼핏츠"],"기타 · 보컬 · 악틱 몽키스, 라스트 섀도 퍼핏츠",
 "악틱 몽키스의 보컬이자 기타리스트로 밴드 곡 대부분을 썼으며, 라스트 섀도 퍼핏츠로도 활동한 영국 음악가입니다.",
 [E("Whatever People Say I Am, That's What I'm Not","live",2005,2006,"초기 투어 (2005~2006년)","초기 투어에서 RAT 2 두 대와 복스 AC30을 썼고, 데뷔 앨범 녹음에는 오렌지 AD30TC가 쓰였다는 기록이 있습니다. 이 시기 기타 기종은 자료에서 확인하지 못했습니다.",
    ["proco-rat","proco-rat","vox-ac30"],["orange-ad30tc"]),
  E("Favourite Worst Nightmare","live",2007,2007,"2집 투어 (2007년)","두 번째 투어의 주력 기타는 펜더 브롱코였고, 'Teddy Picker' 솔로에 HK 로토스피어를 썼다는 기록입니다. 페달 순서는 자료에 명시되어 있지 않습니다.",
    ["fender-bronco","ts808","hk-rotosphere","selmer-zodiac-twin-30"]),
  E("Humbug","live",2009,2010,"3집 투어 (2009~2010년)","오베이션 바이퍼와 퍼즈·진공관 디스토션 페달, 셀머 조디악 트윈 30이 이 시기 장비로 기록되어 있습니다. 순서는 자료에 명시되어 있지 않습니다.",
    ["ovation-viper","ts808","cornell-first-fuzz","coopersonic-valveslapper","ehx-holy-grail-plus","selmer-zodiac-twin-30"]),
  E("AM","studio",2013,2013,"5집 (2013년)","'Do I Wanna Know?'에 복스 스타스트림 XII, 'R U Mine?'에 그레치 듀오 젯을 썼다는 기록입니다.",
    ["vox-starstream-xii","coopersonic-valveslapper","cornell-first-fuzz","selmer-zodiac-twin-30"],["gretsch-duo-jet"])],
 [W("Alex Turner (musician)"), EB("Alex Turner","alex-turner-arctic-monkeys"), W("Favourite Worst Nightmare")])

art("jamie-cook","Jamie Cook","제이미 쿡",["jamie cook","제이미 쿡","arctic monkeys","악틱 몽키스"],"기타 · 악틱 몽키스",
 "악틱 몽키스 결성 때부터 함께한 기타리스트로, 알렉스 터너와 기타 파트를 나눠 맡는 영국 음악가입니다.",
 [E("Whatever People Say I Am, That's What I'm Not","studio",2005,2006,"셰필드 옐로 아치 스튜디오 녹음","이퀴프보드는 데뷔 앨범 녹음에 ES-335와 롤랜드 JC-120을 쓴 것으로 기록합니다.",
    ["gibson-es-335","roland-jc-120"]),
  E("Favourite Worst Nightmare","studio",2006,2007,"런던 밀로코 가든 스튜디오 등 (2006년 12월 녹음)","'Teddy Picker' 뮤직비디오에서 레스폴 커스텀을 썼고, 녹음에 셀머 퓨처라마 베이시스트 메이저 앰프가 쓰였다는 기록이 있습니다. 둘을 함께 썼는지는 자료에 없습니다.",
    ["gibson-les-paul-custom","selmer-futurama-bassist-major"]),
  E("Suck It and See","studio",2011,2011,"로스앤젤레스 사운드 시티 (2011년 1~2월)","프로듀서 제임스 포드에 따르면 솔로에 밸브슬래퍼를 썼고, 미니 데자바이브·홀리스트 그레일·RE-201도 이 시기 장비로 기록됩니다. 기타 기종은 자료에 없습니다.",
    ["coopersonic-valveslapper","fulltone-mini-dejavibe","ehx-holiest-grail","roland-re-201"]),
  E("Tranquility Base Hotel & Casino Tour","live",2018,2019,"6집 투어 (2018~2019년)","레스폴 커스텀과 롤랜드 RE-201, 복스 AC15가 이 투어 장비로 기록되어 있습니다.",
    ["gibson-les-paul-custom","roland-re-201","vox-ac15"])],
 [EB("Jamie Cook","jamie-cook"), W("Jamie Cook"), W("Suck It and See"), W("Favourite Worst Nightmare")])

art("kevin-parker","Kevin Parker","케빈 파커",["kevin parker","케빈 파커","tame impala","테임 임팔라"],"기타 · 보컬 · 테임 임팔라",
 "테임 임팔라를 이끄는 오스트레일리아 음악가로, 스튜디오 음반의 연주와 제작을 대부분 혼자 맡습니다.",
 [E("Innerspeaker","studio",2010,2010,"테임 임팔라 데뷔 앨범 (2010년)","위키백과에 따르면 로드하우스 스트랫은 2008~2015년 녹음과 공연의 주력 기타였고, 앰프는 이 앨범부터 주로 AC30H2였습니다.",
    ["fender-roadhouse-stratocaster","vox-ac30"]),
  E("Lonerism","studio",2012,2012,"테임 임팔라 2집 (2012년)","2009년에 산 1967년산 리켄배커 335가 2012년 기준 주력 기타였습니다. 위키백과가 정리한 페달 순서에 다이아몬드 비브라토는 이 시기에 추가됐고, KC-150 키보드 앰프를 AC30과 함께 쓰기 시작했습니다.",
    ["rickenbacker-335","ehx-small-stone","ehx-holy-grail","mxr-carbon-copy","mxr-dyna-comp","boss-bd-2","fuzzface","diamond-vibrato",["vox-ac30","roland-kc-150"]]),
  E("Currents","studio",2015,2015,"테임 임팔라 3집 (2015년)","로드하우스 스트랫은 손상된 뒤 공연에서는 빠졌지만 이 앨범 녹음에는 쓰였습니다. 스콰이어 J 마스키스 재즈마스터는 기타 신시사이저와 함께 썼다는 기록입니다.",
    ["fender-roadhouse-stratocaster"],["squier-j-mascis-jazzmaster"]),
  E("Saturday Night Live","live",2019,2019,"미국 NBC 「SNL」 (2019년 3월 30일)","'Patience'를 선버스트 스트랫으로 연주했으며 정확한 모델은 알려져 있지 않습니다. 파커는 이 기타가 2020년 산불로 소실되었다고 밝혔습니다.",
    ["fender-stratocaster"])],
 [W("Kevin Parker (musician)"), EB("Kevin Parker","kevin-parker")])

art("nick-mccabe","Nick McCabe","닉 매케이브",["nick mccabe","닉 매케이브","the verve","verve","더 버브","버브"],"기타 · 더 버브",
 "더 버브의 기타리스트로, 이펙트를 겹쳐 만든 공간감 있는 기타 사운드로 밴드 초기 음악의 색깔을 만든 영국 음악가입니다.",
 [E("A Storm in Heaven","studio",1993,1993,"더 버브 데뷔 앨범 (1993년)","ES-355와 롤랜드 GP-8에 메사 마크 III 또는 JC-120을 썼다고 적혀 있어 앰프는 하나로 확정되지 않습니다.",
    ["gibson-es-355","roland-gp-8","mesa-mark-iii"],["roland-jc-120"]),
  E("Urban Hymns","studio",1997,1997,"더 버브 3집 (1997년)","본인이 '어반 힘스 무렵' 받았다고 말한 메사 트렘오버브가 기록되어 있습니다. 이 앨범의 기타와 이펙트는 자료에 없습니다.",
    ["mesa-trem-o-verb"]),
  E("BBC Radio 1 session","live",2008,2008,"BBC 라디오 1 라이브 세션 (2008년)","재결성 뒤 라디오 세션에서 페르난데스 네이티브 프로와 페이즈 90, TC ND-1을 썼다는 기록입니다. 앰프는 자료에 없습니다.",
    ["fernandes-native-pro","mxr-phase-90","tc-electronic-nd-1"]),
  E("Forth","studio",2008,2008,"더 버브 4집 (2008년)","이퀴프보드는 이 앨범 시기 롤랜드 RE-501 테이프 에코를 기록합니다. 기타와 앰프는 자료에 없습니다.",
    ["roland-re-501"])],
 [W("Nick McCabe"), EB("Nick McCabe","nick-mccabe")])

art("robin-guthrie","Robin Guthrie","로빈 거스리",["robin guthrie","로빈 거스리","cocteau twins","콕토 트윈스"],"기타 · 콕토 트윈스",
 "콕토 트윈스의 기타리스트이자 프로듀서로, 코러스와 딜레이를 겹친 몽환적인 기타 사운드를 만든 스코틀랜드 음악가입니다.",
 [E("Garlands","studio",1982,1982,"콕토 트윈스 데뷔 앨범 (1982년)","가와이 기타에 빅 머프와 클론 시어리 코러스, HH IC100 앰프를 썼다는 기록입니다.",
    ["kawai-ks-11-xl","bigmuff","ehx-clone-theory","hh-ic100"]),
  E("Head over Heels","studio",1983,1983,"콕토 트윈스 2집 (1983년)","재즈마스터와 EHX 스테레오 폴리코러스가 이 시기 장비로 기록되어 있습니다. 앰프는 자료에 없습니다.",
    ["fender-jazzmaster","ehx-stereo-polychorus"]),
  E("Milk & Kisses","studio",1996,1996,"콕토 트윈스 마지막 앨범 (1996년)","1996년 기타 플레이어 인터뷰에 재즈마스터와 로크먼 서스테이너, 야마하 D1500 딜레이가 언급되어 있습니다.",
    ["fender-jazzmaster","rockman-sustainor","yamaha-d1500"])],
 [W("Robin Guthrie"), EB("Robin Guthrie","robin-guthrie")])

art("billie-joe-armstrong","Billie Joe Armstrong","빌리 조 암스트롱",["billie joe armstrong","빌리 조 암스트롱","green day","그린 데이"],"기타 · 보컬 · 그린 데이",
 "그린 데이의 보컬이자 기타리스트로 밴드 곡 대부분을 쓴 미국 음악가입니다.",
 [E("Kerplunk","studio",1991,1991,"그린 데이 2집 (1991년)","어린 시절 받은 파란 페르난데스 '블루'와 갤리언크루거 250RL을 39/Smooth와 Kerplunk에 썼고, 이 앰프는 1993년 무렵까지 썼습니다.",
    ["armstrong-blue","gk-250rl"]),
  E("Dookie","studio",1994,1994,"그린 데이 3집 (1994년)","프로듀서 롭 카발로가 가져온 마셜 1959SLP('피트')를 썼고, 이 앰프는 뒤에 마틴 골럽이 '두키 모드'로 개조했습니다. 블루는 Nimrod까지 쓰였습니다.",
    ["armstrong-blue","marshall"]),
  E("American Idiot","studio",2004,2004,"그린 데이 7집 (2004년)","2000년에 산 1956년산 레스폴 주니어 '플로이드'를 마셜과 두키 모드 파크 75로 나눠 보냈다는 기록입니다. 빅토리아 80212 두 대와 클린 인트로용 빅토리아 35210도 썼습니다.",
    ["armstrong-floyd",["marshall","park-75"]],["victoria-80212","victoria-35210"]),
  E("21st Century Breakdown","studio",2009,2009,"그린 데이 8집 (2009년, 프로듀서 부치 빅)","플로이드와 파크 75를 기본으로 하고 마셜을 겹쳐 녹음했으며, 클린 파트는 텔레캐스터로 따로 녹음했다는 기록입니다.",
    ["armstrong-floyd","park-75"],["marshall","fender-telecaster"])],
 [W("Billie Joe Armstrong"), EB("Billie Joe Armstrong","billie-joe-armstrong"), {"title":"Billie Joe Armstrong's Guitars and Gear - Ground Guitar","url":"https://www.groundguitar.com/billie-joe-armstrong-guitars-and-gear/"}])

art("tom-delonge","Tom DeLonge","톰 들롱",["tom delonge","톰 들롱","blink-182","블링크-182","angels & airwaves","엔젤스 앤드 에어웨이브스","box car racer","박스카 레이서"],"기타 · 보컬 · 블링크-182, 엔젤스 앤드 에어웨이브스",
 "블링크-182의 기타리스트이자 보컬로, 박스카 레이서와 엔젤스 앤드 에어웨이브스를 결성한 미국 음악가입니다.",
 [E("Cheshire Cat","studio",1995,1995,"블링크-182 데뷔 앨범 (1995년)","이 시기 스콰이어 스트라토캐스터를 썼다는 기록입니다. 앰프는 자료에 없습니다.",
    ["squier-stratocaster"]),
  E("Dude Ranch","studio",1997,1997,"블링크-182 2집 (1997년)","마셜 JCM800 2203과 메사 앰프를 썼다고 기록되어 있으며, 메사 모델명과 기타는 자료에 없습니다.",
    ["marshall-jcm800-2203"]),
  E("Enema of the State","studio",1999,1999,"블링크-182 3집 (1999년)","일부 곡에 레스폴을 썼고 마셜 JCM900과 메사 트리플 렉티파이어를 함께 쓴 것으로 기록됩니다. 이 앨범 투어부터는 커스텀 숍 스트랫을 썼습니다.",
    ["gibson-les-paul",["marshall-jcm900","mesa-triple-rectifier"]],["fender-stratocaster"]),
  E("Box Car Racer","studio",2002,2002,"박스카 레이서 앨범 (2002년)","2001년부터 ES-335를 쓰기 시작했고, 이는 2003년 시그니처 모델 ES-333으로 이어졌습니다. 앰프는 자료에 없습니다.",
    ["gibson-es-335"])],
 [W("Tom DeLonge"), EB("Tom DeLonge","thomas-delonge")])

art("rivers-cuomo","Rivers Cuomo","리버스 쿠오모",["rivers cuomo","리버스 쿠오모","weezer","위저"],"기타 · 보컬 · 위저",
 "위저의 보컬이자 기타리스트로 밴드 곡 대부분을 쓴 미국 음악가입니다.",
 [E("Weezer (Blue Album)","studio",1994,1994,"위저 데뷔 앨범 (1994년, 프로듀서 릭 오케이섹)","레스폴 주니어·레스폴 스페셜과 오케이섹에게 빌린 재규어, 빅 머프, 메사 마크 I이 기록되어 있습니다. 곡별 기타 배분은 자료에 없습니다.",
    ["gibson-les-paul-junior","bigmuff","mesa-boogie-mark-i"],["gibson-les-paul-special","fender-jaguar"]),
  E("Pinkerton tour","live",1996,1997,"2집 투어 (1996~1997년)","소닉 블루 워모스 스트랫 복제품을 주로 썼고 앰프는 마셜로만 기록되어 있어 모델은 알 수 없습니다.",
    ["warmoth-stratocaster","marshall-amp-unspecified"]),
  E("Weezer (Green Album)","studio",2001,2001,"위저 3집 (2001년)","리듬 기타에 메사 듀얼 렉티파이어를 썼고, 'Island in the Sun'의 클린 톤에는 복스 AC30을 썼다는 기록입니다.",
    ["mesa-dual-rectifier"],["vox-ac30"]),
  E("Maladroit","studio",2002,2002,"위저 4집 (2002년)","2002년 기타 월드 인터뷰에 깁슨 익스플로러를 썼다는 내용이 있습니다. 연식과 앰프는 자료에 없습니다.",
    ["gibson-explorer"])],
 [W("Rivers Cuomo"), EB("Rivers Cuomo","rivers-cuomo")])

art("omar-rodriguez-lopez","Omar Rodríguez-López","오마르 로드리게스로페스",["omar rodríguez-lópez","omar rodriguez-lopez","오마르 로드리게스로페스","at the drive-in","앳 더 드라이브인","the mars volta","마스 볼타","bosnian rainbows","보스니안 레인보스"],"기타 · 앳 더 드라이브인, 마스 볼타",
 "앳 더 드라이브인과 마스 볼타의 기타리스트이자 작곡가·프로듀서로, 솔로 음반도 다수 낸 푸에르토리코 출신 음악가입니다.",
 [E("Relationship of Command","studio",2000,2000,"앳 더 드라이브인 3집 (2000년)","스콰이어 슈퍼소닉을 썼다는 기록입니다. 앰프와 페달은 자료에 없습니다.",
    ["squier-super-sonic"]),
  E("De-Loused in the Comatorium","studio",2003,2003,"마스 볼타 데뷔 앨범 (2003년)","1970년대 초 깁슨 SG II를 썼다는 기록입니다. 앰프와 페달은 자료에 없습니다.",
    ["gibson-sg-ii"]),
  E("Bosnian Rainbows","studio",2013,2013,"보스니안 레인보스 앨범 (2013년)","수프로 슈퍼와 오렌지 록커버브 50, 엠프레스 슈퍼딜레이·DD-5·레인보 머신·SL-20 등이 이 시기 장비로 기록됩니다. 페달 순서와 녹음·공연 구분은 자료에 없습니다.",
    ["supro-super","empress-superdelay","boss-dd-5","earthquaker-rainbow-machine","boss-sl-20","orange-rockerverb-50"])],
 [W("Omar Rodríguez-López"), EB("Omar Rodríguez-López","omar-rodriguez-lopez")])

art("jim-james","Jim James","짐 제임스",["jim james","짐 제임스","my morning jacket","마이 모닝 재킷","yim yames"],"기타 · 보컬 · 마이 모닝 재킷, 솔로",
 "마이 모닝 재킷의 보컬이자 기타리스트로, 솔로와 여러 협업 프로젝트로도 활동한 미국 음악가입니다.",
 [E("It Still Moves","studio",2003,2003,"마이 모닝 재킷 3집 (2003년)","'Lowdown', 'One Big Holiday'에 1999년산 플라잉 V를 썼다는 기록입니다. 앰프는 자료에 없습니다.",
    ["gibson-flying-v"]),
  E("The Waterfall","studio",2015,2015,"마이 모닝 재킷 7집 (2015년)","이퀴프보드는 이 앨범에 깁슨 바니 케슬을 썼다고 기록합니다.",
    ["gibson-barney-kessel"]),
  E("The Waterfall tour","live",2015,2015,"2015년 투어 (프리미어 기타 리그 런다운)","이퀴프보드가 인용한 2015년 리그 런다운에 박스 오브 록, 울리 매머드, 미스터 에코, BD-2, 고스트 에코 등이 나옵니다. 모나크·스프링 치킨 등 제조사를 확인하지 못한 페달은 뺐고 순서는 자료에 없습니다.",
    ["zvex-box-of-rock","zvex-woolly-mammoth","sib-mr-echo","boss-bd-2","earthquaker-ghost-echo"])],
 [W("Jim James"), EB("Jim James","jim-james")])

art("will-sergeant","Will Sergeant","윌 서전트",["will sergeant","윌 서전트","echo & the bunnymen","echo and the bunnymen","에코 앤드 더 버니맨"],"기타 · 에코 앤드 더 버니맨",
 "에코 앤드 더 버니맨의 창단 기타리스트로, 리버브와 딜레이를 살린 기타로 밴드 사운드를 만든 영국 음악가입니다.",
 [E("Crocodiles","studio",1980,1980,"에코 앤드 더 버니맨 데뷔 앨범 (1980년)","검은 텔레캐스터에 리버브·딜레이를 걸었다고 하며, 블랙 패널 트윈과 RE-201은 2004년 3월 기타 매거진의 'Crocodiles' 항목을 출처로 한 이퀴프보드 기록이라 앨범과의 연결은 느슨합니다.",
    ["fender-telecaster","roland-re-201","twin"]),
  E("The Killing Moon","studio",1984,1984,"싱글 (1984년)","이퀴프보드는 이 곡에 복스 마크 XII 12현 기타를 기록합니다.",
    ["vox-mark-xii"]),
  E("Echo & the Bunnymen","studio",1987,1987,"5집 (1987년)","이 시기 스트라토캐스터를 썼다는 기록입니다. 앰프는 자료에 없습니다.",
    ["fender-stratocaster"]),
  E("Evergreen","studio",1997,1997,"재결성 앨범 (1997년)","재결성 무렵 트레몰로 암을 쓰는 재규어를 주력으로 썼다는 기록입니다.",
    ["fender-jaguar"])],
 [W("Will Sergeant"), EB("Will Sergeant","will-sergeant")])

art("john-squire","John Squire","존 스콰이어",["john squire","존 스콰이어","the stone roses","stone roses","스톤 로지스","the seahorses","시호시스"],"기타 · 스톤 로지스, 시호시스",
 "스톤 로지스의 기타리스트로 밴드의 앨범 아트워크도 그렸으며, 이후 시호시스와 솔로·미술 작업을 한 영국 음악가입니다.",
 [E("The Stone Roses","studio",1989,1989,"스톤 로지스 데뷔 앨범 (1989년, 프로듀서 존 렉키)","리듬 파트에 셸 핑크 1960년산 스트랫과 빌린 트윈 리버브(JBL D120F)를 썼습니다. 회프너 모델은 T2S와 T4S로 자료가 엇갈립니다.",
    ["squire-shell-pink-strat","twin"],["hofner-t4s","fuzzface"]),
  E("Live in Blackpool","live",1989,1989,"블랙풀 엠프리스 볼룸 (1989년)","공연에서만 쓴 그레치 컨트리 젠틀맨에 BF-2를 걸고 트윈과 메사 마크 IIC로 나눠 보냈다는 기록입니다.",
    ["gretsch-country-gentleman","boss-bf-2",["twin","mesa-boogie-mark-iic"]]),
  E("Second Coming","studio",1994,1994,"스톤 로지스 2집 (1994년)","1990~91년 게펜 계약금으로 산 1959년산 레스폴 스탠더드에 퍼즈 페이스와 트윈을 썼습니다. 오렌지 앰프도 썼으나 모델은 OR120으로 추정될 뿐 확실하지 않습니다.",
    ["gibson-les-paul-standard","fuzzface","twin"],["orange-or120"]),
  E("Reunion tour","live",2012,2012,"스톤 로지스 재결성 공연 (2012년)","'Waterfall' 가사를 그려 넣은 검은 스트랫, 버디 가이 크라이베이비, 메사 론 스타 스페셜이 기록되어 있습니다.",
    ["fender-stratocaster","crybaby","mesa-lone-star-special"])],
 [W("John Squire"), EB("John Squire","john-squire"), {"title":"John Squire's Guitars and Gear - Ground Guitar","url":"https://www.groundguitar.com/john-squire/"}])

art("bernard-sumner","Bernard Sumner","버나드 섬너",["bernard sumner","버나드 섬너","joy division","조이 디비전","new order","뉴 오더","electronic","barney"],"기타 · 조이 디비전, 뉴 오더",
 "조이 디비전의 기타리스트였고 이언 커티스 사후 뉴 오더의 보컬·기타·키보드를 맡은 영국 음악가입니다.",
 [E("Unknown Pleasures","studio",1979,1979,"조이 디비전 데뷔 앨범 (1979년)","위키백과에 따르면 조이 디비전 시절 주력 기타는 깁슨 SG와 커스텀 셔골드 매스커레이더였습니다. SG의 세부 모델과 앰프는 자료에 없습니다.",
    ["gibson-sg-standard"],["shergold-masquerader"]),
  E("Love Will Tear Us Apart","studio",1980,1980,"조이 디비전 싱글 (1980년)","이퀴프보드는 이 곡에 에코 12현 어쿠스틱(레인저 XII)을 기록합니다.",
    ["eko-ranger-xii"]),
  E("New Order first US tour","live",1981,1981,"뉴 오더 첫 미국 투어 (1981년)","ES-335를 썼고 야마하 G-100 212 앰프가 기록되어 있습니다.",
    ["gibson-es-335","yamaha-g100-212"]),
  E("Blue Monday","studio",1983,1983,"뉴 오더 싱글 (1983년)","신스 베이스 라인에 모그 소스를 썼다는 기록입니다.",
    ["moog-source"])],
 [W("Bernard Sumner"), EB("Bernard Sumner","bernard-sumner")])

art("pat-smear","Pat Smear","팻 스미어",["pat smear","팻 스미어","germs","the germs","점스","nirvana","너바나","foo fighters","푸 파이터스"],"기타 · 점스, 너바나, 푸 파이터스",
 "LA 펑크 밴드 점스의 창단 기타리스트로, 너바나의 투어 기타리스트를 거쳐 푸 파이터스 멤버가 된 미국 음악가입니다.",
 [E("The Decline of Western Civilization","live",1979,1980,"다큐멘터리 영화 속 점스 공연 (1979~1980년 촬영)","이퀴프보드는 이 영화 속 점스 공연에서 깁슨 파이어버드를 쓴 것으로 기록합니다.",
    ["gibson-firebird"]),
  E("Live and Loud","live",1993,1993,"MTV 「Live and Loud」 (1993년 12월)","스트랫과 DS-2, 딜럭스 메모리 맨이 기록되어 있으며 메모리 맨은 'Endless, Nameless'에서 쓰였습니다. 앰프는 자료에 없습니다.",
    ["fender-stratocaster","ds2","ehx-deluxe-memory-man"]),
  E("MTV Unplugged in New York","live",1993,1993,"MTV 언플러그드 녹화 (1993년 11월)","너바나의 언플러그드 공연에서 하모니가 만든 버크 오언스 어쿠스틱을 썼습니다.",
    ["harmony-buck-owens-acoustic"]),
  E("Wasting Light","studio",2011,2011,"푸 파이터스 7집 (2011년)","거의 모든 곡에 펜더 블랙톱 바리톤 텔레캐스터를 썼다는 기록입니다.",
    ["fender-blacktop-baritone-telecaster"])],
 [W("Pat Smear"), EB("Pat Smear","pat-smear")])

art("chris-shiflett","Chris Shiflett","크리스 시플렛",["chris shiflett","크리스 시플렛","foo fighters","푸 파이터스","no use for a name","노 유즈 포 어 네임"],"기타 · 푸 파이터스",
 "1999년 푸 파이터스에 합류한 기타리스트로, 노 유즈 포 어 네임과 솔로 활동도 한 미국 음악가입니다.",
 [E("One by One Tour","live",2003,2003,"푸 파이터스 4집 투어 (2003년)","흰색 ES-335를 썼다는 기록입니다. 앰프는 자료에 없습니다.",
    ["gibson-es-335"]),
  E("Echoes, Silence, Patience & Grace Tour","live",2007,2008,"푸 파이터스 6집 투어 (2007~2008년)","2007년부터 드롭 D 튜닝용으로 레스폴 커스텀을 썼다는 기록입니다.",
    ["gibson-les-paul-custom"]),
  E("Chris Shiflett & the Dead Peasants","studio",2010,2010,"솔로 프로젝트 앨범 (2010년)","이퀴프보드는 이 앨범 시기에 복스 AC30HW2를 기록합니다. 기타는 자료에 없습니다.",
    ["vox-ac30"]),
  E("Wasting Light","studio",2011,2011,"푸 파이터스 7집 (2011년)","'Bridge Burning'에 레스폴 트래디셔널을 썼고, 이어진 투어에서 라인 6 M13을 썼다는 기록입니다.",
    ["gibson-les-paul-traditional"],["line6-m13"])],
 [W("Chris Shiflett"), EB("Chris Shiflett","chris-shiflett")])

art("josh-klinghoffer","Josh Klinghoffer","조시 클링호퍼",["josh klinghoffer","조시 클링호퍼","red hot chili peppers","레드 핫 칠리 페퍼스","dot hacker","닷 해커","the bicycle thief","pluralone"],"기타 · 레드 핫 칠리 페퍼스, 닷 해커",
 "2009~2019년 레드 핫 칠리 페퍼스의 기타리스트였고, 여러 밴드의 세션·투어 연주자로 활동한 미국 음악가입니다.",
 [E("The Bicycle Thief tour","live",1999,2000,"더 바이시클 시프 투어 (1999~2000년)","재규어를 썼고 1962년산 재규어를 예비 기타로 두었다는 기록입니다.",
    ["fender-jaguar"]),
  E("PJ Harvey tour","live",2004,2004,"PJ 하비 투어 (2004년)","에어라인 3P 레조글래스를 썼다는 기록입니다.",
    ["airline-3p-res-o-glas"]),
  E("I'm with You World Tour","live",2011,2013,"레드 핫 칠리 페퍼스 투어 (2011~2013년)","'네로'라 부른 검은 스트랫이 주력이었고, 1964년산 재규어와 그레치 화이트 펭귄, ES-335 '요기'도 썼습니다.",
    ["klinghoffer-nero-strat"],["fender-jaguar","gretsch-white-penguin","gibson-es-335"]),
  E("The Getaway World Tour","live",2016,2017,"레드 핫 칠리 페퍼스 투어 (2016~2017년)","위키백과에 따르면 2017년 초 기준 저음용 1970년대 마셜 메이저와 고음용 펜더 톤마스터 두 앰프로 투어했습니다. 머풀레타 퍼즈는 이퀴프보드 기록입니다.",
    ["klinghoffer-nero-strat","jhs-muffuletta",["marshall-major","fender-tone-master"]])],
 [W("Josh Klinghoffer"), EB("Josh Klinghoffer","josh-klinghoffer")])

art("robert-smith","Robert Smith","로버트 스미스",["robert smith","로버트 스미스","the cure","cure","더 큐어","큐어"],"기타 · 보컬 · 더 큐어",
 "더 큐어를 결성해 이끌어 온 보컬이자 기타리스트로, 밴드 곡 대부분을 쓴 영국 음악가입니다.",
 [E("Three Imaginary Boys","studio",1979,1979,"더 큐어 데뷔 앨범 (1979년)","울워스에서 산 '톱 20' 기타의 픽업을 재즈마스터에 옮겨 달아 썼다는 기록입니다. 앰프는 자료에 없습니다.",
    ["fender-jazzmaster"],["woolworth-top-20"]),
  E("Seventeen Seconds","studio",1980,1980,"더 큐어 2집 (1980년, 프로듀서 마이크 헤지스)","'A Forest'에 롤랜드 JC-120을 썼다는 기록입니다. 기타는 자료에 없습니다.",
    ["roland-jc-120"]),
  E("Wish","studio",1992,1992,"더 큐어 9집 (1992년)","깁슨 쳇 앳킨스 컨트리 젠틀맨과 보스 SD-1을 썼다는 기록입니다.",
    ["gibson-chet-atkins-country-gentleman","boss-sd-1"]),
  E("Bloodflowers","studio",2000,2000,"더 큐어 11집 (2000년)","보스 BD-2와 라인 6 플렉스톤 플러스가 이 시기 장비로 기록되어 있습니다. 기타는 자료에 없습니다.",
    ["boss-bd-2","line6-flextone-plus"])],
 [W("Robert Smith (musician)"), EB("Robert Smith","robert-smith")])

art("mick-jones","Mick Jones","믹 존스",["mick jones","믹 존스","the clash","clash","더 클래시","클래시","big audio dynamite","빅 오디오 다이너마이트"],"기타 · 더 클래시, 빅 오디오 다이너마이트",
 "더 클래시의 리드 기타리스트이자 조 스트러머와 함께 곡을 쓴 작곡가로, 이후 빅 오디오 다이너마이트를 결성한 영국 음악가입니다.",
 [E("The Clash","studio",1977,1977,"더 클래시 데뷔 앨범 (1977년)","P-90 레스폴 주니어를 썼고, 클래시 시절 마셜 플렉시를 썼다는 기록이 있으나 모델명은 자료에 없습니다.",
    ["gibson-les-paul-junior","marshall-amp-unspecified"]),
  E("Give 'Em Enough Rope","studio",1978,1978,"더 클래시 2집 (1978년)","1958년산 레스폴 스탠더드와 페이즈 90, 메사 부기 마크 I이 기록되어 있습니다.",
    ["gibson-les-paul-standard","mxr-phase-90","mesa-boogie-mark-i"]),
  E("London Calling","studio",1979,1979,"더 클래시 3집 (1979년)","페이즈 100과 메사 부기 마크 II, 4x12 캐비닛이 기록되어 있습니다. ES-175는 뮤직비디오에 나온 것으로, 녹음용 기타는 자료에 명시되어 있지 않습니다.",
    ["mxr-phase-100","mesa-boogie-mark-ii","m412"],["gibson-es-175"]),
  E("Sandinista!","studio",1980,1980,"더 클래시 4집 (1980년)","'Charlie Don't Surf'에 MXR 플랜저를 썼고, 롤랜드 SRE-555 테이프 에코가 이 시기 장비로 기록되어 있습니다.",
    ["mxr-flanger","roland-sre-555"])],
 [W("Mick Jones (The Clash)"), EB("Mick Jones","mick-jones")])

art("joe-strummer","Joe Strummer","조 스트러머",["joe strummer","조 스트러머","the clash","clash","더 클래시","클래시","the 101ers","the mescaleros","메스칼레로스"],"기타 · 보컬 · 더 클래시",
 "더 클래시의 보컬이자 리듬 기타리스트로, 그 전에는 101ers를, 후에는 메스칼레로스를 이끈 영국 음악가입니다.",
 [E("The 101ers","live",1974,1976,"101ers 활동기 (1974~1976년)","그레치 화이트 팰컨과 1960년대 회프너 베리신, 셀머 앰프를 썼다는 기록입니다.",
    ["gretsch-white-falcon","selmer-bassman"],["hofner-verythin"]),
  E("London Calling","studio",1979,1979,"더 클래시 3집 (1979년)","1966년산 텔레캐스터와 트윈 리버브를 썼고, 트윈은 1979년 말까지 썼다는 기록입니다.",
    ["strummer-1966-telecaster","twin"]),
  E("Vienna 1981","live",1981,1981,"빈 공연 (1981년)","1981년 인터뷰 기준으로 1966년산 텔레캐스터와 뮤직맨 HD-130 212 콤보를 썼습니다.",
    ["strummer-1966-telecaster","musicman-212-hd130"])],
 [W("Joe Strummer"), EB("Joe Strummer","joe-strummer")])

art("paul-weller","Paul Weller","폴 웰러",["paul weller","폴 웰러","the jam","더 잼","잼","the style council","스타일 카운슬","더 스타일 카운슬"],"기타 · 보컬 · 더 잼, 스타일 카운슬, 솔로",
 "더 잼과 스타일 카운슬을 이끌고 솔로로도 활동한 영국 싱어송라이터로, 리켄배커 기타로 잘 알려져 있습니다.",
 [E("Setting Sons","studio",1979,1979,"더 잼 4집 (1979년)","리켄배커 330과 피비 백스테이지 30이 이 시기(All Mod Cons 포함) 장비로 기록되어 있습니다.",
    ["rickenbacker-330","peavey-backstage-30"]),
  E("Absolute Beginners","studio",1981,1981,"더 잼 싱글 (1981년)","리히텐슈타인의 'Whaam!'을 본뜬 리켄배커 330을 쓴 것으로 기록됩니다. 앰프는 자료에 없습니다.",
    ["weller-whaam-rickenbacker"]),
  E("My Ever Changing Moods – Top of the Pops","live",1984,1984,"BBC 「톱 오브 더 팝스」 (1984년)","스타일 카운슬로 출연해 리켄배커 360F를 연주했습니다.",
    ["rickenbacker-360f"]),
  E("The Cost of Loving","studio",1987,1987,"스타일 카운슬 2집 (1987년)","이 시기 스트라토캐스터를 썼다는 기록입니다.",
    ["fender-stratocaster"])],
 [W("Paul Weller"), EB("Paul Weller","paul-weller")])

art("andy-gill","Andy Gill","앤디 길",["andy gill","앤디 길","gang of four","갱 오브 포"],"기타 · 갱 오브 포",
 "갱 오브 포의 기타리스트로 날카롭고 끊어지는 리듬 연주로 포스트펑크에 영향을 주었으며, 프로듀서로도 활동한 영국 음악가입니다.",
 [E("Entertainment!","studio",1979,1979,"갱 오브 포 데뷔 앨범 (1979년)","스트랫을 트랜지스터 앰프에 연결해 썼다는 기록이며, 앰프 모델은 자료에 없습니다.",
    ["fender-stratocaster"]),
  E("Solid Gold","studio",1981,1981,"갱 오브 포 2집 (1981년)","1981년 광고에 칼스브로 스팅레이 리드가 나오며, 같은 앰프를 쓴 「올드 그레이 휘슬 테스트」 출연은 연도가 자료에 없습니다.",
    ["fender-stratocaster","carlsbro-stingray-lead"]),
  E("Content","studio",2011,2011,"갱 오브 포 재결성 앨범 (2011년)","스트랫과 보스 SL-20을 썼고, 앰프는 피비 클래식 50 또는 블랙스타 아티산 30으로 기록되어 있어 하나로 확정되지 않습니다.",
    ["fender-stratocaster","boss-sl-20"],["peavey-classic-50","blackstar-artisan-30"])],
 [W("Andy Gill"), EB("Andy Gill","andy-gill")])

art("wilko-johnson","Wilko Johnson","윌코 존슨",["wilko johnson","윌코 존슨","dr. feelgood","dr feelgood","닥터 필굿"],"기타 · 닥터 필굿, 솔로",
 "닥터 필굿의 기타리스트로 피크 없이 손가락으로 치는 리듬·리드 연주로 펍 록을 대표했던 영국 음악가입니다.",
 [E("Down by the Jetty","studio",1975,1975,"닥터 필굿 데뷔 앨범 (1975년)","1974년에 산 로즈우드 지판 1962년산 텔레캐스터를 손가락으로 연주했고, PA 스피커로 개조한 HH 콤보를 썼다는 기록입니다. HH 모델명은 자료에 없습니다.",
    ["wilko-1962-telecaster","hh-combo"]),
  E("Stupidity","live",1976,1976,"닥터 필굿 라이브 앨범 (1976년)","같은 텔레캐스터와 HH 콤보를 썼으며, 1977년 4월 밴드를 떠났습니다.",
    ["wilko-1962-telecaster","hh-combo"])],
 [W("Wilko Johnson"), EB("Wilko Johnson","wilko-johnson")])

art("marc-bolan","Marc Bolan","마크 볼런",["marc bolan","마크 볼런","t. rex","t.rex","티렉스","tyrannosaurus rex","티라노사우루스 렉스"],"기타 · 보컬 · 티렉스",
 "티렉스를 이끈 영국의 싱어송라이터이자 기타리스트로, 글램 록의 대표 인물입니다.",
 [E("A Beard of Stars","studio",1970,1970,"티라노사우루스 렉스 마지막 앨범 (1970년)","시드 배럿에게서 산 페이즐리 무늬 흰색 스트랫으로 전기 기타 비중을 높였습니다. 앰프는 자료에 없습니다.",
    ["fender-stratocaster"]),
  E("T. Rex","studio",1970,1970,"티렉스 이름의 첫 앨범 (1970년)","앨범 표지에 나오는 개조한 빈티지 레스폴을 썼고, 같은 해 'Ride a White Swan'이 나왔습니다.",
    ["gibson-les-paul"]),
  E("Electric Warrior","studio",1971,1971,"티렉스 2집 (1971년)","앨범 표지에 뱀파워 리드마스터 100와트 헤드가 보인다는 기록입니다. 녹음에 쓴 기타는 자료에 명시되어 있지 않습니다.",
    ["vampower-leadmaster"])],
 [W("Marc Bolan"), EB("Marc Bolan","marc-bolan")])

art("hank-marvin","Hank Marvin","행크 마빈",["hank marvin","행크 마빈","the shadows","shadows","더 섀도스","섀도스"],"기타 · 더 섀도스",
 "더 섀도스의 리드 기타리스트로, 'Apache' 등 기타 연주곡으로 영국 기타 음악에 큰 영향을 준 음악가입니다.",
 [E("Apache","studio",1960,1960,"런던 EMI 애비 로드 스튜디오 (1960년 6월 17일)","1959년 클리프 리처드가 사 준 피에스타 레드 스트랫과 조 브라운에게서 빌린 이탈리아제 테이프 에코(메아치)를 썼습니다. 앰프는 자료에 없습니다.",
    ["marvin-fiesta-red-strat","meazzi-echo"]),
  E("NME Poll Winners' Concert","live",1961,1961,"웸블리 (1961년)","이퀴프보드는 이 공연에서 그레치 컨트리 젠틀맨을 쓴 것으로 기록하며, 복스 AC30은 1960년 10월부터 공연에 썼다는 기록입니다.",
    ["gretsch-country-gentleman","vox-ac30"]),
  E("Wonderful Life","studio",1964,1964,"영화 「원더풀 라이프」 (1964년)","번스 더블 식스 12현을 썼다는 기록인데 이퀴프보드는 1965년으로 적고 있어 연도는 엇갈립니다.",
    ["burns-double-six"])],
 [W("Hank Marvin"), W("Apache (instrumental)"), EB("Hank Marvin","hank-marvin")])

art("jeff-tweedy","Jeff Tweedy","제프 트위디",["jeff tweedy","제프 트위디","wilco","윌코","uncle tupelo","엉클 투펠로"],"기타 · 보컬 · 윌코, 엉클 투펠로",
 "엉클 투펠로를 거쳐 윌코를 이끌어 온 미국의 싱어송라이터이자 기타리스트입니다.",
 [E("A Ghost Is Born","live",2004,2004,"토론토 공연 (2004년)","러브톤 빅 치즈 퍼즈를 썼다는 기록이며, 위키백과는 복스 AC30을 그가 즐겨 쓰는 앰프로 적고 있습니다.",
    ["lovetone-big-cheese","vox-ac30"]),
  E("The Whole Love","studio",2011,2011,"윌코 8집 (2011년)","본인 말로 '거의 모든 것이 SG'였다고 하며, 1965년산 SG가 기록되어 있습니다. 1950년대 J-200, 에피폰 윌셔, 리켄배커 330도 썼습니다.",
    ["gibson-sg-standard"],["gibson-j-200","epiphone-wilshire","rickenbacker-330"])],
 [W("Jeff Tweedy"), EB("Jeff Tweedy","jeff-tweedy")])
