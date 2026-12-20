import json, sys

OUT = "/home/user/rig-archive/data/co-b13.json"

def T(y, t, kind, match=None, by=None, approx=False):
    d = {"y": y, "t": t, "kind": kind}
    if approx:
        d["approx"] = True
    if match:
        d["match"] = match
    if by:
        d["by"] = by
    return d

C = []

# ---------------------------------------------------------------- PRS
C.append({
 "id": "prs",
 "name": "PRS Guitars (Paul Reed Smith Guitars)",
 "ko": "PRS (폴 리드 스미스 기타)",
 "country": "미국",
 "city": "메릴랜드주 아나폴리스",
 "founded": 1985,
 "ended": None,
 "status": "active",
 "founders": ["Paul Reed Smith"],
 "blurb": "폴 리드 스미스가 1985년 메릴랜드주 아나폴리스에서 세운 기타 회사. Fender와 Gibson의 요소를 섞은 더블컷 솔리드바디(Custom), 피겨드 메이플 탑, 새 모양 인레이로 알려졌다. 이후 SE·S2 같은 가격대별 라인과 앰프로 영역을 넓혔고, 위키백과에 따르면 2024년 Fender·Gibson 다음으로 많이 팔린 기타 브랜드가 됐다.",
 "owners": [],
 "people": [
  {"name": "Paul Reed Smith", "ko": "폴 리드 스미스", "role": "창업자·설계자", "note": "1970년대 아나폴리스 수리·제작 공방에서 출발해 Custom 등 PRS의 기본 설계를 만들었다."},
  {"name": "Ted McCarty", "ko": "테드 매카티", "role": "멘토", "note": "전 Gibson 사장. 스미스의 멘토였고 1994년 McCarty 모델에 이름을 빌려주었다."},
  {"name": "Jack Higginbotham", "ko": "잭 히긴보섬", "role": "COO", "note": "SE와 S2 라인을 추진한 경영자."},
  {"name": "Doug Sewell", "ko": "더그 슈얼", "role": "앰프 설계자", "note": "2009년 합류해 PRS 앰프 부서를 세웠고 J-MOD 100, HDRX 개발에 참여했다."}
 ],
 "timeline": [
  T(1972, "폴 리드 스미스가 보위 고등학교 재학 중 첫 현악기인 일렉트릭 베이스를 만듦.", "corp"),
  T(1975, "세인트메리스 칼리지에서 첫 일렉트릭 기타를 완성한 뒤 학교를 그만두고 아나폴리스에 수리·제작 공방을 엶.", "corp", approx=True),
  T(1976, "피터 프램튼을 위한 커스텀 기타 제작. 새 모양(birds-in-flight) 인레이를 처음 쓴 악기.", "product"),
  T(1980, "카를로스 산타나에게 메이플 탑 기타를 전달. 산타나는 이후 PRS의 첫 공식 엔도서가 됨.", "product"),
  T(1984, "Vintage Yellow 색상의 Custom 시제품 완성. 스미스는 이 기타로 주문과 투자를 받으러 다님.", "product", by="Paul Reed Smith"),
  T(1985, "아나폴리스에서 Paul Reed Smith Guitars 설립, 공장 가동.", "corp"),
  T(1985, "NAMM 쇼에서 Custom 공개. 첫 양산 모델이며 24프렛 Custom은 뒤에 Custom 24로 불림.", "product", match=["Custom 24"], by="Paul Reed Smith"),
  T(1987, "'PRS Guitar'로 부르던 모델의 이름을 Standard로 바꿈. 같은 해 Signature 시리즈 시작(1991년까지).", "product", match=["Standard 24"]),
  T(1988, "CE 라인 출시. 2009년 단종됐다가 2016년 재출시.", "product", match=["CE 24"]),
  T(1992, "Dragon I 출시. 50대 한정, 대당 8,000달러.", "product", match=["Dragon"]),
  T(1993, "양산형 Custom 22 출시.", "product", match=["Custom 22"]),
  T(1994, "테드 매카티의 이름을 딴 McCarty 출시. 기타리스트 데이비드 그리섬이 사양 일부를 제안함.", "product", match=["McCarty"]),
  T(1995, "Santana 시그니처 모델 생산 시작.", "product", match=["Santana"]),
  T(1996, "메릴랜드주 켄트 아일랜드의 스티븐스빌로 공장 이전. 웹사이트 개설.", "corp"),
  T(1996, "주문 제작 서비스 Private Stock 시작.", "product", match=["Private Stock"]),
  T(1997, "Hollowbody Spruce 시제품 제작. 이 계열에서 PRS/L.R. Baggs 피에조 시스템이 나옴.", "product"),
  T(2000, "Singlecut 출시. 같은 해 마크 트레몬티가 산타나에 이어 두 번째 PRS 시그니처 아티스트가 됨.", "product", match=["Singlecut", "Tremonti"]),
  T(2000, "보급형 SE 라인 시작. 처음에는 한국 인천의 World Musical Instrument Co.가 생산. (2001년설도 있음)", "product", match=["SE 277", "PRS SE"]),
  T(2004, "Gibson이 Singlecut을 두고 낸 소송에서 1심이 판매 금지 명령. 2005년 연방 제6순회항소법원이 이를 뒤집어 생산 재개.", "corp"),
  T(2005, "메릴랜드 생산 Dave Navarro 시그니처 출시. SE 버전은 2012년 NAMM에서 발표.", "product", match=["Dave Navarro"]),
  T(2008, "NAMM에서 SC-J Thinline 공개. 300대 한정(일련번호상 2009년 제품도 있음).", "product", match=["SC-J"]),
  T(2009, "댈러스 기타 쇼에서 만난 앰프 설계자 더그 슈얼이 메릴랜드 공장으로 옮겨 PRS 앰프 개발을 시작.", "corp"),
  T(2013, "스티븐스빌 공장의 두 번째 생산 라인에서 만드는 미국산 S2 시리즈 발표(S2 Mira, S2 Starla, S2 Custom 24).", "product", match=["S2 Mira"], by="Jack Higginbotham"),
  T(2013, "하이게인 앰프 Archon 발표. (PRS 앰프 시작을 2007년으로 적은 자료도 있음)", "product", match=["Archon"]),
  T(2015, "S2 전용 오프셋 모델 S2 Vela 발표. (2016년설도 있음)", "product", match=["S2 Vela"]),
  T(2017, "NAMM에서 존 메이어 시그니처 앰프 J-MOD 100 공개. 더그 슈얼이 개발에 참여.", "product", match=["J-MOD"], by="Doug Sewell"),
  T(2018, "존 메이어와 함께 만든 Silver Sky 발표.", "product", match=["Silver Sky"]),
  T(2019, "SE 생산을 위해 Cor-Tek(콜트)의 인도네시아 수라바야 전용 공장 가동. 2022년에는 모조케르토에 생산 능력을 두 배로 늘릴 새 건물을 지음.", "corp"),
  T(2021, "마크 레티에리 시그니처 Fiore 발표. PRS의 새 바디 형태.", "product", match=["Fiore"]),
  T(2022, "지미 헨드릭스가 우드스톡에서 쓴 Marshall Super Lead를 2018년에 조사해 만든 HDRX 앰프 라인 출시. 10월에 20와트 HDRX 20 추가.", "product", match=["HDRX"], by="Doug Sewell"),
  T(2023, "마크 트레몬티 시그니처 앰프 MT 100 출시.", "product", match=["MT 100"]),
  T(2024, "위키백과에 따르면 Fender·Gibson에 이어 판매량 3위 기타 브랜드가 됨.", "corp")
 ],
 "links": [],
 "firsts": [],
 "sources": [
  {"title": "Wikipedia: PRS Guitars", "url": "https://en.wikipedia.org/wiki/PRS_Guitars"},
  {"title": "Guitar Player: Treasures from the PRS Vault", "url": "https://www.guitarplayer.com/gear/treasures-from-the-prs-vault-looking-back-at-key-developments-from-35-years-of-remarkable-guitar-building"},
  {"title": "MusicRadar: The story behind the unstoppable rise of PRS's SE guitars", "url": "https://www.musicradar.com/news/the-story-of-prss-se-guitar-line"},
  {"title": "Guitar World: PRS adds 20-watt head and 1x12 cab to its HDRX amp range", "url": "https://www.guitarworld.com/news/prs-hdrx-20-1x12-cab"},
  {"title": "PRS Guitars Introduces New S2 Series", "url": "https://eu.prsguitars.com/news/story/prs_guitars_introduces_new_s2_series"}
 ]
})

