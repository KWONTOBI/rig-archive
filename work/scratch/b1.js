const S = (title, url) => ({ title, url });
const E = (title, kind, from, to, where, note, chain, other = []) => ({ title, kind, from, to, where, note, chain, other });
const W = n => `https://en.wikipedia.org/wiki/${n}`;
const EB = s => `https://equipboard.com/pros/${s}`;

const artists = [
{
  id: "charles-mingus", name: "Charles Mingus", ko: "찰스 밍거스",
  alias: ["mingus", "밍거스", "charles mingus jazz workshop", "재즈 워크숍"],
  role: "더블 베이스 · 재즈 작곡가·밴드리더", part: "bass", country: "intl", rank: "RS50Bass #2",
  blurb: "더블 베이스 연주자이자 작곡가로, 1950~70년대 자신의 재즈 워크숍 밴드를 이끌었습니다.",
  eras: [
    E("Jazz at Massey Hall", "live", 1953, 1953, "캐나다 토론토 매시 홀 · 1953년 5월 15일",
      "길레스피·파커·파월·로치와 함께한 공연입니다. 녹음에서 베이스가 거의 들리지 않아 밍거스가 뉴욕에서 베이스 파트를 다시 오버더빙했습니다. 이 공연에서 쓴 악기의 제작자는 기록에서 확인되지 않습니다.",
      ["double-bass"]),
    E("Mingus Ah Um", "studio", 1959, 1959, "뉴욕 컬럼비아 30번가 스튜디오 · 1959년 5월 5일·12일",
      "위키백과는 밍거스가 경력 대부분 동안 독일 제작자 에른스트 하인리히 로트가 1927년에 만든 베이스를 썼다고 적고 있으나, 이 앨범과 특정해 연결한 기록은 없습니다.",
      ["mingus-roth-bass"]),
    E("The Black Saint and the Sinner Lady", "studio", 1963, 1963, "뉴욕 애틀랜틱 스튜디오 · 1963년 1월 20일",
      "밍거스는 더블 베이스와 피아노를 맡았습니다. 악기는 경력 대부분 쓴 로트 베이스로 전해지지만 세션 기록으로 확인된 것은 아닙니다.",
      ["mingus-roth-bass"])
  ],
  sources: [S("Charles Mingus (Wikipedia)", W("Charles_Mingus")), S("Mingus Ah Um (Wikipedia)", W("Mingus_Ah_Um")),
    S("The Black Saint and the Sinner Lady (Wikipedia)", W("The_Black_Saint_and_the_Sinner_Lady")), S("Charles Mingus's Gear (Equipboard)", EB("charles-mingus"))]
},
{
  id: "ron-carter", name: "Ron Carter", ko: "론 카터",
  alias: ["ron carter", "카터", "miles davis quintet", "마일스 데이비스 퀸텟"],
  role: "더블 베이스 · 마일스 데이비스 퀸텟, 세션", part: "bass", country: "intl", rank: "RS50Bass #10",
  blurb: "1963~1968년 마일스 데이비스 2기 퀸텟에서 활동한 더블 베이스 연주자로, 수많은 재즈 녹음에 참여했습니다.",
  eras: [
    E("E.S.P. (Miles Davis)", "studio", 1965, 1965, "로스앤젤레스 컬럼비아 할리우드 스튜디오 · 1965년 1월 20~22일",
      "퀸텟 정규 멤버만으로 녹음한 첫 앨범으로, 카터의 곡 세 곡이 실렸습니다. 사용한 베이스의 제작자는 자료에서 확인되지 않습니다.",
      ["double-bass"]),
    E("뉴욕 클럽 공연·클리닉 (2000년대)", "live", 2005, 2007, "뉴욕",
      "2005년 데이비드 게이지 베이스 숍 클리닉에서 Clarus 헤드를 썼다는 목격담과, 2007년 Bass Player 기사를 인용해 Acoustic Image Clarus와 Epifani UL-110 캐비닛을 쓴다는 TalkBass 게시물이 있습니다. 2000년대 이후로는 더블 베이스만 연주합니다.",
      ["double-bass", "acoustic-image-clarus", "epifani-ul-110"])
  ],
  sources: [S("Ron Carter (Wikipedia)", W("Ron_Carter")), S("E.S.P. (Wikipedia)", W("E.S.P._(Miles_Davis_album)")), S("Ron Carter's Gear (Equipboard)", EB("ron-carter"))]
},
{
  id: "phil-lesh", name: "Phil Lesh", ko: "필 레시",
  alias: ["phil lesh", "레시", "grateful dead", "그레이트풀 데드", "phil lesh and friends"],
  role: "베이스 · 그레이트풀 데드", part: "bass", country: "intl", rank: "RS50Bass #11",
  blurb: "그레이트풀 데드 창립 멤버로, 즉흥 연주 중심의 베이스 라인으로 알려졌습니다.",
  eras: [
    E("Wall of Sound (1974 투어)", "live", 1974, 1974, "1974년 3월 23일 카우 팰리스 데뷔 ~ 10월 윈터랜드",
      "레시의 베이스는 쿼드러포닉 인코더를 거쳐 줄마다 별도의 채널과 스피커 세트로 나뉘어 출력됐습니다. 이 시기 사용한 베이스 본체는 자료마다 달라 표시하지 않았습니다.",
      ["grateful-dead-wall-of-sound"]),
    E("Grateful Dead 투어 (1981~1982)", "live", 1981, 1982, "1981년 12월 26일 ~ 1982년 11월 26일",
      "밴드가 1981년 10월 28일 구입한 G&L L2000을 61회 공연 동안 단독으로 연주했다고 Equipboard가 정리하고 있습니다.",
      ["gl-l2000"]),
    E("Fare Thee Well", "live", 2015, 2015, "미국 산타클라라·시카고 · 2015년 6~7월",
      "Eden WT-800 헤드 두 대를 썼고, 페달보드에는 MXR 베이스 컴프레서·옥타브·코러스·엔벨로프 필터·블로토치, Bearfoot 미니 바이브·모델 H 오버드라이브가 있었다고 합니다. 페달 순서와 베이스 모델은 자료에서 확인되지 않습니다.",
      ["eden-wt800"], ["mxr-m87-bass-comp", "mxr-m288-bass-octave", "bearfoot-mini-vibe", "bearfoot-model-h", "mxr-m82-bass-envelope", "mxr-m83-bass-chorus", "mxr-m181-bass-blowtorch"])
  ],
  sources: [S("Phil Lesh (Wikipedia)", W("Phil_Lesh")), S("Wall of Sound (Wikipedia)", W("Wall_of_Sound_(Grateful_Dead)")), S("Phil Lesh's Gear (Equipboard)", EB("phil-lesh"))]
},
{
  id: "willie-dixon", name: "Willie Dixon", ko: "윌리 딕슨",
  alias: ["willie dixon", "딕슨", "chess records", "체스 레코드"],
  role: "더블 베이스 · 체스 레코드 세션·작곡가", part: "bass", country: "intl", rank: "RS50Bass #12",
  blurb: "1950년대 체스 레코드에서 프로듀서·세션 연주자·전속 작곡가로 일한 시카고 블루스의 핵심 인물입니다.",
  eras: [
    E("Maybellene (Chuck Berry)", "studio", 1955, 1955, "시카고 유니버설 레코딩 · 1955년 5월 21일",
      "척 베리의 데뷔 싱글로, 딕슨이 더블 베이스를 연주했습니다. 악기 제작자는 기록에서 확인되지 않습니다.",
      ["double-bass"])
  ],
  sources: [S("Willie Dixon (Wikipedia)", W("Willie_Dixon")), S("Maybellene (Wikipedia)", W("Maybellene"))]
},
{
  id: "duck-dunn", name: "Donald \"Duck\" Dunn", ko: "도널드 '덕' 던",
  alias: ["duck dunn", "덕 던", "booker t. & the m.g.'s", "부커 티 앤 더 엠지스", "stax", "스택스", "blues brothers", "블루스 브라더스"],
  role: "베이스 · 부커 티 앤 더 MG's, 스택스 세션", part: "bass", country: "intl", rank: "RS50Bass #15",
  blurb: "1965년부터 부커 티 앤 더 MG's의 베이시스트로 스택스 레코드의 수많은 소울 히트에 참여했습니다.",
  eras: [
    E("Stax 세션 (Respect · Hold On, I'm Comin' · Born Under a Bad Sign)", "studio", 1965, 1967, "미국 멤피스 스택스 스튜디오",
      "1960년대에는 로즈우드 지판의 1959년 프레시전 베이스를 썼고, 라벨라 플랫와운드 줄을 굵게 걸었습니다. B-15 플립톱·Kustom 200 등 앰프 기록은 있으나 특정 녹음과 연결되지는 않습니다.",
      ["fender-precision-bass"]),
    E("The Blues Brothers", "live", 1980, 1980, "영화 촬영 및 블루스 브라더스 밴드 공연",
      "1970년대 초 선버스트 프레시전과, 재즈 베이스 넥을 단 1966년 빨간 프레시전('Jazzision')을 썼습니다. 가장 잘 알려진 셋업은 앰페그 SVT 헤드와 8x10 캐비닛이지만 이 시기와 직접 연결한 기록은 없습니다.",
      ["fender-precision-bass"], ["dunn-jazzision"]),
    E("Steve Cropper & Duck Dunn 일본 공연", "live", 2012, 2012, "일본 도쿄 · 2012년 5월",
      "'Jazzision'을 바탕으로 만든 레이크랜드 시그니처 44-64 커스텀으로 마지막 공연을 했습니다.",
      ["lakland-44-64-dunn"])
  ],
  sources: [S("Donald \"Duck\" Dunn (Wikipedia)", W("Donald_%22Duck%22_Dunn"))]
},
{
  id: "charlie-haden", name: "Charlie Haden", ko: "찰리 헤이든",
  alias: ["charlie haden", "헤이든", "liberation music orchestra", "리버레이션 뮤직 오케스트라", "quartet west", "쿼텟 웨스트", "ornette coleman quartet"],
  role: "더블 베이스 · 오넷 콜먼 쿼텟, 리버레이션 뮤직 오케스트라", part: "bass", country: "intl", rank: "RS50Bass #16",
  blurb: "오넷 콜먼 쿼텟으로 이름을 알린 더블 베이스 연주자로, 리버레이션 뮤직 오케스트라와 쿼텟 웨스트를 이끌었습니다.",
  eras: [
    E("The Shape of Jazz to Come (Ornette Coleman)", "studio", 1959, 1959, "할리우드 라디오 레코더스 · 1959년 5월 22일",
      "오넷 콜먼 쿼텟의 앨범으로 헤이든이 더블 베이스를 맡았습니다. 악기 제작자는 확인되지 않습니다.",
      ["double-bass"]),
    E("Liberation Music Orchestra", "studio", 1969, 1969, "뉴욕 저드슨 홀 · 1969년 4월 27~29일",
      "칼라 블레이가 편곡한 대편성 앨범입니다. 사용 악기는 기록에서 확인되지 않습니다.",
      ["double-bass"]),
    E("Beyond the Missouri Sky (with Pat Metheny)", "studio", 1996, 1996, "1996년 말 녹음 · 1997년 발매",
      "헤이든은 3/4 사이즈와 7/8 사이즈 베이스를 한 대씩 가졌고, 큰 쪽은 19세기 장바티스트 뷔욤 제작이었다고 합니다. 이 앨범에서 어느 쪽을 썼는지는 확인되지 않습니다.",
      ["double-bass"])
  ],
  sources: [S("Charlie Haden (Wikipedia)", W("Charlie_Haden")), S("The Shape of Jazz to Come (Wikipedia)", W("The_Shape_of_Jazz_to_Come")), S("Liberation Music Orchestra (Wikipedia)", W("Liberation_Music_Orchestra_(album)"))]
},
{
  id: "robbie-shakespeare", name: "Robbie Shakespeare", ko: "로비 셰익스피어",
  alias: ["robbie shakespeare", "셰익스피어", "sly and robbie", "슬라이 앤 로비", "black uhuru", "블랙 우후루", "compass point all stars"],
  role: "베이스 · 슬라이 앤 로비", part: "bass", country: "intl", rank: "RS50Bass #17",
  blurb: "드러머 슬라이 던바와 '슬라이 앤 로비'로 활동한 자메이카 베이시스트로, 블랙 우후루·피터 토시·그레이스 존스 등의 녹음에 참여했습니다.",
  eras: [
    E("Sly & Robbie 세션 (Black Uhuru · Peter Tosh · Grace Jones)", "studio", 1976, 1987, "자메이카 킹스턴·바하마 컴퍼스 포인트 등",
      "펜더 재즈 베이스가 대부분의 사진에 등장하는 주력 베이스이고, 회프너 500/1은 스튜디오에서 즐겨 쓴 베이스로 알려져 있습니다. 특정 앨범과 악기를 연결한 기록은 없습니다.",
      ["fender-jazz-bass"], ["hofner-500-1"]),
    E("Sly & Robbie 공연 (2000년대 이후)", "live", 2001, 2021, "세계 투어",
      "마크베이스 아티스트 페이지에 SA450·TA503 헤드와 Standard 104HF 캐비닛이 올라 있습니다. 사용 연도는 명시돼 있지 않아 기간은 대략적입니다.",
      ["fender-jazz-bass", "markbass-sa450", "markbass-std-104hf"], ["markbass-ta503"])
  ],
  sources: [S("Robbie Shakespeare (Wikipedia)", W("Robbie_Shakespeare")), S("Robbie Shakespeare's Gear (Equipboard)", EB("robbie-shakespeare"))]
},
{
  id: "rick-danko", name: "Rick Danko", ko: "릭 댄코",
  alias: ["rick danko", "댄코", "the band", "더 밴드", "the hawks", "호크스"],
  role: "베이스·보컬 · 더 밴드", part: "bass", country: "intl", rank: "RS50Bass #20",
  blurb: "더 밴드의 베이시스트이자 보컬로, 1966년 밥 딜런의 월드 투어에도 참여했습니다.",
  eras: [
    E("Bob Dylan 1966 World Tour", "live", 1966, 1966, "북미·호주·유럽 순회",
      "1960년대 중반 선버스트 펜더 재즈 베이스를 썼습니다.",
      ["fender-jazz-bass"]),
    E("Music from Big Pink / The Band", "studio", 1968, 1969, "미국",
      "같은 선버스트 재즈 베이스를 두 앨범과 우드스톡·와이트섬 페스티벌 등 초기 공연에서 썼습니다.",
      ["fender-jazz-bass"]),
    E("Stage Fright / Cahoots", "studio", 1970, 1971, "미국 우드스톡 등",
      "1969년 말 앰페그가 밴드에 준 프렛리스 AMUB에 프레시전 베이스 픽업을 달아 오랫동안 주력으로 썼습니다. 모델명은 AUB-1로 표기되기도 합니다.",
      ["ampeg-amub-1"]),
    E("The Last Waltz", "live", 1976, 1976, "샌프란시스코 윈터랜드 볼룸 · 1976년 11월 25일",
      "선버스트 깁슨 리퍼를 썼고, 영상에서 뒤쪽에 앰페그 B-15가 보입니다. 평소 즐겨 쓴 앰프는 앰페그 SVT로 알려져 있습니다.",
      ["gibson-ripper", "ampeg-b15"])
  ],
  sources: [S("Rick Danko (Wikipedia)", W("Rick_Danko")), S("Rick Danko's Gear (Equipboard)", EB("rick-danko"))]
},
{
  id: "bill-wyman", name: "Bill Wyman", ko: "빌 와이먼",
  alias: ["bill wyman", "와이먼", "rolling stones", "롤링 스톤스", "the rolling stones", "rhythm kings"],
  role: "베이스 · 롤링 스톤스", part: "bass", country: "intl", rank: "RS50Bass #23",
  blurb: "1962년부터 1993년까지 롤링 스톤스의 베이시스트로 활동했습니다.",
  eras: [
    E("The Rolling Stones 영국 공연 (1964)", "live", 1964, 1964, "영국 · 1964년",
      "1963~1965년(특히 1964년)에 프라무스 스타 베이스를 썼습니다. 1964년 사진에서 Vox AC100에 베이스를 연결했고, 같은 해 말 공연에서는 Vox Foundation Bass 1x18 캐비닛도 보입니다.",
      ["framus-star-bass", "vox-ac100"], ["vox-foundation-bass"]),
    E("Brown Sugar (Sticky Fingers)", "studio", 1969, 1969, "앨라배마 머슬 숄스 사운드 스튜디오 · 1969년 12월",
      "엔지니어 지미 존슨에 따르면 와이먼은 스튜디오 베이시스트 데이비드 후드의 펜더 베이스맨 셋업으로 연주했습니다. 이 곡에 쓴 베이스는 확인되지 않습니다.",
      ["bassman"]),
    E("The Rolling Stones American Tour 1981", "live", 1981, 1982, "1981년 미국 투어 · 1982년 유럽 투어",
      "커스텀 쇼트 스케일 스타인버거 XL 베이스를 썼습니다. 1980년대 말부터는 주로 스타인버거를 썼습니다.",
      ["steinberger-xl"]),
    E("Steel Wheels", "studio", 1989, 1990, "1989년 녹음 및 1989~1990년 투어",
      "커스텀 왈 MB4 MIDI 베이스를 녹음과 이어진 투어에서 썼습니다.",
      ["wal-mb4-midi"])
  ],
  sources: [S("Bill Wyman (Wikipedia)", W("Bill_Wyman")), S("Bill Wyman's Gear (Equipboard)", EB("bill-wyman"))]
},
{
  id: "cachao", name: "Israel \"Cachao\" López", ko: "카차오 (이스라엘 로페스)",
  alias: ["cachao", "카차오", "israel lopez", "이스라엘 로페스", "arcaño y sus maravillas"],
  role: "더블 베이스 · 작곡가 (쿠바)", part: "bass", country: "intl", rank: "RS50Bass #26",
  blurb: "쿠바의 더블 베이스 연주자이자 작곡가로, 맘보의 원형과 '데스카르가' 잼 세션 녹음으로 알려졌습니다.",
  eras: [
    E("Cuban Jam Sessions in Miniature (Descargas)", "studio", 1957, 1957, "쿠바 아바나 · 1957년 (Panart 발매)",
      "새벽에 연주자들을 모아 녹음한 즉흥 잼 세션입니다. 카차오는 1930~1960년 아바나 필하모닉에서도 콘트라베이스를 연주했습니다. 악기 제작자는 확인되지 않습니다.",
      ["double-bass"]),
    E("Master Sessions, Volume 1", "studio", 1994, 1994, "미국 마이애미 · 1994년 발매",
      "1992년 마이애미 공연 이후 녹음한 앨범으로 그래미상을 받았습니다.",
      ["double-bass"])
  ],
  sources: [S("Cachao (Wikipedia)", W("Cachao"))]
},
{
  id: "david-hood", name: "David Hood", ko: "데이비드 후드",
  alias: ["david hood", "후드", "muscle shoals rhythm section", "머슬 숄스 리듬 섹션", "the swampers", "스웜퍼스"],
  role: "베이스 · 머슬 숄스 리듬 섹션", part: "bass", country: "intl", rank: "RS50Bass #27",
  blurb: "머슬 숄스 사운드 스튜디오를 공동 설립한 세션 베이시스트로, 스테이플 싱어스·트래픽 등의 녹음에 참여했습니다.",
  eras: [
    E("I'll Take You There (The Staple Singers)", "studio", 1972, 1972, "앨라배마 머슬 숄스 사운드 스튜디오",
      "후드는 이 곡에 자신의 빈티지 펜더 베이스맨 셋업이 쓰였다고 기억합니다. 당시 베이스는 1973년 도난당한 첫 베이스인 1961년 재즈 베이스였던 것으로 보이나 곡 단위 기록은 없습니다.",
      ["fender-jazz-bass", "bassman"]),
    E("Traffic 1973 투어 (On the Road)", "live", 1973, 1973, "유럽 투어",
      "1961년 재즈 베이스는 이 투어 도중 도난당했습니다.",
      ["fender-jazz-bass"]),
    E("머슬 숄스 세션 (1976~1988)", "studio", 1976, 1988, "앨라배마 머슬 숄스",
      "2013년 Bass Player 인터뷰에 따르면 1976년부터 1988년까지 알렘빅 시리즈 I을 많은 세션에서 썼습니다.",
      ["alembic-bass"]),
    E("Modern Blues (The Waterboys)", "studio", 2015, 2015, "미국 내슈빌",
      "레이크랜드 스카이라인 44-60을 주로 썼고 'I Can See Elvis'만 1957년 프레시전으로 녹음했습니다. GK Fusion 550 헤드와 410RBH 캐비닛, Demeter 진공관 DI가 언급됩니다.",
      ["lakland-skyline-4460", "gk-fusion-550", "gk-410rbh"], ["fender-precision-bass", "tc-polytune"])
  ],
  sources: [S("David Hood (Wikipedia)", W("David_Hood")), S("David Hood's Gear (Equipboard)", EB("david-hood"))]
},
{
  id: "aston-barrett", name: "Aston \"Family Man\" Barrett", ko: "애스턴 '패밀리 맨' 배럿",
  alias: ["aston barrett", "family man", "패밀리 맨", "배럿", "the wailers", "더 웨일러스", "bob marley and the wailers", "밥 말리 앤 더 웨일러스"],
  role: "베이스 · 밥 말리 앤 더 웨일러스", part: "bass", country: "intl", rank: "RS50Bass #28",
  blurb: "밥 말리 앤 더 웨일러스의 베이시스트이자 편곡자로, 1970년대 레게 베이스 사운드를 만든 인물입니다.",
  eras: [
    E("Bob Marley and the Wailers 앨범 (Catch a Fire ~ Confrontation)", "studio", 1973, 1983, "자메이카 킹스턴 등",
      "선버스트 펜더 재즈 베이스를 Catch a Fire(1973)부터 Confrontation(1983)까지 거의 모든 웨일러스 앨범에서 썼습니다.",
      ["fender-jazz-bass"]),
    E("Bob Marley and the Wailers 투어", "live", 1973, 1980, "세계 투어",
      "위키백과는 그가 Acoustic 370과 앰페그 SVT를 썼다고 적고 있으나 연도별 구분은 없습니다.",
      ["fender-jazz-bass", "acoustic-370"], ["ampeg-svt"]),
    E("The Wailers 공연 (1990년대 이후)", "live", 1990, 2012, "세계 투어",
      "1990년대부터 호너 B-Bass를 라이브에서 썼고, Eden WT-800 헤드와 410XLT 캐비닛, SansAmp를 쓴 기록이 있습니다.",
      ["hohner-b-bass", "eden-wt800", "eden-410"])
  ],
  sources: [S("Aston Barrett (Wikipedia)", W("Aston_Barrett")), S("Aston Barrett's Gear (Equipboard)", EB("aston-barrett"))]
},
{
  id: "tina-weymouth", name: "Tina Weymouth", ko: "티나 웨이머스",
  alias: ["tina weymouth", "웨이머스", "talking heads", "토킹 헤즈", "tom tom club", "톰 톰 클럽"],
  role: "베이스 · 토킹 헤즈, 톰 톰 클럽", part: "bass", country: "intl", rank: "RS50Bass #29",
  blurb: "토킹 헤즈의 베이시스트이자 남편 크리스 프란츠와 톰 톰 클럽을 결성한 연주자입니다.",
  eras: [
    E("Talking Heads: 77", "studio", 1977, 1977, "미국 뉴욕",
      "초기 토킹 헤즈 공연과 이 앨범에서 펜더 뮤직마스터 베이스를 썼습니다.",
      ["fender-musicmaster-bass"]),
    E("Stop Making Sense (Speaking in Tongues Tour)", "live", 1983, 1983, "로스앤젤레스 판테이지스 극장 · 1983년 12월",
      "1983년 투어 사진에 틸 그린 베이예트-시트론 넥스루 베이스가 보이고, Maxon AF-9 오토 필터와 MXR 플랜저를 썼다고 합니다. 이펙터 연결 순서는 확인되지 않습니다.",
      ["veillette-citron-standard", "maxon-af9", "mxr-flanger"]),
    E("Tom Tom Club 공연 (1988)", "live", 1988, 1988, "미국",
      "1988년 인터뷰에서 갈리엔-크루거 400B 앰프와 트레이스 엘리엇 2x15 캐비닛을 쓴다고 말했습니다. 톰 톰 클럽 라이브에서는 펜더 재즈 베이스를 썼습니다.",
      ["fender-jazz-bass", "gk-400b", "trace-elliot-2x15"])
  ],
  sources: [S("Tina Weymouth (Wikipedia)", W("Tina_Weymouth")), S("Tina Weymouth's Gear (Equipboard)", EB("tina-weymouth")), S("Remain in Light (Wikipedia)", W("Remain_in_Light"))]
},
{
  id: "bob-moore", name: "Bob Moore", ko: "밥 무어",
  alias: ["bob moore", "밥 무어", "nashville a-team", "내슈빌 a팀"],
  role: "더블 베이스 · 내슈빌 세션", part: "bass", country: "intl", rank: "RS50Bass #30",
  blurb: "1950~60년대 내슈빌 'A팀' 세션 연주자로, 엘비스 프레슬리·패치 클라인 등의 녹음에서 더블 베이스를 연주했습니다.",
  eras: [
    E("Elvis Presley RCA Studio B 세션", "studio", 1958, 1960, "내슈빌 RCA 스튜디오 B",
      "1958년 엘비스의 첫 세션에 참여한 뒤 여러 세션에서 연주했습니다. 악기 제작자는 확인되지 않습니다.",
      ["double-bass"]),
    E("Crazy (Patsy Cline)", "studio", 1961, 1961, "내슈빌 브래들리 스튜디오(퀀셋 헛) · 1961년 8~9월",
      "오언 브래들리 프로듀스로, 무어가 어쿠스틱 베이스를 맡았고 해럴드 브래들리가 6현 일렉트릭 베이스를 겹쳐 연주했습니다.",
      ["double-bass"])
  ],
  sources: [S("Bob Moore (musician) (Wikipedia)", W("Bob_Moore_(musician)")), S("Crazy (Wikipedia)", W("Crazy_(Willie_Nelson_song)"))]
},
{
  id: "bernard-edwards", name: "Bernard Edwards", ko: "버나드 에드워즈",
  alias: ["bernard edwards", "에드워즈", "chic", "시크", "나일 로저스"],
  role: "베이스 · 시크", part: "bass", country: "intl", rank: "RS50Bass #31",
  blurb: "나일 로저스와 함께 시크를 이끈 베이시스트이자 프로듀서로, 'Good Times' 베이스 라인으로 유명합니다.",
  eras: [
    E("Chic", "studio", 1977, 1977, "미국 뉴욕",
      "시크의 첫 앨범에서는 펜더 프레시전과 재즈 베이스를 썼습니다.",
      ["fender-precision-bass"], ["fender-jazz-bass"]),
    E("C'est Chic (Le Freak)", "studio", 1978, 1978, "미국 뉴욕 · 1978년 8월 발매",
      "뮤직맨 스팅레이를 처음 녹음에 쓴 앨범으로, 녹음할 때는 주로 콘솔에 직접 연결했습니다. 스팅레이의 날카로운 소리를 줄이려 플랫와운드 줄을 썼다고 알려져 있습니다.",
      ["musicman-stingray", "direct-box"]),
    E("Risqué (Good Times)", "studio", 1979, 1979, "미국 뉴욕 (파워 스테이션이라는 2차 자료가 있음)",
      "'Good Times'도 스팅레이로 녹음했다는 데 자료가 일치하지만, 줄이 플랫와운드였는지 오래된 라운드와운드였는지는 증언이 엇갈립니다.",
      ["musicman-stingray", "direct-box"])
  ],
  sources: [S("The Lowlist: Chic's C'est Chic was pure groove genius (Guitar World)", "https://guitarworld.com/features/the-lowlist-chics-cest-chic-was-pure-groove-genius"),
    S("The 10 most iconic StingRay bass players of all time (Mixdown)", "https://mixdownmag.com.au/features/the-ten-most-iconic-stingray-bass-players-of-all-time/"),
    S("Bernard Edwards's Gear (Equipboard)", EB("bernard-edwards")), S("Bernard Edwards (Wikipedia)", W("Bernard_Edwards"))]
},
{
  id: "sting", name: "Sting", ko: "스팅",
  alias: ["sting", "스팅", "the police", "폴리스", "더 폴리스", "gordon sumner", "last exit"],
  role: "베이스·보컬 · 폴리스, 솔로", part: "bass", country: "intl", rank: "RS50Bass #32",
  blurb: "폴리스의 베이시스트이자 보컬로, 1985년부터 솔로 활동을 이어 왔습니다.",
  eras: [
    E("Outlandos d'Amour", "studio", 1978, 1978, "영국",
      "1970년 뉴캐슬에서 약 150파운드에 산 1962년형 재즈 베이스가 라스트 엑시트(1974~1977)와 폴리스(1977~1984)의 주력이었습니다.",
      ["fender-jazz-bass"]),
    E("Reggatta de Blanc", "studio", 1979, 1980, "영국 · 앨범과 이어진 투어",
      "1979년 6월 무렵 구한 아이바니즈 뮤지션 베이스를 프렛리스로 개조해 이 시기 주력으로 썼습니다('Message in a Bottle' 뮤직비디오에도 등장).",
      ["ibanez-musician-fretless"]),
    E("Synchronicity Tour", "live", 1983, 1984, "북미·유럽 등",
      "스펙터 NS-2가 주력이었습니다. 보스 CE-2 코러스를 썼고, 앰페그 SVT 외에 크라운 DC-300A 파워 앰프가 베이스의 중고역을 담당했다고 테크가 증언했습니다. 무그 타우루스 페달 베이스도 폴리스 시절 썼습니다.",
      ["spector-ns2", "boss-ce-2", ["ampeg-svt", "crown-dc300a"]], ["moog-taurus"]),
    E("...Nothing Like the Sun", "studio", 1987, 1987, "영국",
      "1987년 이 앨범부터 다시 1962년형 재즈 베이스로 돌아갔다고 합니다. 현재 주력은 1957년 프레시전입니다.",
      ["fender-jazz-bass"], ["fender-precision-bass"])
  ],
  sources: [S("Sting's Gear (Equipboard)", EB("sting")), S("Sting (Wikipedia)", W("Sting_(musician)"))]
},
{
  id: "richard-davis", name: "Richard Davis", ko: "리처드 데이비스",
  alias: ["richard davis", "리처드 데이비스", "astral weeks", "애스트럴 위크스"],
  role: "더블 베이스 · 재즈·세션", part: "bass", country: "intl", rank: "RS50Bass #34",
  blurb: "에릭 돌피와의 작업과 밴 모리슨의 'Astral Weeks' 세션 리더 역할로 알려진 더블 베이스 연주자입니다.",
  eras: [
    E("Out to Lunch! (Eric Dolphy)", "studio", 1964, 1964, "뉴저지 반 겔더 스튜디오 · 1964년 2월 25일",
      "더블 베이스로 참여했습니다. 악기 제작자는 확인되지 않습니다.",
      ["double-bass"]),
    E("Astral Weeks (Van Morrison)", "studio", 1968, 1968, "뉴욕 센추리 사운드 스튜디오 · 1968년 9~10월",
      "데이비스가 사실상 세션 리더로 업라이트 베이스를 연주하며 연주를 이끌었습니다.",
      ["double-bass"])
  ],
  sources: [S("Richard Davis (Wikipedia)", W("Richard_Davis_(bassist)")), S("Astral Weeks (Wikipedia)", W("Astral_Weeks")), S("Out to Lunch! (Wikipedia)", W("Out_to_Lunch!"))]
},
{
  id: "louis-johnson", name: "Louis Johnson", ko: "루이스 존슨",
  alias: ["louis johnson", "thunder thumbs", "썬더 썸즈", "brothers johnson", "브라더스 존슨"],
  role: "베이스 · 브라더스 존슨, 세션", part: "bass", country: "intl", rank: "RS50Bass #35",
  blurb: "브라더스 존슨의 베이시스트로, 마이클 잭슨의 'Off the Wall'과 'Thriller'에도 참여한 슬랩 연주자입니다.",
  eras: [
    E("Strawberry Letter 23 (Right On Time)", "studio", 1977, 1977, "미국 로스앤젤레스",
      "뮤직비디오에는 깁슨 리퍼가 나오지만, 실제 녹음은 레오 펜더의 초기 뮤직맨 베이스로 했다고 Equipboard가 정리하고 있습니다.",
      ["musicman-stingray"]),
    E("Stomp! (Light Up the Night)", "studio", 1979, 1979, "로스앤젤레스 A&M 스튜디오 · 1979년 말",
      "새 다다리오 라운드와운드 줄을 건 스팅레이를 다이렉트와, 칸막이를 친 펜더 베이스맨 마이킹으로 동시에 녹음했습니다.",
      ["musicman-stingray", ["direct-box", "bassman"]]),
    E("Off the Wall / Thriller (Michael Jackson)", "studio", 1979, 1982, "미국 로스앤젤레스",
      "두 앨범 대부분의 곡에서 연주했고, 'Billie Jean'을 비롯해 스팅레이를 썼다고 알려져 있습니다.",
      ["musicman-stingray"])
  ],
  sources: [S("Louis Johnson on Stomp! (Guitar World)", "https://guitarworld.com/features/louis-johnson-on-stomp"),
    S("The 10 most iconic StingRay bass players of all time (Mixdown)", "https://mixdownmag.com.au/features/the-ten-most-iconic-stingray-bass-players-of-all-time/"),
    S("Louis Johnson (Wikipedia)", W("Louis_Johnson_(bassist)")), S("Louis Johnson's Gear (Equipboard)", EB("louis-johnson"))]
},
{
  id: "john-mcvie", name: "John McVie", ko: "존 맥비",
  alias: ["john mcvie", "맥비", "fleetwood mac", "플리트우드 맥", "bluesbreakers", "블루스브레이커스"],
  role: "베이스 · 플리트우드 맥", part: "bass", country: "intl", rank: "RS50Bass #37",
  blurb: "존 메이올의 블루스브레이커스를 거쳐 플리트우드 맥의 창립 멤버로 활동한 베이시스트입니다.",
  eras: [
    E("Fleetwood Mac 공연 (1969년 무렵)", "live", 1969, 1969, "영국·미국",
      "Acoustic Control의 360 헤드와 361 캐비닛을 쓴 것으로 회사 자료와 베이스 잡지에 언급됩니다. 당시 베이스는 확인되지 않습니다.",
      ["acoustic-360", "acoustic-361"]),
    E("Rumours", "studio", 1976, 1977, "캘리포니아 소살리토 레코드 플랜트 등",
      "녹음 중이던 1976년 알렘빅의 릭 터너에게 주문한 커스텀 시리즈 I을 'The Chain' 등 여러 곡에 썼습니다. 스테인리스 지판의 '연속 프렛' 롱스케일 베이스입니다.",
      ["mcvie-alembic-series-i"]),
    E("The Dance", "live", 1997, 1997, "미국 · 재결성 공연",
      "1997년 투어에서 릭 터너 일렉트로라인 베이스를 썼고, 토비아스 베이스도 영상에 보입니다.",
      ["rick-turner-electroline"], ["tobias-basic"])
  ],
  sources: [S("John McVie's iconic 'Rumours' bass to go under the hammer (Guitar World)", "https://guitarworld.com/news/john-mcvies-iconic-rumours-bass-to-go-under-the-hammer-in-star-studded-fleetwood-mac-auction"),
    S("John McVie's Gear (Equipboard)", EB("john-mcvie")), S("John McVie (Wikipedia)", W("John_McVie"))]
},
{
  id: "kim-gordon", name: "Kim Gordon", ko: "킴 고든",
  alias: ["kim gordon", "킴 고든", "sonic youth", "소닉 유스", "body/head"],
  role: "베이스·보컬 · 소닉 유스", part: "bass", country: "intl", rank: "RS50Bass #39",
  blurb: "소닉 유스의 창립 멤버로 베이스와 보컬, 때로 기타를 맡았습니다.",
  eras: [
    E("Bad Moon Rising / EVOL / Sister 시기 공연", "live", 1983, 1987, "미국·유럽",
      "1983~1987년 오베이션 매그넘 베이스가 주력이었습니다.",
      ["ovation-magnum-bass"]),
    E("Dirty Tour", "live", 1992, 1993, "북미·유럽",
      "1976년형 깁슨 썬더버드 IV를 리켄베커와 오베이션 대신 썼습니다.",
      ["gibson-thunderbird-iv"]),
    E("Sonic Nurse Tour", "live", 2004, 2004, "프랑스 록 앙 센 등 · 2004년",
      "Equipboard는 썬더버드를 Sonic Nurse 투어에서 썼다고 적으면서도 사용 기간을 1988~1993년, 2007~2009년으로 적어 기록이 엇갈립니다. 2004년 록 앙 센 공연에서는 앰페그 SVT-4PRO가 보입니다.",
      ["gibson-thunderbird-iv", "ampeg-svt-4pro"])
  ],
  sources: [S("Kim Gordon's Gear (Equipboard)", EB("kim-gordon"))]
}
];

