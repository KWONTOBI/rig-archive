import json

WIKI = "https://ja.wikipedia.org/wiki/"
from urllib.parse import quote
def wk(t): return WIKI + quote(t)

G = {}
def g(id, name, cat, color, maker, desc):
    assert id not in G, id
    G[id] = {"name": name, "cat": cat, "color": color, "maker": maker, "desc": desc}

# ---------- new gear ----------
# Kuwata
g("prs-standard-24-generic", "PRS Standard 24", "guitar", "#7a2e1e", "PRS · 1985년~", "메이플 탑 없이 마호가니 바디를 쓴 PRS의 24프렛 기본형 솔리드바디다.")
g("fender-telecaster-custom-1964", "Fender Telecaster Custom (1964)", "guitar", "#a0522d", "펜더 · 1964년", "바디 앞뒤 가장자리에 바인딩을 두른 60년대 텔레캐스터 커스텀으로, 싱글코일 두 개를 단다.")
g("martin-hd-28v", "Martin HD-28V", "acoustic", "#c8a165", "마틴 · 1996년~", "헤링본 장식과 스캘럽드 브레이싱을 갖춘 빈티지 사양의 드레드노트 어쿠스틱이다.")
g("guild-d-55", "Guild D-55", "acoustic", "#8a5a2b", "길드 · 1968년~", "로즈우드 측후판을 쓴 길드의 상위 드레드노트 어쿠스틱이다.")
# Chiba
g("eko-820", "EKO 820", "guitar", "#8b1e1e", "에코 · 1960년대 이탈리아", "이탈리아 EKO가 만든 60년대 일렉트릭 기타로, 흔히 비자르 기타로 분류된다.")
g("gretsch-6119-62-tennessee-rose", "Gretsch 6119-62 Tennessee Rose", "guitar", "#6e1a1a", "그레치", "1962년형 테네시안을 바탕으로 만든 그레치의 할로바디 기타다.")
g("gretsch-7555-clipper", "Gretsch 7555 Clipper (1972)", "guitar", "#5a3a22", "그레치 · 1972년", "볼드윈 시절 그레치가 만든 보급형 할로바디 기타다.")
g("gretsch-g6136-1958-stills", "Gretsch G6136-1958 Stephen Stills White Falcon", "guitar", "#efe8d2", "그레치 · 2000년대", "스티븐 스틸스 시그니처 화이트 팔콘이다.")
g("gretsch-g6119t-62tb-yc", "Gretsch G6119T-62TB-YC Yusuke Chiba Tennessee Black", "guitar", "#151515", "그레치", "치바 유스케 시그니처 모델로, 검은 피니시에 빅스비를 단 테네시안형 할로바디다.")
g("aria-dd-x20", "ARIA DD-X20", "pedal", "#3a5a8c", "아리아 · 일본", "아리아의 디지털 딜레이 페달이다.")
# Imai
g("roland-gr-500", "Roland GR-500 / GS-500", "synth", "#3c3c3c", "롤랜드 · 1977년", "전용 기타 컨트롤러 GS-500과 신시사이저 본체로 이루어진 롤랜드 초기 기타 신시사이저다.")
g("fernandes-bt115s", "Fernandes BT115S", "guitar", "#d8d0c0", "페르난데스 · 1980년대", "이마이 히사시가 메이저 데뷔 초기에 쓴 텔레캐스터형 오리지널 모델이다.")
g("fernandes-stj-80bt", "Fernandes STJ-80BT", "guitar", "#2a2a2a", "페르난데스 · 1980년대", "이마이 히사시가 메이저 데뷔 초기에 쓴 스트라토캐스터형 오리지널 모델이다.")
g("fernandes-bt-120mm", "Fernandes BT-120MM \"マイマイ\"", "guitar", "#a31f1f", "페르난데스 · 1989년~", "바이올린을 본뜬 이마이 히사시 오리지널 모델로, 통칭 '마이마이'로 불린다.")
g("fernandes-te-bt-proto", "Fernandes TE-BT Proto", "guitar", "#3b3b3b", "페르난데스 · 1990년 무렵", "페르난데스가 이마이 히사시용으로 만든 텔레캐스터형 프로토타입이다.")
g("soldano-x88r", "Soldano X88R", "rack", "#1c1c1c", "솔다노 · 1990년대", "MIDI로 채널을 바꾸는 3채널 진공관 랙 프리앰프다.")
g("peavey-5150-ii", "Peavey 5150 II", "amp", "#202020", "피비 · 2000년대", "5150을 바탕으로 채널을 나눈 120W 진공관 헤드다.")
g("roland-sde-3000", "Roland SDE-3000", "rack", "#2e2e2e", "롤랜드 · 1983년", "1U 랙 디지털 딜레이다.")
g("rocktron-pro-gap", "Rocktron Pro GAP", "rack", "#262626", "록트론 · 1990년대", "랙에 넣어 쓰는 기타 프리앰프다.")
g("isp-decimator-prorack-g", "ISP Decimator ProRack G", "rack", "#303030", "ISP 테크놀로지", "기타 신호용 랙 노이즈 리덕션 장치다.")
g("boss-sy-300", "BOSS SY-300", "pedal", "#3a3a3a", "보스 · 2015년", "일반 픽업으로 동작하는 폴리포닉 기타 신시사이저 페달이다.")
g("moog-etherwave-plus", "Moog Etherwave Plus", "other", "#6b3e1f", "무그", "음높이·음량 CV 출력을 더한 무그의 테레민이다.")
g("xotic-bb-plus", "Xotic BB Plus", "pedal", "#c9c9c9", "엑소틱", "BB 프리앰프 회로 두 개를 한 케이스에 담은 오버드라이브 페달이다.")
g("digitech-whammy-wh-4", "DigiTech Whammy WH-4", "pedal", "#b01818", "디지텍 · 2000년대", "4세대 와미 피치 시프터 페달이다.")
g("moog-mf-105-murf", "Moog MF-105 MuRF", "pedal", "#5a3b22", "무그", "여러 밴드패스 필터를 패턴에 따라 움직이는 무거푸거 필터 이펙터다.")
# Toshiya
g("killer-kb-vulture", "Killer KB-VULTURE", "bass", "#1e1e1e", "킬러 · 1990년대", "킬러 기타즈의 베이스 모델이다.")
g("eden-bass-amp", "EDEN bass amp (model unspecified)", "amp", "#1f2a33", "에덴 · 미국", "모델이 기록되지 않은 EDEN 베이스 앰프 헤드다.")
g("eden-bass-cab", "EDEN bass cabinet (model unspecified)", "cab", "#1f2a33", "에덴 · 미국", "모델이 기록되지 않은 EDEN 베이스 캐비닛이다.")
g("rocktron-multi-valve", "Rocktron Multi Valve", "rack", "#2a2a2a", "록트론", "랙형 멀티 이펙터다.")
g("esp-ru-drive", "ESP RU-DRIVE", "bass", "#202020", "ESP · 2000년대", "Toshiya가 2000년대에 여러 대를 튜닝별로 나눠 쓴 ESP 베이스 모델이다.")
g("esp-halibut-ash", "ESP HALIBUT-ASH", "bass", "#c9b48a", "ESP", "ESP의 5현 베이스로, Toshiya는 변칙 튜닝용으로 썼다.")
g("lakland-55-94", "Lakland 55-94 Classic", "bass", "#2b2b2b", "레이클랜드 · 1994년~", "레이클랜드의 5현 베이스다.")
g("morris-mrb-1", "Morris MRB-1", "bass", "#b08850", "모리스 · 일본", "모리스의 어쿠스틱 베이스다.")
g("dingwall-bass", "Dingwall bass (model unspecified)", "bass", "#3a2a1a", "딩월 · 캐나다", "팬드 프렛 멀티스케일로 알려진 딩월의 베이스로, 모델은 밝혀지지 않았다.")
g("two-notes-le-bass", "Two Notes Le Bass", "pedal", "#2c2c2c", "투 노츠 · 프랑스", "진공관을 쓴 베이스용 프리앰프 페달이다.")
g("killer-kb-impulss-animosity", "Killer KB-IMPULSS Animosity", "bass", "#141414", "킬러", "35인치 슈퍼 롱 스케일, 24프렛 사양의 킬러 베이스다.")
# the GazettE
g("esp-horizon", "ESP HORIZON", "guitar", "#2456a6", "ESP · 1980년대~", "ESP의 슈퍼 스트랫형 기타 모델이다.")
g("esp-hellion-uruha", "ESP HELLION (Uruha signature)", "guitar", "#111111", "ESP · 2020년대", "POTBELLY 형태를 바탕으로 만든 우루하 시그니처 HELLION 시리즈로, 이 항목은 스케일 666mm의 검은 드롭 튜닝용 모델이다.")
g("esp-forest-gt", "ESP FOREST-GT", "guitar", "#5a1f1f", "ESP", "ESP의 일렉트릭 기타 모델이다.")
g("strictly-7-guitars-7-string", "Strictly 7 Guitars 7-string headless multiscale", "guitar", "#2a1a2a", "Strictly 7 Guitars · 미국", "헤드가 없는 멀티스케일 7현 기타다.")
# Saito Kosuke
g("atelier-z-lower-east-side", "ATELIER Z Lower East Side", "guitar", "#ece6d6", "ATELIER Z · 일본", "ATELIER Z의 스트라토캐스터형 기타다.")
g("fender-closet-classic-strat-pro-2012", "Fender Custom Shop Closet Classic Stratocaster PRO (2012)", "guitar", "#7a4a1a", "펜더 커스텀숍 · 2012년", "약간의 사용감을 재현한 펜더 커스텀숍 클로짓 클래식 스트라토캐스터다.")
g("fender-cs-lady-killer-strat", "Fender Custom Shop Lady Killer Stratocaster", "guitar", "#d9d2c3", "펜더 커스텀숍 · 2020년대", "마스터빌더 카일 맥밀린에게 주문해 만든 사이토 고스케의 스트라토캐스터다.")
g("way-huge-saucy-box-hc", "Way Huge Saucy Box HC", "pedal", "#5b2a6e", "웨이 휴즈", "오버드라이브 페달이다.")
g("friedman-be-od", "Friedman BE-OD", "pedal", "#1a1a1a", "프리드먼", "프리드먼 BE 앰프 사운드를 담은 디스토션 페달이다.")
g("digitech-whammy-5", "DigiTech Whammy 5", "pedal", "#b01818", "디지텍 · 2013년", "5세대 와미 피치 시프터 페달이다.")
g("oopegg-super-retro-reverb", "OOPEGG Super Retro Reverb", "pedal", "#6aa0a8", "OOPEGG · 일본", "리버브 페달이다.")
g("line6-m9", "Line 6 M9 Stompbox Modeler", "pedal", "#2b2b2b", "라인6 · 2008년", "여러 이펙트를 동시에 쓰는 멀티 이펙터다.")
g("lehle-1at3-sgos", "Lehle 1at3 SGoS", "pedal", "#b8b8b8", "레레 · 독일", "신호를 세 출력으로 보내는 라인 셀렉터다.")
g("divided-by-13-cj11", "Divided by 13 CJ11", "amp", "#3c2a1e", "디바이디드 바이 서틴 · 미국", "50년대 펜더 앰프 음색을 바탕으로 한 11W 진공관 콤보다.")
g("bogner-shiva", "Bogner Shiva", "amp", "#1a1a1a", "보그너 · 미국", "2채널 진공관 헤드다.")
g("sunn-guitar-cab", "SUNN speaker cabinet (model unspecified)", "cab", "#222222", "선 · 미국", "모델이 기록되지 않은 SUNN 기타 캐비닛이다.")
# Tabuchi
g("vanzandt-jb-type", "Vanzandt Jazz Bass Type", "bass", "#8a4b1e", "반잔트 · 일본", "지판 바인딩과 블록 포지션 마크를 단 70년대 사양 재즈 베이스형 베이스다.")
g("nothing-but-the-guitar-jb-type", "Nothing but the guitar Jazz Bass Type", "bass", "#b8a07a", "Nothing but the guitar · 일본", "사쿠마 마사히데가 취미로 만들던 브랜드의 재즈 베이스형 베이스로, 애시 바디·에보니 지판·린디 프랄린 픽업을 쓴다.")
g("sago-j4-custom-tabuchi", "Sago Classic Style J4 Custom (Tabuchi signature)", "bass", "#2e4a6e", "사고 · 2013년~", "다부치 도모야 시그니처로 만든 재즈 베이스형 4현 베이스다.")
g("sago-j4-custom-tabuchi-mk2", "Sago Classic Style J4 Custom \"Tabuchi Mk-II\"", "bass", "#2e4a6e", "사고 · 2019년~", "J4 커스텀의 픽업과 전기 계통을 바꾼 다부치 도모야 시그니처 개량판이다.")
# Suzuki
g("pearl-ultracast-alu-14x5", "Pearl UltraCast Aluminum Snare 14x5", "drum", "#b8bcc0", "펄 · 일본", "알루미늄 셸 14x5 스네어다.")
g("agean-extreme-hihat", "AGEAN Extreme Hi-Hat 14\"", "other", "#b08d3c", "에이지언 · 터키", "AGEAN의 14인치 하이햇 심벌이다.")
g("zildjian-a-rock-crash", "Zildjian A Rock Crash", "other", "#c9a24a", "질젼 · 미국", "두껍고 밝은 소리의 A 시리즈 록 크래시 심벌이다.")
g("paiste-blue-bell-ride", "Paiste Signature Blue Bell Ride 22\" (Stewart Copeland)", "other", "#4a6fa5", "파이스테 · 스위스", "스튜어트 코플랜드 시그니처 22인치 라이드 심벌이다.")
g("gostray-evo-maple-snare", "GOSTRAY EVO Maple Snare 14x6.5", "drum", "#c08a4a", "GOSTRAY · 일본", "메이플 셸 14x6.5 스네어다.")
g("lp-bongos", "LP Bongos", "other", "#8a5a2a", "라틴 퍼커션 · 미국", "라틴 퍼커션의 봉고다.")
g("british-steel-snare-14x65", "British steel snare 14x6.5", "drum", "#9aa0a6", "제조사 표기 'British'", "자료에 'British 스틸'로만 적힌 14x6.5 스틸 스네어다.")
# Yamaguchi
g("rickenbacker-425", "Rickenbacker 425", "guitar", "#111111", "리켄베커 · 1958년~", "싱글 픽업을 단 리켄베커의 솔리드바디 기타다.")
g("fender-mij-jaguar-traditional-60s", "Fender Made in Japan Traditional 60s Jaguar", "guitar", "#d9d0b8", "펜더 재팬", "60년대 재규어를 바탕으로 한 일본 생산 재규어다.")
# Nakajin
g("fender-av62-jazzmaster", "Fender American Vintage '62 Jazzmaster", "guitar", "#1a1a1a", "펜더 · 미국 빈티지 시리즈", "1962년형 재즈마스터를 재현한 리이슈 모델이다.")
g("sadowsky-strat-type", "Sadowsky Strat-type (model unknown)", "guitar", "#7a3a1a", "새도스키 · 미국", "정식 모델명이 밝혀지지 않은 새도스키의 스트라토캐스터형 기타다.")
g("guild-jf30-12", "Guild JF30-12", "acoustic", "#d4b483", "길드", "점보 바디 12현 어쿠스틱 기타다.")
g("fender-cs-1963-strat-relic-david-brown", "Fender Custom Shop 1963 Stratocaster Relic (David Brown Masterbuilt)", "guitar", "#f0ebdc", "펜더 커스텀숍 · 2020년대", "마스터빌더 데이비드 브라운이 만든 1963년형 렐릭 스트라토캐스터로, 올림픽 화이트 피니시다.")
# coldrain
g("esp-ltd-ec-1000", "ESP LTD EC-1000", "guitar", "#1a1a1a", "ESP LTD", "싱글컷 바디에 험버커 두 개를 단 LTD 기타다.")
g("randall-rs412xlts100", "Randall RS412XLTS100", "cab", "#1e1e1e", "랜덜", "4x12 기타 캐비닛이다.")
g("saito-s-jmc-sugi", "Saito Guitars S-JMC-Sugi", "guitar", "#3a3a3a", "사이토 기타즈 · 일본", "스기 시그니처 모델이다.")
g("peavey-jsx-412", "Peavey JSX 412 Cabinet", "cab", "#1e1e1e", "피비", "JSX 헤드와 짝을 이루는 4x12 캐비닛이다.")
g("esp-snapper-fr", "ESP SNAPPER FR", "guitar", "#2a2a2a", "ESP", "플로이드 로즈 브리지를 단 ESP 스내퍼 모델이다.")
g("esp-mystique-fr", "ESP MYSTIQUE FR", "guitar", "#2a2a2a", "ESP", "플로이드 로즈 브리지를 단 ESP 미스틱 모델이다.")
# MONO
g("mad-professor-sweet-honey-od", "Mad Professor Sweet Honey Overdrive", "pedal", "#e0b030", "매드 프로페서 · 핀란드", "오버드라이브 페달이다.")
g("danelectro-fab-tone", "Danelectro Fab Tone", "pedal", "#c82020", "댄일렉트로", "디스토션 페달이다.")
g("tc-ditto-x2", "TC Electronic Ditto X2 Looper", "pedal", "#c0c0c0", "TC 일렉트로닉", "루퍼 페달이다.")
g("boss-tu-3", "BOSS TU-3", "pedal", "#2a2a2a", "보스 · 2009년", "튜너 페달이다.")
g("mad-professor-forest-green-comp", "Mad Professor Forest Green Compressor", "pedal", "#2e6b3a", "매드 프로페서 · 핀란드", "컴프레서 페달이다.")
g("mad-professor-super-black", "Mad Professor Super Black", "pedal", "#111111", "매드 프로페서 · 핀란드", "프리앰프 겸 오버드라이브 페달이다.")
g("dunlop-jhf1", "Dunlop JHF1 Jimi Hendrix Fuzz Face", "pedal", "#b01c1c", "던롭", "지미 헨드릭스 사양을 따른 퍼즈 페이스다.")
g("walrus-slo", "Walrus Audio Slö Multi Texture Reverb", "pedal", "#d8d0c0", "월러스 오디오 · 미국", "모듈레이션이 들어간 멀티 텍스처 리버브 페달이다.")
g("boss-ps-2", "BOSS PS-2 Pitch Shifter/Delay", "pedal", "#e0e0e0", "보스 · 1987년", "피치 시프터와 딜레이를 겸한 페달이다.")
g("mooer-lofi-machine", "Mooer Lofi Machine", "pedal", "#3a3a3a", "무어 · 중국", "비트 크러셔 페달이다.")
g("eqd-hummingbird", "EarthQuaker Devices Hummingbird", "pedal", "#e0d040", "어스퀘이커 디바이시스 · 미국", "트레몰로 페달이다.")
g("fender-tone-master-twin-reverb", "Fender Tone Master Twin Reverb", "amp", "#1a1a1a", "펜더 · 2019년~", "트윈 리버브를 디지털 모델링으로 재현한 콤보 앰프다.")
# toe
g("orange-ppc212", "Orange PPC212", "cab", "#e07020", "오렌지 · 영국", "2x12 기타 캐비닛이다.")
g("orange-ppc412", "Orange PPC412", "cab", "#e07020", "오렌지 · 영국", "4x12 기타 캐비닛이다.")
g("crews-maniac-sound-tl-type", "Crews Maniac Sound Original TL Type", "guitar", "#d9c9a0", "크루즈 매니악 사운드 · 일본", "애시 바디와 원피스 메이플 넥을 쓴 텔레캐스터형 오더 기타다.")
g("gibson-lg-0", "Gibson LG-0", "acoustic", "#6a3a1e", "깁슨 · 1958년~", "올 마호가니 바디의 소형 어쿠스틱 기타다.")
g("aer-compact-60", "AER Compact 60/2", "amp", "#3a2a1a", "AER · 독일", "어쿠스틱 기타용 2채널 앰프다.")
g("fender-super-sonic-60", "Fender Super-Sonic 60 Head", "amp", "#1a1a1a", "펜더", "VINTAGE와 BURN 두 채널을 가진 60W 진공관 헤드다.")
g("fender-super-sonic-412", "Fender Super-Sonic 4x12 Enclosure", "cab", "#1a1a1a", "펜더", "4x12 기타 캐비닛이다.")
g("bananana-wormhole-custom", "BANANANA EFFECTS WORMHOLE CUSTOM", "pedal", "#e0c030", "BANANANA EFFECTS · 일본", "적외선 센서로 딜레이 타임을 조절하는 2스위치 딜레이다.")
g("cult-ray", "CULT Ray", "pedal", "#c0c0c0", "CULT · 일본", "오버드라이브 페달이다.")
g("katanasound-blue-stripe", "KATANASOUND BLUE STRIPE", "pedal", "#2050a0", "KATANASOUND · 일본", "컴프레서 페달이다.")
g("boss-dm-2", "BOSS DM-2", "pedal", "#b02020", "보스 · 1981년", "BBD 칩을 쓴 아날로그 딜레이 페달이다.")
g("antonio-sanchez-eg-1-cedar", "Antonio Sanchez EG-1 Cedar", "acoustic", "#b07a40", "안토니오 산체스 · 스페인", "삼나무 단판 탑과 마호가니 측후판을 쓴 엘레가트(픽업 내장 나일론 기타)다.")
# tricot
g("altero-astra-kid-a", "Altero Custom Guitars Astra KID-A", "guitar", "#c8d8e0", "Altero Custom Guitars · 2012년", "Astra를 바탕으로 리어 픽업과 톤 컨트롤을 뺀 기다 모티포의 풀오더 ST형 기타다.")
g("fender-mij-hybrid-ii-jazzmaster", "Fender Made in Japan Hybrid II Jazzmaster", "guitar", "#1a1a1a", "펜더 재팬 · 2021년~", "일본 생산 하이브리드 II 재즈마스터다.")
g("fender-mij-troublemaker-tele", "Fender Made in Japan Troublemaker Telecaster", "guitar", "#a01c1c", "펜더 재팬", "험버커를 단 일본 생산 텔레캐스터다.")
g("fender-57-custom-twin-amp", "Fender '57 Custom Twin-Amp", "amp", "#c8a878", "펜더 · 2016년~", "1957년형 트윈 앰프를 핸드와이어드로 재현한 40W 콤보다.")
g("lee-custom-12au7-buffer", "Lee Custom Amplifier 12AU7 Buffer + Booster", "pedal", "#3a3a3a", "Lee Custom Amplifier · 일본", "12AU7 진공관을 쓴 버퍼 겸 부스터다.")
g("free-the-tone-arc-53m", "Free The Tone ARC-53M", "pedal", "#2a2a2a", "프리 더 톤 · 일본", "프로그래머블 루프 스위처다.")
g("vemuram-galea", "VEMURAM Galea", "pedal", "#c09a50", "베무람 · 일본", "황동 케이스의 오버드라이브 페달이다.")
g("ehx-soul-food", "Electro-Harmonix Soul Food", "pedal", "#c0c0c0", "일렉트로하모닉스", "오버드라이브 페달이다.")
g("altero-kaede", "Altero Custom Guitars KAEDE -楓-", "pedal", "#c04020", "Altero Custom Guitars · 2021년", "기다 모티포 시그니처 오버드라이브 페달이다.")
g("ehx-memory-toy", "Electro-Harmonix Memory Toy", "pedal", "#3a6aa0", "일렉트로하모닉스", "아날로그 딜레이 페달이다.")
g("boss-rc-20xl", "BOSS RC-20XL", "pedal", "#c03030", "보스 · 2005년", "루퍼 페달이다.")
# 9mm
g("esp-snapper-custom", "ESP SNAPPER CUSTOM", "guitar", "#1a1a1a", "ESP", "ESP 스내퍼의 커스텀 사양이다.")
g("esp-suffer", "ESP SUFFER", "guitar", "#c8b090", "ESP", "SNAPPER-S/AS를 바탕으로 내구성을 높인 다키 요시미쓰 시그니처 시리즈로, 배색과 픽업 구성이 다른 여러 사양이 있다.")
g("esp-max-cavalera-ax", "ESP Max Cavalera Signature AX", "guitar", "#2a2a2a", "ESP", "맥스 카발레라 시그니처의 변형 바디 기타다.")
g("godin-acs-slim", "Godin ACS Slim", "acoustic", "#c0a070", "고딘 · 캐나다", "하울링을 억제한 솔리드 바디 나일론 기타(엘레가트)다.")
g("yamaha-the-fg", "YAMAHA The FG", "acoustic", "#c8a060", "야마하", "야마하 FG 시리즈의 플래그십 어쿠스틱이다.")
g("mesa-high-wire", "Mesa/Boogie High Wire", "pedal", "#2a2a2a", "메사부기", "부스터 겸 정션 박스다.")
g("maxon-cp9pro-plus", "Maxon CP9Pro+", "pedal", "#3060a0", "맥슨 · 일본", "컴프레서 페달이다.")
g("boss-sy-1", "BOSS SY-1", "pedal", "#3a3a3a", "보스 · 2019년", "기타 신시사이저 페달이다.")
g("providence-rx-l1", "Providence RX-L1", "pedal", "#3a3a3a", "프로비던스 · 일본", "라인 셀렉터다.")
g("eqd-dispatch-master", "EarthQuaker Devices Dispatch Master", "pedal", "#e0e0e0", "어스퀘이커 디바이시스 · 미국", "딜레이와 리버브를 겸한 페달이다.")
g("mesa-gridslammer", "Mesa/Boogie GridSlammer", "pedal", "#2a2a2a", "메사부기", "오버드라이브 페달이다.")
# the pillows
g("fender-cyclone", "Fender Cyclone", "guitar", "#b02020", "펜더 · 1998년~", "머스탱형 바디에 24.75인치 스케일을 쓴 펜더 기타다.")
g("squier-cyclone", "Squier Cyclone", "guitar", "#f0f0f0", "스콰이어", "펜더 사이클론을 바탕으로 한 스콰이어 모델이다.")
# Hisaishi
g("yamaha-cp-80", "Yamaha CP-80", "keys", "#3a2a1a", "야마하 · 1976년~", "현을 해머로 치고 픽업으로 받는 일렉트릭 그랜드 피아노다.")
g("linn-linndrum", "Linn LinnDrum", "other", "#2a2a2a", "린 일렉트로닉스 · 1982년", "샘플 음원을 쓴 드럼 머신이다.")