# ---------------------------------------------------------------- Jackson / Charvel
C.append({
 "id": "jackson",
 "name": "Jackson Guitars / Charvel",
 "ko": "잭슨 / 샤벨",
 "country": "미국",
 "city": "캘리포니아주 아주사",
 "founded": 1974,
 "ended": None,
 "status": "active",
 "founders": ["Wayne Charvel", "Grover Jackson"],
 "blurb": "웨인 샤벨의 기타 수리점에서 출발해 그로버 잭슨이 키운 캘리포니아의 기타 회사. Charvel은 Fender형 기타를 개조한 핫로드·슈퍼스트랫 흐름과 연결되고, Jackson은 랜디 로즈의 Concorde를 시작으로 뾰족한 헤드스톡과 샤크핀 인레이의 하드록·메탈 기타로 알려졌다. 1989년 IMC, 2002년부터는 Fender가 두 브랜드를 소유하고 있다.",
 "owners": [
  {"from": 1978, "to": 1989, "name": "그로버 잭슨"},
  {"from": 1989, "to": 2002, "name": "IMC (International Music Corporation)"},
  {"from": 2002, "to": None, "name": "Fender Musical Instruments Corporation"}
 ],
 "people": [
  {"name": "Wayne Charvel", "ko": "웨인 샤벨", "role": "창업자", "note": "1960년대 중반 Fender 공장 수리 일을 거쳐 1974년 Charvel's Guitar Repair를 열었다. 2026년 7월 85세로 별세."},
  {"name": "Grover Jackson", "ko": "그로버 잭슨", "role": "창업자·설계자", "note": "1978년 Charvel을 넘겨받고 1980년 Jackson 브랜드를 시작했다. 1990년 회사를 떠난 뒤 Washburn, Rickenbacker, B.C. Rich 등에서 일했다."},
  {"name": "Mike Shannon", "ko": "마이크 섀넌", "role": "마스터 빌더", "note": "1980년 랜디 로즈의 첫 Concorde 제작에 참여했고 2020년 40주년 J0001 커스텀숍 모델을 만들었다."},
  {"name": "Tim Wilson", "ko": "팀 윌슨", "role": "빌더", "note": "Concorde 시제품 제작에 참여."}
 ],
 "timeline": [
  T(1974, "웨인 샤벨이 캘리포니아주 아주사에 Charvel's Guitar Repair를 엶. 수리와 함께 교체용 부품·개조 작업을 함. (가게 위치를 코비나로 적은 자료도 있음)", "corp"),
  T(1978, "파산 신청 뒤 11월 10일 그로버 잭슨이 웨인 샤벨의 남은 지분을 사들여 Charvel 이름을 넘겨받음.", "corp"),
  T(1979, "Charvel 공방에서 에디 밴 헤일런의 노랑·검정 줄무늬 'Bumblebee' 기타를 제작(Van Halen II 표지). 제작자를 웨인 샤벨로 보는 자료와 그로버 잭슨으로 보는 자료가 있음.", "product", match=["Bumblebee"]),
  T(1980, "랜디 로즈와 12월 만남 뒤 그로버 잭슨, 팀 윌슨, 마이크 섀넌이 'Concorde' 시제품 제작. 이 기타에서 Jackson 브랜드가 시작됨.", "product", match=["Concorde"], by="Grover Jackson"),
  T(1982, "랜디 로즈가 3월 사망. 남은 시제품들이 처음 판매된 Jackson 기타가 됨.", "corp"),
  T(1983, "Explorer를 변형한 Kelly 출시. (1982년설도 있음)", "product", match=["Kelly"]),
  T(1984, "넥스루 슈퍼스트랫 Soloist 정식 출시. 첫 공식 Soloist(J0158)는 8월 28일 완성.", "product", match=["Soloist"], by="Grover Jackson"),
  T(1985, "더블 로즈 V를 줄인 King V 출시. 1986년 데이브 머스테인의 요청으로 개조 King V를 만들었고 1990년대 머스테인 시그니처로 양산.", "product", match=["King V"], approx=True),
  T(1986, "Soloist보다 작은 Dinky 출시.", "product", match=["Dinky"], approx=True),
  T(1986, "IMC와 라이선스 계약. Charvel 생산이 캘리포니아주 온타리오로 옮겨지고 일본 조립 Charvel이 나옴.", "corp"),
  T(1989, "그로버 잭슨이 Jackson/Charvel을 텍사스주 포트워스의 IMC에 매각. 같은 해 Warrior 출시. 잭슨은 1990년 회사를 떠남.", "corp"),
  T(2002, "Fender가 IMC로부터 Jackson/Charvel을 인수. 미국 생산은 Fender 코로나 공장으로 옮기고 Charvel은 미국산 San Dimas 모델로 다시 시작.", "corp"),
  T(2004, "에디 밴 헤일런과 Charvel 커스텀숍 EVH Art Series 한정판 발표(2004~2007).", "product", match=["EVH Art Series"]),
  T(2012, "Musikmesse에서 아이언 메이든 에이드리언 스미스의 시그니처 SDX 공개.", "product", match=["SDX"]),
  T(2019, "7월 USA Adrian Smith San Dimas SDQM, X Series SDXM, Pro Misha Mansoor Juggernaut HT7P 발표. Periphery 미샤 맨수어의 Juggernaut 계열은 2012년 무렵 이미 판매 중이었음.", "product", match=["Adrian Smith San Dimas", "Juggernaut"]),
  T(2014, "NAMM에서 Charvel USA Guthrie Govan 시그니처 공개(2013년 7월 협업 발표). 2017년 미국산 애시·플레임 메이플 버전 추가.", "product", match=["Guthrie Govan Signature"]),
  T(2020, "Jackson 40주년. NAMM에서 마이크 섀넌이 만든 40주년 J0001 등 커스텀숍 모델 12종 공개.", "corp"),
  T(2022, "일본산 Charvel Guthrie Govan MJ San Dimas SD24 CM 출시.", "product", match=["SD24"]),
  T(2026, "웨인 샤벨이 7월 12일 85세로 별세.", "corp")
 ],
 "links": [
  {"to": "fender", "rel": "parent", "y": 2002, "note": "Fender가 IMC로부터 Jackson/Charvel 인수"},
  {"to": "washburn", "rel": "people", "y": 1993, "note": "그로버 잭슨이 1993~1996년 Washburn USA에서 Mercury, Dime 시리즈 등을 설계"},
  {"to": "rickenbacker", "rel": "people", "y": 1996, "note": "그로버 잭슨이 1996~1999년 Rickenbacker 공장 운영과 설계 감독"},
  {"to": "bc-rich", "rel": "people", "y": 2010, "note": "그로버 잭슨이 2010년 무렵 B.C. Rich Gunslinger 시리즈를 설계·제작. 웨인 샤벨도 B.C. Rich의 버니 리코와 일한 적이 있음"},
  {"to": "friedman", "rel": "people", "y": 2018, "note": "그로버 잭슨이 2018년부터 Friedman 브랜드 기타와 픽업 제작"},
  {"to": "gibson", "rel": "people", "note": "웨인 샤벨이 1980년대 중반 Gibson WRC 설계"}
 ],
 "firsts": ["핫로드 기타·슈퍼스트랫 흐름을 연 공방 중 하나로 꼽힘 (1970년대 후반 Charvel)"],
 "sources": [
  {"title": "Wikipedia: Jackson Guitars", "url": "https://en.wikipedia.org/wiki/Jackson_Guitars"},
  {"title": "Wikipedia: Charvel", "url": "https://en.wikipedia.org/wiki/Charvel"},
  {"title": "Guitar World: The history of Jackson Guitars", "url": "https://guitarworld.com/features/the-history-of-jackson-guitars"},
  {"title": "MusicRadar: Wayne Charvel obituary", "url": "https://www.musicradar.com/guitars/wayne-charvel-obituary"},
  {"title": "Wikipedia: Grover Jackson", "url": "https://en.wikipedia.org/wiki/Grover_Jackson"}
 ]
})