const G = (name, cat, color, maker, desc) => ({ name, cat, color, maker, desc });
const gear = {
  "double-bass": G("Double bass (maker unspecified)", "bass", "#6b3a1e", "제작자 미상", "현을 손가락이나 활로 연주하는 어쿠스틱 콘트라베이스입니다. 자료에 제작자가 나오지 않는 경우 이 항목으로 표시합니다."),
  "mingus-roth-bass": G("Ernst Heinrich Roth double bass (1927)", "bass", "#7a3a18", "에른스트 하인리히 로트(독일) · 1927년", "찰스 밍거스가 경력 대부분 동안 연주했다고 전해지는 독일제 더블 베이스입니다."),
  "acoustic-image-clarus": G("Acoustic Image Clarus", "amp", "#2a2a2a", "Acoustic Image · 미국", "어쿠스틱 베이스용으로 인기 있는 소형 경량 앰프 헤드입니다."),
  "epifani-ul-110": G("Epifani UL-110", "cab", "#1a1a1a", "Epifani · 미국", "10인치 스피커 하나를 넣은 경량 베이스 캐비닛입니다."),
  "grateful-dead-wall-of-sound": G("Grateful Dead 'Wall of Sound'", "other", "#2a2a2a", "오슬리 스탠리 등 · 1974년", "604개 스피커와 26,400W 출력을 갖춘 그레이트풀 데드의 대형 공연 음향 시스템입니다. 1974년 3~10월 사용됐습니다."),
  "gl-l2000": G("G&L L-2000", "bass", "#8a5a2a", "G&L · 1980년 출시", "레오 펜더가 G&L에서 설계한 험버커 두 개짜리 베이스입니다."),
  "mxr-m87-bass-comp": G("MXR M87 Bass Compressor", "pedal", "#1a1a1a", "MXR", "베이스용 컴프레서 페달입니다."),
  "mxr-m288-bass-octave": G("MXR M288 Bass Octave Deluxe", "pedal", "#2a6a3a", "MXR", "원음 아래로 옥타브 음을 더하는 베이스용 옥타버입니다."),
  "bearfoot-mini-vibe": G("Bearfoot FX Mint Green Mini Vibe", "pedal", "#8ac8a0", "Bearfoot FX · 미국", "유니바이브 계열의 모듈레이션 페달입니다."),
  "bearfoot-model-h": G("Bearfoot FX Model H Overdrive", "pedal", "#3a3a3a", "Bearfoot FX · 미국", "오버드라이브 페달입니다."),
  "mxr-m82-bass-envelope": G("MXR M82 Bass Envelope Filter", "pedal", "#6a2a8a", "MXR", "연주 세기에 따라 필터가 열리는 베이스용 엔벨로프 필터입니다."),
  "mxr-m83-bass-chorus": G("MXR M83 Bass Chorus Deluxe", "pedal", "#2a5a9a", "MXR", "저역을 원음으로 두고 코러스를 거는 베이스용 코러스입니다."),
  "mxr-m181-bass-blowtorch": G("MXR M181 Bass Blowtorch", "pedal", "#c03a1a", "MXR", "베이스용 디스토션 페달입니다."),
  "dunn-jazzision": G("Fender Precision Bass 1966 'Jazzision'", "bass", "#b0201a", "Fender · 1966년", "덕 던의 빨간 1966년 프레시전 베이스로, 1960년대 말 재즈 베이스 넥으로 교체해 '재지전'이라 불렸습니다."),
  "lakland-44-64-dunn": G("Lakland 44-64 Custom (Duck Dunn)", "bass", "#b0201a", "Lakland · 미국", "덕 던의 'Jazzision'을 바탕으로 만든 레이크랜드 시그니처 베이스입니다."),
  "markbass-sa450": G("Markbass SA 450", "amp", "#d8c020", "Markbass · 이탈리아", "진공관 프리앰프를 쓴 마크베이스 베이스 헤드입니다."),
  "markbass-ta503": G("Markbass TA 503", "amp", "#d8c020", "Markbass · 이탈리아", "마크베이스 베이스 헤드입니다."),
  "markbass-std-104hf": G("Markbass Standard 104HF", "cab", "#202020", "Markbass · 이탈리아", "10인치 스피커 4개를 넣은 베이스 캐비닛입니다."),
  "ampeg-amub-1": G("Ampeg AMUB-1 fretless", "bass", "#3a2a1e", "Ampeg · 1960년대 말", "앰페그의 프렛리스 일렉트릭 베이스로, 릭 댄코는 프레시전 픽업을 달아 썼습니다. AUB-1로도 표기됩니다."),
  "framus-star-bass": G("Framus Star Bass", "bass", "#8a4a1e", "Framus(독일) · 1960년대", "쇼트 스케일 할로우 바디 베이스로, 빌 와이먼 모델로 알려졌습니다."),
  "vox-ac100": G("Vox AC100", "amp", "#1a1a1a", "Vox(영국) · 1963년 출시", "비틀스와 스톤스의 대형 공연을 위해 나온 100W 진공관 앰프입니다."),
  "vox-foundation-bass": G("Vox Foundation Bass 1x18", "cab", "#1a1a1a", "Vox(영국) · 1960년대", "18인치 스피커 하나를 넣은 복스의 베이스 캐비닛입니다."),
  "steinberger-xl": G("Steinberger XL bass", "bass", "#1a1a1a", "Steinberger · 1979년 출시", "헤드가 없는 그래파이트 일체형 베이스입니다."),
  "wal-mb4-midi": G("Wal MB4 Custom MIDI Bass", "bass", "#4a2f1f", "Wal(영국)", "MIDI 출력을 갖춘 왈의 커스텀 4현 베이스입니다."),
  "lakland-skyline-4460": G("Lakland Skyline 44-60", "bass", "#c8b88a", "Lakland · 미국", "조 오즈번 모델을 바탕으로 한 재즈 베이스형 4현입니다."),
  "gk-fusion-550": G("Gallien-Krueger Fusion 550", "amp", "#1a1a1a", "Gallien-Krueger · 미국", "진공관 프리앰프와 솔리드 스테이트 파워부를 결합한 베이스 헤드입니다."),
  "gk-410rbh": G("Gallien-Krueger 410RBH", "cab", "#1a1a1a", "Gallien-Krueger · 미국", "10인치 스피커 4개를 넣은 800W 베이스 캐비닛입니다."),
  "tc-polytune": G("TC Electronic PolyTune", "pedal", "#e0e0e0", "TC Electronic(덴마크)", "모든 줄을 한꺼번에 확인할 수 있는 튜너 페달입니다."),
  "acoustic-370": G("Acoustic 370", "amp", "#1a1a1a", "Acoustic Control Corp. · 1970년대", "솔리드 스테이트 베이스 앰프 헤드입니다."),
  "hohner-b-bass": G("Hohner B-Bass IV", "bass", "#1a1a1a", "Hohner(독일)", "헤드리스 디자인의 호너 베이스입니다."),
  "fender-musicmaster-bass": G("Fender Musicmaster Bass", "bass", "#2a4a8a", "Fender · 1970년 출시", "30인치 쇼트 스케일의 보급형 베이스입니다."),
  "veillette-citron-standard": G("Veillette-Citron Standard bass", "bass", "#2a8a8a", "Veillette-Citron · 미국", "뉴욕주 우드스톡의 공방에서 만든 넥스루 베이스입니다."),
  "maxon-af9": G("Maxon AF-9 Auto Filter", "pedal", "#3a3a8a", "Maxon(일본)", "엔벨로프로 필터가 움직이는 오토 와우 페달입니다."),
  "gk-400b": G("Gallien-Krueger 400B", "amp", "#1a1a1a", "Gallien-Krueger · 1980년대", "솔리드 스테이트 베이스 앰프 헤드입니다."),
  "trace-elliot-2x15": G("Trace Elliot 2x15 cabinet", "cab", "#1a1a1a", "Trace Elliot(영국)", "15인치 스피커 두 개를 넣은 베이스 캐비닛입니다."),
  "musicman-stingray": G("Music Man StingRay", "bass", "#c8a878", "Music Man · 1976년 출시", "레오 펜더가 설계한 액티브 회로와 험버커 하나를 단 4현 베이스입니다."),
  "ibanez-musician-fretless": G("Ibanez Musician bass (fretless)", "bass", "#8a5a2a", "Ibanez(일본) · 1970년대 말", "넥스루 구조의 아이바니즈 뮤지션 베이스를 프렛리스로 쓴 것입니다."),
  "spector-ns2": G("Spector NS-2", "bass", "#6a2a1a", "Spector · 미국", "곡선형 바디와 넥스루 구조의 액티브 베이스입니다."),
  "boss-ce-2": G("Boss CE-2 Chorus", "pedal", "#5aa0d8", "보스 · 1979년 출시", "아날로그 코러스 페달입니다."),
  "crown-dc300a": G("Crown DC-300A", "rack", "#2a2a2a", "Crown · 미국", "스튜디오·PA용 솔리드 스테이트 파워 앰프입니다."),
  "moog-taurus": G("Moog Taurus bass pedals", "synth", "#3a2a1e", "Moog · 1975년 출시", "발로 연주하는 13건반 아날로그 베이스 신시사이저입니다."),
  "mcvie-alembic-series-i": G("Alembic Series I (John McVie custom)", "bass", "#8b5a2b", "Alembic · 1976년", "스테인리스 지판의 '연속 프렛' 롱스케일 커스텀 베이스로, 'Rumours' 녹음에 쓰였습니다."),
  "rick-turner-electroline": G("Rick Turner Electroline bass", "bass", "#7a5a3a", "Rick Turner · 미국", "알렘빅 출신 루시어 릭 터너의 베이스입니다."),
  "tobias-basic": G("Tobias Basic 4", "bass", "#7a4a2a", "Tobias · 미국", "넥스루 구조의 액티브 4현 베이스입니다."),
  "ovation-magnum-bass": G("Ovation Magnum bass", "bass", "#1a1a1a", "Ovation · 1970년대", "오베이션이 만든 솔리드 바디 일렉트릭 베이스입니다.")
};

require("fs").writeFileSync("/home/user/rig-archive/data/batch-b1.json", JSON.stringify({ artists, gear }, null, 1));
