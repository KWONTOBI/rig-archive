const PG = (title, url) => ({ title: title + " - Premier Guitar", url });
module.exports = [
{
  id: "marcus-king-1970-marshall-plexi",
  artist: "marcus-king", artistName: "Marcus King", artistKo: "마커스 킹",
  nick: null, cat: "amp",
  base: { maker: "Marshall", model: "100W 플렉시 헤드", year: "1970", note: "아버지 마빈 킹이 출시된 해에 사우스캐롤라이나주 그린빌에서 산 앰프다." },
  mods: [
    { type: "circuit", what: "뒷면에 마스터 볼륨을 달았다." }
  ],
  by: null, when: null, approx: false,
  why: null,
  used: "2026년 마커스 킹 밴드 투어에서 4x12와 8x10 캐비닛을 함께 울리는 메인 앰프로 썼다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: Marcus King Band (2026)", "https://www.premierguitar.com/videos/rig-rundown/marcus-king-2026") ]
},
{
  id: "marcus-king-1962-strat-refin",
  artist: "marcus-king", artistName: "Marcus King", artistKo: "마커스 킹",
  nick: null, cat: "guitar",
  base: { maker: "Fender", model: "Stratocaster", year: "1962", note: "내슈빌 Carter Vintage Guitars에서 샀다." },
  mods: [
    { type: "finish", what: "피니시를 새로 칠했다(리피니시)." },
    { type: "wiring", what: "원래 달린 3단 스위치를 5단 스위치로 바꿨다." }
  ],
  by: "애틀랜타 Banker Fine Handcrafted Guitars의 매트 휴스(Matt Hughes)", when: null, approx: false,
  why: null,
  used: "2022년 투어에 가져간 기타 가운데 하나다. 킹은 넥이 '파이처럼 달콤하다'고 표현했다.",
  fate: null, result: null,
  sources: [ PG("Marcus King Rig Rundown Guitar Tour (2022)", "https://www.premierguitar.com/videos/rig-rundown/marcus-king") ]
},
{
  id: "haynes-soldano-slo-100",
  artist: "warren-haynes", artistName: "Warren Haynes", artistKo: "워런 헤인스",
  nick: null, cat: "amp",
  base: { maker: "Soldano", model: "SLO-100", year: null, note: "100W 헤드." },
  mods: [
    { type: "circuit", what: "헤인스가 즐겨 쓰는 낮은 프리앰프 볼륨에서도 중저역이 살아나도록 마이크 솔다노가 직접 회로를 손봤다." }
  ],
  by: "마이크 솔다노(Mike Soldano)", when: null, approx: false,
  why: "프리앰프 볼륨을 낮게 두고 쓰는 헤인스의 설정에서 중저역이 부족했다.",
  used: "2023년 투어에서 75W 셀레스천 4발을 단 마샬 캐비닛과 함께 썼다. 2010년 가버먼트 뮬 투어를 다룬 기사에도 '크게 개조한' SLO-100이 주력 앰프로 나오며, 올맨 브라더스 밴드에서는 이 솔다노만 썼다고 적혀 있다. 두 기사의 앰프가 같은 개체인지는 밝혀져 있지 않다.",
  fate: null, result: null,
  sources: [
    PG("Rig Rundown: Gov't Mule's Warren Haynes (2023)", "https://www.premierguitar.com/videos/rig-rundown/warren-haynes-2023"),
    PG("Top 4 Blues-Rock Rig Rundowns (2014)", "https://www.premierguitar.com/gear/top-4-blues-rock-rig-rundowns")
  ]
},
{
  id: "gary-clark-jr-vibro-king-100w",
  artist: "gary-clark-jr", artistName: "Gary Clark Jr.", artistKo: "게리 클라크 주니어",
  nick: null, cat: "amp",
  base: { maker: "Fender", model: "Vibro-King (헤드 버전)", year: "2012", note: "65W." },
  mods: [
    { type: "power", what: "100W용 트랜스포머를 달았다." },
    { type: "circuit", what: "앰프 뒷면에서 바이어스 지점을 조절할 수 있게 개조했다." }
  ],
  by: null, when: null, approx: false,
  why: null,
  used: "클라크는 오래전부터 Vibro-King을 써 왔고, 2019년 투어에서는 이 헤드를 펜더 10인치 스피커를 단 2x10 밀폐형 캐비닛에 물려 썼다. 페달보드는 모두 이 앰프의 이펙트 루프에 연결한다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown: Gary Clark Jr. & Eric Zapata (2019)", "https://www.premierguitar.com/gear/rig-rundown-gary-clark-jr-eric-zapata-2019") ]
},
{
  id: "billy-strings-1945-martin-d28-payne",
  artist: "billy-strings", artistName: "Billy Strings", artistKo: "빌리 스트링스",
  nick: null, cat: "acoustic",
  base: { maker: "Martin", model: "D-28", year: "1945", note: "윌리 넬슨의 오랜 기타리스트 조디 페인(2013년 사망)이 쓰던 기타다." },
  mods: [
    { type: "other", what: "손에 넣었을 때 브리지가 잘못 옮겨져 있었고, 아래 스트랩 핀 근처에 구멍이 뚫려 있었으며, 바인딩이 갈라지고 넥이 가운데가 솟을 만큼 휘어 있었다. 내슈빌 기술자 데이브 존슨이 이를 고쳤다." },
    { type: "pickup", what: "데이브 존슨이 무대용 픽업과 마이크를 달았다." },
    { type: "neck", what: "Martin 커스텀숍이 넥을 재도장하고, 스트링스에게 익숙한 모디파이드 V 모양으로 다시 깎았다." }
  ],
  by: "데이브 존슨(Dave Johnson), Martin 커스텀숍", when: null, approx: false,
  why: "오래된 기타를 무대에서 쓰고 싶었다. 스트링스는 '1945년 마틴이 매일 밤 수천 명 앞에서 연주된다는 게 기쁘다'고 말했다.",
  used: "2023년 투어 기타 가운데 하나다. 하모니카 연주자 미키 라파엘의 권유로 조디 페인의 유해 일부를 기타 안에 넣었다.",
  fate: null, result: null,
  sources: [ PG("Billy Strings Guitar Rig Rundown 2023", "https://www.premierguitar.com/videos/rig-rundown/billy-strings-2023") ]
},
{
  id: "billy-strings-thompson-frankenstein",
  artist: "billy-strings", artistName: "Billy Strings", artistKo: "빌리 스트링스",
  nick: "Frankenstein (Old Faithful)", cat: "acoustic",
  base: { maker: "Preston Thompson", model: "DBA 드레드넛", year: "2017", note: "브라질리언 로즈우드 옆·뒤판에 스프루스 상판. 오리건주 시스터스에서 만든다." },
  mods: [
    { type: "pickup", what: "사운드홀 아래에 Audio-Technica ATM350 마이크를 테이프로 붙이고, 브리지 새들 밑에 K&K Sound Pure Pickup을 넣었다(2019년 기사)." },
    { type: "wiring", what: "여러 픽업과 스위치를 달고, 몸통 안에 인이어 모니터로 가는 Shure 마이크를 설치했다. 스트링스는 이렇게 여러 장치를 달아서 'Frankenstein'이라는 이름을 붙였다고 말했다." },
    { type: "other", what: "부서졌다가 다시 붙인 적이 있고, 투어 중 생긴 손상 때문에 데이브 존슨에게 수리를 받았다." }
  ],
  by: "빌리 스트링스 쪽, 수리는 데이브 존슨(Dave Johnson)", when: "2017~2023", approx: true,
  why: "무대에서 마이크와 픽업을 섞어 소리를 키우기 위해서다.",
  used: "스트링스의 1번 투어 어쿠스틱이다. 같은 사양으로 한 대를 더 주문해 'The Bride'라고 부른다.",
  fate: null, result: null,
  sources: [
    PG("Billy Strings Guitar Rig Rundown 2023", "https://www.premierguitar.com/videos/rig-rundown/billy-strings-2023"),
    PG("Rig Rundown: Billy Strings (2019)", "https://www.premierguitar.com/rig-rundown-billy-strings")
  ]
},
{
  id: "townshend-clapton-strat-no1",
  artist: "pete-townshend", artistName: "Pete Townshend", artistKo: "피트 타운젠드",
  nick: null, cat: "guitar",
  base: { maker: "Fender", model: "Eric Clapton Signature Stratocaster", year: null, note: "헤드스톡의 모델 표시는 긁어서 지웠다." },
  mods: [
    { type: "assembly", what: "기술자 사이먼 로에 따르면 바디와 넥을 열 번이나 갈아 끼웠다. 더 큰 프렛도 박았다." },
    { type: "bridge", what: "피에조 브리지를 달고 피에조 전용 볼륨을 따로 두었다. 위키백과는 Fishman PowerBridge이며 브리지 뒤의 볼륨으로 조절한다고 적는다." },
    { type: "wiring", what: "스테레오 출력 잭과 피에조·마그네틱 픽업을 섞는 블렌드 컨트롤을 달았다. 픽업은 Fender Noiseless이고 클랩튼 미드 부스트 회로는 그대로 쓴다." },
    { type: "hardware", what: "잠금 튜너를 달고, 피크 끝을 거칠게 다듬으려고 브리지 뒤에 손톱 줄 조각을 붙였다." }
  ],
  by: "기술자 사이먼 로(Simon Law)", when: null, approx: false,
  why: "피에조로 어쿠스틱 기타 소리를 흉내 내기 위해서다(위키백과).",
  used: "2025년 더 후 고별 투어의 1번 기타다. 타운젠드가 좋아하는 설정값이 기타와 노브에 표시돼 있다.",
  fate: null,
  result: null,
  sources: [
    PG("The Who Rig Rundown (2025)", "https://www.premierguitar.com/videos/rig-rundown/the-who-tour"),
    { title: "Pete Townshend - Wikipedia", url: "https://en.wikipedia.org/wiki/Pete_Townshend" }
  ]
},
{
  id: "zappa-shut-up-les-paul-custom",
  artist: "frank-zappa", artistName: "Frank Zappa", artistKo: "프랭크 자파",
  nick: null, cat: "guitar",
  base: { maker: "Gibson", model: "Les Paul Custom", year: null, note: "1981년 앨범 「Shut Up 'n Play Yer Guitar」 표지에 나온 기타다." },
  mods: [
    { type: "pickup", what: "드위즐 자파에 따르면 1986년 무렵 자파가 댄 암스트롱이 만든 세라믹 픽업으로 바꿨다." },
    { type: "wiring", what: "기타 신디사이저 컨트롤러로 쓰려고 두 번째 출력 잭을 달았지만 트래킹이 시원치 않아 실험을 접었다." },
    { type: "circuit", what: "신호를 키우고 게인을 더하는 내장 프리앰프를 넣고, 그 각 부분을 켜는 스위치를 달았다. 로터리 노브로 조절하는 파라메트릭 EQ는 와우 페달의 여러 지점을 흉내 내도록 맞춰져 있다." }
  ],
  by: "프랭크 자파 본인", when: "1986년 무렵(픽업 교체)", approx: true,
  why: null,
  used: "자파 생전의 주력 기타 가운데 하나로, 아들 드위즐 자파가 2024년 「Apostrophe (')」·「Roxy & Elsewhere」 50주년 투어에 가지고 나갔다.",
  fate: "자파 가족이 소장하고 있으며 드위즐 자파가 무대에서 쓴다.",
  result: null,
  sources: [
    PG("Dweezil Zappa's Epic Gear Tour (2025)", "https://www.premierguitar.com/videos/rig-rundown/dweezil-zappa-2025"),
    PG("Discover Frank Zappa's Iconic Guitar Journey (2025)", "https://www.premierguitar.com/videos/rig-rundown/frank-zappas-les-paul")
  ]
},
{
  id: "isbell-magnatone-twilighter-stereo-vibrato",
  artist: "jason-isbell", artistName: "Jason Isbell", artistKo: "제이슨 이즈벨",
  nick: null, cat: "amp",
  base: { maker: "Magnatone", model: "Twilighter Stereo 2x12 콤보", year: null, note: "22W. 두 대를 스테레오로 쓴다." },
  mods: [
    { type: "circuit", what: "한 앰프의 LFO 신호를 빼내 다른 앰프의 비브라토 회로에 위상을 뒤집어 보내도록 개조했다. 익스프레션 페달로 비브라토를 켜면 소리가 두 앰프 사이를 좌우로 오간다." }
  ],
  by: "기술자 마이클 베선코트(Michael Bethancourt)가 매그나톤 쪽 오베이드 칸(Obeid Khan)과 상의해 계획했다", when: null, approx: false,
  why: "매그나톤 고유의 비브라토는 살리면서, 그 효과가 두 앰프 사이를 패닝하게 만들고 싶었다.",
  used: "2024년 투어에서 웻/드라이/웻 구성의 '웻' 쪽을 맡아 리버브와 비브라토를 담당했다.",
  fate: null, result: null,
  sources: [ PG("Jason Isbell & Guitarist Sadler Vaden Rig Rundown (2024)", "https://www.premierguitar.com/videos/rig-rundown/jason-isbell-2024") ]
},
{
  id: "isbell-1964-vibroverb-diaz-mod",
  artist: "jason-isbell", artistName: "Jason Isbell", artistKo: "제이슨 이즈벨",
  nick: null, cat: "amp",
  base: { maker: "Fender", model: "Vibroverb", year: "1964", note: "아내 아맨다 샤이어스가 크리스마스 선물로 줬다. 15인치 JBL 스피커가 들어 있다." },
  mods: [
    { type: "circuit", what: "스티비 레이 본의 기술자 세자르 디아스의 이름을 딴 '디아스 모드'를 했다. 비브라토 채널의 프리앰프 진공관을 뽑아, 다른 채널 진공관이 더 뜨겁게 바이어스되며 게인과 음량, 서스테인이 늘어난다." }
  ],
  by: null, when: null, approx: false,
  why: null,
  used: "2019년과 2024년 투어에서 모두 썼다. 2024년에는 덤블 Overdrive Special 오른쪽에 놓였다.",
  fate: null, result: null,
  sources: [
    PG("Rig Rundown: Jason Isbell and the 400 Unit (2019)", "https://www.premierguitar.com/gear/rig-rundown-jason-isbell-and-the-400-unit-2019"),
    PG("Jason Isbell & Guitarist Sadler Vaden Rig Rundown (2024)", "https://www.premierguitar.com/videos/rig-rundown/jason-isbell-2024")
  ]
},
{
  id: "bonamassa-principal-skinner-59-lp",
  artist: "joe-bonamassa", artistName: "Joe Bonamassa", artistKo: "조 보나마사",
  nick: "Skinner", cat: "guitar",
  base: { maker: "Gibson", model: "Les Paul Standard", year: "1959", note: "스키너 경매(Skinner Auction House)에서 사서 붙은 이름이다. 기사에는 'Principle Skinner'라고도 적혀 있다." },
  mods: [
    { type: "frets", what: "조 글레이저가 리프렛을 했다." },
    { type: "bridge", what: "브리지 밑에 썸스크루를 더 넣었다." },
    { type: "hardware", what: "안정성을 위해 튜너를 Martin Six String Customs의 복제품으로 바꿨다." }
  ],
  by: "조 글레이저(Joe Glaser) 등", when: null, approx: false,
  why: "튜너 교체는 튜닝 안정성 때문이다.",
  used: "2013년 투어에 가져간 보나마사의 1950년대 말 레스폴 세 대 가운데 하나다.",
  fate: null, result: null,
  sources: [ PG("Rig Rundown - Joe Bonamassa (2013)", "https://www.premierguitar.com/gear/rig-rundown-joe-bonamassa-2013") ]
},
{
  id: "robben-ford-1966-riviera-stop-tail",
  artist: "robben-ford", artistName: "Robben Ford", artistKo: "로벤 포드",
  nick: null, cat: "guitar",
  base: { maker: "Epiphone", model: "Riviera", year: "1966", note: null },
  mods: [
    { type: "bridge", what: "원래 달린 Bigsby 트레몰로를 떼고 스톱 테일피스를 달았다." }
  ],
  by: "조 글레이저(Joe Glaser)", when: null, approx: false,
  why: null,
  used: "2014년 무렵 1960년 텔레캐스터와 함께 투어에 가져간 두 대의 빈티지 기타 가운데 하나다.",
  fate: null, result: null,
  sources: [
    PG("Rig Rundown: Robben Ford (2014)", "https://www.premierguitar.com/rig-rundown-robben-ford"),
    { title: "Robben Ford - Wikipedia", url: "https://en.wikipedia.org/wiki/Robben_Ford" }
  ]
}
];