# ---------------------------------------------------------------- Kramer
C.append({
 "id": "kramer",
 "name": "Kramer Guitars",
 "ko": "크레이머",
 "country": "미국",
 "city": "뉴저지주 넵튠",
 "founded": 1976,
 "ended": 1991,
 "status": "revived",
 "founders": ["Gary Kramer", "Dennis Berardi"],
 "blurb": "알루미늄 보강 넥으로 시작해 1980년대 Floyd Rose 트레몰로를 단 슈퍼스트랫으로 크게 성장한 뉴저지의 기타 회사. 1985~1986년에는 가장 많이 팔린 기타 브랜드였지만 1991년 사실상 문을 닫았고, 1997년 Gibson이 브랜드를 인수해 2020년 다시 정비했다.",
 "owners": [
  {"from": 1995, "to": 1997, "name": "헨리 바카로 시니어 (브랜드 보유)"},
  {"from": 1997, "to": None, "name": "Gibson"}
 ],
 "people": [
  {"name": "Gary Kramer", "ko": "게리 크레이머", "role": "공동 창업자", "note": "Travis Bean을 함께 시작했다가 나와 알루미늄 보강 넥 기타 회사를 세웠다."},
  {"name": "Dennis Berardi", "ko": "데니스 베라디", "role": "공동 창업자·경영", "note": "BK International을 함께 세웠고 밴 헤일런의 매니저를 우연히 만난 일이 에디 밴 헤일런과의 관계로 이어졌다."},
  {"name": "Phil Petillo", "ko": "필 페틸로", "role": "시제품 제작", "note": "1975년 초기 시제품을 만들었다."}
 ],
 "timeline": [
  T(1974, "트래비스 빈과 게리 크레이머가 알루미늄 넥 기타 회사 Travis Bean을 시작.", "corp"),
  T(1975, "크레이머와 데니스 베라디가 BK International 설립. 필 페틸로가 시제품을 만들고 헨리 바카로가 투자, 피터 라플라카가 합류.", "corp"),
  T(1976, "뉴저지주 넵튠에서 회사 출범. 초기 기타·베이스는 알루미늄 보강 넥에 에보놀 지판을 씀.", "product"),
  T(1980, "Kiss의 진 시먼스를 위한 도끼 모양 Axe 베이스. Kramer의 첫 아티스트 모델.", "product", match=["Axe Bass"]),
  T(1981, "Pacer 라인 출시(Imperial, Special, Standard, Custom). Rockinger 트레몰로를 쓰고 연말 나무 넥으로 전환.", "product", match=["Pacer"]),
  T(1982, "에디 밴 헤일런을 위한 커스텀 기타 소량 제작. 알루미늄 넥 라인은 이 무렵 끝남.", "product"),
  T(1983, "Floyd Rose 트레몰로를 전 모델에 표준 장착하고 독점 공급받음. 연말 '하키스틱' 헤드스톡으로 변경.", "product"),
  T(1985, "1985~1986년 2년 연속 가장 많이 팔린 기타 브랜드가 됨.", "corp"),
  T(1986, "어쿠스틱-일렉트릭 Ferrington 라인 출시(1985년설도 있음). 베이스 모델은 1987~1990년경 판매.", "product", match=["Ferrington"], approx=True),
  T(1987, "ESP가 Kramer의 넥과 바디를 독점 생산하기 시작.", "corp"),
  T(1991, "1월 재정난과 Floyd Rose 로열티 소송으로 원래 회사가 사실상 문을 닫음. ESP는 남은 부품으로 일본에서 'Kramer by ESP'를 판매.", "corp"),
  T(1997, "Gibson이 파산한 Kramer 브랜드를 인수(1996년설도 있음). 이후 Samick 등이 만든 Kramer가 주로 온라인 MusicYo.com에서 팔림(2009년 사이트 폐쇄).", "corp"),
  T(2020, "Gibson이 'Made to Rock Hard'를 내걸고 브랜드 재정비. NAMM 2020에서 Original, Modern, Artist, Graphic 라인 공개(인도네시아 생산).", "corp"),
  T(2021, "데이브 머스테인이 Gibson과 계약하며 Gibson·Epiphone·Kramer에 걸친 Dave Mustaine Collection 출시.", "product"),
  T(2023, "리지 헤일이 Kramer 아티스트 모델을 받은 첫 여성 연주자가 됨.", "product")
 ],
 "links": [
  {"to": "gibson", "rel": "parent", "y": 1997, "note": "Gibson이 파산한 Kramer 브랜드 인수"}
 ],
 "firsts": [],
 "sources": [
  {"title": "Wikipedia: Kramer Guitars", "url": "https://en.wikipedia.org/wiki/Kramer_Guitars"},
  {"title": "Gibson Brand Book: Kramer", "url": "https://brandbook.gibson.com/overview/kramer/"},
  {"title": "Wikipedia: Kramer Pacer", "url": "https://en.wikipedia.org/wiki/Kramer_Pacer"},
  {"title": "Wikipedia: Samick", "url": "https://en.wikipedia.org/wiki/Samick"}
 ]
})

# ---------------------------------------------------------------- B.C. Rich
C.append({
 "id": "bc-rich",
 "name": "B.C. Rich",
 "ko": "B.C. 리치",
 "country": "미국",
 "city": "캘리포니아주 로스앤젤레스",
 "founded": 1974,
 "ended": None,
 "status": "active",
 "founders": ["Bernie Rico"],
 "blurb": "로스앤젤레스의 가족 기타 공방에서 자란 버니 리코가 만든 브랜드. Mockingbird, Bich, Warlock 같은 날카롭고 비대칭인 바디로 1970~80년대 하드록·헤비메탈의 시각적 상징이 됐다. 1980년대 말부터 라이선스와 매각을 거치며 소유주가 여러 번 바뀌었다.",
 "owners": [
  {"from": 1988, "to": 1993, "name": "Class Axe (수입·유통, 라이선스)"},
  {"from": 2001, "to": None, "name": "Hanser Music Group"},
  {"from": 2019, "to": None, "name": "빌 제이비어가 이끄는 새 경영진"}
 ],
 "people": [
  {"name": "Bernie Rico", "ko": "버니 리코", "role": "창업자", "note": "아버지의 공방에서 클래식 기타를 만들다 1960년대 말 일렉트릭 기타로 옮겨 갔다. 1999년 별세."},
  {"name": "Neal Moser", "ko": "닐 모저", "role": "설계자", "note": "1974~1985년 B.C. Rich에서 일했고 1977년 10현 Bich를 만들었다."},
  {"name": "Bob Hall", "ko": "밥 홀", "role": "설계자", "note": "1972년 무렵 버니 리코와 Seagull을 개발했다."},
  {"name": "Joey Rico", "ko": "조이 리코", "role": "설계자", "note": "1983년 Ironbird를 디자인했다."}
 ],
 "timeline": [
  T(1955, "버니 리코의 아버지 버나도 메이슨 리코가 로스앤젤레스 브루클린 애비뉴의 기타 공방을 사들여 Bernardo's Guitar Shop을 운영. 멕시코 파라초 출신 장인을 고용.", "corp", approx=True),
  T(1968, "버니 리코가 Fender 넥을 쓴 첫 솔리드바디 일렉트릭 기타를 만듦. 이어 Les Paul형 기타와 Gibson EB-3형 베이스 10대가량 제작.", "product"),
  T(1974, "첫 양산 일렉트릭 기타 Seagull 출시. 같은 해 닐 모저 합류. (Seagull을 1971년작으로 보는 자료도 있음)", "product", match=["Seagull"]),
  T(1976, "첫 파격적 바디의 Mockingbird 출시. 같은 해 에어로스미스 조 페리용 메이플 바디 Mockingbird 제작. (1975년설·1978년설도 있음)", "product", match=["Mockingbird"], approx=True),
  T(1976, "Seagull보다 보수적인 형태의 Eagle 등장. 곧 Seagull을 대체.", "product", match=["Eagle"], approx=True),
  T(1978, "닐 모저가 만든 10현 'Rich Bich'를 NAMM에서 주문 제작 모델로 공개(제작은 1977년).", "product", match=["Bich"], by="Neal Moser"),
  T(1981, "Warlock 출시. 브랜드가 헤비메탈 쪽으로 자리 잡는 계기가 됨.", "product", match=["Warlock"]),
  T(1983, "조이 리코의 Ironbird, 블래키 롤리스가 디자인한 Widow, 릭 데린저가 디자인한 Stealth 출시.", "product"),
  T(1987, "Class Axe와 마케팅 계약. 1988년 Class Axe가 수입 라인 유통을 맡고 커스텀숍은 해산.", "corp"),
  T(1989, "B.C. Rich 이름을 라이선스해 한국에서 생산 시작.", "corp"),
  T(1993, "버니 리코가 B.C. Rich 소유권을 되찾음.", "corp"),
  T(1999, "12월 3일 버니 리코 별세.", "corp"),
  T(2001, "버니 리코 주니어가 경영권을 Hanser Music Group에 넘김.", "corp"),
  T(2009, "케리 킹 시그니처 KKV의 2세대 Kerry King V2 출시. KKV는 1990년대 커스텀숍 폐쇄 기간에 잠시 ESP가 만들기도 함.", "product", match=["KKV", "Kerry King"]),
  T(2019, "7월 21일 빌 제이비어가 이끄는 새 경영진이 회사를 인수하고 IronBird, Stealth 등 옛 모델을 다시 내놓음. 그 전 2018년까지는 Praxis Musical이 라이선스로 생산.", "corp")
 ],
 "links": [],
 "firsts": ["초기 부티크 일렉트릭 기타 제작자 중 하나로 꼽힘 (1960년대 말~1970년대 버니 리코)"],
 "sources": [
  {"title": "Wikipedia: B.C. Rich", "url": "https://en.wikipedia.org/wiki/B.C._Rich"},
  {"title": "Premier Guitar: B.C. Rich Beginnings", "url": "https://www.premierguitar.com/gear/reviews/b-c-rich-beginnings"},
  {"title": "Wikipedia: KKV guitar", "url": "https://en.wikipedia.org/wiki/KKV_guitar"}
 ]
})

