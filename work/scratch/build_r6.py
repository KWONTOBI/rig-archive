import json
EB="https://equipboard.com/pros/"
W="https://en.wikipedia.org/wiki/"
def src(t,u): return {"title":t,"url":u}
def era(title,kind,f,t,where,note,chain,other=None):
    return {"title":title,"kind":kind,"from":f,"to":t,"where":where,"note":note,"chain":chain,"other":other or []}
def art(id,name,ko,alias,role,blurb,eras,sources):
    return {"id":id,"name":name,"ko":ko,"alias":alias,"role":role,"part":"drums","country":"intl","blurb":blurb,"eras":eras,"sources":sources}

A=[]
A.append(art("joey-jordison","Joey Jordison","조이 조디슨",
 ["slipknot","슬립낫","murderdolls","머더돌스","scar the martyr","sinsaenum","jordison","조디슨"],
 "드럼 · 슬립낫, 머더돌스, 스카 더 마터",
 "슬립낫의 원년 드러머(#1)로 1~4집을 연주했고, 머더돌스·스카 더 마터·신사이넘에서도 활동했다.",
 [era("Iowa","live",2001,2002,"슬립낫 Iowa 시기 공연","Equipboard에 따르면 Iowa 시기 드럼 솔로 영상에서 OCDP가 만든 조디슨 전용 'Iowa' 키트를 썼다. 커뮤니티 제보 기반이라 세부 사양은 확인되지 않는다.",["ocdp-custom-kit"]),
  era("Download Festival 2004 (Metallica 대타)","live",2004,2004,"영국 도닝턴 다운로드 페스티벌, 2004년 6월","라스 울리히가 빠진 메탈리카 공연에서 13곡 중 8곡을 대신 연주했다. 라스의 Zildjian 심벌이 걸린 키트를 그대로 썼고, 하이햇은 Z Custom 14인치 Dyno Beat였다(Equipboard).",["zildjian-z-custom-dyno-beat-hihat"]),
  era("Slipknot / Murderdolls 'Women and Children Last' 시기 셋업","live",2010,2011,"2010년 말 Rhythm 인터뷰 기준","Pearl Reference 시리즈로 22x18 베이스 드럼 두 대, 랙탐 4개, 플로어탐 2개, 20x14 공 드럼, 14x6.5 Reference 스네어를 썼다. 심벌은 Paiste 2002(14인치 Wild 하이햇, Power 크래시, Wild 차이나, 22인치 Power 라이드)로, 이명 때문에 RUDE에서 2002로 바꿨다고 말했다. 페달은 Pearl Demon Drive 더블.",["pearl-reference","paiste-2002","pearl-demon-drive"]),
  era("Scar the Martyr","live",2013,2014,"스카 더 마터 활동 (Pearl 아티스트 페이지 2014년 셋업)","Pearl Reference Pure(피아노 블랙)로 22x18 베이스 드럼 두 대와 14x6.5 Reference 우드 스네어를 썼다.",["pearl-reference-pure"])],
 [src("Joey Jordison - Wikipedia",W+"Joey_Jordison"),src("Slipknot's Joey Jordison's drum setup in pictures - MusicRadar","https://www.musicradar.com/news/drums/slipknots-joey-jordisons-drum-setup-in-pictures-375412"),src("Joey Jordison's Gear - Equipboard",EB+"joey-jordison")]))

A.append(art("tomas-haake","Tomas Haake","토마스 하케",
 ["meshuggah","메슈가","haake","하케"],
 "드럼 · 메슈가",
 "스웨덴 익스트림 메탈 밴드 메슈가의 드러머이자 주요 작사가로, 폴리미터 연주로 알려져 있다.",
 [era("Koloss / The Ophidian Trek Tour","live",2012,2014,"2012~13년 유럽 투어 ('Bleed' 드럼 영상)","'Bleed' 드럼 영상에서 왼쪽에 Sabian 19인치 HHX Stage 크래시, 양쪽에 19인치 AAX X-Treme 차이나, 두 번째 크래시로 21인치 HHX Evolution 라이드를 썼다(Equipboard). 키트 모델은 확인되지 않는다.",["sabian-hhx","sabian-aax-xtreme-china"]),
  era("The Violent Sleep of Reason Tour","live",2016,2017,"2016년 Toontrack 'Tour Kit Rundown' 영상 기준","Sonor SQ2(마카사르 마감)에 14x6 Sonor Artist Bronze 스네어를 썼다. 위키백과 기재 셋업은 14·16·18인치 탐과 22x18 베이스 두 대, Sabian HHX 하이햇·크래시, AAXtreme 차이나, 15인치 HH 크래시 위에 얹은 19인치 Paragon 차이나, 크래시로 쓰는 22인치 Legacy 라이드다.",["sonor-sq2","sonor-artist-bronze-snare","sabian-hhx","sabian-aax-xtreme-china","sabian-paragon-china"])],
 [src("Tomas Haake - Wikipedia",W+"Tomas_Haake"),src("Tomas Haake's Gear - Equipboard",EB+"tomas-haake")]))

A.append(art("gavin-harrison","Gavin Harrison","개빈 해리슨",
 ["porcupine tree","포큐파인 트리","king crimson","킹 크림슨","the pineapple thief","파인애플 시프"],
 "드럼 · 포큐파인 트리, 킹 크림슨, 파인애플 시프",
 "2002년부터 포큐파인 트리, 2008년부터 킹 크림슨에서 연주한 영국 드러머로, 'Rhythmic Illusions' 등 교본을 썼다.",
 [era("The Incident Tour (Porcupine Tree)","live",2009,2010,"포큐파인 트리 활동 (2010년 11월 Rhythm 기사 기준)","Sonor SQ2(골든 마드론 마감)에 8·10·12인치 랙탐, 15·16인치 플로어탐, 22x17 베이스, 14x5 버치·12x5 메이플 스네어를 썼다. 심벌은 Zildjian 22인치 Swish Knocker, 16·12인치 Oriental China Trash, 13인치 K 하이햇, 20인치 K 라이드, A Custom 크래시, 18인치 Z Custom 차이나였고, 페달은 Axis A21 더블, Korg Wavedrum도 갖췄다. 기사에는 투어명이 명시되지 않는다.",["sonor-sq2","zildjian-k-hihat","zildjian-swish-knocker","zildjian-fx-oriental-china-trash","zildjian-k-cymbals","zildjian-a-custom","zildjian-z-custom-china","axis-a21"],["korg-wavedrum"])],
 [src("Gavin Harrison - Wikipedia",W+"Gavin_Harrison"),src("Gavin Harrison's drum setup revealed: Porcupine Tree's kit in pictures - MusicRadar","https://www.musicradar.com/news/drums/gavin-harrisons-drum-setup-revealed-porcupine-trees-kit-in-pictures-311329"),src("Gavin Harrison's Gear - Equipboard",EB+"gavin-harrison")]))

A.append(art("anika-nilles","Anika Nilles","아니카 닐레스",
 ["nevell","네벨","rush","러시","jeff beck","제프 벡","nilles","닐레스"],
 "드럼 · 솔로, 네벨, 러시 투어",
 "독일 드러머로 2017년 데뷔작 Pikalar를 냈고, 2022년 제프 벡 투어와 2026년 러시 'Fifty Something' 투어에서 연주했다.",
 [era("Rush – Fifty Something Tour","live",2026,2026,"러시 재결성 투어 (2026년 6월 시작)","Meinl이 공개한 투어 심벌은 시그니처 Lunar 하이햇·22인치 Lunar 라이드, 18인치 Deep Hats, 16·18인치 Pure Alloy 크래시, 19인치 Byzance Brilliant 크래시, 22인치 Byzance Vintage 크래시, 20인치 Byzance Dual 크래시 라이드, 18인치 Byzance Brilliant 차이나 등이다. 2017년부터 Tama 아티스트지만 이 투어의 키트 모델은 출처에 명시되지 않는다.",["meinl-byzance","meinl-pure-alloy"])],
 [src("Anika Nilles - Wikipedia",W+"Anika_Nilles"),src("Anika Nilles's Gear - Equipboard",EB+"anika-nilles")]))