new_ids = set(G)

# ---------- artists ----------
A = []
def era(title, kind, f, t, where, note, chain, other=None):
    return {"title": title, "kind": kind, "from": f, "to": t, "where": where, "note": note, "chain": chain, "other": other or []}
def S(title, url): return {"title": title, "url": url}

A.append({
 "id": "keisuke-kuwata", "name": "Keisuke Kuwata", "ko": "구와타 게이스케",
 "alias": ["桑田佳祐", "くわたけいすけ", "サザンオールスターズ", "southern all stars", "서던 올 스타즈", "サザン", "kuwata band"],
 "role": "보컬·기타 · 서던 올 스타즈(サザンオールスターズ), KUWATA BAND, 솔로",
 "part": "guitar", "country": "jp",
 "blurb": "1978년 서던 올 스타즈로 데뷔한 보컬 겸 기타리스트로, 밴드 활동과 함께 KUWATA BAND와 솔로로도 활동해 왔다.",
 "eras": [
  era("ザ・ガールズ万座ビーチ", "live", 1996, 1996, "서던 올 스타즈 스타디움 투어 (1996, 오키나와)",
      "일본어 위키백과(『Pen』 2017년 9월 1일호 인용)에 따르면 PRS Standard 24를 이 투어부터 썼다. 개체의 연식과 앰프·페달 구성은 나와 있지 않다.",
      ["prs-standard-24-generic"]),
  era("ROCK AND ROLL HERO", "studio", 2002, 2002, "솔로 앨범 녹음 세션 (2002)",
      "당시 녹음 일지에 따르면 이 세션에서 1964년산 텔레캐스터 커스텀(KUWATA BAND 시절에 구입)과 스트라토캐스터, SG, ES-330, 레스폴 커스텀, 카지노, 다브(Dove), 프레시전 베이스를 썼다. SG는 모델이 적혀 있지 않아 제외했다.",
      ["fender-telecaster-custom-1964"],
      ["fender-stratocaster", "gibson-es-330", "gibson-les-paul-custom", "epiphone-casino", "gibson-dove", "fender-precision-bass"]),
  era("みんなが好きです!", "live", 2005, 2005, "서던 올 스타즈 전국 투어 (2005)",
      "위키백과에 따르면 이 투어에서 레스폴 스탠더드를, 어쿠스틱으로는 허밍버드 MVS를 썼다.",
      ["gibson-les-paul-standard"], ["gibson-hummingbird"]),
  era("真夏の大感謝祭", "live", 2008, 2008, "서던 올 스타즈, 닛산 스타디움 (2008)",
      "마틴 HD-28V와 길드 D-55를 이 공연부터 쓰기 시작했다. D-55는 이후 2013년 「栄光の男」 MV에도 나온다.",
      ["martin-hd-28v"], ["guild-d-55"]),
 ],
 "sources": [S("桑田佳祐 - Wikipedia (使用機材)", wk("桑田佳祐"))],
})