# ---------------------------------------------------------------- Schecter
C.append({
 "id": "schecter",
 "name": "Schecter Guitar Research",
 "ko": "쉑터",
 "country": "미국",
 "city": "캘리포니아주 밴나이스",
 "founded": 1976,
 "ended": None,
 "status": "active",
 "founders": ["David Schecter"],
 "blurb": "Fender형 기타용 교체 넥·바디·픽업을 만드는 공방으로 시작한 캘리포니아의 기타 회사. 1987년 ESP 소유주이기도 한 시부야 히사타케가 인수했고, 1998년 한국 생산 Diamond Series를 내면서 메탈·하드록 연주자용 기타의 주요 브랜드가 됐다.",
 "owners": [
  {"from": 1983, "to": 1987, "name": "텍사스 투자자 그룹"},
  {"from": 1987, "to": None, "name": "시부야 히사타케 (Hisatake Shibuya)"}
 ],
 "people": [
  {"name": "David Schecter", "ko": "데이비드 쉑터", "role": "창업자", "note": "1976년 밴나이스에 교체용 넥·바디·픽업 공방을 열었다."},
  {"name": "Hisatake Shibuya", "ko": "시부야 히사타케", "role": "소유주", "note": "1987년 회사를 인수한 사업가. ESP와 Musicians Institute도 소유했다."},
  {"name": "Michael Ciravolo", "ko": "마이클 시라볼로", "role": "사장", "note": "1996년 사장을 맡았다. 2년 뒤 양산형 Diamond Series가 나왔다."},
  {"name": "James Brown", "ko": "제임스 브라운", "role": "앰프 설계자", "note": "2013년 발표된 Hellraiser·Hellwin 앰프 설계에 참여했다."}
 ],
 "timeline": [
  T(1976, "데이비드 쉑터가 캘리포니아주 밴나이스에 수리 공방을 열고 교체용 넥·바디·픽업 등 부품을 만듦.", "corp"),
  T(1979, "Fender 디자인을 바탕으로 한 커스텀숍 완성 기타를 미국 소매점 약 20곳에서 처음 판매.", "product", match=["Strat-style"]),
  T(1983, "커스텀숍 생산이 한계에 이르자 텍사스 투자자들이 회사를 사들여 댈러스로 옮김.", "corp"),
  T(1984, "1월 NAMM에서 Fender형 기타·베이스 12종 공개. 이 중 Telecaster형은 비공식적으로 'Pete Townshend 모델'로 불렸으나 타운센드가 보증한 것은 아님.", "product"),
  T(1987, "시부야 히사타케가 회사를 인수해 캘리포니아로 되돌리고 커스텀숍 생산으로 복귀.", "corp"),
  T(1995, "Fender형 S Series 출시.", "product"),
  T(1996, "시부야가 마이클 시라볼로에게 사장직을 맡김.", "corp"),
  T(1998, "여름 NAMM에서 양산형 Diamond Series 공개. 뒤에 한국 인천에서 생산.", "product", match=["Diamond Series"]),
  T(2000, "C-1 출시. Papa Roach의 'Last Resort' 뮤직비디오에 등장.", "product", match=["C-1"]),
  T(2005, "Avenged Sevenfold의 시니스터 게이츠와 엔도스먼트 시작. 이후 Avenger 바디를 바탕으로 한 시그니처 모델이 이어짐.", "product", match=["Synyster Gates"]),
  T(2007, "C-7 Hellraiser를 바탕으로 한 Jeff Loomis 시그니처 7현 출시. 2008년 고정 브리지 버전 추가. 루미스는 2018년 Schecter를 떠남.", "product", match=["Jeff Loomis"]),
  T(2012, "커스텀숍을 14,000제곱피트 늘림.", "corp"),
  T(2013, "NAMM에서 USA Production 시리즈와 앰프 라인(Hellraiser, 시니스터 게이츠 시그니처 Hellwin) 발표.", "product", match=["Hellwin"], by="James Brown")
 ],
 "links": [],
 "firsts": [],
 "sources": [
  {"title": "Wikipedia: Schecter Guitar Research", "url": "https://en.wikipedia.org/wiki/Schecter_Guitar_Research"},
  {"title": "Wikipedia: Jeff Loomis", "url": "https://en.wikipedia.org/wiki/Jeff_Loomis"},
  {"title": "Wikipedia: Synyster Gates", "url": "https://en.wikipedia.org/wiki/Synyster_Gates"}
 ]
})

# ---------------------------------------------------------------- Dean
C.append({
 "id": "dean",
 "name": "Dean Guitars",
 "ko": "딘 기타",
 "country": "미국",
 "city": "일리노이주 시카고 일대",
 "founded": 1977,
 "ended": None,
 "status": "active",
 "founders": ["Dean Zelinsky"],
 "blurb": "딘 젤린스키가 1977년 시카고 지역에서 세운 기타 회사. 커다란 V자 헤드스톡과 ML·V·Z 같은 각진 바디로 알려졌고, 다임백 대럴의 'Dean From Hell'로 메탈 기타의 상징이 됐다. 1997년부터 Armadillo Enterprises가 소유했으며, Gibson과의 디자인 소송을 거쳐 2026년 6월 모회사가 챕터 11 파산보호를 신청했다.",
 "owners": [
  {"from": 1991, "to": 1997, "name": "Tropical Music (오스카 메데이로스)"},
  {"from": 1997, "to": None, "name": "Armadillo Enterprises (엘리엇 루비슨, 2016년부터 에반 루비슨)"}
 ],
 "people": [
  {"name": "Dean Zelinsky", "ko": "딘 젤린스키", "role": "창업자·설계자", "note": "ML, V, Z, Cadillac을 설계했다. 1986년 회사를 팔았고 2000~2008년 컨설턴트로 돌아왔다가 떠나 DBZ Guitars를 세웠다."},
  {"name": "Elliott Rubinson", "ko": "엘리엇 루비슨", "role": "소유주", "note": "1997년 Armadillo Enterprises로 Dean을 인수했다. 2017년 별세."},
  {"name": "Evan Rubinson", "ko": "에반 루비슨", "role": "CEO", "note": "2016년 12월 Armadillo 사장 겸 CEO가 됐다."}
 ],
 "timeline": [
  T(1977, "딘 젤린스키가 시카고 지역에서 Dean Guitars 설립(1976년설도 있음). 세상을 떠난 친구 매슈 린의 머리글자를 딴 ML과 V, Z, Cadillac을 함께 내놓음.", "product", match=["Dean ML"], by="Dean Zelinsky"),
  T(1982, "다임백 대럴이 댈러스 기타 콘테스트에서 적갈색 Dean ML을 받음. 버디 블레이즈가 개조하고 파란색에 번개 무늬로 다시 칠해 1987년 돌려주었고, 이 기타가 'Dean From Hell'이 됨.", "product", match=["Dean From Hell"]),
  T(1986, "젤린스키가 회사를 매각.", "corp"),
  T(1991, "Tropical Music의 오스카 메데이로스가 브랜드를 보유. 1997년까지 유럽·중남미 시장에 집중해 미국 시장에서는 거의 사라짐. (다임백 대럴 관련 자료는 1994년 Dean이 문을 닫았다고 적음)", "corp"),
  T(1997, "엘리엇 루비슨의 Armadillo Enterprises가 Dean을 인수. 플로리다 클리어워터에서 커스텀숍을 갖춘 더 큰 건물로 이전.", "corp"),
  T(2000, "2월 딘 젤린스키가 컨설턴트로 복귀.", "corp"),
  T(2004, "마이클 쉥커 시그니처 V 생산 시작.", "product", match=["Michael Schenker V"]),
  T(2004, "1994년부터 Washburn을 쓰던 다임백 대럴이 Dean과 다시 계약했으나 12월 8일 공연 중 총격으로 사망. Dean은 이후 'Dean From Hell' 복각판을 냄.", "corp"),
  T(2007, "2006년 12월 Dean으로 옮긴 데이브 머스테인의 시그니처 VMNT를 NAMM에서 공개. 2010년 Zero 추가.", "product", match=["Dave Mustaine"]),
  T(2008, "5월 딘 젤린스키가 Dean을 떠나고 8월 DBZ Guitars를 세움.", "corp"),
  T(2017, "2월 엘리엇 루비슨 별세. 같은 해 창립 40주년.", "corp"),
  T(2019, "Gibson이 V·Z 등 바디 형태와 이름의 상표 침해로 Dean을 고소. 11월 슬레이어의 케리 킹이 B.C. Rich·ESP를 거쳐 Dean에 합류.", "corp"),
  T(2021, "2월 데이브 머스테인이 Dean을 떠나 Gibson으로 옮김.", "corp"),
  T(2022, "소송 판결에서 Dean V·Z·Gran Sport 바디, Dovetail 헤드스톡, 'Hummingbird'·'Moderne' 이름이 Gibson 권리를 침해한 것으로 인정됨. 손해배상액은 Gibson이 요구한 700만 달러가 아닌 4,000달러.", "corp"),
  T(2026, "6월 모회사 Armadillo Enterprises가 챕터 11 파산보호 신청. V와 Z 판매 중지 명령을 받은 상태였으며, 회사는 가족 간 분쟁을 신청 원인으로 들었음.", "corp")
 ],
 "links": [],
 "firsts": [],
 "sources": [
  {"title": "Wikipedia: Dean Guitars", "url": "https://en.wikipedia.org/wiki/Dean_Guitars"},
  {"title": "Wikipedia: Dean Zelinsky", "url": "https://en.wikipedia.org/wiki/Dean_Zelinsky"},
  {"title": "Wikipedia: Dimebag Darrell", "url": "https://en.wikipedia.org/wiki/Dimebag_Darrell"},
  {"title": "Wikipedia: Gibson Brands (Dean 소송)", "url": "https://en.wikipedia.org/wiki/Gibson_Brands"},
  {"title": "Guitar.com: Dean Guitars' parent company Armadillo files for bankruptcy (2026-06-11, 위키백과 인용)", "url": "https://guitar.com/news/industry-news/dean-armadillo-files-bankruptcy/"}
 ]
})