A.append(art("dave-weckl","Dave Weckl","데이브 웨클",
 ["chick corea elektric band","칙 코리아 일렉트릭 밴드","dave weckl band","웨클"],
 "드럼 · 칙 코리아 일렉트릭 밴드, 데이브 웨클 밴드",
 "1985~1991년 칙 코리아 일렉트릭 밴드에서 활동한 퓨전 드러머로, 2000년 Modern Drummer 명예의 전당에 올랐다.",
 [era("Chick Corea Elektric Band","live",1985,1991,"칙 코리아 일렉트릭 밴드 활동","1983년부터 Yamaha 드럼을 썼고, 일렉트릭 밴드에서는 일렉트로닉스와 패드를 쓰느라 셋업이 달라졌다고 회고했다. 패드·모듈의 구체적 모델은 출처에 없다.",["yamaha-drum-kit"]),
  era("Yamaha 30주년 셋업 (어쿠스틱/퓨전 킷)","live",2015,2015,"2015년 3월 MusicRadar 인터뷰 기준","Yamaha PHX에 18x16 베이스, 12x8·14x13·16x15 탐, 14x5.5 황동 30주년 시그니처 스네어를 썼고 퓨전 킷은 20~22인치 베이스로 바꾼다. 심벌은 Sabian HHX Legacy(22인치 헤비 라이드·20인치 라이드·14인치 하이햇)와 HHX Evolution 크래시·차이나·스플래시다.",["yamaha-phx","yamaha-weckl-snare","sabian-hhx"])],
 [src("Dave Weckl - Wikipedia",W+"Dave_Weckl"),src("Dave Weckl's kit in detail - MusicRadar","https://musicradar.com/news/drums/dave-weckls-kit-in-detail-drums-cymbals-and-gear-618487"),src("Dave Weckl's Gear - Equipboard",EB+"dave-weckl")]))

A.append(art("simon-phillips","Simon Phillips","사이먼 필립스",
 ["toto","토토","protocol","프로토콜","phillips"],
 "드럼 · 토토, 솔로(Protocol), 세션",
 "영국 출신 세션 드러머로 제프 벡 'There & Back'(1980), 더 후 1989년 투어에 참여했고 1992~2014년 토토의 드러머였다.",
 [era("Falling in Between Live (Toto)","live",2007,2008,"토토 Falling in Between 투어","토토의 'Falling In Between Live' 영상에서 Tama Starclassic Bubinga 키트를 연주했다(Equipboard).",["tama-starclassic-bubinga"]),
  era("Protocol 시기 셋업 (공식 사이트 장비 목록)","live",2022,2026,"공식 사이트 gear 페이지 기준","공식 사이트는 Tama STAR·Starclassic·Bubinga 등 여섯 가지 키트 구성(24인치 베이스 두 대, 20인치 공 드럼, 10~18인치 탐, Octoban)을 싣고 있으나 어느 것이 현용인지는 밝히지 않는다. 심벌은 1979년 무렵의 24인치 Zildjian Swish Knocker와 Armand 라이드·크래시·하이햇이고, 페달은 Iron Cobra 두 대다.",["tama-star","tama-octobans","zildjian-swish-knocker","zildjian-armand"])],
 [src("Simon Phillips (drummer) - Wikipedia",W+"Simon_Phillips_(drummer)"),src("Gear - Simon Phillips official site","https://www.simon-phillips.com/gear"),src("Simon Phillips's Gear - Equipboard",EB+"simon-phillips")]))

A.append(art("marco-minnemann","Marco Minnemann","마르코 미네만",
 ["the aristocrats","아리스토크랫츠","steven wilson","스티븐 윌슨","joe satriani","조 새트리아니","necrophagist","minnemann"],
 "드럼 · 디 아리스토크랫츠, 스티븐 윌슨, 조 새트리아니",
 "독일 드러머로 거스리 고번·브라이언 벨러와 디 아리스토크랫츠를 결성했고 스티븐 윌슨과 조 새트리아니의 앨범에 참여했다.",
 [era("Culture Clash (The Aristocrats)","live",2013,2014,"디 아리스토크랫츠 2집 시기 (2014년 6월 Rhythm 기사)","탐 4개(10·12·16·18인치)와 24인치 킥, 스네어 두 대의 비교적 작은 킷이며, 새트리아니 투어나 집에서는 8인치 탐과 공 드럼을 더한다. 스네어는 Noble & Cooley 14x7 솔리드 메이플과 Ludwig Supraphonic 14x5(또는 6)이다. 기사에는 셸·심벌 브랜드가 나오지 않는다.",["noble-cooley-solid-maple-snare","ludwig-supraphonic-400"])],
 [src("Marco Minnemann - Wikipedia",W+"Marco_Minnemann"),src("Marco Minnemann's drum setup in pictures - MusicRadar","https://www.musicradar.com/news/drums/marco-minnemanns-drum-setup-in-pictures-601481"),src("Marco Minnemann's Gear - Equipboard",EB+"marco-minnemann")]))

A.append(art("matt-garstka","Matt Garstka","맷 가르스트카",
 ["animals as leaders","애니멀스 애즈 리더스","aal","garstka"],
 "드럼 · 애니멀스 애즈 리더스",
 "2012년 애니멀스 애즈 리더스에 합류해 The Joy of Motion(2014), The Madness of Many(2016), Parrhesia(2022)를 녹음한 미국 드러머다.",
 [era("The Joy of Motion ('Tooth and Claw' 플레이스루)","studio",2014,2014,"애니멀스 애즈 리더스 'Tooth and Claw' 드럼 플레이스루 영상","Meinl 18인치 Byzance Vintage Trash Crash를 Byzance Traditional 차이나 위에 얹은 스택, Byzance Extra Dry Dual 크래시 두 장, 16인치 Extra Dry Medium Thin 하이햇을 썼다(Equipboard). 키트 모델은 영상 출처에 명시되지 않는다.",["meinl-byzance"])],
 [src("Matt Garstka - Wikipedia",W+"Matt_Garstka"),src("Matt Garstka's Gear - Equipboard",EB+"matt-garstka")]))

A.append(art("eloy-casagrande","Eloy Casagrande","엘로이 카사그란데",
 ["sepultura","세풀투라","slipknot","슬립낫","casagrande"],
 "드럼 · 세풀투라, 슬립낫",
 "2011~2024년 세풀투라의 드러머였고 2024년 4월 제이 와인버그의 후임으로 슬립낫에 합류한 브라질 드러머다.",
 [era("Here Comes the Pain Tour (Slipknot 25주년)","live",2024,2025,"슬립낫 북미 투어 등","TAMA가 밝힌 바로는 A·B 두 세트의 Tama Starclassic Bubinga/Maple로 투어 전 공연을 했다. 2025년 4월 공개된 Paiste 셋업은 15인치 Masters Dark 하이햇, 20인치 2002 Wild·Formula 602 ME·Masters Dark 크래시, 20인치 2002 Novo 차이나, 20인치 2002 Power 라이드, 10인치 2002 Mega Bell 등이다.",["tama-starclassic-bubinga","paiste-2002","paiste-formula-602","paiste-masters"])],
 [src("Eloy Casagrande - Wikipedia",W+"Eloy_Casagrande"),src("Slipknot's Eloy Casagrande: Paiste cymbal setup rundown - Blabbermouth","https://blabbermouth.net/news/slipknots-eloy-casagrande-paiste-cymbal-setup-rundown"),src("Eloy Casagrande's Gear - Equipboard",EB+"eloy-casagrande")]))

