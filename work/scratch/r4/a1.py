W="https://en.wikipedia.org/wiki/"
E="https://equipboard.com/pros/"
def src(*p): return [{"title":t,"url":u} for t,u in p]
A=[]
A.append(dict(id="joe-pass",name="Joe Pass",ko="조 패스",alias=["joe pass","조패스","virtuoso"],role="기타 · 솔로, 오스카 피터슨 트리오",part="guitar",country="intl",
 blurb="재즈 기타 솔로 연주의 기준을 세운 미국 기타리스트로, 1973년 파블로와 계약한 뒤 《Virtuoso》 등을 냈다.",
 eras=[
  dict(title="Sounds of Synanon",kind="studio",from_=1961,to=1962,where="미국 캘리포니아, 시나논 재활 시설 시절",note="시나논 시설에 머물던 시기에는 시설 소유의 펜더 기타가 유일한 악기였다. 재규어를 든 사진과 재즈마스터를 썼다는 기록이 함께 남아 있어, 어느 쪽으로 녹음했는지는 자료가 엇갈린다.",chain=["fender-jaguar"],other=["fender-jazzmaster"]),
  dict(title="Catch Me!",kind="studio",from_=1963,to=1963,where="퍼시픽 재즈 레코드",note="이 음반에서 기타보다 한 옥타브 낮은 펜더 베이스 VI를 시험 삼아 연주했다. 같은 해 생일 선물로 깁슨 ES-175를 받았다.",chain=["fender-bass-vi"],other=[]),
  dict(title="Virtuoso",kind="studio",from_=1973,to=1973,where="파블로 레코드 (1974년 12월 발매)",note="이 음반 녹음 기타를 따로 밝힌 자료는 찾지 못했다. 다만 1963년에 받은 ES-175가 그의 주력 기타였고, 1974년 공연 사진에서도 이 기타를 들고 있다.",chain=["gibson-es-175"],other=[])],
 sources=src(("Joe Pass – Wikipedia",W+"Joe_Pass"),("Joe Pass's Gear – Equipboard",E+"joe-pass"))))
A.append(dict(id="jim-hall",name="Jim Hall",ko="짐 홀",alias=["jim hall","짐홀","undercurrent"],role="기타 · 솔로, 빌 에반스 듀오",part="guitar",country="intl",
 blurb="절제된 음과 여백으로 유명한 미국 재즈 기타리스트로, 빌 에반스와의 듀오 음반 《Undercurrent》로 잘 알려져 있다.",
 eras=[
  dict(title="Undercurrent (with Bill Evans)",kind="studio",from_=1962,to=1962,where="빌 에반스와의 듀오 녹음",note="P-90 픽업이 달린 깁슨 ES-175를 깁슨 GA-50 앰프와 함께 '여러 해' 썼다. 이 음반 녹음 장비를 따로 명시한 자료는 확인하지 못했다.",chain=["gibson-es-175","gibson-ga-50"],other=[]),
  dict(title="Where Would I Be?",kind="studio",from_=1971,to=1971,where="",note="1970년대 초 ES-175에 길드 험버커 픽업을 달아 썼다. 1970년대에는 폴리톤 등 트랜지스터 앰프로 옮겨 갔으나, 이 음반의 앰프는 기록되지 않았다.",chain=["gibson-es-175"],other=[]),
  dict(title="Commitment",kind="studio",from_=1976,to=1976,where="",note="1970년대 중후반 루시어 지미 다퀴스토에게 어쿠스틱용과 픽업 달린 아치톱 한 쌍을 받아 썼다. 같은 시기 폴리톤 등 트랜지스터 앰프를 썼으나, 이 음반의 기타·앰프를 특정한 자료는 없다.",chain=["daquisto-custom-archtop","polytone-amp"],other=[])],
 sources=src(("Jim Hall (musician) – Wikipedia",W+"Jim_Hall_(musician)"),("Jim Hall's Gear – Equipboard",E+"jim-hall"))))