# ---------------------------------------------------------------- Hamer
C.append({
 "id": "hamer",
 "name": "Hamer Guitars",
 "ko": "헤이머",
 "country": "미국",
 "city": "일리노이주 윌멧",
 "founded": 1973,
 "ended": 2012,
 "status": "revived",
 "founders": ["Paul Hamer", "Jol Dantzig"],
 "blurb": "시카고 근교의 빈티지 기타 가게 Northern Prairie Music에서 출발한 기타 회사. Gibson Explorer·Flying V를 바탕으로 한 고급 수제 기타와 처음 생산된 12현 베이스로 알려졌고 Cheap Trick과 깊이 연결된다. Kaman Music과 Fender를 거쳐 2012년 미국 생산을 멈췄고 2017년 수입 모델로 이름이 돌아왔다.",
 "owners": [
  {"from": 1988, "to": 2008, "name": "Kaman Music"},
  {"from": 2008, "to": 2015, "name": "Fender Musical Instruments (KMC Music)"},
  {"from": 2015, "to": None, "name": "JAM Industries (현 Exertis | JAM)"}
 ],
 "people": [
  {"name": "Paul Hamer", "ko": "폴 헤이머", "role": "공동 창업자", "note": "1973년 존 댄치그와 회사를 시작했고 1987년 떠났다."},
  {"name": "Jol Dantzig", "ko": "졸 댄치그", "role": "공동 창업자·설계자", "note": "1981년 릭 닐슨의 5넥 기타를 만들었다. 1993년 떠났다가 1997년 기술 이사로 돌아와 2010년까지 일했다."},
  {"name": "Frank Untermyer", "ko": "프랭크 언터마이어", "role": "파트너·해외 영업", "note": "1978년 파트너로 합류했다."}
 ],
 "timeline": [
  T(1973, "폴 헤이머와 졸 댄치그가 일리노이주 윌멧의 빈티지 기타 가게 Northern Prairie Music에서 Flying V형 베이스를 만들며 시작.", "corp"),
  T(1974, "'Hamer' 이름으로 커스텀 기타를 잡지에 광고. 초기 디자인은 Explorer를 바탕으로 한 Standard와 Flying V를 바탕으로 한 Vector.", "product", match=["익스플로러형", "Flying V", "Mini V"]),
  T(1976, "Montgomery, Dantzig, Hamer, Walker 네 사람이 법인 설립.", "corp"),
  T(1977, "일리노이주 팰러타인으로 이전하고 첫 양산 모델 Sunburst 출시. Cheap Trick 릭 닐슨이 쓰면서 이름이 알려짐.", "product"),
  T(1978, "프랭크 언터마이어가 파트너 겸 해외 영업 책임자로 합류.", "corp"),
  T(1980, "알링턴하이츠로 이전해 모든 생산을 직접 함. 이후 Special, Cruisebass, Prototype, Blitz, Phantom 등이 나옴.", "product", match=["Phantom"]),
  T(1981, "졸 댄치그가 릭 닐슨을 위한 주황색 5넥 기타 제작.", "product", by="Jol Dantzig"),
  T(1986, "주다스 프리스트 글렌 팁턴의 GT Custom 공개.", "product"),
  T(1988, "1987년 폴 헤이머가 떠나고 Kaman Music이 영업을 맡은 뒤, 1988년 말 Kaman Music이 Hamer 인수에 합의.", "corp"),
  T(1997, "Kaman이 Hamer를 코네티컷주 뉴하트퍼드로 옮김.", "corp"),
  T(2008, "Fender가 Kaman Music을 인수하면서 Hamer도 Fender 소유가 됨(2007년 12월 31일로 적은 자료도 있음).", "corp"),
  T(2009, "Kaman이 아시아 생산 XT 시리즈와 함께 팔던 Slammer by Hamer 단종.", "product", match=["Slammer"]),
  T(2012, "12월 Fender가 Hamer 생산 중단을 발표(단종 시점을 2013년으로 적은 자료도 있음).", "corp"),
  T(2015, "2월 Fender가 KMC Music을 JAM Industries에 매각.", "corp"),
  T(2017, "1월 NAMM에서 KMC Music이 수입 모델 5종으로 Hamer 재출시를 발표. 2018년 생산 시설을 중국으로 옮김.", "corp")
 ],
 "links": [
  {"to": "fender", "rel": "parent", "y": 2008, "note": "Fender가 Kaman Music을 인수하며 Hamer 소유(2015년 KMC Music을 JAM Industries에 매각)"}
 ],
 "firsts": ["12현 베이스를 처음 생산한 회사로 알려짐 (Cheap Trick 톰 피터슨과 개발)"],
 "sources": [
  {"title": "Wikipedia: Hamer Guitars", "url": "https://en.wikipedia.org/wiki/Hamer_Guitars"},
  {"title": "Wikipedia: Jol Dantzig", "url": "https://en.wikipedia.org/wiki/Jol_Dantzig"},
  {"title": "Wikipedia: Kaman Music Corporation", "url": "https://en.wikipedia.org/wiki/Kaman_Music_Corporation"}
 ]
})