A.append(art("gene-hoglan","Gene Hoglan","진 호글란",
 ["dark angel","다크 엔젤","death","데스","strapping young lad","스트래핑 영 래드","testament","테스타먼트","dethklok","데스클록","the atomic clock"],
 "드럼 · 다크 엔젤, 데스, 스트래핑 영 래드, 테스타먼트",
 "'아토믹 클록'이라는 별명의 미국 메탈 드러머로 다크 엔젤, 데스, 스트래핑 영 래드, 테스타먼트, 데스클록에서 연주했다.",
 [era("Dark Angel · Death · Strapping Young Lad 시기","studio",1986,2015,"Darkness Descends(1986)부터 2015년 무렵까지","DVD 'The Atomic Clock'에서 1980년대부터 Camco 킥 페달을 써 왔다고 말했고, 위키백과도 2015~16년까지 Camco 페달 두 대를 썼다고 적는다. 이 시기 키트 브랜드는 출처에서 시기별로 확인되지 않는다.",["camco-pedal"]),
  era("Testament – Brotherhood of the Snake / Titans of Creation","studio",2016,2021,"테스타먼트 복귀 기간(2011~2022) 후반","위키백과 기재 셋업은 Pearl Reference(카본 미스트) 24x16 베이스 두 대, 12x10·14x12 탐, 18x16 플로어탐, 14x8 황동 스네어, Sabian AAX·Paragon·HH 심벌이며, 2015~16년부터 Pearl Eliminator Redline 페달 두 대를 쓴다. 키트를 앨범별로 특정한 출처는 없다.",["pearl-reference","sabian-aa","pearl-eliminator-redline"])],
 [src("Gene Hoglan - Wikipedia",W+"Gene_Hoglan"),src("Gene Hoglan's Gear - Equipboard",EB+"gene-hoglan")]))

A.append(art("vinnie-paul","Vinnie Paul","비니 폴",
 ["pantera","판테라","damageplan","데미지플랜","hellyeah","헬예","vinnie paul abbott"],
 "드럼 · 판테라, 데미지플랜, 헬예",
 "동생 다임백 대럴과 판테라를 결성한 미국 드러머로, 데미지플랜과 헬예에서도 활동했다(2018년 사망).",
 [era("Cowboys from Hell / Vulgar Display of Power","studio",1990,1992,"판테라 메이저 데뷔기","이 두 앨범에서 Tama 드럼을 썼다(위키백과; 일본어판은 활동 영상 근거로 1992년 무렵까지 Tama라고 적음). 심벌은 경력 내내 Sabian이었고, 20인치 AA Metal-X 차이나는 Cowboys from Hell 때부터 썼다는 Equipboard 제보가 있다.",["tama-kit","sabian-aa"]),
  era("Far Beyond Driven","studio",1994,1996,"판테라 Far Beyond Driven ~ The Great Southern Trendkill","Far Beyond Driven에서는 Remo 드럼을 썼고, The Great Southern Trendkill(1996)까지 Remo를 후원받았다(위키백과).",["remo-drum-kit","sabian-aa"]),
  era("The Great Southern Trendkill ~ Damageplan","live",1996,2004,"판테라 후기 투어, 데미지플랜 New Found Power","1996~2008년 Pearl을 후원받았다. Equipboard는 ddrum 이전 키트로 스네이크스킨 랩의 Pearl MRX Masters(24x20 베이스 두 대, 14·15인치 탐, 18x16 플로어탐)를 든다. 공연에서는 트리거 샘플을 마이크 소리와 섞었다.",["pearl-masters-custom","sabian-aa"]),
  era("Hellyeah – Stampede ~ Undeniable","live",2010,2018,"헬예 활동","2008년 ddrum으로 바꿨고 2010년부터 ddrum 비니 폴 시그니처 키트에 Evans 헤드, ddrum 하드웨어, Roland 일렉트로닉스를 썼다(위키백과).",["ddrum-vinnie-paul-kit","sabian-aa"])],
 [src("Vinnie Paul - Wikipedia",W+"Vinnie_Paul"),src("ヴィニー・ポール - Wikipedia (일본어)","https://ja.wikipedia.org/wiki/%E3%83%B4%E3%82%A3%E3%83%8B%E3%83%BC%E3%83%BB%E3%83%9D%E3%83%BC%E3%83%AB"),src("Vinnie Paul's Gear - Equipboard",EB+"vinnie-paul")]))

A.append(art("igor-cavalera","Igor Cavalera","이고르 카발레라",
 ["iggor cavalera","이거 카발레라","sepultura","세풀투라","cavalera conspiracy","카발레라 컨스피러시","mixhell","petbrick"],
 "드럼 · 세풀투라, 카발레라 컨스피러시",
 "형 맥스와 1984년 세풀투라를 결성한 브라질 드러머로, Chaos A.D.와 Roots의 부족 리듬으로 알려져 있다.",
 [era("Chaos A.D.","studio",1993,1993,"세풀투라 5집 (프로듀서 앤디 월리스)","앤디 월리스의 권유로 수십 개의 스네어·심벌을 시험하는 대신 자신의 라이브 킷을 그대로 스튜디오에 가져갔다. 거의 30년간 Zildjian 심벌을 썼다고 했으나(2017년), 당시 드럼 브랜드는 확인되지 않는다(시기순으로 Sonor, Mapex, Pearl을 썼다고만 밝힘).",["zildjian-cymbals"]),
  era("Return to Roots Tour (Max & Iggor Cavalera)","live",2016,2017,"Roots 20주년 재현 투어","라이브에서 한 번도 연주하지 않던 'Itsari'의 부족 파트를 킷에서 트리거하는 Roland SPD-SX로 재현했다. 2017년 12월 인터뷰 당시 드럼은 Pearl, 심벌은 Zildjian이었다.",["pearl-kit","zildjian-cymbals"],["roland-spd-sx"]),
  era("Yamaha Absolute Hybrid Maple (로우라이더 셋업)","live",2018,2019,"2018년 8월 Yamaha 계약 발표 이후","핑크 샴페인 스파클 마감의 Yamaha Absolute Hybrid Maple로 바꿨다. Equipboard 기준 20x16 베이스 두 대, 10x7·16x14 탐, 18x16 플로어탐, 14x6 스네어다.",["yamaha-absolute-hybrid-maple"])],
 [src("Igor Cavalera - Wikipedia",W+"Igor_Cavalera"),src("Iggor Cavalera talks Roots, rhythms and the future - MusicRadar","https://www.musicradar.com/news/iggor-cavalera-talks-roots-rhythms-and-the-future"),src("Former Sepultura drummer Igor Cavalera announces new drum endorsement with Yamaha - Blabbermouth","https://blabbermouth.net/news/former-sepultura-drummer-igor-cavalera-announces-new-drum-endorsement-with-yamaha"),src("Igor Cavalera's Gear - Equipboard","https://equipboard.com/igor-graziano-cavalera")]))

