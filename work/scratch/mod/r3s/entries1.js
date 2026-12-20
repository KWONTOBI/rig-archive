const PG = (title, url) => ({ title: title + " - Premier Guitar", url });
module.exports = [
{
  id: "tweedy-pawnshop-jaguar",
  artist: "jeff-tweedy", artistName: "Jeff Tweedy", artistKo: "제프 트위디",
  nick: null, cat: "guitar",
  base: { maker: "Fender", model: "Jaguar", year: "1964", note: "트위디 본인은 1964년형으로 짐작한다. 값이 쌀 때 전당포에서 샀다." },
  mods: [
    { type: "wiring", what: "배선을 바꿔 브리지 쪽 Seymour Duncan Antiquity 험버커 하나로만 소리가 나게 했다." }
  ],
  by: null, when: null, approx: false,
  why: null,
  used: "윌코 프런트맨 트위디가 아주 오래 써 온 기타로, 2025년 솔로 앨범 「Twilight Override」 투어에도 가져갔다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: Jeff Tweedy (2025)", "https://www.premierguitar.com/videos/rig-rundown/jeff-tweedy") ]
},
{
  id: "morello-arm-the-homeless",
  artist: "tom-morello", artistName: "Tom Morello", artistKo: "톰 모렐로",
  nick: "Arm the Homeless", cat: "guitar",
  base: { maker: "(주문 제작 바디) + Kramer 넥 + Ibanez 브리지", model: "슈퍼스트랫형", year: "1986", note: "처음에는 스트랫형 커스텀 기타로 주문했으나, 원래 부품 중 지금까지 남은 것은 바디뿐이다." },
  mods: [
    { type: "assembly", what: "결과물이 마음에 들지 않아 픽업·넥·전자부품·트레몰로를 이것저것 바꿔 끼웠다. 기간은 Premier Guitar가 2년 남짓, 위키백과가 여러 해라고 적는다. 위키백과는 랜디 로즈와 누노 베텐코트의 톤을 내려 했다고 적는다." },
    { type: "neck", what: "넥은 악기점 Nadine's의 떨이 통에서 건진 그래파이트 Kramer 넥(복제품)으로 바꿨다." },
    { type: "pickup", what: "EMG 픽업을 달았다." },
    { type: "bridge", what: "Ibanez Edge 트레몰로·브리지를 달았다." },
    { type: "finish", what: "먼저 웃는 하마 그림을 붙였고, 위스키 어 고고 공연을 앞두고 'Arm the Homeless'라는 글귀를 그려 넣었다." }
  ],
  by: "톰 모렐로 본인", when: "1986~1988년 무렵", approx: true,
  why: "주문해 받은 기타의 소리가 마음에 들지 않았다. 모렐로는 결국 원하는 소리를 쫓는 일을 그만두고 이 기타가 내는 소리로 곡을 만들기로 하면서 부품 구성을 고정했다.",
  used: "레이지 어게인스트 더 머신과 오디오슬레이브 시절 대표 기타로, 표준 튜닝 곡에 쓴다. 2018년 「The Atlas Underground」 솔로 투어에도 썼다.",
  fate: "2019년 기준으로 같은 부품 구성을 30년 가까이 유지하고 있다.",
  result: null,
  sources: [
    PG("Tom Morello Rig Rundown (2019)", "https://www.premierguitar.com/videos/rig-rundown/tom-morello"),
    { title: "Tom Morello - Wikipedia", url: "https://en.wikipedia.org/wiki/Tom_Morello" }
  ]
},
{
  id: "jack-white-mancini-jazzmaster-pitchfork",
  artist: "jack-white", artistName: "Jack White", artistKo: "잭 화이트",
  nick: null, cat: "guitar",
  base: { maker: "Fender", model: "Jazzmaster", year: null, note: "스파클 블루 마감." },
  mods: [
    { type: "pickup", what: "펜더 픽업 설계자 팀 쇼(Tim Shaw)가 만든 Firebird 픽업을 달았다." },
    { type: "wiring", what: "Electro-Harmonix Pitchfork 피치 시프터 페달의 회로를 바디 안에 넣고, 이를 조작할 컨트롤도 함께 달았다." }
  ],
  by: "기타 기술자 댄 만치니(Dan Mancini)", when: null, approx: false,
  why: null,
  used: "2024년 「No Name」 투어 장비 가운데 하나로 쓰였다. .011–.049 줄을 건다.",
  fate: null, result: null,
  sources: [ PG("Jack White Rig Rundown: Tone Wizard's 2024 Tour Gear", "https://www.premierguitar.com/videos/rig-rundown/jack-white") ]
},
{
  id: "fripp-fernandes-goldtop",
  artist: "robert-fripp", artistName: "Robert Fripp", artistKo: "로버트 프립",
  nick: null, cat: "guitar",
  base: { maker: "Fernandes", model: "레스폴형 골드톱", year: null, note: null },
  mods: [
    { type: "pickup", what: "브리지에 Seymour Duncan 험버커, 넥 자리에 Fernandes Sustainer를 달았다." },
    { type: "wiring", what: "볼륨 노브 하나와, 기타 신호와 13핀(기타 신디사이저) 출력 사이를 바꾸는 푸시·푸시 톤 노브를 달았다. 작은 검은 노브로 신디사이저 볼륨을 조절한다." },
    { type: "wiring", what: "토글 스위치 여러 개로 Roland GR-1의 팻(fat) 스위치, Sustainer의 하모닉 모드, 프로그램 체인지 넘기기 등을 조작한다." }
  ],
  by: null, when: null, approx: false,
  why: "프립이 고안한 뉴 스탠더드 튜닝(C–G–D–A–E–G)과 기타 신디사이저·루핑 위주의 앰프 없는 시스템에 맞추기 위한 구성이다.",
  used: "2019년 킹 크림슨 투어에서 주력으로 썼다. 앰프 없이 Fractal Audio Axe-Fx II XL로 소리를 만든다.",
  fate: null,
  result: "위키백과에 따르면 그 뒤 나온 Crimson Guitars 로버트 프립 시그니처도 Fernandes Sustainer와 MIDI 픽업을 단 레스폴형 기타다.",
  sources: [
    PG("Rig Rundown: King Crimson's Robert Fripp (2019)", "https://www.premierguitar.com/gear/rig-rundown-king-crimsons-robert-fripp"),
    { title: "Robert Fripp - Wikipedia", url: "https://en.wikipedia.org/wiki/Robert_Fripp" }
  ]
},
{
  id: "howe-1955-telecaster",
  artist: "steve-howe", artistName: "Steve Howe", artistKo: "스티브 하우",
  nick: null, cat: "guitar",
  base: { maker: "Fender", model: "Telecaster", year: "1955", note: null },
  mods: [
    { type: "pickup", what: "넥 자리에 험버커를 추가했다. 위키백과는 깁슨 험버커라고 적는다." },
    { type: "wiring", what: "바디 윗부분에 3단 스위치를 따로 달았다." },
    { type: "bridge", what: "줄마다 따로 조절되는 개별 새들로 바꿨다." }
  ],
  by: null, when: null, approx: false,
  why: null,
  used: "위키백과에 따르면 「Relayer」(1974)에서 주력으로 썼고 「Going for the One」에도 썼다. 2013년 예스 투어에서는 「Awaken」 연주에 썼다.",
  fate: null, result: null,
  sources: [
    PG("Rig Rundown - Yes' Steve Howe and Chris Squire (2013)", "https://www.premierguitar.com/gear/rig-rundown-yes-steve-howe-and-chris-squire"),
    { title: "Steve Howe - Wikipedia", url: "https://en.wikipedia.org/wiki/Steve_Howe" }
  ]
},
{
  id: "squire-1965-marshall-jmp-tormato",
  artist: "chris-squire", artistName: "Chris Squire", artistKo: "크리스 스콰이어",
  nick: null, cat: "amp",
  base: { maker: "Marshall", model: "JMP 100W 헤드 (위키백과: JMP Super Bass)", year: "1965", note: "수십 년 동안 쓴 두 대 가운데 주력 헤드." },
  mods: [
    { type: "circuit", what: "1978년 「Tormato」 투어 때 별도의 파워 앰프를 물릴 수 있게 손봤다." },
    { type: "speaker", what: "파워 앰프가 6x12 커스텀 캐비닛 두 대를 울리게 했고, 캐비닛 안 스피커는 하나하나 다른 방향을 향하도록 비스듬히 달았다." }
  ],
  by: null, when: "1978", approx: false,
  why: null,
  used: "스콰이어의 메인 베이스 앰프로 수십 년 동안 썼다. 2013년에는 Ampeg SVT-2PRO 두 대와 신호를 섞어 썼다.",
  fate: "2013년 기준으로 한 번도 고장 나지 않아 예비 헤드를 거의 쓰지 않았다.",
  result: null,
  sources: [
    PG("Rig Rundown - Yes' Steve Howe and Chris Squire (2013)", "https://www.premierguitar.com/gear/rig-rundown-yes-steve-howe-and-chris-squire"),
    { title: "Chris Squire - Wikipedia", url: "https://en.wikipedia.org/wiki/Chris_Squire" }
  ]
},
{
  id: "auerbach-custom-kraft-semi-hollow",
  artist: "dan-auerbach", artistName: "Dan Auerbach", artistKo: "댄 아우어바흐",
  nick: null, cat: "guitar",
  base: { maker: "Custom Kraft", model: "세미할로바디", year: "1960년대", note: "에메랄드 그린. 기술자 댄 존슨이 이베이에서 찾았다." },
  mods: [
    { type: "neck", what: "넥이 심하게 뒤로 휘어 넥을 다시 세팅(리셋)하고, 나중 수리를 위해 양방향 트러스로드를 새로 넣었다." },
    { type: "frets", what: "프렛을 새로 박고 너트를 바꿨다." },
    { type: "bridge", what: "음정을 맞추고 브리지 픽업에서 조금 떨어뜨릴 수 있게 리켄배커식 브리지를 달았다." },
    { type: "hardware", what: "트레몰로 암은 구부러진 낡은 모자걸이로 만들어 달았다." }
  ],
  by: "아우어바흐의 기타 기술자 댄 존슨(Dan Johnson)", when: "2014", approx: true,
  why: "넥이 심하게 휘어 그대로는 연주할 수 없었다.",
  used: "2014년 무렵 새 메인 기타로, 「El Camino」와 「Turn Blue」 곡 일부를 무대에서 연주했다. 원래 달린 Valco 싱글코일은 그대로 두었다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: The Black Keys' Dan Auerbach (2014)", "https://www.premierguitar.com/gear/rig-rundown-the-black-keys-dan-auerbach-2014") ]
},
{
  id: "auerbach-peavey-razer-t-model",
  artist: "dan-auerbach", artistName: "Dan Auerbach", artistKo: "댄 아우어바흐",
  nick: null, cat: "guitar",
  base: { maker: "Peavey", model: "Razer", year: null, note: "미시시피 블루스 연주자 T-Model Ford가 아끼던 기타와 같은 모델을 일부러 찾아 샀다." },
  mods: [
    { type: "pickup", what: "원래 픽업을 Harmony 기타에서 떼어 낸 DeArmond 골드포일 픽업으로 바꾸고 전자부품도 손봤다." },
    { type: "bridge", what: "테일피스는 Kay 기타의 것으로 바꿨고, 브리지와 트레몰로 암은 황동으로 깎아 만들어 달았다." },
    { type: "finish", what: "포드의 기타에 붙어 있던 'T Model The Taledragger' 스티커를 똑같이 붙였다." }
  ],
  by: "기술자 댄 존슨(Dan Johnson)", when: null, approx: false,
  why: "T-Model Ford(제임스 루이스 카터 포드)에 대한 헌정이다.",
  used: "2019년 블랙 키스 「Let's Rock」 투어에 가져갔다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: The Black Keys (2019)", "https://www.premierguitar.com/gear/rig-rundown-the-black-keys-2019") ]
},
{
  id: "urban-robert-cray-strat-cabronita-neck",
  artist: "keith-urban", artistName: "Keith Urban", artistKo: "키스 어번",
  nick: null, cat: "guitar",
  base: { maker: "Fender", model: "Robert Cray Signature Stratocaster (하드테일)", year: null, note: null },
  mods: [
    { type: "neck", what: "어번의 Fender Cabronita 텔레캐스터에서 떼어 낸 넥을 달았다." },
    { type: "finish", what: "거울 픽가드로 바꿨다." },
    { type: "wiring", what: "에릭 클랩튼 시그니처 스트랫의 미드 부스트 회로를 넣었다." },
    { type: "pickup", what: "DiMarzio 픽업 두 개를 달았고 브리지 쪽은 Area 67이다." }
  ],
  by: "내슈빌 기타 기술자 조 글레이저(Joe Glaser)", when: null, approx: false,
  why: null,
  used: "2014년 무렵 어번의 투어 기타 가운데 하나였다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: Keith Urban (2014)", "https://www.premierguitar.com/gear/rig-rundown-keith-urban") ]
},
{
  id: "urban-cabronita-telecaster",
  artist: "keith-urban", artistName: "Keith Urban", artistKo: "키스 어번",
  nick: null, cat: "guitar",
  base: { maker: "Fender", model: "Cabronita Telecaster", year: null, note: null },
  mods: [
    { type: "neck", what: "원래 넥은 어번의 스트랫(로버트 크레이 모델 개조품)에 넘겨주고, 더 두툼한 교체 넥을 달았다." },
    { type: "pickup", what: "원래 픽업을 Lindy Fralin P-90 두 개로 바꿨다. 볼륨 노브를 눌러 켜는 펜더 Greasebucket 톤 회로는 그대로 두었다." }
  ],
  by: null, when: null, approx: false,
  why: null,
  used: "2014년 무렵 어번의 투어 기타 가운데 하나였다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: Keith Urban (2014)", "https://www.premierguitar.com/gear/rig-rundown-keith-urban") ]
},
{
  id: "carlton-1969-es-335",
  artist: "larry-carlton", artistName: "Larry Carlton", artistKo: "래리 칼튼",
  nick: "#1", cat: "guitar",
  base: { maker: "Gibson", model: "ES-335", year: "1969", note: "1969년에 새것으로 샀다." },
  mods: [
    { type: "hardware", what: "Schaller 튜너와 그래파이트 너트로 바꿨다." },
    { type: "bridge", what: "KTS 티타늄 브리지로 바꿨다." },
    { type: "frets", what: "여러 차례 리프렛을 했다." }
  ],
  by: null, when: null, approx: false,
  why: null,
  used: "칼튼에게 'Mr. 335'라는 별명을 안긴 1번 기타로, 스틸리 댄 시절 세션을 비롯해 그의 대표 녹음에 쓰였다.",
  fate: "2014년 기준으로 칼튼이 내슈빌 스튜디오에서 계속 쓰고 있다.",
  result: null,
  sources: [
    PG("Rig Rundown: Larry Carlton (2014)", "https://www.premierguitar.com/gear/rig-rundown-larry-carlton"),
    { title: "Larry Carlton - Wikipedia", url: "https://en.wikipedia.org/wiki/Larry_Carlton" }
  ]
},
{
  id: "carlton-1968-es-335-pafs",
  artist: "larry-carlton", artistName: "Larry Carlton", artistKo: "래리 칼튼",
  nick: null, cat: "guitar",
  base: { maker: "Gibson", model: "ES-335", year: "1968", note: "한 팬이 칼튼에게 선물했다." },
  mods: [
    { type: "pickup", what: "원래 픽업을 짝을 맞춘 1961년산 깁슨 PAF 한 쌍으로 바꿨다." }
  ],
  by: null, when: null, approx: false,
  why: null,
  used: "칼튼의 두 번째 ES-335다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: Larry Carlton (2014)", "https://www.premierguitar.com/gear/rig-rundown-larry-carlton") ]
},
{
  id: "zinner-80s-japanese-strat",
  artist: "nick-zinner", artistName: "Nick Zinner", artistKo: "닉 지너",
  nick: null, cat: "guitar",
  base: { maker: null, model: "1980년대 일본제 스트랫", year: "1980년대", note: "14살 때 만화책과 맞바꿔 얻은 첫 기타. 원래 속주용으로 설계된 기타다." },
  mods: [
    { type: "hardware", what: "잠금 너트의 나사를 빼 버렸고, 트레몰로 암도 뗐다. 트레몰로는 손바닥으로 눌러 쓴다." },
    { type: "pickup", what: "어린 시절 넥 픽업을 바꿨는데, 새 픽업의 모델은 알려져 있지 않다." }
  ],
  by: "닉 지너 본인", when: null, approx: false,
  why: null,
  used: "예 예 예스 공연의 60~70%를 이 기타로 연주한다(2013년 기준). 연주 인생 내내 붙인 스티커와 흠집이 남아 있다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: The Yeah Yeah Yeahs' Nick Zinner (2013)", "https://www.premierguitar.com/gear/rig-rundown-the-yeah-yeah-yeahs-nick-zinner") ]
}
];