# ---------------------------------------------------------------- Washburn
C.append({
 "id": "washburn",
 "name": "Washburn Guitars",
 "ko": "워시번",
 "country": "미국",
 "city": "일리노이주 시카고",
 "founded": 1883,
 "ended": 1928,
 "status": "revived",
 "founders": ["George W. Lyon", "Patrick J. Healy"],
 "blurb": "19세기 시카고의 Lyon & Healy가 쓰던 'George Washburn' 상표에서 이름이 나온 기타 브랜드. 원래 브랜드는 1928년 기타 사업 매각 뒤 쇠퇴했고, 1974년 일본산 어쿠스틱으로 이름이 되살아나 1977년부터 루디 슐래커가 키웠다. 다만 옛 Washburn과 현대 Washburn 사이에 직접적인 연속성은 없다는 지적이 있다.",
 "owners": [
  {"from": 1883, "to": 1928, "name": "Lyon & Healy"},
  {"from": 1928, "to": None, "name": "Tonk Brothers (Regal 생산, 1940년대 초까지)"},
  {"from": 1974, "to": 1977, "name": "Beckmen Musical Instruments"},
  {"from": 1977, "to": 2009, "name": "Fretted Industries → Washburn International → U.S. Music Corp (루디 슐래커)"},
  {"from": 2009, "to": None, "name": "JAM Industries (현 Exertis | JAM)"}
 ],
 "people": [
  {"name": "George W. Lyon", "ko": "조지 W. 라이언", "role": "공동 창업자 (Lyon & Healy)", "note": "1864년 패트릭 힐리와 시카고에서 Lyon & Healy를 시작했다."},
  {"name": "Patrick J. Healy", "ko": "패트릭 J. 힐리", "role": "공동 창업자 (Lyon & Healy)", "note": "Lyon & Healy를 이끌었고 1905년 별세했다."},
  {"name": "Rudy Schlacher", "ko": "루디 슐래커", "role": "소유주·경영자", "note": "1977년 Washburn 이름을 사들인 Fretted Industries의 일원으로, 1987년 Washburn International을 세웠고 2009년 회사를 매각했다."},
  {"name": "Grover Jackson", "ko": "그로버 잭슨", "role": "생산 책임·설계자", "note": "1990년대 전반 생산을 맡아 Chicago MG, Mercury, Bantam 베이스, Dime 시리즈를 설계했다."},
  {"name": "Stephen Davies", "ko": "스티븐 데이비스", "role": "설계자", "note": "시애틀의 루시어. 누노 베텐코트와 N4를 개발했고 Stephen's Extended Cutaway 넥 조인트 특허를 냈다."}
 ],
 "timeline": [
  T(1864, "조지 W. 라이언과 패트릭 J. 힐리가 시카고에서 Lyon & Healy 시작.", "corp"),
  T(1883, "Lyon & Healy가 'George Washburn' 상표로 현악기를 만들기 시작(1888년 무렵으로 적은 자료도 있음).", "corp"),
  T(1912, "Lakeside Jumbo 기타 출시.", "product"),
  T(1928, "Lyon & Healy가 기타 사업을 도매상 Tonk Brothers에 매각. 공장을 맡은 J.R. Stewart가 1930년 파산했고 Regal 아래의 Washburn 브랜드는 1940년대 초 사라짐.", "corp"),
  T(1974, "톰·주디 벡먼의 Beckmen Musical Instruments가 일본산 어쿠스틱 기타에 Washburn 이름을 되살림.", "corp"),
  T(1977, "프리츠 타슈, 루디 슐래커, 릭 존스턴의 Fretted Industries가 Washburn 이름을 13,000달러에 인수.", "corp"),
  T(1978, "Wing 시리즈 출시(1985년까지). 초기 일부는 일본 Yamaki가 생산. 1980~1986년에는 Stage 시리즈.", "product"),
  T(1987, "슐래커가 존스턴의 지분을 사들이고 회사 이름을 Washburn International로 바꿈.", "corp"),
  T(1988, "AB 어쿠스틱 베이스 출시(현재까지 생산).", "product", match=["AB acoustic bass"]),
  T(1990, "누노 베텐코트, 루시어 스티븐 데이비스와 함께 개발한 N4 첫 20대 제작.", "product", match=["N4"], by="Stephen Davies"),
  T(1992, "Samick의 인도네시아 공장이 Washburn 생산 시작. 같은 해 그로버 잭슨이 설계한 Mercury 시리즈 출시(1996년까지). 시카고 USA 커스텀숍은 1992~2000년 운영.", "product", match=["Mercury"], by="Grover Jackson"),
  T(1995, "다임백 대럴 시그니처 Dime 시리즈 시작(2004년까지). 다임백은 1994~2004년 Washburn을 씀.", "product", match=["Dime"]),
  T(1998, "Paul Stanley 시그니처 PS 시리즈 출시(2016년까지).", "product"),
  T(2002, "12월 Washburn International이 역합병 방식으로 U.S. Music Corporation 인수 완료.", "corp"),
  T(2009, "8월 슐래커가 U.S. Music을 캐나다 JAM Industries에 매각 발표. 2012년 먼덜라인 공방 폐쇄, 2017년 무렵 주요 생산은 인도네시아·중국.", "corp")
 ],
 "links": [],
 "firsts": [],
 "sources": [
  {"title": "Wikipedia: Washburn Guitars", "url": "https://en.wikipedia.org/wiki/Washburn_Guitars"},
  {"title": "Wikipedia: Washburn N4", "url": "https://en.wikipedia.org/wiki/Washburn_N4"},
  {"title": "Wikipedia: Grover Jackson", "url": "https://en.wikipedia.org/wiki/Grover_Jackson"},
  {"title": "Wikipedia: Dimebag Darrell", "url": "https://en.wikipedia.org/wiki/Dimebag_Darrell"}
 ]
})

# ---------------------------------------------------------------- Cort
C.append({
 "id": "cort",
 "name": "Cort Guitars (Cor-Tek Corporation)",
 "ko": "콜트 (콜텍)",
 "country": "한국",
 "city": None,
 "founded": 1960,
 "ended": None,
 "status": "active",
 "founders": ["Park Jung-gyu"],
 "blurb": "1960년 피아노 수입업체 '수도피아노'로 출발해 1973년부터 해외 브랜드 기타를 위탁 생산(OEM)한 한국 악기 회사. 1982년 자체 브랜드 Cort를 내놓았고 Ibanez, Squier, PRS SE, G&L Tribute 등을 만들어 온 대형 OEM 제조사로, 공식 소개에 따르면 연간 100만 대 이상을 생산한다. 2007년 국내 공장 폐쇄와 정리해고를 둘러싼 노동쟁의가 2019년까지 이어졌다.",
 "owners": [],
 "people": [
  {"name": "Park Jung-gyu", "ko": "박정규", "role": "창업자", "note": "1960년 피아노 수입업체 수도피아노를 세웠다."},
  {"name": "Park Young-ho", "ko": "박영호", "role": "대표", "note": "창업자의 아들로 회사를 이끌고 있다."}
 ],
 "timeline": [
  T(1960, "박정규가 콜텍의 전신인 피아노 수입업체 '수도피아노' 설립.", "corp"),
  T(1973, "'유아통상' 설립 후 해외 브랜드용 기타 OEM 생산 시작. (유아통상 설립을 1972년으로 적은 자료도 있음)", "corp"),
  T(1982, "회사 이름을 콜트악기로 바꾸고 첫 Cort 브랜드 기타 출시.", "product"),
  T(1984, "네드 스타인버거의 설계를 라이선스해 헤드리스 기타를 생산. 자체 브랜드와 Hohner, Kramer 등에 공급.", "product"),
  T(1988, "현재 회사 이름인 (주)콜텍 설립.", "corp"),
  T(1991, "대전 어쿠스틱 기타 공장 가동.", "corp"),
  T(2006, "Cort 이름으로 만들던 Parkwood를 별도 브랜드로 분리.", "corp"),
  T(2007, "4월 9일 대전 콜텍 공장이 예고 없이 폐쇄되고 4월 12일 인천 콜트 공장에서 대규모 정리해고. 해고 노동자들의 복직 요구 활동이 시작됨.", "corp"),
  T(2008, "10월 해고 노동자들이 40m 높이 송전탑에 올라 30일간 단식 농성.", "corp"),
  T(2010, "1월 NAMM 기간 로스앤젤레스에서 톰 모렐로, 서지 탠키언이 참여한 해고 노동자 지원 공연 개최.", "corp"),
  T(2012, "2007년부터 이어진 해고 소송에서 대법원이 회사 측 손을 들어줌.", "corp"),
  T(2019, "회사가 사과하고 2007년 해고 노동자들을 명예 복직시키는 것으로 13년에 걸친 분쟁이 마무리됨.", "corp"),
  T(2019, "7월 PRS SE 전용 공장을 인도네시아 수라바야의 P.T. Cort에 가동. 2022년 모조케르토에 SE 생산 능력을 두 배로 늘릴 새 건물을 지음.", "corp")
 ],
 "links": [
  {"to": "prs", "rel": "oem", "y": 2019, "note": "인도네시아 P.T. Cort 공장에서 PRS SE 생산"},
  {"to": "ibanez", "rel": "oem", "note": "Ibanez 기타 위탁 생산"},
  {"to": "squier", "rel": "oem", "note": "Squier 기타 위탁 생산"},
  {"to": "gl", "rel": "oem", "note": "G&L Tribute 시리즈 생산"},
  {"to": "kramer", "rel": "oem", "y": 1984, "note": "스타인버거 라이선스 헤드리스 기타를 Kramer에 공급"},
  {"to": "hohner", "rel": "oem", "y": 1984, "note": "스타인버거 라이선스 헤드리스 기타를 Hohner에 공급"}
 ],
 "firsts": [],
 "sources": [
  {"title": "Wikipedia: Cort Guitars", "url": "https://en.wikipedia.org/wiki/Cort_Guitars"},
  {"title": "위키백과: 콜텍", "url": "https://ko.wikipedia.org/wiki/콜텍"},
  {"title": "MusicRadar: Rage's Tom Morello leads protest at NAMM Show (2010)", "url": "https://www.musicradar.com/news/guitars/rages-tom-morello-leads-protest-at-namm-show-232325"},
  {"title": "Cort: About Us", "url": "https://www.cortguitars.com/about-us/"}
 ]
})