A.append(art("chris-adler","Chris Adler","크리스 애들러",
 ["lamb of god","램 오브 갓","burn the priest","번 더 프리스트","megadeth","메가데스","firstborne"],
 "드럼 · 램 오브 갓, 메가데스",
 "램 오브 갓(전신 번 더 프리스트)의 공동 창립 드러머로, 2016년 메가데스의 Dystopia를 녹음했다.",
 [era("Burn the Priest / New American Gospel","studio",1999,2000,"번 더 프리스트 데뷔작, 램 오브 갓 1집","Metal Underground 인터뷰에서 이 두 앨범을 Pearl Prestige Select 키트로 녹음했다고 말했다.",["pearl-prestige-select"]),
  era("Ashes of the Wake 이후 (Lamb of God)","live",2004,2019,"램 오브 갓 투어","'2004년 이후 전 세계에서 쓴 키트 대부분은 Mapex Saturn'이라고 말했다. 심벌은 Meinl로, 24인치 Byzance Pure Metal 시그니처 라이드를 함께 개발했다.",["mapex-saturn","meinl-byzance"]),
  era("Dystopia (Megadeth)","studio",2016,2016,"메가데스 15집","데이브 머스테인이 램 오브 갓용 스네어 소리가 메가데스에 맞지 않는다고 해서 Mapex Black Panther 14x6 'Wraith'(맷 핼펀 모델)를 썼다(Blabbermouth 인터뷰, Equipboard 인용).",["mapex-saturn","mapex-black-panther-wraith","meinl-byzance"])],
 [src("Chris Adler - Wikipedia",W+"Chris_Adler"),src("Chris Adler's Gear - Equipboard",EB+"chris-adler")]))

A.append(art("brann-dailor","Brann Dailor","브랜 데일러",
 ["mastodon","마스토돈","today is the day","arcadea","dailor"],
 "드럼·보컬 · 마스토돈",
 "미국 메탈 밴드 마스토돈의 드러머 겸 보컬로, Remission(2002)부터 Hushed and Grim(2021)까지 연주했다.",
 [era("Blood Mountain 시기 (랜디 로즈 트리뷰트 키트)","live",2005,2007,"마스토돈 활동","랜디 로즈를 기려 폴카 도트로 칠한 Tama Superstar Custom을 2005~2007년에 만들어 썼고, 2025년 11월 리허설 영상에서도 쓰였다(Equipboard).",["tama-superstar-custom"]),
  era("The Hunter UK Tour","live",2011,2012,"마스토돈 영국 투어 (2012년 2월 Rhythm 기사)","Tama Starclassic Bubinga 22x18 베이스, 10·12·13인치 탐, 16x16 플로어탐에 14x6 Starphonic 황동 스네어를 썼다. 심벌은 Meinl 14인치 Mb20 Heavy Soundwave 하이햇, 18·20인치 Mb20 Heavy 크래시, 22인치 Mb8 Medium 라이드였고, 페달은 Tama Speed Cobra 더블이다.",["tama-starclassic-bubinga","tama-starphonic-brass","meinl-mb20","meinl-mb8","tama-speed-cobra"]),
  era("Emperor of Sand","studio",2017,2017,"'The Making of Emperor of Sand' 영상","녹음 메이킹 영상에서 Meinl 22인치 Byzance Jazz China Ride가 보인다(Equipboard).",["meinl-byzance"])],
 [src("Brann Dailor - Wikipedia",W+"Brann_Dailor"),src("Brann Dailor's Mastodon drum setup in pictures - MusicRadar","https://www.musicradar.com/news/drums/brann-dailors-mastodon-drum-setup-in-pictures-528024"),src("Brann Dailor's Gear - Equipboard",EB+"brann-dailor")]))

A.append(art("abe-cunningham","Abe Cunningham","에이브 커닝햄",
 ["deftones","데프톤즈","cunningham"],
 "드럼 · 데프톤즈",
 "1990년대 초부터 데프톤즈의 드러머로 Adrenaline(1995)부터 Private Music(2025)까지 연주했다.",
 [era("Saturday Night Wrist 시기","live",2006,2007,"2007년 Modern Drummer 기사 기준","오랜 Tama·Zildjian 아티스트로 경력 대부분 비슷한 셋업을 유지했다(위키백과). 2007년 Modern Drummer에 24인치 Zildjian A Medium 라이드가 언급된다(Equipboard). 당시 키트 모델은 확인되지 않는다.",["tama-kit","zildjian-a-cymbals"])],
 [src("Abe Cunningham - Wikipedia",W+"Abe_Cunningham"),src("Abe Cunningham's Gear - Equipboard",EB+"abe-cunningham")]))

A.append(art("tre-cool","Tré Cool","트레 쿨",
 ["green day","그린 데이","tre cool","frank edwin wright iii","foxboro hot tubs"],
 "드럼 · 그린 데이",
 "1990년부터 그린 데이의 드러머로 Kerplunk!(1991)부터 Saviors(2024)까지 연주했다.",
 [era("Dookie","studio",1993,1994,"그린 데이 메이저 데뷔작과 투어","1993년에 산 Noble & Cooley 7x14 스네어를 Dookie 투어까지 집중적으로 썼다(사진 근거). 사용자 사진 기준으로 Dookie~Warning 녹음에 DW Collector's 키트를 썼다는 제보도 있다.",["dw-collectors","noble-cooley-solid-maple-snare"]),
  era("Nimrod Tour","live",1997,1998,"Nimrod 투어","Modern Drummer 인터뷰에서 Slingerland가 '내가 쳐 본 최고의 드럼'이라 했고 1997~98년에 Studio King을 썼다. 이 시기 DW를 썼다는 사진 제보와는 엇갈린다.",["slingerland-studio-king"]),
  era("21st Century Breakdown","studio",2009,2010,"21st Century Breakdown 녹음과 투어","Reverb 영상에서 이 앨범과 투어에 Leedy 드럼을 썼다고 언급된다(Equipboard).",["leedy-kit"]),
  era("Revolution Radio","live",2016,2017,"Revolution Radio 활동","2016년 가을 마호가니 셸에 메이플 보강 링을 넣은 SJC 'Cookies & Cream' 키트를 골랐다(Equipboard).",["sjc-custom-kit"])],
 [src("Tré Cool - Wikipedia",W+"Tr%C3%A9_Cool"),src("Tré Cool's Gear - Equipboard",EB+"tre-cool")]))

A.append(art("josh-freese","Josh Freese","조시 프리즈",
 ["the vandals","반달스","a perfect circle","어 퍼펙트 서클","nine inch nails","나인 인치 네일스","devo","디보","foo fighters","푸 파이터스","freese"],
 "드럼 · 반달스, 어 퍼펙트 서클, 나인 인치 네일스, 디보, 푸 파이터스",
 "LA 세션 드러머로 반달스(1989~), 건즈 앤 로지스(1997~99), 어 퍼펙트 서클, 나인 인치 네일스, 디보, 푸 파이터스(2023~25)에서 연주했다.",
 [era("Foo Fighters","live",2023,2025,"푸 파이터스 정식 드러머 시기","Paiste 웹사이트의 푸 파이터스 셋업은 15인치 2002 Sound Edge 하이햇, 19·20인치 2002 크래시, 22인치 Signature Dark Energy Mk II·Signature Power 라이드, 20인치 PST X Swiss 크래시다. DW 아티스트 셋업은 블랙 래커 메이플 Collector's(6x14 황동 스네어, 18x24 킥)이지만 이 투어와의 연결은 출처에 명시되지 않는다.",["dw-collectors","paiste-2002","paiste-signature"])],
 [src("Josh Freese - Wikipedia",W+"Josh_Freese"),src("Josh Freese's Gear - Equipboard",EB+"josh-freese")]))

