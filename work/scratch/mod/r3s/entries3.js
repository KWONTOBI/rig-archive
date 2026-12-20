const PG = (title, url) => ({ title: title + " - Premier Guitar", url });
module.exports = [
{
  id: "mascis-phantom-tele-jazzmaster",
  artist: "j-mascis", artistName: "J Mascis", artistKo: "제이 마시스",
  nick: null, cat: "guitar",
  base: { maker: "Fender 넥 + Vox Phantom 복제 바디", model: "Phantom-Tele-Jazzmaster 조립 기타", year: null, note: "마시스는 1960년대 Vox Phantom 모양을 가장 좋아했지만 진품은 무대에서 잘 맞지 않았다고 한다." },
  mods: [
    { type: "assembly", what: "현대에 만든 Vox Phantom 복제 바디에 Fender Deluxe Series 텔레캐스터 메이플 넥(점보 프렛)을 붙였다." },
    { type: "bridge", what: "Mastery의 재즈마스터식 브리지를 달았고, 브리지가 픽가드 안에 꼭 맞도록 둘레를 잘라 냈다." },
    { type: "pickup", what: "Fender 에릭 존슨 시그니처 싱글코일과 Seymour Duncan Stra-Bro 90 조합 등 여러 픽업을 시험한 끝에 Fender Noiseless 싱글코일 세 개로 정했다. 작업자 기억으로는 브리지 픽업 커버 밑에 Seymour Duncan 커스텀숍 픽업도 숨어 있다." }
  ],
  by: "매사추세츠주 이스트햄튼 Healy Guitars의 트레버 힐리(Trevor Healy)", when: "2021년 무렵", approx: true,
  why: "Phantom 모양의 기타를 무대에서 쓰고 싶었다.",
  used: "오픈 G 튜닝으로 맞춰 「Sweep It Into Space」(2021) 수록곡 「I Ain't」에 쓴다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: Dinosaur Jr.'s J Mascis (2022)", "https://www.premierguitar.com/videos/rig-rundown/dinosaur-jr-2022") ]
},
{
  id: "jim-james-hendrix-sg-custom",
  artist: "jim-james", artistName: "Jim James", artistKo: "짐 제임스",
  nick: null, cat: "guitar",
  base: { maker: "Gibson", model: "Jimi Hendrix 1967 SG Custom (Murphy Lab 에이징)", year: null, note: "원래 험버커 세 개가 달린 모델이다." },
  mods: [
    { type: "pickup", what: "연주할 때 피크가 자꾸 가운데 픽업에 걸려 가운데 험버커를 뺐다." },
    { type: "bridge", what: "무거운 브리지와 Maestro Vibrola를 떼고 단순한 스톱바 테일피스를 달았다." }
  ],
  by: null, when: null, approx: false,
  why: "가운데 픽업이 피킹에 방해가 됐다.",
  used: "2025년 마이 모닝 재킷 「Is」 투어 장비 가운데 하나다.",
  fate: null, result: null,
  sources: [ PG("My Morning Jacket Gear Guide (2025)", "https://www.premierguitar.com/videos/rig-rundown/my-morning-jacket") ]
},
{
  id: "collen-felix-strat",
  artist: "phil-collen", artistName: "Phil Collen", artistKo: "필 콜렌",
  nick: "Felix", cat: "guitar",
  base: { maker: null, model: "1970년대 말 일본제 스트랫", year: "1970년대 말", note: "어머니가 선물한 기타다." },
  mods: [
    { type: "bridge", what: "여러 해 동안 트레몰로를 여러 번 바꿨고, 최근 잭슨의 마이크 코첸(Mike Kotzen)이 Floyd Rose 트레몰로를 달았다." },
    { type: "pickup", what: "같은 때 DiMarzio Tone Zone S 픽업 세트로 바꿨다." }
  ],
  by: "잭슨의 마이크 코첸(Floyd Rose·픽업 교체)", when: "2014년 이전", approx: true,
  why: null,
  used: "데프 레퍼드 「Hysteria」(1987) 앨범 거의 전체에 쓰였다. 2014년 투어에도 가져갔다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: Def Leppard (2014)", "https://www.premierguitar.com/rig-rundown-def-leppard") ]
},
{
  id: "campbell-78-lp-custom-bolin-body",
  artist: "vivian-campbell", artistName: "Vivian Campbell", artistKo: "비비안 캠벨",
  nick: null, cat: "guitar",
  base: { maker: "Gibson", model: "Les Paul Custom", year: "1978", note: "실버 스파클 피니시. 내슈빌 전당포에서 400달러에 샀다." },
  mods: [
    { type: "assembly", what: "독일에서 수하물 카트에 치여 바디가 부서지자 넥만 살려 Bolin Guitars가 만든 지미 페이지 스타일 바디에 붙였다." }
  ],
  by: "Bolin Guitars", when: null, approx: false,
  why: "운송 중 사고로 원래 바디가 부서졌다.",
  used: "2014년 데프 레퍼드 투어에 가져갔다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: Def Leppard (2014)", "https://www.premierguitar.com/rig-rundown-def-leppard") ]
},
{
  id: "brent-mason-1967-telecaster",
  artist: null, artistName: "Brent Mason", artistKo: "브렌트 메이슨",
  nick: null, cat: "guitar",
  base: { maker: "Fender", model: "Telecaster", year: "1967", note: "자동차 도료로 한 재도장은 메이슨이 손에 넣기 전에 이미 돼 있었다." },
  mods: [
    { type: "pickup", what: "넥에 Seymour Duncan 험버커, 브리지에 Duncan 싱글코일을 달고, 가운데에 Duncan 싱글코일을 하나 더 넣었다('브렌트 메이슨 픽업 모드')." },
    { type: "wiring", what: "넥·브리지 픽업은 일반 3단 스위치와 마스터 볼륨·톤으로 다루고, 가운데 픽업은 따로 단 볼륨 노브로 원하는 만큼 섞는다." },
    { type: "bridge", what: "Glaser B-bender를 달았다. 암에는 나사도 유격도 없고, 목표 음높이를 맞추는 썸스크루가 있다." },
    { type: "hardware", what: "잠금 튜너로 바꿨다." }
  ],
  by: "내슈빌 기타 기술자 조 글레이저(Joe Glaser)", when: null, approx: false,
  why: null,
  used: "Premier Guitar는 '어느 기타보다 많은 컨트리 히트곡에 쓰였을 것'이라고 적는다. 메이슨은 내슈빌의 대표 세션 기타리스트다.",
  fate: null,
  result: "2020년 Fender가 브렌트 메이슨 시그니처 텔레캐스터를 정규 생산 모델로 냈다. Premier Guitar는 이 모델이 원래 기타와 기본 구성이 거의 같다고 적는다.",
  sources: [
    PG("Rig Rundown: Brent Mason (2021)", "https://www.premierguitar.com/videos/rig-rundown/brent-mason-2021"),
    { title: "Brent Mason - Wikipedia", url: "https://en.wikipedia.org/wiki/Brent_Mason" }
  ]
},
{
  id: "dann-huff-1964-strat-tyler",
  artist: null, artistName: "Dann Huff", artistKo: "댄 허프",
  nick: null, cat: "guitar",
  base: { maker: "Fender", model: "Stratocaster", year: "1964", note: null },
  mods: [
    { type: "wiring", what: "아래 톤 노브를 픽업 조합을 바꾸는 푸시풀 스위치 겸용으로 만들고, 가운데 톤 노브 자리에 푸시풀로 켜고 끄는 미드 부스트 회로를 넣었다." },
    { type: "wiring", what: "픽업마다 하나씩 스위치 세 개를 달았다. 허프는 '내리면 크게, 올리면 작게'라고 설명했다." }
  ],
  by: "기타 제작자 제임스 타일러(James Tyler)", when: null, approx: false,
  why: null,
  used: "20년 동안 거의 치지 않다가 2025년 솔로 앨범 녹음을 앞두고 다시 꺼냈다. 허프는 테일러 스위프트, 마이클 잭슨 등과 녹음한 세션 기타리스트이자 프로듀서다.",
  fate: null,
  result: "제임스 타일러는 이 기타를 그대로 본뜬 스트랫을 허프에게 따로 만들어 줬다.",
  sources: [ PG("Dann Huff Rig Rundown (2025)", "https://www.premierguitar.com/videos/rig-rundown/dann-huff") ]
},
{
  id: "lanois-1953-les-paul-goldtop",
  artist: null, artistName: "Daniel Lanois", artistKo: "대니얼 라노이",
  nick: null, cat: "guitar",
  base: { maker: "Gibson", model: "Les Paul (골드톱)", year: "1953", note: null },
  mods: [
    { type: "pickup", what: "브리지에 옛 Gibson Firebird에서 떼어 낸 미니 험버커를 달았다." },
    { type: "bridge", what: "Bigsby 테일피스와 Tune-o-matic 브리지를 달았다." },
    { type: "hardware", what: "노브를 Gretsch 노브로 바꿨다." }
  ],
  by: null, when: null, approx: false,
  why: null,
  used: "2014년 무렵 라노이가 투어에 가져간 기타 두 대 가운데 하나다(다른 하나는 1970년대 초 Sho-Bud 페달 스틸).",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: Daniel Lanois (2014)", "https://www.premierguitar.com/gear/rig-rundown-daniel-lanois") ]
},
{
  id: "sturgill-simpson-1956-esquire",
  artist: null, artistName: "Sturgill Simpson", artistKo: "스터질 심프슨",
  nick: null, cat: "guitar",
  base: { maker: "Fender", model: "Esquire", year: "1956", note: "재도장된 개체." },
  mods: [
    { type: "frets", what: "스테인리스 스틸 프렛을 박았다." },
    { type: "pickup", what: "원래 브리지 픽업을 8k옴 조금 못 미치게 다시 감았고, 넥 자리에 Analog Man Jim Weider Big-T 픽업을 더했다." },
    { type: "wiring", what: "직접 만든 4단 스위칭을 넣었다." }
  ],
  by: null, when: null, approx: false,
  why: null,
  used: "심프슨의 오랜 1번 기타로, 2024년 투어에서 Magnatone Panoramic Stereo 두 대와 함께 썼다.",
  fate: null, result: null,
  sources: [ PG("Sturgill Simpson Guitar Setup Breakdown 2024", "https://www.premierguitar.com/videos/rig-rundown/sturgill-simpson") ]
}
];