# ---------------------------------------------------------------- Samick
C.append({
 "id": "samick",
 "name": "Samick Musical Instruments",
 "ko": "삼익악기",
 "country": "한국",
 "city": None,
 "founded": 1958,
 "ended": None,
 "status": "active",
 "founders": ["Lee Hyo-ik"],
 "blurb": "1958년 피아노 회사로 시작한 한국의 악기 제조사. 1965년부터 기타를 만들었고 1980년대 말 일본 Matsumoku가 맡던 OEM 물량을 이어받아 Squier, Epiphone, Washburn, Kramer 등의 기타를 생산했다. 피아노 쪽에서는 독일 Seiler를 인수하고 Steinway 지분을 사들이는 등 국제적으로 사업을 넓혔다.",
 "owners": [],
 "people": [
  {"name": "Lee Hyo-ik", "ko": "이효익", "role": "창업자", "note": "1958년 삼익피아노사를 세웠다."},
  {"name": "Greg Bennett", "ko": "그렉 베넷", "role": "설계자", "note": "1990년부터 Samick 기타 라인을 설계했다. 2020년 별세."},
  {"name": "J.T. Riboloff", "ko": "J.T. 리볼로프", "role": "설계 협력", "note": "1990년 Samick 자체 기타 브랜드 출범 때 협력했다."},
  {"name": "Kim Jong-seob", "ko": "김종섭", "role": "대표이사 회장", "note": "한국어 위키백과에 핵심 인물로 올라 있다."}
 ],
 "timeline": [
  T(1958, "이효익이 삼익피아노사 설립.", "corp"),
  T(1960, "호루겔피아노 생산 시작.", "product"),
  T(1965, "기타 생산 시작.", "product"),
  T(1973, "삼익악기제조주식회사로 법인 설립.", "corp"),
  T(1987, "1986년 Matsumoku에서 Vantage 라이선스를 받은 데 이어, Matsumoku 폐업 뒤 Aria Pro II, Washburn 등의 OEM 물량 상당수를 넘겨받음.", "corp"),
  T(1988, "9월 30일 상장. 중국 하얼빈 합작회사 설립 계약.", "corp"),
  T(1989, "1989~1991년 Squier 기타 생산.", "corp"),
  T(1990, "자체 기타 브랜드 출범. 그렉 베넷, J.T. 리볼로프와 협력.", "product", by="Greg Bennett"),
  T(1992, "인도네시아 보고르 인근 칠렁시에 P.T. Samick 공장 건설. 이후 대부분의 악기를 이곳에서 생산.", "corp"),
  T(1996, "법정관리 시작. 2002년 종료.", "corp"),
  T(1998, "Gibson이 되살린 Kramer 기타를 2009년까지 생산.", "corp"),
  T(2004, "영창악기 지배 지분을 확보했으나 독과점 규제 결정으로 이듬해 결합이 무산됨.", "corp"),
  T(2008, "10월 독일 피아노 제조사 Seiler 인수 발표.", "corp"),
  T(2009, "말 Steinway Musical Instruments 지분 16.5% 취득, 2010년 11월 32%로 늘림. 2013년 Steinway 인수전에서 존 폴슨에게 밀림.", "corp"),
  T(2011, "본사를 인천 부평구에서 충북 음성군으로 이전.", "corp")
 ],
 "links": [
  {"to": "squier", "rel": "oem", "y": 1989, "note": "1989~1991년 Squier 기타 생산, 이후에도 공급"},
  {"to": "aria", "rel": "oem", "y": 1987, "note": "Matsumoku 폐업 뒤 Aria Pro II OEM 물량 승계"},
  {"to": "washburn", "rel": "oem", "y": 1987, "note": "Washburn 기타 생산, 1992년부터 인도네시아 공장 생산"},
  {"to": "epiphone", "rel": "oem", "note": "1990년대 Epiphone 기타 생산"},
  {"to": "kramer", "rel": "oem", "y": 1998, "note": "1998~2009년 Gibson 소유 Kramer 기타 생산"},
  {"to": "hohner", "rel": "oem", "note": "Hohner 기타 공급"},
  {"to": "silvertone", "rel": "oem", "note": "Silvertone 기타 공급"},
  {"to": "young-chang", "rel": "child", "y": 2004, "note": "지배 지분을 확보했으나 독과점 규제로 결합 무산"}
 ],
 "firsts": [],
 "sources": [
  {"title": "위키백과: 삼익악기", "url": "https://ko.wikipedia.org/wiki/삼익악기"},
  {"title": "Wikipedia: Samick", "url": "https://en.wikipedia.org/wiki/Samick"}
 ]
})

# ---------------------------------------------------------------- Moollon
C.append({
 "id": "moollon",
 "name": "Moollon",
 "ko": "물론",
 "country": "한국",
 "city": "서울",
 "founded": 2002,
 "ended": None,
 "status": "active",
 "founders": ["Young Joon Park", "CG Ji"],
 "blurb": "1980년대 같은 미술대학에서 조각을 공부한 두 제작자가 서울에서 세운 기타·이펙터 브랜드. 첫 제품은 오버드라이브 페달이었고 이어 빈티지 스타일의 S·T형 기타와 P형 베이스를 만들었다. 한국 전통 문양을 새긴 금속 케이스 페달로 알려져 있다.",
 "owners": [],
 "people": [
  {"name": "Young Joon Park", "ko": "", "role": "공동 창업자", "note": "1980년대 CG Ji와 같은 미술대학에서 조각을 공부했다."},
  {"name": "CG Ji", "ko": "", "role": "공동 창업자", "note": "1980년대 Young Joon Park과 같은 미술대학에서 조각을 공부했다."}
 ],
 "timeline": [
  T(2002, "두 창업자가 서울에서 Moollon을 시작. Moollon Overdrive와 Tremolo 시제품 완성.", "corp"),
  T(2002, "첫 제품 Moollon Overdrive. 이후 회사의 가장 많이 팔린 제품이 됨.", "product", match=["Moollon Overdrive"]),
  T(2003, "회사 설립과 NAMM 쇼 데뷔로 적은 연표도 있음. 이 무렵부터 소수의 커스텀 기타를 만들기 시작해 S형 기타(S-Classic)와 P형 베이스(Classic P) 등으로 이어짐.", "product", match=["S-Classic", "T-Classic"], approx=True),
  T(2026, "1월 보도에 따르면 길모어(대표 최종규)와 함께 국산 '파주 라인'을 꾸리고 있음.", "corp")
 ],
 "links": [],
 "firsts": [],
 "sources": [
  {"title": "Equipboard: Moollon", "url": "https://equipboard.com/brands/moollon"},
  {"title": "헤럴드경제 기사 (2026-01-17)", "url": "https://www.heraldk.com/article/2026011715010007283"}
 ]
})

# ---------------------------------------------------------------- Swing
C.append({
 "id": "swing",
 "name": "Swing Guitars",
 "ko": "스윙 기타 (스윙악기)",
 "country": "한국",
 "city": None,
 "founded": 2001,
 "ended": None,
 "status": "active",
 "founders": ["Kim Tae-young"],
 "blurb": "김태영 대표가 2001년 세운 한국의 기타 제조사. 경기도 파주와 인도네시아에 공장을 두고 해마다 NAMM 쇼에 나가며, 커스텀숍에서 국내 연주자들의 시그니처 모델을 만든다.",
 "owners": [],
 "people": [
  {"name": "Kim Tae-young", "ko": "김태영", "role": "대표", "note": "2016년 보도 기준 스윙악기 대표."}
 ],
 "timeline": [
  T(2001, "스윙악기 설립(대표 김태영). 국내 공장은 경기도 파주 부곡리.", "corp"),
  T(2009, "인도네시아 발리 인근에 3,960㎡ 규모 공장 설립. (2008년설도 있음)", "corp"),
  T(2016, "보도 시점 기준 국내외 매출 비중이 5 대 5 정도이며 매년 미국 NAMM 쇼에 출품.", "corp"),
  T(2016, "커스텀숍에서 아티스트 시그니처 모델을 제작. 2016년 보도에 따르면 이승철, 김종서, 박창곤, 타미 김 등이 스윙 기타를 사용.", "product", match=["Park Chang-gon", "Tommy Kim"], approx=True)
 ],
 "links": [],
 "firsts": [],
 "sources": [
  {"title": "헤럴드경제: 스윙악기 김태영 대표 (2016-01-04)", "url": "https://mbiz.heraldcorp.com/article/800307"},
  {"title": "Equipboard: Swing Guitars", "url": "https://equipboard.com/brands/swing-guitars"}
 ]
})