A.append(art("matt-helders","Matt Helders","맷 헬더스",
 ["arctic monkeys","악틱 몽키스","helders"],
 "드럼 · 악틱 몽키스",
 "셰필드 출신으로 악틱 몽키스의 모든 정규작에서 드럼을 쳤고, 이기 팝의 Post Pop Depression(2016)에도 참여했다.",
 [era("Suck It and See World Tour","live",2011,2012,"2011년 10월 29일 런던 O2 아레나 등","2011/12 월드 투어에서 유니언잭 무늬의 Premier 키트를 썼고, O2 아레나 'Brick by Brick'에서는 1970년식 Ludwig Black Beauty 14x6.5 스네어가 보인다(Equipboard).",["premier-union-jack-kit","ludwig-black-beauty"]),
  era("AM","live",2013,2014,"'R U Mine' 고프로 영상, 'Arabella' 영상","AM 시기에 Zildjian 20인치 K 크래시 라이드와 왼쪽 18인치 K Dark Thin 크래시를 썼다. 초기 앨범에서는 A 크래시 라이드를 썼다고 한다(Equipboard).",["ludwig-black-beauty","zildjian-k-cymbals"])],
 [src("Matt Helders - Wikipedia",W+"Matt_Helders"),src("Matt Helders's Gear - Equipboard",EB+"matt-helders")]))

A.append(art("larry-mullen-jr","Larry Mullen Jr.","래리 멀런 주니어",
 ["u2","유투","larry mullen","멀런"],
 "드럼 · U2",
 "1976년 더블린 자택 부엌에서 U2를 결성한 드러머로, 밴드의 모든 정규작에서 연주했다.",
 [era("Boy / October","live",1980,1982,"초기 U2 공연 (U2 Magazine 1982년 2월호)","1976~80년 사진에는 Premier Olympic이 보이고, 1982년 2월 기준 키트는 싱글 헤드의 올블랙 Tama Fiberstar(24인치 킥, 16·18인치 플로어탐)였다. 스네어는 Ludwig 14인치 스틸(October 투어의 LM402로 추정), 심벌은 Zildjian, 하이햇 페달은 Premier Trilock.",["tama-fibrestar","ludwig-supraphonic-402","zildjian-cymbals"]),
  era("PopMart Tour","live",1997,1998,"PopMart 투어","주 스네어는 Brady Jarrah Block 14x6.5였다(때로 Jarrah 플라이 스네어). 키트는 360° 투어 이전까지 쓴 Yamaha Maple Custom 또는 Beech Custom 계열로, 투어별 모델은 특정되지 않는다.",["yamaha-drum-kit","brady-jarrah-block"]),
  era("Vertigo Tour","live",2005,2006,"Vertigo 투어","주 스네어는 Brady Sheoak Block 14x7였고, 하이햇 왼쪽에 16x14 플로어탐을 더 두었다(위키백과).",["yamaha-drum-kit","brady-sheoak-block"]),
  era("U2 360° Tour","live",2009,2011,"U2 360° 투어","이때부터 실버 스파클 Yamaha PHX를 쓰고, 스네어는 Ludwig Hammered Black Beauty 14x6.5, 사이드 스네어로 Yamaha 피터 어스킨 10인치를 둔다. 심벌은 Paiste Signature(파워 크래시, 22인치 파워 라이드, 14인치 헤비 하이햇).",["yamaha-phx","ludwig-black-beauty","paiste-signature"])],
 [src("Larry Mullen Jr. - Wikipedia",W+"Larry_Mullen_Jr."),src("Larry Mullen Jr.'s Gear - Equipboard",EB+"larry-mullen-jr")]))

A.append(art("philip-selway","Philip Selway","필립 셀웨이",
 ["phil selway","radiohead","라디오헤드","selway"],
 "드럼 · 라디오헤드, 솔로",
 "라디오헤드의 드러머로 록 드럼과 전자 퍼커션을 섞어 연주하며, 솔로 앨범 Familial(2010) 등을 냈다.",
 [era("Pablo Honey 프로모션","live",1993,1993,"MTV Beach House 'Anyone Can Play Guitar' 공연","1993년 MTV Beach House 공연 영상에서 DW Collector's 키트가 보인다(Equipboard).",["dw-collectors"]),
  era("Hail to the Thief / In Rainbows Tours","live",2003,2008,"2003년 6월 5일 뉴욕 등","OK Computer 시기부터 The King of Limbs까지 Premier Signia Marquis 키트를 썼다. 2003년 'Sit Down. Stand Up' 공연에서 스네어에 ddrum 트리거가 보이며, 두 투어에서 Roland SPD-20 패드를 썼다(Equipboard).",["premier-signia-marquis","roland-spd-20"]),
  era("The King of Limbs","live",2011,2012,"The King of Limbs 앨범·투어 (세컨드 드러머 클라이브 디머)","Premier를 쓴 마지막 시기로, 이후 Gretsch로 바꿨다. 신문 사진에 Elektron Machinedrum이 보여 이 앨범에 쓰였을 가능성이 거론된다(Equipboard, 확인 필요).",["premier-signia-marquis"],["elektron-machinedrum"])],
 [src("Philip Selway - Wikipedia",W+"Philip_Selway"),src("Philip Selway's Gear - Equipboard",EB+"philip-selway")]))

A.append(art("dominic-howard","Dominic Howard","도미닉 하워드",
 ["dom howard","muse","뮤즈","howard"],
 "드럼 · 뮤즈",
 "1994년부터 뮤즈의 드러머로 활동한 영국 드러머로, 왼손잡이 셋업을 쓴다.",
 [era("Origin of Symmetry ('New Born')","live",2001,2002,"'New Born' 뮤직비디오, Origin of Symmetry·Hullabaloo 시기","'New Born' 영상에서 매트 블랙 Pearl Masters에 Ludwig Black Beauty 6.5x14 스네어를 썼다. 이 시기 Zildjian 13인치 A Custom 하이햇과 22인치 K Custom 라이드를 썼다(Equipboard).",["pearl-masters-custom","ludwig-black-beauty","zildjian-a-custom","zildjian-k-cymbals"]),
  era("Absolution","live",2003,2004,"'Time Is Running Out' 뮤직비디오, Absolution 투어","'Time Is Running Out' 영상에서 Yamaha 키트와 Yamaha 14x5.5 황동 스네어를 썼고, Absolution 투어에서 20인치 Oriental Crash of Doom을 썼다(Equipboard).",["yamaha-drum-kit","zildjian-crash-of-doom"]),
  era("The Resistance Tour","live",2009,2010,"The Resistance 투어 (2010년 12월 Rhythm 기사)","Tama에서 DW로 바꿔 다마스크 마감 DW Collector's(22x20 킥, 12x8·14x14·16x16 탐, 14x6.5 Collector's 스네어)를 썼다. 심벌은 Zildjian 14인치 Special Dry 하이햇, 18인치 K Fast 크래시, 19인치 A Custom 크래시, 18인치 오리엔탈 차이나, 22인치 K Medium 라이드이며, 킥·스네어 트리거로 Roland TD-20KX를 울렸다.",["dw-collectors","zildjian-k-cymbals","zildjian-a-custom"],["roland-td-20"]),
  era("Simulation Theory","studio",2018,2018,"뮤즈 8집 녹음","Yamaha Recording Custom(24x14 킥)과 Yamaha 14x6.5 스네어로 녹음했고, 이 시기 Zildjian 19인치 K Sweet 크래시를 썼다(Equipboard).",["yamaha-recording-custom","zildjian-k-cymbals"])],
 [src("Dominic Howard - Wikipedia",W+"Dominic_Howard"),src("Muse's drum setup revealed: Dom Howard's kit in pictures - MusicRadar","https://www.musicradar.com/news/drums/muses-drum-setup-revealed-dom-howards-kit-in-pictures-318882"),src("Dominic Howard's Gear - Equipboard",EB+"dominic-howard")]))