A.append({
 "id": "yusuke-chiba", "name": "Yusuke Chiba", "ko": "치바 유스케",
 "alias": ["チバユウスケ", "チバ ユウスケ", "thee michelle gun elephant", "ミッシェル・ガン・エレファント", "미셸 건 엘리펀트", "the birthday", "ザ・バースデイ", "더 버스데이", "rosso", "로소"],
 "role": "보컬·기타 · THEE MICHELLE GUN ELEPHANT, ROSSO, The Birthday",
 "part": "guitar", "country": "jp",
 "blurb": "THEE MICHELLE GUN ELEPHANT, ROSSO, The Birthday의 보컬 겸 기타리스트로 활동했으며 2023년 11월 세상을 떠났다.",
 "eras": [
  era("THEE MICHELLE GUN ELEPHANT 메이저 데뷔 초기", "live", 1996, 1998, "THEE MICHELLE GUN ELEPHANT (1996년 메이저 데뷔 이후)",
      "위키백과는 '데뷔 후 한동안' 이탈리아 EKO 820, 펜더 재규어, 재즈마스터를 썼다고 적는다. 본인은 이마이 아키노부가 짚어 주기 전까지 오랫동안 자기 재규어를 재즈마스터로 잘못 알고 있었다. 정확한 사용 기간은 나와 있지 않다.",
      ["eko-820"], ["fender-jaguar", "fender-jazzmaster"]),
  era("THEE MICHELLE GUN ELEPHANT 후기 라이브", "live", 1999, 2003, "THEE MICHELLE GUN ELEPHANT 라이브 (1999~2003년 해산)",
      "1999년 무렵 아베 후토시와 이야기한 것을 계기로 첫 그레치인 6119-62 Tennessee Rose를 샀다. 미셸 시절에는 녹음에서는 별로 치지 않고 라이브에서 리듬을 잡는 도구로 썼다고 한다. 이어서 산 화이트 팔콘도 라이브용이었고, '후지 록인가 어딘가에서 던졌다'고 말했다. 위키백과에는 2000년 후지 록에서 기타를 던져 부쉈다는 기록이 있다.",
      ["gretsch-6119-62-tennessee-rose"], ["gretsch-white-falcon"]),
  era("MOTEL RADIO SiXTY SiX", "studio", 2009, 2009, "The Birthday 미니 앨범 (2009)",
      "시부야 악기점에서 구한 1972년산 7555 Clipper를 The Birthday 녹음에 썼다고 기억하며, '아마 『MOTEL RADIO SiXTY SiX』 때'라고 말했다. 본인 기억에 기댄 정보다.",
      ["gretsch-7555-clipper"]),
  era("VIVIAN KILLERS TOUR ~ CORE 4", "live", 2019, 2021, "The Birthday 투어 (2019) · EP 『CORE 4』 「ブラックバードカタルシス」 MV (2021)",
      "2021년 인터뷰 기준으로 '줄곧' 시그니처 G6119T-62TB-YC를 메인으로 쓴다. 스티븐 스틸스 화이트 팔콘(G6136-1958)은 『VIVIAN KILLERS』 투어에서 한 곡만 바꿔 들었고, 「ブラックバードカタルシス」 MV에서도 쳤다. 앰프 Hot Rod Deville 410과 BOSS BD-2, ARIA DD-X20은 위키백과 목록에 있지만 사용 시기와 연결 순서는 적혀 있지 않다.",
      ["gretsch-g6119t-62tb-yc"], ["gretsch-g6136-1958-stills", "fender-deville-410", "boss-bd-2", "aria-dd-x20"]),
 ],
 "sources": [S("チバユウスケ - Wikipedia (使用機材)", wk("チバユウスケ")),
             S("チバユウスケ（The Birthday）SPECIAL INTERVIEW - Gretsch Japan", "https://www.gretschguitars.jp/blog/2021/11/yusuke-chiba-special-interview/1161/"),
             S("The Birthday - Wikipedia", wk("The Birthday"))],
})