A.append(dict(id="kenny-burrell",name="Kenny Burrell",ko="케니 버렐",alias=["kenny burrell","케니버렐","midnight blue"],role="기타 · 솔로, 블루노트·버브",part="guitar",country="intl",
 blurb="블루스 감각의 재즈 기타로 알려진 미국 기타리스트로, 블루노트의 《Midnight Blue》와 길 에반스와의 《Guitar Forms》를 남겼다.",
 eras=[
  dict(title="Midnight Blue",kind="studio",from_=1963,to=1963,where="블루노트 레코드",note="1950년대 말~60년대 초에는 찰리 크리스천 바 픽업을 단 깁슨 L-7을 썼다고 본인이 밝혔다. 이 음반 녹음 기타를 특정한 자료는 찾지 못했다.",chain=["gibson-l7-cc"],other=[]),
  dict(title="Dear Ella (Dee Dee Bridgewater)",kind="studio",from_=1997,to=1997,where="디 디 브리지워터의 음반, 버렐이 작곡·편곡·연주로 참여",note="1960년대 말부터 그의 상징이 된 기타는 깁슨 Super 400 CES이고, 앰프는 블랙 패널 트윈 리버브를 가장 좋아한다고 했다. 이 음반에 쓴 장비를 직접 밝힌 자료는 없다.",chain=["gibson-super-400-ces","twin"],other=[])],
 sources=src(("Kenny Burrell – Wikipedia",W+"Kenny_Burrell"),("Kenny Burrell's Gear – Equipboard",E+"kenny-burrell"))))
A.append(dict(id="pat-martino",name="Pat Martino",ko="팻 마티노",alias=["pat martino","팻마티노","joyous lake"],role="기타 · 솔로",part="guitar",country="intl",
 blurb="빠르고 긴 선율의 하드 밥 기타로 알려진 미국 기타리스트로, 1980년 뇌수술 뒤 연주를 처음부터 다시 익혀 복귀했다.",
 eras=[
  dict(title="Desperado",kind="studio",from_=1970,to=1970,where="프레스티지 레코드",note="첫 아내가 전당포에서 80달러에 사 준 유니복스 12현으로 전 곡을 녹음했고, 이 기타는 이 세션에만 썼다.",chain=["univox-12-string"],other=[]),
  dict(title="Pat Martino/Live!",kind="live",from_=1972,to=1972,where="뮤즈 레코드 (1974년 발매)",note="루시어 샘 쿤츠가 만든 커스텀 기타로 연주했다. 같은 해 《The Visit》에도 이 기타를 썼다.",chain=["koontz-pat-martino"],other=[]),
  dict(title="Joyous Lake",kind="studio",from_=1977,to=1977,where="워너 브라더스",note="퓨전 밴드 조이어스 레이크 시기에는 깁슨에게서 받은 L-5S 솔리드바디를 썼다.",chain=["gibson-l5s"],other=[]),
  dict(title="Think Tank",kind="studio",from_=2003,to=2003,where="블루노트 레코드",note="어쿠스틱 이미지 클라루스 2R을 스튜디오에서 프리앰프처럼 직접 연결해 이 음반을 녹음했다.",chain=["acoustic-image-clarus"],other=[])],
 sources=src(("Pat Martino – Wikipedia",W+"Pat_Martino"),("Pat Martino's Gear – Equipboard",E+"pat-martino"))))
A.append(dict(id="john-abercrombie",name="John Abercrombie",ko="존 애버크롬비",alias=["john abercrombie","존애버크롬비","gateway","게이트웨이"],role="기타 · 솔로, 게이트웨이",part="guitar",country="intl",
 blurb="ECM 레이블에서 오래 활동한 미국 재즈 기타리스트로, 1984~1990년에는 기타 신시사이저를 실험했다.",
 eras=[
  dict(title="Current Events",kind="studio",from_=1986,to=1986,where="ECM, 마크 존슨·피터 어스킨 트리오",note="'Clint', 'Hippityville', 'Killing Time' 세 곡에서 아이바니즈 IMG2010 컨트롤러로 롤랜드 GR-700 기타 신시사이저를 울렸다(기타 플레이어 인터뷰).",chain=["ibanez-img2010","roland-gr-700"],other=[]),
  dict(title="The Third Quartet",kind="studio",from_=2007,to=2007,where="ECM",note="2007년 7월 기사 기준 장비로, GE-7을 프리앰프처럼 쓰고 SE-50으로 딜레이·리버브·코러스를 건 뒤 두 앰프로 나눴다. 이 음반 녹음에 같은 구성을 썼는지는 확인되지 않는다.",chain=["boss-ge-7","boss-se-50",["roland-jc-77","roland-jc-120"]],other=[])],
 sources=src(("John Abercrombie (guitarist) – Wikipedia",W+"John_Abercrombie_(guitarist)"),("John Abercrombie's Gear – Equipboard",E+"john-abercrombie"))))