A.append(art("jay-weinberg","Jay Weinberg","제이 와인버그",
 ["slipknot","슬립낫","e street band","이 스트리트 밴드","against me!","suicidal tendencies","weinberg"],
 "드럼 · 슬립낫, 브루스 스프링스틴 E 스트리트 밴드(대타)",
 "맥스 와인버그의 아들로 2009년 E 스트리트 밴드에서 아버지를 대신했고, 2014~2023년 슬립낫의 드러머였다.",
 [era("Working on a Dream Tour (Bruce Springsteen)","live",2009,2009,"E 스트리트 밴드, 아버지 대신 출연","스프링스틴 투어에서 DW Collector's 키트를 썼다는 영상 제보가 있다(Equipboard).",["dw-collectors"]),
  era(".5: The Gray Chapter Tour","live",2014,2016,"2014년 Knotfest(슬립낫 첫 공연)부터","SJC가 만든 거대한 더블 베이스 키트 두 세트로, 'A-Rig'는 미러 마감 메이플, 'B-Rig'는 착색 부빙가 셸이며 탐 5개·마칭 스네어·공 드럼을 갖췄다. SJC 48겹 메이플 벤티드 스네어(14x6) 첫 버전도 2015년 무렵 만들어졌다.",["sjc-custom-kit","sjc-weinberg-snare"]),
  era("We Are Not Your Kind Tour","live",2019,2020,"슬립낫 6집 투어","2019년 'We Are Not Your Kind' SJC 커스텀 키트를 썼다(Equipboard). 슬립낫 시기 Zildjian 셋업은 14인치 A Custom Projection 하이햇, 20인치 Oriental Crash of Doom, 19인치 A Ultra Hammered 차이나, 11인치 K Custom Hybrid 스플래시 등이고, 페달은 DW 9000 싱글 두 대다.",["sjc-custom-kit","sjc-weinberg-snare","zildjian-crash-of-doom","zildjian-a-ultra-hammered-china","zildjian-k-custom-hybrid","dw-9000-pedal"])],
 [src("Jay Weinberg - Wikipedia",W+"Jay_Weinberg"),src("Jay Weinberg reflects on his first official Slipknot drum set - Blabbermouth","https://blabbermouth.net/news/jay-weinberg-reflects-on-his-first-official-slipknot-drum-set"),src("Slipknot's Jay Weinberg on his SJC 48-ply vented maple signature snare - MusicRadar","https://musicradar.com/news/Slipknot-Jay-Weinberg-interview-SJC-48-ply-vented-snare"),src("Jay Weinberg's Gear - Equipboard",EB+"jay-weinberg")]))

A.append(art("ilan-rubin","Ilan Rubin","일란 루빈",
 ["nine inch nails","나인 인치 네일스","paramore","파라모어","angels & airwaves","the new regime","foo fighters","푸 파이터스","lostprophets","rubin"],
 "드럼 · 나인 인치 네일스, 파라모어(세션), 푸 파이터스",
 "로스트프로페츠, 나인 인치 네일스(2008~2025), 엔젤스 앤 에어웨이브스를 거쳐 2025년 푸 파이터스에 합류한 미국 멀티 연주자다.",
 [era("Paramore Tour","live",2013,2013,"파라모어 4집 투어 (2013년 7월 Rhythm 기사)","Q Drum Co. 구리 셸 키트(메이플 보강 후프)로 13x9 랙탐, 16·18인치 플로어탐, 24x16 킥(평소 26x16), 14x6.5 황동 스네어를 썼다. 심벌은 Zildjian 24인치 K Light 라이드, 15인치 K Light 하이햇, 20~21인치 K 크래시 라이드이고 페달은 DW 5000.",["q-drum-co-copper-kit","zildjian-k-light-hihat","zildjian-k-cymbals","dw-5000-pedal"])],
 [src("Ilan Rubin - Wikipedia",W+"Ilan_Rubin"),src("Ilan Rubin's Paramore drum setup in pictures - MusicRadar","https://www.musicradar.com/news/drums/ilan-rubins-paramore-drum-setup-in-pictures-579911"),src("Ilan Rubin's Gear - Equipboard",EB+"ilan-rubin")]))

A.append(art("stephen-morris","Stephen Morris","스티븐 모리스",
 ["joy division","조이 디비전","new order","뉴 오더","bad lieutenant","the other two","morris"],
 "드럼·전자음 · 조이 디비전, 뉴 오더",
 "조이 디비전과 뉴 오더의 드러머로, 드럼 머신과 어쿠스틱 드럼을 일찍부터 섞어 썼다.",
 [era("Unknown Pleasures","studio",1979,1979,"마틴 해닛 프로듀스, 드럼을 하나씩 따로 녹음","전통적인 Rogers 키트에 Gretsch 14인치 스네어, 12~15인치 탐, 15인치 Super Zyn 하이햇, Zildjian 14·18인치 크래시와 20인치 Earth 라이드를 썼다. 첫 드럼 신스 Synare 3를 Moog 래더 필터에 물려 'Insight'의 소리를 냈다(Equipboard 인용 인터뷰).",["rogers-kit","zildjian-cymbals"],["synare-3"]),
  era("Closer","studio",1980,1980,"조이 디비전 2집","'Decades'에서 Roland CR-78을 써 프로그래밍에 애를 먹었다고 회고했다.",["roland-cr-78"]),
  era("Movement ~ Power, Corruption & Lies","studio",1981,1983,"뉴 오더 초기","Closer 이후 산 Boss DR-55를 'Truth' 등 초기 뉴 오더에 썼고, 첫 디지털 드럼 머신 Oberheim DMX로 'Blue Monday'(1983)를 만들었다(The Electricity Club 인터뷰).",["boss-dr-55","oberheim-dmx"]),
  era("Bad Lieutenant – Never Cry Another Tear","live",2009,2010,"배드 루테넌트 투어 (2009년 10월~2010년 4월)","Roland TD-20으로 곡의 4분의 1가량에서 킥·스네어로 특이한 소리를 트리거했다. 그 전 약 10년간 뉴 오더에서도 실제 킥·스네어를 트리거로 쓰는 TD-10/TD-20 V킷을 썼다(Drum Magazine 인터뷰).",["roland-td-20"])],
 [src("Stephen Morris (musician) - Wikipedia",W+"Stephen_Morris_(musician)"),src("Stephen Morris's Gear - Equipboard",EB+"stephen-morris")]))

A.append(art("topper-headon","Topper Headon","토퍼 헤든",
 ["the clash","클래시","nicky headon","headon"],
 "드럼 · 더 클래시",
 "1977~1982년 더 클래시의 드러머로 London Calling, Sandinista!, Combat Rock에 참여했다.",
 [era("The Clash (1977–1982)","live",1977,1982,"클래시 공연과 녹음","Equipboard 제보에 따르면 클래시 공연·녹음에 Pearl Wood-Fiberglass 키트(24x14 베이스, 14x10 탐, 16·18인치 플로어탐)를 썼다. 마이크 돌비어 사이트 인터뷰에서 클래시 시절 내내 Premier 250 베이스 드럼 페달만 썼다고 말했다.",["pearl-wood-fiberglass","premier-250-pedal"])],
 [src("Topper Headon - Wikipedia",W+"Topper_Headon"),src("Topper Headon's Gear - Equipboard",EB+"topper-headon")]))