A.append({
 "id": "hisashi-imai", "name": "Hisashi Imai", "ko": "이마이 히사시",
 "alias": ["今井寿", "いまいひさし", "buck-tick", "バクチク", "벅틱", "lucy", "schwein"],
 "role": "기타 · BUCK-TICK, Lucy, SCHWEIN",
 "part": "guitar", "country": "jp",
 "blurb": "1987년 BUCK-TICK으로 메이저 데뷔한 기타리스트로, 한눈에 알아볼 수 있는 페르난데스 오리지널 모델 기타로 알려져 있다.",
 "eras": [
  era("バクチク現象 at LIVE INN", "live", 1987, 1987, "메이저 데뷔 라이브 비디오 (1987)",
      "Equipboard는 1985년에 산 첫 메인 기타 텔레캐스터를 1987년 「SEXUAL×××××!」 등의 MV와 『Live at the Live Inn』에서 쓴 것으로 정리한다. 롤랜드 GR-500은 인디 시절(1986~87년)에 구입했다. 위키백과는 메이저 데뷔 초기에 페르난데스 오리지널 모델 BT115S(텔레형)와 STJ-80BT(스트랫형)를 썼다고 적는다.",
      ["fender-telecaster"], ["roland-gr-500", "fernandes-bt115s", "fernandes-stj-80bt"]),
  era("バクチク現象 (東京ドーム)", "live", 1989, 1989, "도쿄 돔 (1989년 12월 29일)",
      "바이올린을 본뜬 오리지널 모델 BT-120MM(통칭 마이마이)을 이 공연에서 처음 썼고, 바이올린 활로 기타를 연주하기도 했다.",
      ["fernandes-bt-120mm"]),
  era("悪の華", "studio", 1990, 1990, "BUCK-TICK 앨범 (1990)",
      "Equipboard에 따르면 메이저 데뷔 무렵부터 가진 페르난데스 TE-BT 프로토타입이 이 앨범의 메인 녹음 기타였다. 라이브에서는 거의 쓰지 않았다.",
      ["fernandes-te-bt-proto"]),
  era("THE PARADE ~30th anniversary~", "live", 2017, 2017, "오다이바 야외 특설 무대 (2017년 9월 23~24일)",
      "프리 더 톤이 약 반년에 걸쳐 만든 랙 시스템이다. 오른쪽 20U 랙이 페달과 앰프 선택, 왼쪽 20U 랙이 후단 이펙트를 맡는다. 장비 목록은 Equipboard가 프리 더 톤 기사와 랙 사진을 근거로 정리한 것 중 일부다(소니 DPS 시리즈 등은 뺐다). 각 그룹 안의 순서와 기타 모델은 확인되지 않았다.",
      ["bigmuff", "xotic-bb-plus", "digitech-whammy-wh-4", "moog-mf-105-murf", "boss-sy-300", ["soldano-x88r", "rocktron-pro-gap", "peavey-5150-ii"], "eventide-h3000", "roland-sde-3000"],
      ["isp-decimator-prorack-g", "korg-dtr1", "moog-etherwave-plus"]),
 ],
 "sources": [S("今井寿 - Wikipedia", wk("今井寿")),
             S("Hisashi Imai's Gear - Equipboard", "https://equipboard.com/pros/hisashi-imai"),
             S("BUCK-TICK 2017 \"THE PARADE\" 今井寿 使用機材 - Free The Tone", "https://freethetone.com/news/detail73/")],
})

A.append({
 "id": "toll-yagami", "name": "Toll Yagami", "ko": "야가미 도루",
 "alias": ["ヤガミトール", "ヤガミ トール", "樋口隆", "toll", "buck-tick", "バクチク", "벅틱"],
 "role": "드럼 · BUCK-TICK",
 "part": "drums", "country": "jp",
 "blurb": "BUCK-TICK의 드러머로, 1985년 11월 보컬 아라키가 빠지자 동생 히구치 유타카에게 반강제로 이끌려 상경해 밴드에 합류했다.",
 "eras": [
  era("메이저 데뷔 ~ 1990년대 전반 라이브", "live", 1987, 1993, "BUCK-TICK 라이브",
      "위키백과에 따르면 라이브 드럼은 메이저 데뷔부터 90년대 전반 무렵까지 펄(Pearl)이었다. 1989년 팬클럽 회보 기준으로 투베이스 세팅이며, 메인 베이스드럼은 20인치, 더미는 22인치였다. 전환 시점은 '90년대 전반 무렵'으로만 적혀 있어 이 시대의 끝 연도는 근사치다.",
      ["pearl-kit"]),
  era("1990년대 중반 ~ 2000년대 라이브", "live", 1994, 2009, "BUCK-TICK 라이브",
      "90년대 전반 이후에는 존경하는 존 보넘의 영향으로 라딕(Ludwig)으로 바꿨다. 거의 일관되게 투베이스·투탐 좌우 대칭 세팅이었다. 정확한 기종은 나와 있지 않고, 시작 연도는 근사치다.",
      ["ludwig-kit"]),
  era("2010년 무렵 이후 라이브", "live", 2010, 2026, "BUCK-TICK 라이브",
      "2010년 무렵부터 그레치(Gretsch)를 쓴다. 2022년 8월 19일 CLUB CITTA' 가와사키의 60세 생일 공연에서는 비스듬하던 심벌을 수평으로 바꿨다. 심벌과 스네어 기종은 기록이 없다.",
      ["gretsch-kit"]),
 ],
 "sources": [S("ヤガミトール - Wikipedia", wk("ヤガミトール"))],
})

A.append({
 "id": "toshiya", "name": "Toshiya", "ko": "도시야",
 "alias": ["としや", "dir en grey", "ディル・アン・グレイ", "디르 앙 그레이", "디르앙그레이"],
 "role": "베이스 · DIR EN GREY",
 "part": "bass", "country": "jp",
 "blurb": "DIR EN GREY의 베이시스트로, 1999년 메이저 1집 『GAUZE』부터 2022년 『PHALARIS』까지 밴드의 앨범에 참여했다.",
 "eras": [
  era("GAUZE", "studio", 1999, 1999, "DIR EN GREY 메이저 1집 (1999)",
      "위키백과의 앨범별 장비 목록에는 킬러 KB-VULTURE, KB-STONE BLUE, KB-EVE, 펜더 재즈 베이스, EDEN 앰프·캐비닛, 록트론 Multi Valve가 있다. 연결 순서는 나와 있지 않다.",
      ["killer-kb-vulture", "rocktron-multi-valve", "eden-bass-amp", "eden-bass-cab"], ["fender-jazz-bass"]),
  era("MACABRE Tour", "live", 2000, 2000, "DIR EN GREY 투어 (2000)",
      "이 투어부터 앰펙 SVT-2PRO, SVT, 810E를 쓰기 시작했다. 같은 시기 베이스 목록에는 킬러 KB-Beelze, KB-VULTURE JB 프로토타입, KB-EVE, 펜더 재즈 베이스, 리켄베커 4001이 있지만 어느 것이 메인인지는 적혀 있지 않다.",
      [["ampeg-svt-2pro", "ampeg-svt"], "ampeg-svt-810e"], ["fender-jazz-bass", "killer-kb-vulture", "rickenbacker-4001"]),
  era("UROBOROS", "studio", 2008, 2008, "DIR EN GREY 7집 (2008)",
      "ESP RU-DRIVE를 튜닝별(드롭 C#, 전 현 한 음 다운, 레귤러)로 나눠 썼다. HALIBUT-ASH 5현은 A·D·A·D·G 같은 변칙 튜닝용이었다. 새도스키 NYC 5현 J 베이스는 녹음용이었고, 레이클랜드 55-94와 모리스 MRB-1(어쿠스틱 베이스)도 있다. 앰프는 SVT-2PRO와 SVT 두 대이며, 이펙트로 SansAmp Bass Driver, EBS UniChorus, 록트론 Multi Valve가 목록에 있다. 연결 순서는 확인되지 않았다.",
      ["esp-ru-drive", "tech21-sansamp-bdi", "ebs-unichorus", "rocktron-multi-valve", ["ampeg-svt-2pro", "ampeg-svt"]],
      ["esp-halibut-ash", "sadowsky-bass", "lakland-55-94", "morris-mrb-1"]),
  era("PHALARIS", "studio", 2022, 2022, "DIR EN GREY 11집 (2022년 6월 15일)",
      "전작부터 녹음에는 딩월 베이스를 쓰며, 이번 작품은 5현부터 A·D·A·D·G로 내린 튜닝이다. 투 노츠 Le Bass는 특히 라이브에서 필수품이라고 말했다. 킬러 KB-IMPULSS Animosity(35인치, 24프렛)는 라이브 메인 중 하나다. 녹음에서는 SansAmp와 Two Notes 랙 장비도 썼다.",
      ["dingwall-bass", "two-notes-le-bass"], ["killer-kb-impulss-animosity", "tech21-sansamp-bdi"]),
 ],
 "sources": [S("Toshiya - Wikipedia (使用機材)", wk("Toshiya")),
             S("Interview｜Toshiya（DIR EN GREY）『PHALARIS』 - ベース・マガジン", "https://bassmagazine.jp/player/interview-direngrey202206/")],
})

A.append({
 "id": "uruha", "name": "Uruha", "ko": "우루하",
 "alias": ["麗", "うるは", "the gazette", "ガゼット", "가제트", "더 가제트"],
 "role": "기타 · the GazettE",
 "part": "guitar", "country": "jp",
 "blurb": "2002년 결성된 비주얼계 밴드 the GazettE의 기타리스트다.",
 "eras": [
  era("the GazettE 결성 초기", "live", 2002, 2002, "the GazettE 활동 시작 무렵",
      "밴드를 시작할 무렵에는 처음 산 ESP인 파란색 HORIZON(플로이드 로즈 장착)을 썼다. 이후 POTBELLY로 옮겼고, 싱글컷 시그니처를 거쳐 POTBELLY 형태의 시그니처 HELLION을 만들었다. 각 전환 연도는 인터뷰에 나오지 않는다.",
      ["esp-horizon"]),
  era("20주년 베스트 『HETERODOXY-DIVIDED 3 CONCEPTS-』 시기", "live", 2022, 2023, "the GazettE 결성 20주년 (2022~2023)",
      "2023년 인터뷰 기준 메인은 가장 새로운 HELLION 시리즈의 검은 시그니처다. 드롭 튜닝을 전제로 스케일을 666mm로 늘렸다. 소리가 포화되지 않게 앰프 게인을 절반 이하로 둔다고 했지만, 앰프 기종은 나오지 않는다.",
      ["esp-hellion-uruha"]),
 ],
 "sources": [S("Interview｜麗＆葵（the GazettE）前編 - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2023-0209-the-gazette-1/"),
             S("Interview｜麗＆葵（the GazettE）後編 - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2023-0216-the-gazette-2/")],
})