A.append(dict(id="kurt-rosenwinkel",name="Kurt Rosenwinkel",ko="커트 로젠윙클",alias=["kurt rosenwinkel","커트로젠윙클","로젠윙클"],role="기타 · 솔로",part="guitar",country="intl",
 blurb="복잡한 화성과 이펙트를 쓴 톤으로 현대 재즈 기타에 큰 영향을 준 미국 기타리스트로, 독일 베를린을 거점으로 활동한다.",
 eras=[
  dict(title="Crossroads Guitar Festival 2013",kind="live",from_=2013,to=2013,where="미국 뉴욕, 매디슨 스퀘어 가든",note="피날레에서 에릭 클랩튼에게 선물받았다는 클랩튼 시그니처 스트랫을 들었다.",chain=["fender-eric-clapton-stratocaster"],other=[]),
  dict(title="Angels Around",kind="studio",from_=2020,to=2020,where="독일 베를린, 로젠윙클의 홈 스튜디오",note="트리오로 라이브 녹음했다. 기사 시점 주력은 야마하 SG200이고, 펜더 트윈을 바탕으로 만든 Axe-Fx III 프리셋으로 톤을 잡는다. 옥타버 등은 장비 목록에 있으나 곡별 사용은 밝혀지지 않았다.",chain=["yamaha-sg200","fractal-axe-fx-iii"],other=["ehx-pog2","ehx-hog2","boss-oc-3","proco-rat"])],
 sources=src(("Kurt Rosenwinkel and the Power of 3 – Premier Guitar","https://www.premierguitar.com/kurt-rosenwinkel-and-the-power-of-3"),("Kurt Rosenwinkel's Gear – Equipboard",E+"kurt-rosenwinkel"),("Kurt Rosenwinkel – Wikipedia",W+"Kurt_Rosenwinkel"))))
A.append(dict(id="julian-lage",name="Julian Lage",ko="줄리안 라지",alias=["julian lage","줄리안라지","줄리언 레이지"],role="기타 · 솔로, 게리 버튼",part="guitar",country="intl",
 blurb="어린 시절 신동으로 알려진 미국 재즈 기타리스트로, 2021년부터 블루노트에서 트리오 음반을 내고 있다.",
 eras=[
  dict(title="Arclight (트리오 투어)",kind="live",from_=2016,to=2016,where="스콧 콜리·케니 월레슨 트리오 투어",note="본인 말로 투어 장비는 1954년 블랙가드 텔레와 '58 트위드 챔프뿐이며 리버브 없는 5W 앰프다. 기사의 장비 목록에는 1953 펜더 슈퍼와 대노캐스터 싱글컷도 올라 있다.",chain=["fender-telecaster-1954","fender-champ"],other=["strymon-flint"]),
  dict(title="Squint",kind="studio",from_=2021,to=2021,where="블루노트 데뷔작, 트리오 녹음",note="주력은 콜링스 470 JL이었고 1955 깁슨 레스폴은 세 곡에 썼다. 대부분 매직 앰프 바이브로 디럭스로, 나머지는 1959 펜더 챔프로 녹음했다.",chain=["collings-470-jl","shin-ei-b1g1","strymon-flint","magic-amps-vibro-deluxe"],other=["gibson-les-paul-goldtop","fender-champ"]),
  dict(title="View with a Room Tour",kind="live",from_=2022,to=2023,where="미국 내슈빌 브루클린 볼 사운드체크 (Rig Rundown)",note="나초 바뇨스의 나초캐스터를 넥 픽업에 고정해 쓰고, 플린트는 리버브로만 쓴다. 콜링스 470 JL과 크리스토퍼 게스트가 선물한 1955 레스폴 골드톱도 가져왔다.",chain=["nachocaster","shin-ei-b1g1","strymon-flint","magic-amps-vibro-deluxe"],other=["collings-470-jl","gibson-les-paul-goldtop"])],
 sources=src(("Julian Lage: Surrender to the Twang – Premier Guitar","https://www.premierguitar.com/artists/guitarists/julian-lage-surrender-to-the-twang"),("Julian Lage interview (Squint) – Premier Guitar","https://www.premierguitar.com/artists/julian-lage-interview"),("Rig Rundown: Julian Lage – Premier Guitar","https://www.premierguitar.com/videos/rig-rundown/julian-lage"),("Julian Lage – Wikipedia",W+"Julian_Lage"))))