A.append(art("glenn-kotche","Glenn Kotche","글렌 코체",
 ["wilco","윌코","on fillmore","loose fur","kotche"],
 "드럼·퍼커션 · 윌코, 솔로",
 "2002년 Yankee Hotel Foxtrot부터 윌코의 드러머로, 드럼 세트를 다중 타악기처럼 다루는 솔로 작품도 냈다.",
 [era("Ode to Joy","studio",2019,2019,"윌코 11집 (Modern Drummer 드럼 파트 해설 영상)","Modern Drummer 영상에서 이 앨범 드럼 파트를 설명하며 Zildjian K Special Dry 크래시 두 장(19·20인치로 추정)을 썼다(Equipboard). 당시 키트 모델은 출처에 없다.",["zildjian-k-cymbals"])],
 [src("Glenn Kotche - Wikipedia",W+"Glenn_Kotche"),src("Glenn Kotche's Gear - Equipboard",EB+"glenn-kotche")]))

G={
"zildjian-z-custom-dyno-beat-hihat":{"name":"Zildjian Z Custom Dyno Beat Hi-Hats 14\"","cat":"other","color":"#d2a84a","maker":"Zildjian · 미국","desc":"두껍고 밝은 Z Custom 라인의 14인치 하이햇이다."},
"pearl-reference":{"name":"Pearl Reference Series","cat":"drum","color":"#1a1a1a","maker":"Pearl · 2000년대 일본","desc":"드럼 크기마다 셸 재질 배합을 달리한 Pearl의 상위 라인 키트다."},
"pearl-reference-pure":{"name":"Pearl Reference Pure","cat":"drum","color":"#111111","maker":"Pearl · 2010년대 일본","desc":"Reference 시리즈의 파생 모델로, 크기별로 셸 두께만 달리한 Pearl 상위 라인 키트다."},
"pearl-demon-drive":{"name":"Pearl Demon Drive Double Pedal","cat":"other","color":"#4a4a4a","maker":"Pearl · 일본","desc":"다이렉트 드라이브 방식의 Pearl 더블 베이스 드럼 페달이다."},
"sabian-hhx":{"name":"Sabian HHX (Evolution/Legacy/Stage)","cat":"other","color":"#9a7a3a","maker":"Sabian · 캐나다","desc":"핸드 해머링으로 어두운 음색을 낸 Sabian HHX 라인 심벌이다."},
"sabian-aax-xtreme-china":{"name":"Sabian AAX X-Treme Chinese","cat":"other","color":"#d6a84a","maker":"Sabian · 캐나다","desc":"공격적인 음색의 Sabian AAX 차이나 심벌로, 토마스 하케가 개발에 관여했다."},
"sabian-paragon-china":{"name":"Sabian Paragon Chinese","cat":"other","color":"#c9983d","maker":"Sabian · 캐나다","desc":"닐 피어트와 함께 만든 Sabian Paragon 라인의 차이나 심벌이다."},
"sonor-artist-bronze-snare":{"name":"Sonor Artist Series Bronze Snare 14x6","cat":"drum","color":"#a8743a","maker":"Sonor · 독일","desc":"주조 청동 셸을 쓴 Sonor Artist 시리즈 스네어다."},
"zildjian-swish-knocker":{"name":"Zildjian Swish Knocker","cat":"other","color":"#8a6a2e","maker":"Zildjian · 미국","desc":"가장자리가 위로 꺾인 차이나형 효과 심벌로, 리벳 유무에 따라 소리가 달라진다."},
"axis-a21":{"name":"Axis A21 Double Pedal","cat":"other","color":"#9a9a9a","maker":"Axis Percussion · 미국","desc":"직결 링키지 방식으로 빠른 반응을 내세운 Axis 더블 베이스 페달이다."},
"meinl-byzance":{"name":"Meinl Byzance","cat":"other","color":"#8a6a2e","maker":"Meinl · 독일(터키 수공 제작)","desc":"터키에서 수공으로 만드는 Meinl의 B20 상위 라인 심벌이다."},
"meinl-pure-alloy":{"name":"Meinl Pure Alloy","cat":"other","color":"#d0a850","maker":"Meinl · 독일","desc":"B12 청동으로 만든 Meinl의 크래시·라이드 라인이다."},
"yamaha-phx":{"name":"Yamaha PHX (Phoenix)","cat":"drum","color":"#5a3a2a","maker":"Yamaha · 2010년대 일본","desc":"메이플·주니퍼·카푸르 하이브리드 셸의 Yamaha 플래그십 키트다."},
"yamaha-weckl-snare":{"name":"Yamaha Dave Weckl 30th Anniversary Brass Snare 14x5.5","cat":"drum","color":"#c79a4a","maker":"Yamaha · 2010년대","desc":"데이브 웨클의 Yamaha 30주년 기념 황동 시그니처 스네어다."},
"tama-star":{"name":"Tama STAR (Maple/Walnut)","cat":"drum","color":"#4a2e1e","maker":"TAMA · 일본","desc":"일본에서 제작하는 TAMA 최상위 라인 키트다."},
"zildjian-armand":{"name":"Zildjian Armand","cat":"other","color":"#c9a24a","maker":"Zildjian · 미국","desc":"아먼드 질지언의 1950~60년대 심벌 음색을 재현한 라인이다."},
"noble-cooley-solid-maple-snare":{"name":"Noble & Cooley Snare 14x7 (Solid Maple)","cat":"drum","color":"#c89058","maker":"Noble & Cooley · 미국","desc":"Noble & Cooley의 14x7 우드 스네어로, 대표 모델은 한 장의 메이플을 휘어 만든 솔리드 셸이다."},
"paiste-masters":{"name":"Paiste Masters","cat":"other","color":"#8a6a2e","maker":"Paiste · 스위스","desc":"재즈·어쿠스틱 음악을 위해 어둡게 만든 Paiste의 B20 라인이다."},
"paiste-signature":{"name":"Paiste Signature","cat":"other","color":"#d6b45a","maker":"Paiste · 1989~ 스위스","desc":"Paiste 독자 합금으로 만든 상위 라인 심벌이다."},
"camco-pedal":{"name":"Camco Bass Drum Pedal","cat":"other","color":"#9a9a9a","maker":"Camco · 미국 (이후 Tama가 인수)","desc":"체인 구동의 Camco 킥 페달로, 이후 Tama가 이름과 설계를 이어받았다."},
"pearl-eliminator-redline":{"name":"Pearl Eliminator Redline","cat":"other","color":"#8a1e1e","maker":"Pearl · 일본","desc":"캠 교체가 가능한 Pearl Eliminator 페달의 개량 모델이다."},
"remo-drum-kit":{"name":"Remo Drum Kit","cat":"drum","color":"#2a2a2a","maker":"Remo · 미국","desc":"드럼 헤드 회사 Remo가 만든 드럼 키트로, 구체적 모델은 기록되지 않았다."},
"ddrum-vinnie-paul-kit":{"name":"ddrum Vinnie Paul Signature Kit","cat":"drum","color":"#2a2a2a","maker":"ddrum · 2010년대","desc":"비니 폴의 ddrum 시그니처 키트다."},
"roland-spd-sx":{"name":"Roland SPD-SX","cat":"other","color":"#1e1e1e","maker":"Roland · 2011~","desc":"샘플을 불러와 치는 Roland 샘플링 패드다."},
"yamaha-absolute-hybrid-maple":{"name":"Yamaha Absolute Hybrid Maple","cat":"drum","color":"#d9a8a0","maker":"Yamaha · 2010년대","desc":"메이플 셸에 얇은 다른 목재를 덧댄 Yamaha 상위 라인 키트다."},
"pearl-prestige-select":{"name":"Pearl Prestige Select","cat":"drum","color":"#3a2a22","maker":"Pearl · 1990년대","desc":"1990년대 Pearl의 상위 라인 키트다."},
"mapex-saturn":{"name":"Mapex Saturn","cat":"drum","color":"#2a2a2a","maker":"Mapex · 2000년대","desc":"메이플·월넛 하이브리드 셸의 Mapex 상위 라인 키트다."},
"mapex-black-panther-wraith":{"name":"Mapex Black Panther 'Wraith' 14x6 (Matt Halpern)","cat":"drum","color":"#1a1a1a","maker":"Mapex · 2010년대","desc":"맷 핼펀 시그니처로 나온 Mapex Black Panther 스네어다."},
"tama-superstar-custom":{"name":"Tama Superstar Custom","cat":"drum","color":"#1a1a1a","maker":"TAMA · 2000년대","desc":"2000년대 TAMA의 버치 셸 중급 라인 키트다."},
"tama-starphonic-brass":{"name":"Tama Starphonic Brass Snare 14x6","cat":"drum","color":"#c79a4a","maker":"TAMA · 일본","desc":"황동 셸에 셸 바깥 고정식 러그를 쓴 TAMA Starphonic 스네어다."},
"meinl-mb20":{"name":"Meinl Mb20","cat":"other","color":"#c8a04a","maker":"Meinl · 독일","desc":"B20 청동으로 만든 Meinl의 록·메탈용 라인이다."},
"meinl-mb8":{"name":"Meinl Mb8","cat":"other","color":"#d4ae58","maker":"Meinl · 독일","desc":"B8 청동으로 만든 Meinl 라인이다."},
"tama-speed-cobra":{"name":"Tama Speed Cobra Double Pedal","cat":"other","color":"#3a3a3a","maker":"TAMA · 일본","desc":"긴 풋보드로 빠른 연주를 노린 TAMA 더블 베이스 페달이다."},
"slingerland-studio-king":{"name":"Slingerland Studio King","cat":"drum","color":"#2a2a2a","maker":"Slingerland · 1990년대 미국","desc":"1990년대 Slingerland의 상위 라인 키트다."},
"leedy-kit":{"name":"Leedy Drum Kit","cat":"drum","color":"#3a3a3a","maker":"Leedy · 미국","desc":"미국 Leedy 브랜드의 드럼 키트로, 구체적 모델은 기록되지 않았다."},
"sjc-custom-kit":{"name":"SJC Custom Drums Kit","cat":"drum","color":"#3a3a3a","maker":"SJC Custom Drums · 미국 매사추세츠","desc":"아티스트별 그래픽·마감으로 만드는 SJC의 커스텀 키트다."},
"sjc-weinberg-snare":{"name":"SJC Jay Weinberg 48-ply Vented Snare 14x6","cat":"drum","color":"#1a1a1a","maker":"SJC Custom Drums · 2015~","desc":"48겹 메이플 셸에 2인치 통풍구 두 개를 낸 제이 와인버그 시그니처 스네어다."},
"dw-9000-pedal":{"name":"DW 9000 Bass Drum Pedal","cat":"other","color":"#9a9a9a","maker":"Drum Workshop · 미국","desc":"DW의 상위 라인 킥 페달이다."},
"dw-5000-pedal":{"name":"DW 5000 Bass Drum Pedal","cat":"other","color":"#9a9a9a","maker":"Drum Workshop · 미국","desc":"체인 구동의 DW 대표 킥 페달이다."},
"premier-union-jack-kit":{"name":"Premier Union Jack Kit","cat":"drum","color":"#1f3f8f","maker":"Premier · 영국","desc":"영국 국기 무늬로 마감한 Premier 드럼 키트다."},
"tama-fibrestar":{"name":"Tama Fibrestar","cat":"drum","color":"#111111","maker":"TAMA · 1980년대 초","desc":"우드 셸 안쪽에 유리섬유를 입힌 TAMA 키트다."},
"brady-jarrah-block":{"name":"Brady Jarrah Block Snare","cat":"drum","color":"#6a2a1a","maker":"Brady · 호주","desc":"호주산 자라 목재 블록을 쌓아 만든 Brady 스네어다."},
"brady-sheoak-block":{"name":"Brady Sheoak Block Snare","cat":"drum","color":"#8a5a3a","maker":"Brady · 호주","desc":"호주산 시오크 목재 블록으로 만든 Brady 스네어다."},
"premier-signia-marquis":{"name":"Premier Signia Marquis","cat":"drum","color":"#5a3a2a","maker":"Premier · 1990년대 영국","desc":"1990년대 Premier의 상위 라인 키트다."},
"roland-spd-20":{"name":"Roland SPD-20","cat":"other","color":"#2a2a2a","maker":"Roland · 2001~","desc":"8개 패드를 갖춘 Roland 퍼커션 패드다."},
"elektron-machinedrum":{"name":"Elektron Machinedrum SPS-1","cat":"other","color":"#2a2a2a","maker":"Elektron · 스웨덴","desc":"스웨덴 Elektron의 디지털 드럼 머신이다."},
"roland-td-20":{"name":"Roland TD-20","cat":"other","color":"#2a2a2a","maker":"Roland · 2004~","desc":"V-Drums용 Roland 드럼 음원 모듈이다."},
"q-drum-co-copper-kit":{"name":"Q Drum Co. Copper Kit","cat":"drum","color":"#b87333","maker":"Q Drum Co. · 미국","desc":"구리 셸에 메이플 보강 후프를 넣은 Q Drum Co.의 금속 셸 키트다."},
"synare-3":{"name":"Star Instruments Synare 3","cat":"other","color":"#2a2a2a","maker":"Star Instruments · 1970년대 미국","desc":"패드를 치면 소리를 내는 1970년대 아날로그 드럼 신시사이저다."},
"boss-dr-55":{"name":"Boss DR-55 Dr. Rhythm","cat":"other","color":"#2a2a2a","maker":"Boss · 1980","desc":"Boss의 초기 프로그래밍 가능 드럼 머신이다."},
"oberheim-dmx":{"name":"Oberheim DMX","cat":"other","color":"#2a2a2a","maker":"Oberheim · 1981","desc":"디지털 샘플 소리를 쓴 초기 드럼 머신이다."},
"pearl-wood-fiberglass":{"name":"Pearl Wood-Fiberglass Kit","cat":"drum","color":"#2a2a2a","maker":"Pearl · 1970년대 일본","desc":"우드 셸 안쪽에 유리섬유층을 입힌 1970년대 Pearl 키트다."},
"premier-250-pedal":{"name":"Premier 250 Bass Drum Pedal","cat":"other","color":"#9a9a9a","maker":"Premier · 영국","desc":"영국 Premier의 킥 페달이다."},
}
json.dump({"artists":A,"gear":G},open("/home/user/rig-archive/data/batch-r6.json","w"),ensure_ascii=False,indent=1)
print(len(A),len(G))