A.append({
 "id": "aoi", "name": "Aoi", "ko": "아오이",
 "alias": ["葵", "あおい", "the gazette", "ガゼット", "가제트", "더 가제트"],
 "role": "기타 · the GazettE",
 "part": "guitar", "country": "jp",
 "blurb": "2002년 결성된 the GazettE의 기타리스트였으며, 2026년 3월 10일 밴드가 공식 사이트에서 제명을 발표했다.",
 "eras": [
  era("the GazettE 결성 초기", "live", 2002, 2002, "the GazettE 활동 시작 무렵",
      "처음에는 대출을 받아 산 ESP를 한동안 썼는데, 본인은 'FOREST-GT였던 것 같다'고 기억한다. 이후 싱글코일 음색이 필요해져 싱글코일 픽업을 단 시그니처 ESP A-III 艶~en~을 만들었으나 시기는 나오지 않는다.",
      ["esp-forest-gt"]),
  era("20주년 베스트 『HETERODOXY-DIVIDED 3 CONCEPTS-』 시기", "live", 2022, 2023, "the GazettE 결성 20주년 (2022~2023)",
      "2023년 인터뷰 기준 메인은 Strictly 7 Guitars의 헤드리스 7현 멀티스케일 기타다. 무대 움직임과 무게 때문에 골랐고, 처음 쓰는 멀티스케일이라 적응에 애를 먹었다고 했다. 픽업 출력이 높아 앰프 게인은 많이 올리지 않는다. 앰프 기종은 나오지 않는다.",
      ["strictly-7-guitars-7-string"]),
 ],
 "sources": [S("Interview｜麗＆葵（the GazettE）後編 - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2023-0216-the-gazette-2/"),
             S("the GazettE - Wikipedia", wk("the GazettE"))],
})

A.append({
 "id": "kosuke-saito", "name": "Kosuke Saito", "ko": "사이토 고스케",
 "alias": ["斎藤宏介", "さいとうこうすけ", "unison square garden", "ユニゾン・スクエア・ガーデン", "ユニゾン", "유니즌 스퀘어 가든", "tentwenty", "xiix"],
 "role": "보컬·기타 · UNISON SQUARE GARDEN, TenTwenty(구 XIIX)",
 "part": "guitar", "country": "jp",
 "blurb": "2004년 결성된 UNISON SQUARE GARDEN의 보컬 겸 기타리스트로, 2019년부터 2인조 TenTwenty(2024년까지 XIIX)에서도 활동한다.",
 "eras": [
  era("결성 초기", "live", 2004, 2006, "UNISON SQUARE GARDEN 결성 무렵",
      "연식 불명의 깁슨 레스폴 커스텀을 썼다. '밴드에 맞는 록한 소리가 아니다'라는 이유로 2006년 ATELIER Z Lower East Side를 구한 뒤로는 쓰지 않았다.",
      ["gibson-les-paul-custom"]),
  era("2012년 이후 레코딩", "studio", 2012, 2023, "UNISON SQUARE GARDEN 녹음",
      "2012년산 펜더 커스텀숍 Closet Classic Strat PRO를 2012년부터 녹음에 쓰며, 「桜のあと (all quartets lead to the?)」 「春が来てぼくら」 MV에도 나온다. 라이브 메인은 2006년부터 2024년까지 Lower East Side였다.",
      ["fender-closet-classic-strat-pro-2012"], ["atelier-z-lower-east-side"]),
  era("TOUR 2023 \"Ninth Peel\" 파이널", "live", 2023, 2023, "도쿄 가든 시어터 (2023년 7월 1일)",
      "신호는 FTT JB-82S 정션 박스, ARC-3 스위처, Lehle 1 at 3 SGoS 순서로 가서 클린~크런치용 Divided by 13 CJ11과 리드용 Bogner Shiva(SUNN 캐비닛)로 나뉜다. Jan Ray부터 M9까지는 모두 ARC-3 루프에 들어 있다. 코드용 드라이브는 Jan Ray이고, 솔로에서는 Shiva 2채널에 Saucy Box HC를, 더 세게 걸 때는 1채널에 BE-OD를 쓴다. 이 공연의 기타 모델은 기사에 나오지 않아, 당시 메인이던 Lower East Side로 적었다.",
      ["atelier-z-lower-east-side", "free-the-tone-arc3", "vemuram-jan-ray", "way-huge-saucy-box-hc", "friedman-be-od", "eventide-pitchfactor", "digitech-whammy-5", "oopegg-super-retro-reverb", "line6-m9", "lehle-1at3-sgos", ["divided-by-13-cj11", "bogner-shiva"]],
      ["sunn-guitar-cab"]),
  era("2025년 이후 USG 라이브", "live", 2025, 2026, "UNISON SQUARE GARDEN (2026년 활동 휴지 전까지)",
      "마스터빌더 카일 맥밀린에게 주문한 펜더 커스텀숍 Lady Killer 스트라토캐스터가 2025년부터 USG 메인 기타다. 이 시기 앰프와 페달 구성은 확인되지 않았다.",
      ["fender-cs-lady-killer-strat"]),
 ],
 "sources": [S("斎藤宏介 - Wikipedia (使用機材)", wk("斎藤宏介")),
             S("UNISON SQUARE GARDEN 斎藤宏介の使用機材 - ギター・マガジンWEB", "https://guitarmagazine.jp/gear/2023-0809-unison-square-garden-saito-gear/")],
})

A.append({
 "id": "tomoya-tabuchi", "name": "Tomoya Tabuchi", "ko": "다부치 도모야",
 "alias": ["田淵智也", "たぶちともや", "unison square garden", "ユニゾン・スクエア・ガーデン", "ユニゾン", "유니즌 스퀘어 가든", "the kebabs"],
 "role": "베이스 · UNISON SQUARE GARDEN, THE KEBABS",
 "part": "bass", "country": "jp",
 "blurb": "UNISON SQUARE GARDEN의 베이시스트이자 주요 작사·작곡가로, THE KEBABS에서도 활동한다.",
 "eras": [
  era("인디즈 ~ 메이저 초기 MV", "studio", 2008, 2009, "「水と雨について」 「マスターボリューム」 「MR.アンディ」 MV",
      "지판 바인딩과 블록 포지션 마크를 단 70년대 사양의 Vanzandt 재즈 베이스 타입(3톤 선버스트)을 인디즈 시절부터 메이저 초기까지 썼다. 앰프는 기록이 없다.",
      ["vanzandt-jb-type"]),
  era("\"CIDER ROAD\" TOUR 2013", "live", 2013, 2013, "UNISON SQUARE GARDEN 투어 (2013, NHK 홀 공연 영상 포함)",
      "이 투어의 「光のどけき春の日に」~「いつかの少年」 구간에서 펜더 멕시코 프레시전 베이스를 썼다. 당시 메인은 사쿠마 마사히데의 브랜드 Nothing but the guitar의 재즈 베이스 타입(2010~2013년 사용)이었다.",
      ["nothing-but-the-guitar-jb-type"], ["fender-precision-bass"]),
  era("Sago J4 Custom 시기", "studio", 2013, 2019, "UNISON SQUARE GARDEN 녹음·라이브",
      "Sago Classic Style J4 Custom 시그니처가 2013~19년 메인이었다. 같은 사양의 서브 한 대까지 두 대만으로 USG 녹음과 라이브를 모두 했다.",
      ["sago-j4-custom-tabuchi"]),
  era("TOUR 2021-2022 『Patrick Vegee』", "live", 2021, 2022, "UNISON SQUARE GARDEN 투어",
      "2019~2024년 메인이던 Sago J4 Custom 'Tabuchi Mk-II'를 픽가드·현·전장을 바꾼 Update Ver.로 이 투어부터 썼다. 이후 20주년 공연 「福岡が極まる」부터는 Mk-III가 메인이다.",
      ["sago-j4-custom-tabuchi-mk2"]),
 ],
 "sources": [S("田淵智也 - Wikipedia (使用機材)", wk("田淵智也"))],
})

A.append({
 "id": "takao-suzuki", "name": "Takao Suzuki", "ko": "스즈키 다카오",
 "alias": ["鈴木貴雄", "すずきたかお", "unison square garden", "ユニゾン・スクエア・ガーデン", "ユニゾン", "유니즌 스퀘어 가든"],
 "role": "드럼 · UNISON SQUARE GARDEN",
 "part": "drums", "country": "jp",
 "blurb": "UNISON SQUARE GARDEN의 드러머로, 엔도스 계약 없이 여러 제조사의 심벌을 섞어 쓴다.",
 "eras": [
  era("Populus Populus", "studio", 2011, 2011, "UNISON SQUARE GARDEN 3집 (2011)",
      "위키백과에 따르면 라딕 비스타라이트를 3집 무렵까지 썼다. 이 시기 스네어와 심벌은 기록이 없다.",
      ["ludwig-vistalite"]),
  era("TOUR 2014 -Catcher In The Spy-", "live", 2014, 2014, "UNISON SQUARE GARDEN 투어 (2014)",
      "4집 무렵부터 메인인 DW Collector's Maple(22x16 베이스드럼)에 2014년 무렵의 펄 울트라캐스트 알루미늄 14x5 스네어를 썼다. 하이햇은 위 AGEAN Extreme, 아래 질젼 뉴비트였다. 크래시는 질젼 A Rock 16·18인치, 라이드는 파이스테 Blue Bell Ride 22인치다. 각 부품은 '2014년 무렵'으로만 적혀 있다.",
      ["dw-collectors", "pearl-ultracast-alu-14x5", "agean-extreme-hihat", "zildjian-a-new-beat-hihats", "zildjian-a-rock-crash", "paiste-blue-bell-ride"]),
  era("TOUR 2018 「MODE MOOD MODE」", "live", 2018, 2018, "UNISON SQUARE GARDEN 투어 (2018)",
      "스네어는 GOSTRAY EVO 메이플 14x6.5(2017~2019년 무렵)를 썼다. 심벌은 모두 마이늘 Byzance로, 14인치 Traditional Medium 하이햇, 16인치 Medium Thin과 20인치 Vintage 크래시, 20인치 Traditional Medium 라이드다. 드럼 솔로에서는 LP 봉고와 비브라슬랩, 삼바 휘슬을 썼다.",
      ["dw-collectors", "gostray-evo-maple-snare", "meinl-byzance"], ["lp-bongos"]),
  era("Revival Tour \"Catcher In The Spy\"", "live", 2024, 2024, "UNISON SQUARE GARDEN 투어 (2024년 4월 3~25일)",
      "본인이 '50대를 쳐 보고 만난 스틸 스네어의 답'이라 한 British 스틸 14x6.5 스네어를 썼다. 하이햇은 위 Byzance Vintage Pure, 아래 Byzance Medium인데 아래 심벌에 직접 구멍을 뚫었다. 4월 4일부터는 구멍 10개짜리 18인치 Byzance Vintage Pure Trash를 썼다.",
      ["dw-collectors", "british-steel-snare-14x65", "meinl-byzance"]),
 ],
 "sources": [S("鈴木貴雄 - Wikipedia (使用機材)", wk("鈴木貴雄")),
             S("UNISON SQUARE GARDEN - Wikipedia", wk("UNISON SQUARE GARDEN"))],
})