A.append(dict(id="lionel-loueke",name="Lionel Loueke",ko="리오넬 루에케",alias=["lionel loueke","리오넬루에케","gilfema","길페마"],role="기타 · 솔로, 허비 행콕",part="guitar",country="intl",
 blurb="베냉 출신의 재즈 기타리스트로, 서아프리카 리듬과 나일론 기타 연주를 결합했고 허비 행콕의 음반에 참여했다.",
 eras=[
  dict(title="HH",kind="studio",from_=2020,to=2020,where="에디션 레코드, 허비 행콕 곡을 다시 편곡한 솔로 음반",note="루시어 리처드 히어스가 만든 7현 나일론 기타를 피에조와 마이크로 녹음했다. 일부 곡은 슈테판 쇼트뮐러 일렉트릭을 꺼내 켐퍼의 AC30 모델링과 내장 이펙트로 연주했다.",chain=["heeres-geneva-nylon-7"],other=["schottmueller-electric","kemper-profiler"])],
 sources=src(("Lionel Loueke Talks Seven-String Jazz Guitar – Guitar Player","https://www.guitarplayer.com/players/lionel-loueke-talks-seven-string-jazz-guitar-rearranging-herbie-hancock-and-the-improvisational-magic-of-a-first-take"),("Lionel Loueke – Wikipedia",W+"Lionel_Loueke"),("Lionel Loueke's Gear – Equipboard",E+"lionel-loueke"))))
A.append(dict(id="emily-remler",name="Emily Remler",ko="에밀리 렘러",alias=["emily remler","에밀리렘러"],role="기타 · 솔로, 콩코드",part="guitar",country="intl",
 blurb="웨스 몽고메리의 영향을 받은 미국 재즈 기타리스트로, 1981~1988년 콩코드 레이블에서 리더작을 냈고 1990년 32세로 세상을 떠났다.",
 eras=[
  dict(title="Firefly",kind="studio",from_=1981,to=1981,where="콩코드 레코드, 행크 존스·밥 메이즈·제이크 해나",note="오빠의 체리 레드 깁슨 ES-330으로 기타를 시작했고 활동 대부분 이 기타를 썼다고 전한다. 이 음반 녹음 기타를 직접 밝힌 자료는 찾지 못했다.",chain=["gibson-es-330"],other=[]),
  dict(title="Together (with Larry Coryell)",kind="studio",from_=1985,to=1985,where="콩코드 레코드",note="음반 크레디트에 오베이션 아다마스 어쿠스틱과 보리스 B120 일렉트릭이 적혀 있다.",chain=["borys-b120"],other=["ovation-adamas-1687"]),
  dict(title="East to Wes",kind="studio",from_=1988,to=1988,where="콩코드 레코드, 행크 존스·버스터 윌리엄스·마빈 스미티 스미스",note="1980년대 후반에는 보리스 B120 할로우바디를 썼다. 이 음반에 같은 기타를 썼는지는 확인되지 않는다.",chain=["borys-b120"],other=[])],
 sources=src(("Emily Remler – Wikipedia",W+"Emily_Remler"),("Emily Remler's Gear – Equipboard",E+"emily-remler"))))
A.append(dict(id="barney-kessel",name="Barney Kessel",ko="바니 케슬",alias=["barney kessel","바니케슬","poll winners","the wrecking crew","레킹 크루"],role="기타 · 솔로, 세션 (레킹 크루)",part="guitar",country="intl",
 blurb="웨스트코스트 재즈를 대표하는 미국 기타리스트이자 세션 연주자로, 비치 보이스의 《Pet Sounds》 등 수많은 음반에 참여했다.",
 eras=[
  dict(title="The Poll Winners",kind="studio",from_=1957,to=1957,where="컨템퍼러리 레코드, 셸리 맨·레이 브라운",note="주력 기타는 1947년 또는 1948년에 만든 선버스트 깁슨 ES-350이었다. 찰리 크리스천 바 픽업으로 바꾸고 픽가드를 뗐으며 도트 인레이를 넣었다. 이 음반에 쓴 앰프는 기록되지 않았다.",chain=["gibson-es-350p"],other=[]),
  dict(title="Pet Sounds (The Beach Boys)",kind="studio",from_=1966,to=1966,where="미국 로스앤젤레스, 세션 녹음",note="'Wouldn't It Be Nice'에서 12현 혼합형 만돌린 기타를 녹음 콘솔에 바로 꽂아 연주했다.",chain=["kessel-mando-guitar"],other=[])],
 sources=src(("Barney Kessel – Wikipedia",W+"Barney_Kessel"),("Barney Kessel's Gear – Equipboard",E+"barney-kessel"))))