# ---------------------------------------------------------------- Suhr
C.append({
 "id": "suhr",
 "name": "Suhr Guitars (JS Technologies, Inc.)",
 "ko": "서 기타",
 "country": "미국",
 "city": "캘리포니아주 레이크엘시노어",
 "founded": 1997,
 "ended": None,
 "status": "active",
 "founders": ["John Suhr", "Steve Smith"],
 "blurb": "뉴욕 Rudy's Music Stop, 밥 브래드쇼와의 앰프·프리앰프 작업, Fender 커스텀숍을 거친 존 서가 1997년 세운 회사. 주문 제작 Strat·Tele형 기타로 시작해 앰프, 노이즈를 줄인 싱글코일 픽업, 이펙터 페달까지 만든다.",
 "owners": [],
 "people": [
  {"name": "John Suhr", "ko": "존 서", "role": "창업자·설계자", "note": "Pensa-Suhr 기타, CAA 3+ 프리앰프와 OD-100 앰프, Fender 커스텀숍 시니어 마스터 빌더를 거쳐 회사를 세웠다."},
  {"name": "Steve Smith", "ko": "스티브 스미스", "role": "공동 창업자", "note": "1997년 존 서와 JS Technologies를 세웠다."}
 ],
 "timeline": [
  T(1974, "존 서가 뉴저지에서 바 밴드로 활동하며 기타를 만들기 시작.", "corp"),
  T(1984, "첫 Suhr Custom 기타 제작.", "product", by="John Suhr"),
  T(1985, "뉴욕 Rudy's Music Stop에서 루디 펜사와 Pensa-Suhr 기타 제작. 마크 노플러, 에릭 클랩튼, 피터 프램튼 등이 사용. (공식 소개는 1980년대 초, 위키백과는 1990년대 초로 적음)", "product", by="John Suhr", approx=True),
  T(1991, "로스앤젤레스로 옮겨 밥 브래드쇼와 CAA 3+ 프리앰프와 OD-100 앰프 설계. 1994년까지 기타 약 50대 제작.", "product", by="John Suhr"),
  T(1995, "Fender 커스텀숍 시니어 마스터 빌더로 일함(1997년까지). 마이클 랜도, 스콧 헨더슨, 더그 올드리치 등의 기타 제작.", "product", match=["built by John Suhr"], by="John Suhr"),
  T(1997, "Fender를 떠나 스티브 스미스와 캘리포니아주 레이크엘시노어에 JS Technologies 설립. 주문 제작 기타로 시작.", "corp"),
  T(2004, "CAA OD-100을 다시 내며 앰프 생산 시작. 이후 Suhr 이름의 Badger 라인이 뒤따름.", "product", match=["Badger"], approx=True),
  T(2005, "싱글코일 험 노이즈를 줄인 Silent Single Coil 시스템 발표.", "product"),
  T(2009, "5월 첫 Koko Boost 출하.", "product", match=["Koko Boost"]),
  T(2010, "아시아 생산 Rasmus 기타 출시. 2012년 단종되고 Modern Satin으로 대체.", "product"),
  T(2013, "1월 거스리 고반이 Suhr와의 공식 결별을 밝힘. 그는 Suhr 시그니처 기타 세 가지를 썼고 이후 Charvel로 옮김.", "corp")
 ],
 "links": [],
 "firsts": [],
 "sources": [
  {"title": "Wikipedia: Suhr Guitars", "url": "https://en.wikipedia.org/wiki/Suhr_Guitars"},
  {"title": "Suhr: About", "url": "https://www.suhr.com/about/"},
  {"title": "Wikipedia: Guthrie Govan", "url": "https://en.wikipedia.org/wiki/Guthrie_Govan"}
 ]
})

# ---------------------------------------------------------------- Carvin
C.append({
 "id": "carvin",
 "name": "Carvin Corporation",
 "ko": "카빈",
 "country": "미국",
 "city": "캘리포니아주 로스앤젤레스",
 "founded": 1946,
 "ended": None,
 "status": "active",
 "founders": ["Lowell Kiesel"],
 "blurb": "로웰 키젤이 1946년 픽업을 감으면서 시작한 회사. 일찍부터 통신판매로 악기를 직접 팔았고, 주문 제작 넥스루 기타와 앰프·PA 장비로 알려졌다. 2015년 기타 사업은 Kiesel Guitars로 분리됐고 Carvin은 앰프·오디오 브랜드로 남아 키젤 가문이 3대째 운영한다.",
 "owners": [],
 "people": [
  {"name": "Lowell Kiesel", "ko": "로웰 키젤", "role": "창업자", "note": "1946년 낡은 재봉틀로 기타 픽업을 감으며 회사를 시작했다. 2009년 별세."},
  {"name": "Mark Kiesel", "ko": "마크 키젤", "role": "사장", "note": "1970년대 기타 부문을 맡아 주문 제작 악기를 시작했다."},
  {"name": "Jeff Kiesel", "ko": "제프 키젤", "role": "설계자", "note": "1995년 입사해 2011년부터 악기 설계·개발에 참여했다."}
 ],
 "timeline": [
  T(1946, "로웰 키젤이 L.C. Kiesel Company를 세우고 재봉틀로 기타 픽업을 감음. 공식 소개는 로스앤젤레스의 차고, 위키백과는 샌디에이고로 적음.", "corp"),
  T(1947, "키젤의 고향인 네브래스카주 고선버그로 잠시 옮겨 스틸 기타 제작.", "product"),
  T(1948, "첫 진공관 앰프 생산.", "product"),
  T(1949, "남부 캘리포니아로 돌아오며 두 아들 카슨(Carson)과 개빈(Gavin)의 이름을 합친 Carvin으로 이름을 바꿈.", "corp"),
  T(1950, "1950년대 초 자체 통신판매 카탈로그 시작. 1970년까지 Fender·Martin 공식 판매점도 겸함.", "corp", approx=True),
  T(1960, "1960년대 전용 베이스 앰프 시작. 일부 기타에 Höfner 넥 사용.", "product", approx=True),
  T(1975, "1970년대 마크 키젤이 기타 부문을 맡아 주문 제작 악기 시작. 1970년대 말 부품 자체 생산과 프로 오디오로 확장.", "corp", approx=True),
  T(1980, "1980년대 주문 제작 기타·베이스 판매. 넥스루 기타가 제이슨 베커, 마티 프리드먼 같은 연주자를 끌어들임.", "product", approx=True),
  T(1999, "스티브 바이와 1997년부터 함께 설계한 시그니처 앰프 Legacy 출시.", "product", match=["VL100"]),
  T(2009, "12월 로웰 키젤 별세.", "corp"),
  T(2012, "3세대 바이 시그니처 앰프 Legacy III 출시.", "product", match=["Legacy 3", "VL300"]),
  T(2015, "기타·베이스 사업을 Kiesel Guitars로 분리. Carvin은 Carvin Amplifiers와 Carvin Audio 브랜드를 유지.", "corp"),
  T(2017, "10월 Carvin Audio가 캘리포니아 공장을 닫는다고 발표. 2018년 웹사이트를 새로 열고 창고를 옮김.", "corp"),
  T(2026, "공식 소개 기준 키젤 가문이 3대째 소유·운영.", "corp")
 ],
 "links": [],
 "firsts": [],
 "sources": [
  {"title": "Wikipedia: Carvin Corporation", "url": "https://en.wikipedia.org/wiki/Carvin_Corporation"},
  {"title": "Wikipedia: Kiesel Guitars", "url": "https://en.wikipedia.org/wiki/Kiesel_Guitars"},
  {"title": "Carvin Audio: About Us", "url": "https://www.carvinaudio.com/pages/about-us"},
  {"title": "Wikipedia: Steve Vai", "url": "https://en.wikipedia.org/wiki/Steve_Vai"}
 ]
})

ORDER = ["prs","jackson","kramer","bc-rich","schecter","dean","hamer","washburn","cort","samick","moollon","swing","suhr","carvin"]
byid = {c["id"]: c for c in C}
out = [byid[i] for i in ORDER if i in byid]
# sort timelines by year (stable)
for c in out:
    c["timeline"].sort(key=lambda e: e["y"])
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("wrote", len(out))
for c in out:
    print(c["id"], len(c["timeline"]))