A.append({
 "id": "ichiro-yamaguchi", "name": "Ichiro Yamaguchi", "ko": "야마구치 이치로",
 "alias": ["山口一郎", "やまぐちいちろう", "sakanaction", "サカナクション", "사카낙션"],
 "role": "보컬·기타 · 사카낙션(sakanaction)",
 "part": "guitar", "country": "jp",
 "blurb": "사카낙션의 보컬 겸 기타리스트로, 밴드의 작사·작곡을 맡는다.",
 "eras": [
  era("新宝島", "studio", 2015, 2015, "싱글 「新宝島」 MV (2015)",
      "치험 아르바이트로 번 돈으로 산 리켄베커 330을 Equipboard는 「Takarajima」 MV에서 쓴 것으로 정리한다. Equipboard는 사용자가 등록하는 자료라 확인 수준이 낮다.",
      ["rickenbacker-330"]),
  era("SAKANAQUARIUM 光 ONLINE", "live", 2020, 2020, "온라인 라이브 (2020, 영상 2021)",
      "「ワンダーランド」 공연 영상에서 검은색 리켄베커 425를 쓴다(Equipboard).",
      ["rickenbacker-425"]),
  era("プラトー -Music Live Video-", "studio", 2021, 2021, "「プラトー」 뮤직 라이브 비디오 (2021)",
      "영상에서 펜더 Traditional 60s 재규어를 쓴다. Equipboard는 헤드스톡으로 보아 일본 생산 모델일 것이라고 적었다.",
      ["fender-mij-jaguar-traditional-60s"]),
  era("SAKANAQUARIUM 2024 \"turn\"", "live", 2024, 2024, "사카낙션 투어 (2024, 영상 2025)",
      "다이제스트 영상에 Korg KAOSS PAD 3가 보인다(Equipboard). 이 공연의 기타는 확인되지 않았다.",
      ["korg-kaoss-pad-3"]),
 ],
 "sources": [S("Ichiro Yamaguchi's Gear - Equipboard", "https://equipboard.com/pros/ichiro-yamaguchi"),
             S("サカナクション - Wikipedia", wk("サカナクション"))],
})

A.append({
 "id": "nakajin", "name": "Nakajin", "ko": "나카진",
 "alias": ["中島真一", "なかじん", "sekai no owari", "世界の終わり", "セカオワ", "세카이노오와리", "세카오와"],
 "role": "기타 · SEKAI NO OWARI",
 "part": "guitar", "country": "jp",
 "blurb": "SEKAI NO OWARI의 기타리스트로, 본명은 나카시마 신이치(中島真一)다.",
 "eras": [
  era("EARTH", "studio", 2010, 2010, "세카이노오와리(世界の終わり) 앨범 (2010)",
      "22세 무렵 산 레스폴 골드톱을 『EARTH』 녹음과 라이브에 썼다. 가장 많이 쓰는 메인 SG Standard는 「青い太陽」에, ES-335는 「虹色の戦争」에 쓰였다.",
      ["gibson-les-paul-goldtop"], ["gibson-sg-standard", "gibson-es-335"]),
  era("ENTERTAINMENT", "studio", 2012, 2012, "메이저 1집 (2012)",
      "ES-335(선버스트와 레드 두 대 보유)를 「Love the warz」에 썼다. 픽가드와 플라스틱 부품을 검정으로 통일한 American Vintage '62 재즈마스터는 「Fight Music」에 쓰였다.",
      ["gibson-es-335"], ["fender-av62-jazzmaster"]),
  era("Tree", "studio", 2015, 2015, "메이저 2집 (2015)",
      "SG와 함께 사용 빈도가 높은 새도스키 스트랫 타입(정식 모델명 불명)을 「broken bone」에 썼다. AV '62 재즈마스터는 「PLAY」에, 길드 JF30-12는 「マーメイドラプソディー」에 쓰였다.",
      ["sadowsky-strat-type"], ["fender-av62-jazzmaster", "guild-jf30-12"]),
  era("DOME TOUR 2026 「THE CINEMA」", "live", 2026, 2026, "돔 투어 (2026년 7~8월, 2개 도시 4회)",
      "무대 콘셉트에 맞춰 악기를 흰색으로 통일하려고 데이비드 브라운 마스터빌트 1963 스트라토캐스터 렐릭(Aged Olympic White)을 샀다.",
      ["fender-cs-1963-strat-relic-david-brown"]),
 ],
 "sources": [S("Nakajin - Wikipedia (使用機材)", wk("Nakajin")),
             S("SEKAI NO OWARI - Wikipedia", wk("SEKAI NO OWARI"))],
})

A.append({
 "id": "sugi-coldrain", "name": "Sugi", "ko": "스기",
 "alias": ["スギ", "kazuya sugiyama", "coldrain", "コールドレイン", "콜드레인"],
 "role": "기타 · coldrain",
 "part": "guitar", "country": "jp",
 "blurb": "2007년 결성된 coldrain의 기타리스트로, 백킹 보컬과 작곡도 맡는다.",
 "eras": [
  era("「8AM」·「Die tomorrow」 MV", "studio", 2009, 2010, "coldrain MV (2009~2010)",
      "Equipboard에 따르면 「Die tomorrow」 MV에서 ESP LTD EC-1000과 랜덜 RM100 헤드, RS412XLTS100 캐비닛을 썼고, 「8AM」 MV에는 보그너 Überkab 4x12가 보인다. 영상 속 모습을 사용자가 등록한 자료다.",
      ["esp-ltd-ec-1000", "randall-rm100", "randall-rs412xlts100"], ["bogner-uberkab-412"]),
  era("No Escape", "studio", 2012, 2012, "coldrain 신곡 제작 (2012)",
      "Equipboard에 따르면 「No Escape」 제작 스튜디오에서 깁슨 레스폴 스탠더드를 썼다.",
      ["gibson-les-paul-standard"]),
  era("Nonnegative 시기 MV", "studio", 2021, 2022, "「PARADISE(Kill The Silence)」 · 「Before I Go」 MV",
      "「Before I Go」 MV에서 검정·회색 사이토 S-JMC-Sugi를 썼고, 「PARADISE(Kill The Silence)」 MV에는 피비 JSX 412 캐비닛이 보인다(Equipboard). 앰프 헤드는 확인되지 않았다.",
      ["saito-s-jmc-sugi"], ["peavey-jsx-412"]),
 ],
 "sources": [S("Sugi's Gear - Equipboard", "https://equipboard.com/pros/sugi"),
             S("coldrain - Wikipedia", wk("coldrain"))],
})

A.append({
 "id": "y-k-c", "name": "Y.K.C", "ko": "와이케이시",
 "alias": ["横地亮", "ヨコチ", "ryo yokochi", "ykc", "coldrain", "コールドレイン", "콜드레인"],
 "role": "기타 · coldrain",
 "part": "guitar", "country": "jp",
 "blurb": "coldrain의 기타리스트로, 키보드와 프로그래밍, 작곡도 맡는다.",
 "eras": [
  era("Fiction", "studio", 2008, 2008, "메이저 데뷔 싱글 MV (2008)",
      "Equipboard에 따르면 「Fiction」 MV에서 펜더 텔레캐스터를 쓴다.",
      ["fender-telecaster"]),
  era("「Die tomorrow」 MV ~ 『Through Clarity』 제작", "studio", 2010, 2012, "coldrain (2010~2012)",
      "「Die tomorrow」 MV에서 ESP SNAPPER를 쓰고, 『THROUGH CLARITY』 메이킹 영상에서는 깁슨 SG Standard를 쓴다(Equipboard).",
      ["esp-snapper-fr"], ["gibson-sg-standard"]),
  era("The Revelation 데모", "studio", 2013, 2013, "3집 『The Revelation』 데모 작업 (2013)",
      "Equipboard에 따르면 데모 작업에서 마샬 JMP-1 프리앰프를 쓰고, 오렌지 Rockerverb 100을 보여 줬다. 기타와 연결 방식은 나와 있지 않다.",
      ["marshall-jmp-1"], ["orange-rockerverb-100"]),
  era("Nonnegative", "studio", 2022, 2022, "7집 (2022년 7월 6일)",
      "Equipboard에 따르면 ESP MYSTIQUE FR을 라이브와 『Nonnegative』 싱글 녹음에 썼다.",
      ["esp-mystique-fr"]),
 ],
 "sources": [S("Y.K.C's Gear - Equipboard", "https://equipboard.com/pros/y-k-c"),
             S("coldrain - Wikipedia", wk("coldrain"))],
})

A.append({
 "id": "takaakira-goto", "name": "Takaakira 'Taka' Goto", "ko": "고토 다카아키라",
 "alias": ["後藤孝顕", "ごとうたかあきら", "taka", "takaakira goto", "mono", "モノ", "모노"],
 "role": "기타 · MONO",
 "part": "guitar", "country": "jp",
 "blurb": "1999년 결성된 인스트루멘털 밴드 MONO의 리더이자 기타리스트로, 밴드의 스튜디오 앨범을 모두 1966년산 재즈마스터 한 대로 녹음했다.",
 "eras": [
  era("MONO 결성", "live", 1999, 1999, "MONO 첫 연습 스튜디오 (1999)",
      "90년대 중반 도쿄 Hyper Guitars에서 산 1966년산 재즈마스터가 메인이다. 트윈 리버브와 마샬 JCM2000 DSL100은 밴드를 시작할 때 연습 스튜디오에 있던 앰프이고, 처음 스튜디오에 들어간 날의 소리가 좋아 계속 쓰고 있다. 트윈이 메인이고, 시끄러운 부분에서 마샬(1960B 캐비닛)을 더한다. 이 시기 페달은 Fab Tone을 결성 때부터 썼다는 것 외에는 확인되지 않았다.",
      ["fender-jazzmaster", "danelectro-fab-tone", ["twin", "marshall-jcm2000-dsl100"]], ["m412"]),
  era("Nowhere Now Here 발매 직전 리그", "live", 2018, 2018, "MusicRadar 리그 투어 (2018년 12월, 10집 발매 전)",
      "스티브 앨비니가 녹음한 10집 발매를 앞둔 시점의 리그다. RV-5를 튜너 바로 옆, 드라이브 앞에 둔다. 보드 목록 순서는 TU-3, RV-5, 스윗 허니 OD, 커스텀 부스트, 개조한 Fab Tone과 퍼즈 페이스, 30년 넘게 쓴 DD-3, FLINT, SIB! Mr Echo, 다음 앨범부터 쓰기 시작한 Afterneath, 몰리 와우, Ditto X2 등이다. 이 순서가 실제 연결 순서인지는 확인되지 않았고, 커스텀 부스트·Mr Echo·와우는 체인에서 뺐다. 앰프는 트윈 리버브 블랙페이스 리이슈와 JCM2000이다.",
      ["fender-jazzmaster", "boss-tu-3", "boss-rv-5", "mad-professor-sweet-honey-od", "danelectro-fab-tone", "fuzzface", "boss-dd-3", "strymon-flint", "eqd-afterneath", "tc-ditto-x2", ["twin", "marshall-jcm2000-dsl100"]],
      ["m412", "boss-ps-2", "boss-ls-2", "boss-rc-30"]),
  era("envy 『tour of eunoia 2025_Japan』 게스트", "live", 2025, 2025, "Spotify O-WEST (2025년 7월 5일)",
      "1번부터 12번까지 직렬이며, 12번 2루프 스위처의 한 루프에 RV-6, 다른 루프에 PS-2·Lofi Machine·Hummingbird가 들어간다. Ditto X2를 지나 LS-2에서 갈라져, 한쪽은 Tone Master Twin Reverb 노멀 채널 1(메인 소리)로 간다. 다른 쪽은 RC-30을 거쳐 트윈 노멀 채널 2와 JCM2000 DSL100으로 나뉘며, 퍼즈나 디스토션을 쓸 때 LS-2를 밟아 두 앰프를 함께 울린다. RC-30에는 드론과 노이즈를 미리 넣어 둔다. 전에는 '65 트윈 리버브 리이슈를 썼지만 긴 투어 중 고장이 잦아 Tone Master로 바꿨다. JHF1과 Fab Tone은 CULT 호소카와 유이치로가 개조했다.",
      ["fender-jazzmaster", "boss-tu-3", "boss-rv-5", "mad-professor-forest-green-comp", "mad-professor-super-black", "dunlop-jhf1", "danelectro-fab-tone", "boss-dd-3", "strymon-flint", "walrus-slo", "eqd-afterneath", "morley-bad-horsie", "boss-rv-6", "boss-ps-2", "mooer-lofi-machine", "eqd-hummingbird", "tc-ditto-x2", "boss-ls-2", ["fender-tone-master-twin-reverb", "marshall-jcm2000-dsl100"]],
      ["m412", "boss-rc-30"]),
 ],
 "sources": [S("Rig tour: MONO's Takaakira 'Taka' Goto - MusicRadar", "https://musicradar.com/news/rig-tour-monos-takaakira-taka-goto"),
             S("MONO Taka ギター - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2025-0808-mono-guitar/"),
             S("MONO Taka アンプ - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2025-0813-mono-amp/"),
             S("MONO Taka ペダルボード - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2025-0815-mono-pedal/")],
})

A.append({
 "id": "takaaki-mino", "name": "Takaaki Mino", "ko": "미노 다카아키",
 "alias": ["美濃隆章", "みのたかあき", "toe", "トー", "토"],
 "role": "기타 · toe",
 "part": "guitar", "country": "jp",
 "blurb": "인스트루멘털 밴드 toe의 기타리스트이자 레코딩 엔지니어로, 9년 만의 정규 앨범 『NOW I SEE THE LIGHT』에서도 녹음을 맡았다.",
 "eras": [
  era("NOW I SEE THE LIGHT", "studio", 2024, 2024, "toe 정규 앨범 (2024년 7월)",
      "늘 쓰는 1961년산 재즈마스터로 녹음했다. 어쿠스틱 이외의 일렉트릭은 모두 SIGNALFORM ORGANIZER(DI)로 라인 녹음한 뒤 리앰프했다. 리앰프 앰프는 61년 무렵의 베이스맨 헤드와 VOX AC30이고, 디럭스 리버브를 한 곡 정도 썼을 수도 있다고 했다. 캐비닛은 JBL D120과 영국산 V30을 한 개씩 넣은 오렌지 PPC212다.",
      ["fender-jazzmaster", ["bassman", "vox-ac30"], "orange-ppc212"]),
  era("New Album Release Tour 2025 \"NOW WE SEE THE LIGHT\"", "live", 2025, 2025, "Spotify O-EAST (2025년 5월 16일)",
      "PolyTune 3와 CULT Ray(기본적으로 끈 채로 두고, 현지 앰프를 쓸 때 켠다) 다음 F-sugar 4루프 스위처에 청선(Blue Stripe), Mobius, RAT II, DM-2를 넣는다. 그 뒤로 두 번째 DM-2, DL4, RE-301(코러스 끔)을 거쳐 오렌지 AD30H와 PPC412로 간다. 「Two Moons」에서는 안토니오 산체스 EG-1 Cedar를 PolyTune, Countryman DI를 거쳐 AER Compact 60/2에 연결했다. RC-50은 기타 입력 없이 프리셋 사운드를 PA로 보낸다. 시리얼 76710인 61년산 재즈마스터는 20년 가까이 써 온 메인이다. 기본 소리는 앰프 크런치다.",
      ["fender-jazzmaster", "tc-polytune", "cult-ray", "katanasound-blue-stripe", "strymon-mobius", "proco-rat", "boss-dm-2", "line6-dl4", "roland-re-301", "orange-ad30", "orange-ppc412"],
      ["antonio-sanchez-eg-1-cedar", "aer-compact-60", "boss-rc50"]),
 ],
 "sources": [S("toeの美濃隆章と山㟢廣和に聞いた、新作『NOW I SEE THE LIGHT』 - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2024-1115-toe-mino-yamasaki/"),
             S("toe 美濃隆章 2025ツアー ギター - ギター・マガジンWEB", "https://guitarmagazine.jp/gear/2025-0630-toe-guitar/"),
             S("toe 美濃隆章 2025ツアー アンプ - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2025-0702-toe-amp/"),
             S("toe 美濃隆章 2025ツアー ペダルボード - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2025-0704-toe-pedal/")],
})

A.append({
 "id": "hirokazu-yamazaki", "name": "Hirokazu Yamazaki", "ko": "야마자키 히로카즈",
 "alias": ["山㟢廣和", "山嵜廣和", "山崎廣和", "やまざきひろかず", "toe", "トー", "토"],
 "role": "기타·보컬 · toe",
 "part": "guitar", "country": "jp",
 "blurb": "인스트루멘털 밴드 toe의 기타리스트로, 일부 곡에서 보컬도 맡는다.",
 "eras": [
  era("NOW I SEE THE LIGHT", "studio", 2024, 2024, "toe 정규 앨범 (2024년 7월)",
      "라이브에서도 쓰는 크루즈 매니악 사운드 TL 타입을 라인으로 녹음한 뒤 미노 다카아키가 리앰프했다. 앰프는 61년 무렵 베이스맨 헤드와 VOX AC30, 캐비닛은 오렌지 PPC212다. 어쿠스틱은 라이브에서도 쓰는 깁슨 LG-0(본인은 '69년쯤'이라고 기억)이고, 「TODO Y NADA」는 나일론 기타가 메인이다(모델 불명).",
      ["crews-maniac-sound-tl-type", ["bassman", "vox-ac30"], "orange-ppc212"], ["gibson-lg-0"]),
  era("New Album Release Tour 2025 \"NOW WE SEE THE LIGHT\"", "live", 2025, 2025, "Spotify O-EAST (2025년 5월 16일)",
      "2019년 시부야 Hoochie's에서 주문한 크루즈 TL 타입이 F-sugar AB 박스를 거쳐 TR-2, MT-2 개조판, BANANANA WORMHOLE CUSTOM을 지나 펜더 Super-Sonic 60 헤드(BURN 채널)와 4x12 캐비닛으로 간다. 기본 소리는 앰프 크런치다. MT-2는 「孤独の発明」 끝부분과 「エソテリック」에 쓴다. 어쿠스틱은 시리얼로 보아 1967년산으로 추정되는 LG-0이며, TRIAL New Old-D.I.를 거쳐 PA로 보내고 AER Compact 60/2는 무대 모니터로 쓴다. 「エソテリック」에서는 펜더 Lead II도 들었다. 헤드와 캐비닛 사이에 KORG DTR-1 튜너를 둔다.",
      ["crews-maniac-sound-tl-type", "boss-tr-2", "boss-mt-2", "bananana-wormhole-custom", "fender-super-sonic-60", "fender-super-sonic-412"],
      ["gibson-lg-0", "aer-compact-60", "korg-dtr1"]),
 ],
 "sources": [S("toeの美濃隆章と山㟢廣和に聞いた、新作『NOW I SEE THE LIGHT』 - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2024-1115-toe-mino-yamasaki/"),
             S("toe 山㟢廣和 2025ツアー ギター - ギター・マガジンWEB", "https://guitarmagazine.jp/?p=448563"),
             S("toe 山㟢廣和 2025ツアー アンプ - ギター・マガジンWEB", "https://guitarmagazine.jp/?p=448710"),
             S("toe 山㟢廣和 2025ツアー ペダルボード - ギター・マガジンWEB", "https://guitarmagazine.jp/gear/2025-0707-toe-pedal/")],
})

A.append({
 "id": "kida-motifo", "name": "Kida Motifo", "ko": "기다 모티포",
 "alias": ["キダモティフォ", "キダ モティフォ", "kida motifo", "tricot", "トリコ", "트리코"],
 "role": "기타 · tricot",
 "part": "guitar", "country": "jp",
 "blurb": "2010년부터 활동한 tricot의 기타리스트로, 시그니처 오버드라이브 KAEDE -楓-를 냈다.",
 "eras": [
  era("上出来", "studio", 2021, 2021, "tricot 앨범 (2021년 12월)",
      "알테로 시그니처 ST 타입 두 대(Astra KID-A, KID-A Mk-II)와 MIJ Hybrid II 재즈마스터, Troublemaker 텔레캐스터, 스트랫까지 다섯 대를 썼다. 「餌にもなれない」 백킹에서는 나카지마 잇큐의 빈티지 빨간 스트랫을 쳤다. 앰프는 트윈 리버브이고, 그 곡 백킹 등에 녹음 스튜디오의 JC-120을 썼다. 본인은 이 앨범 소리가 '거의 HX Stomp'라고 했고, 시그니처 KAEDE도 대부분의 곡에서 메인 드라이브로 썼을 것이라고 말했다. 연결 순서는 나오지 않는다.",
      ["altero-astra-kid-a", "altero-kaede", "line6-hx-stomp", "twin"],
      ["fender-mij-hybrid-ii-jazzmaster", "fender-mij-troublemaker-tele", "fender-stratocaster", "roland-jc-120"]),
  era("不出来", "studio", 2022, 2022, "tricot 앨범 (2022년 12월)",
      "2012년 풀오더한 Astra KID-A가 메인이고, Hybrid II 재즈마스터는 「模造紙ヒデキちゃん」 「OOOL」 「冗談検定」에 썼다. Lee Custom 12AU7 버퍼 다음 ARC-53M 루프에 Galea(메인 드라이브), Soul Food와 KAEDE, Memory Toy, DD-5가 있고 그 뒤에 HX Stomp가 온다. 5번 루프의 RC-20XL과 M9, AB 박스는 별도 앰프로 갈라질 때 쓰인다. 메인 앰프는 2020년에 산 '57 Custom Twin-Amp다.",
      ["altero-astra-kid-a", "lee-custom-12au7-buffer", "free-the-tone-arc-53m", "vemuram-galea", "ehx-soul-food", "altero-kaede", "ehx-memory-toy", "boss-dd-5", "line6-hx-stomp", "fender-57-custom-twin-amp"],
      ["fender-mij-hybrid-ii-jazzmaster", "boss-rc-20xl", "line6-m9"]),
 ],
 "sources": [S("キダ モティフォ（tricot）の愛用機材 - ギター・マガジンWEB", "https://guitarmagazine.jp/gear/2022-1221-kida-motifo-guitar-amp-pedal/"),
             S("Interview｜キダ モティフォ（tricot）『上出来』 - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2021-1223-tricot-kida-motifo/"),
             S("tricot - Wikipedia", wk("tricot"))],
})

A.append({
 "id": "yoshimitsu-taki", "name": "Yoshimitsu Taki", "ko": "다키 요시미쓰",
 "alias": ["滝善充", "たきよしみつ", "9mm parabellum bullet", "9mm", "キューミリ", "9밀리 파라벨럼 불릿", "구미리"],
 "role": "기타 · 9mm Parabellum Bullet",
 "part": "guitar", "country": "jp",
 "blurb": "9mm Parabellum Bullet의 기타리스트로, 이펙터를 직접 만들어 라이브 보드에도 쓴다.",
 "eras": [
  era("日本武道館", "live", 2009, 2009, "9mm Parabellum Bullet 부도칸 공연 (2009년 9월 9일)",
      "SUFFER 이전의 메인이던 ESP SNAPPER CUSTOM을 라이브에서는 이 공연까지 쓰고, 그 뒤로는 녹음 전용으로 돌렸다. 앰프와 페달은 이 공연 기준 자료가 없다.",
      ["esp-snapper-custom"]),
  era("DEEP BLUE", "studio", 2019, 2019, "9mm Parabellum Bullet 앨범 (2019)",
      "SUFFER(위키백과 기준 SSH 배열이며 넥 쪽 싱글은 더미)가 2019년 무렵까지 메인이었다. 하울링을 억제한 고딘 ACS Slim을 「夏が続くから」 솔로를 녹음하려고 사서 일그러뜨려 썼다.",
      ["esp-suffer"], ["godin-acs-slim"]),
  era("TIGHTROPE", "studio", 2022, 2022, "9mm Parabellum Bullet 앨범 (2022)",
      "중고로 사서 픽업을 던컨 SH-6로 바꾼 SUFFER(픽업 하나, 볼륨 하나 사양)를 대부분의 곡에 썼다. 맥스 카발레라 AX는 2009년 무렵부터 쓰는 기타로, 이번 작품에서는 스가와라가 자주 쳤다. 새로 정비한 보드는 High Wire 다음 자작 라인 셀렉터(CP9Pro+ 등), RX-L1의 세 루프를 지나 자작 퍼즈 루프와 GridSlammer로 간다. RX-L1 루프는 OC-01·MO-2, MD3 두 대·DD-6·Dispatch Master·Afterneath, LS-2·MS-50G·Stomprox 등이다. 공간계를 일그러짐보다 앞에 두는 것이 본인의 고집이다. 앰프 채널은 Mesa Big Foot으로 바꾸지만 앰프 기종은 기사에 나오지 않는다.",
      ["esp-suffer", "mesa-high-wire", "maxon-cp9pro-plus", "boss-sy-1", "providence-rx-l1", "boss-mo-2", "boss-dd-6", "eqd-dispatch-master", "eqd-afterneath", "boss-ls-2", "mesa-gridslammer"],
      ["esp-max-cavalera-ax", "godin-acs-slim", "yamaha-the-fg"]),
  era("현행 메인", "live", 2020, 2026, "9mm Parabellum Bullet",
      "현재 메인은 팔 부담을 줄이려고 바디 두께를 17mm까지 줄인 재즈마스터형 EDWARDS Karmaster다. 넥은 SUFFER의 것을 옮겨 달았다. 시그니처 모델 발매 발표(2020년 9월)를 기준으로 시작 연도를 잡았다.",
      ["edwards-karmaster"], ["esp-suffer"]),
 ],
 "sources": [S("滝善充 - Wikipedia (使用機材)", wk("滝善充")),
             S("滝 善充の使用機材 - ギター・マガジンWEB", "https://guitarmagazine.jp/gear/2022-0921-9mm-gear-taki/"),
             S("Interview｜滝 善充＆菅原卓郎『TIGHTROPE』 - ギター・マガジンWEB", "https://guitarmagazine.jp/interview/2022-0824-9mm-tightrope/")],
})

A.append({
 "id": "sawao-yamanaka", "name": "Sawao Yamanaka", "ko": "야마나카 사와오",
 "alias": ["山中さわお", "山中沢男", "やまなかさわお", "the pillows", "ザ・ピロウズ", "ピロウズ", "더 필로우즈"],
 "role": "보컬·기타 · the pillows",
 "part": "guitar", "country": "jp",
 "blurb": "1989년 결성된 the pillows의 보컬 겸 기타리스트로, 밴드는 2025년 1월 31일 해산했다.",
 "eras": [
  era("BUSTERS ON THE PLANET", "live", 2001, 2011, "the pillows 라이브 DVD (2001) 이후",
      "위키백과는 2001년 무렵부터 펜더 사이클론을 메인으로 썼다고 적고, 근거로 2001년 8월 29일 발매 DVD 『BUSTERS ON THE PLANET』을 든다.",
      ["fender-cyclone"]),
  era("2011년 겨울 이후", "live", 2011, 2025, "the pillows 라이브 (해산 전까지)",
      "2011년 겨울 무렵부터 스콰이어 사이클론을 쓰며, 바디와 넥을 흰색과 검은색으로 다시 칠했다.",
      ["squier-cyclone"]),
 ],
 "sources": [S("山中さわお - Wikipedia", wk("山中さわお"))],
})

A.append({
 "id": "tamio-okuda", "name": "Tamio Okuda", "ko": "오쿠다 다미오",
 "alias": ["奥田民生", "おくだたみお", "ot", "unicorn", "ユニコーン", "유니콘", "sakurazaka"],
 "role": "보컬·기타 · 유니콘(UNICORN), 솔로",
 "part": "guitar", "country": "jp",
 "blurb": "유니콘의 멤버이자 솔로 싱어송라이터로, 깁슨 기타 수집가로도 알려져 있다.",
 "eras": [
  era("Fantastic OT9 시기", "live", 2008, 2008, "솔로 앨범 『Fantastic OT9』와 그해 전국 투어 두 번 (2008)",
      "위키백과에 따르면 1959년산 레스폴 스탠더드를 오랫동안 메인으로 써 왔다. 2008년 8월 기준 '최근 메인'은 P-90 픽업, 빅스비, TV 화이트 피니시의 레스폴 스페셜이다. 이를 재현한 커스텀숍 'Okuda Tamio Les Paul OT Special'이 100대 한정으로 나왔다. 이 투어에서 실제로 무엇을 들었는지는 따로 적혀 있지 않다.",
      ["gibson-les-paul-special"], ["gibson-les-paul-standard"]),
  era("SPICE BOYS", "live", 2013, 2013, "2013년 투어",
      "1959년산 레스폴 스탠더드를 충실히 재현한 깁슨 커스텀숍 복제 모델(파일럿 런)을 이 투어에서 썼다. 이 모델은 2015년에 시판됐다. 그 밖에 라이브와 녹음에서 써 온 1945년산 J-45가 있고, 이를 바탕으로 한 Tamio Okuda J-45가 120대 한정으로 나왔다.",
      ["gibson-les-paul-r9"], ["gibson-j-45"]),
 ],
 "sources": [S("奥田民生 - Wikipedia", wk("奥田民生")),
             S("ギブソン、奥田民生の最新シグネチャー・モデルを120本限定で発売 - ギター・マガジンWEB", "https://guitarmagazine.jp/news/2021-0428-gibson-tamio-okuda-j-45/")],
})

A.append({
 "id": "makoto-ozone", "name": "Makoto Ozone", "ko": "오조네 마코토",
 "alias": ["小曽根真", "おぞねまこと", "makoto ozone the trio", "小曽根真 the trio", "오조네 마코토 트리오"],
 "role": "피아노·키보드 · 솔로, 小曽根真 THE TRIO",
 "part": "keys", "country": "jp",
 "blurb": "1983년 버클리 음대 재즈 작·편곡과를 수석 졸업한 재즈 피아니스트로, 자신의 트리오 'THE TRIO'로도 활동해 왔다.",
 "eras": [
  era("REAL", "studio", 2005, 2005, "小曽根真 THE TRIO 10집 (2005년 7월)",
      "위키백과에 따르면 트리오의 10번째 앨범 『REAL』에서 펜더 로즈를 적극적으로 썼다. 다른 건반 구성은 나와 있지 않다.",
      ["fender-rhodes"]),
 ],
 "sources": [S("小曽根真 - Wikipedia", wk("小曽根真"))],
})

A.append({
 "id": "joe-hisaishi", "name": "Joe Hisaishi", "ko": "히사이시 조",
 "alias": ["久石譲", "ひさいしじょう", "wonder city orchestra", "スタジオジブリ", "studio ghibli", "스튜디오 지브리"],
 "role": "작곡·키보드 · 솔로, 스튜디오 지브리 영화음악",
 "part": "keys", "country": "jp",
 "blurb": "『바람계곡의 나우시카』 이후 미야자키 하야오 감독의 장편 음악을 맡아 온 작곡가 겸 피아니스트다.",
 "eras": [
  era("INFORMATION", "studio", 1982, 1982, "WONDER CITY ORCHESTRA 명의 앨범 (1982년 10월 25일 LP)",
      "앨범 크레디트에는 프로펫 5, 보코더, 신스 베이스, SH-2, CP-80, MC-4, 드럼 컴퓨터가 적혀 있다. 신스 베이스와 드럼 컴퓨터는 기종이 적혀 있지 않다.",
      ["prophet-5"], ["roland-sh-2", "yamaha-cp-80", "roland-mc-4", "vocoder"]),
  era("風の谷のナウシカ サウンドトラック はるかな地へ…", "studio", 1984, 1984, "C・A・C 스튜디오 (1984)",
      "MC-4에 장면 길이를 입력해 타이밍을 맞췄다. 2월 15일에는 C・A・C 스튜디오에서 페어라이트 CMI로 녹음했다. 본인은 나우시카 때 지인이 가진 페어라이트를 처음 썼다고 말했다.",
      ["fairlight-cmi"], ["roland-mc-4"]),
  era("α-BET-CITY", "studio", 1985, 1985, "솔로 앨범 (1985년 6월 25일)",
      "장비 크레디트는 페어라이트 CMI, 프로펫-5, DX-7, MC-4, 린드럼이다.",
      ["fairlight-cmi"], ["prophet-5", "yamaha-dx7", "roland-mc-4", "linn-linndrum"]),
  era("CURVED MUSIC", "studio", 1986, 1986, "솔로 앨범 (1986년 9월 25일)",
      "크레디트에 페어라이트 CMI IIX와 III, PPG Wave 2.2, 프로펫 5, DX-7, 미니무그, 린드럼, TR-808이 있다.",
      ["fairlight-cmi"], ["ppg-wave-2-2", "prophet-5", "yamaha-dx7", "minimoog-model-d", "linn-linndrum", "roland-tr-808"]),
 ],
 "sources": [S("INFORMATION - 久石譲ファンサイト 響きはじめの部屋", "https://hibikihajime.com/disc/3035/"),
             S("風の谷のナウシカ サウンドトラック はるかな地へ… - 響きはじめの部屋", "https://hibikihajime.com/disc/3057/"),
             S("α-BET-CITY - 響きはじめの部屋", "https://hibikihajime.com/disc/3030/"),
             S("CURVED MUSIC - 響きはじめの部屋", "https://hibikihajime.com/disc/3027/"),
             S("Joe Hisaishi's Gear - Equipboard", "https://equipboard.com/pros/joe-hisaishi")],
})

out = {"artists": A, "gear": G}
json.dump(out, open("/home/user/rig-archive/data/batch-r10.json", "w"), ensure_ascii=False, indent=1)
print(len(A), "artists", len(G), "gear")
