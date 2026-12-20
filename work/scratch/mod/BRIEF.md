# 개조 악기 조사 지침 (rig 아카이브)

뮤지션이 **브랜드에서 출시된 양산 악기·앰프·페달을 사서 직접 또는 기술자를 통해 개조해 쓴 사례**를 조사한다. 결과는 한국어 앱 "rig 아카이브"의 "개조 악기" 페이지에 들어간다.

## 포함 / 제외
- 포함: 양산품(또는 그 브랜드의 정규 생산품)을 바탕으로 한 개조. 픽업 교체, 재도장·칠 벗기기, 넥 깎기·교체, 프렛 제거, 브리지·트레몰로 교체, 배선·스위치 추가, 앰프 회로 개조(마스터 볼륨 추가, 게인단 추가, 출력관 교체 등), 페달 회로 개조, 오르간·건반 개조, 드럼·심벌 개조, 여러 양산품 부품을 모은 조립 악기(예: 여러 스트랫 부품을 합친 기타)도 포함.
- 제외: 처음부터 주문 제작한 커스텀 악기, 단순 줄·스트랩 교체, 시그니처 모델 그 자체(단, "개조한 원래 악기가 나중에 시그니처 모델의 바탕이 됐다"는 사실은 result 칸에 적는다).

## 사실 확인 원칙 (가장 중요)
- 웹에서 직접 읽은 자료로 확인된 내용만 적는다. 기억이나 추측으로 채우지 않는다.
- 각 항목은 최소 1개, 가능하면 2개의 출처 URL을 단다. 우선순위: 위키백과(영·일·한), 주요 음악 매체(Guitar World, Premier Guitar, Guitar Player, Bass Player, MusicRadar, Sound On Sound, Rolling Stone, Mixdown, Reverb News 기사 등), 경매사(Christie's, Bonhams, Julien's 등) 출품 설명, 박물관, 본인 인터뷰. 제조사 공식 글은 써도 되지만 그것뿐이면 note에 "제조사 설명에 따르면"이라고 적는다.
- Equipboard 같은 사용자 투고 사이트만으로 확인되는 항목은 넣지 않는다.
- 자료끼리 엇갈리면 엇갈린다고 적는다. 확인 못 한 칸은 null.
- 연도는 자료에 있을 때만. 대략이면 approx: true.

## 출력 형식
`/tmp/claude-0/s/355711483429/scratchpad/mod/out-<조각이름>.json` 에 JSON 배열로 저장한다(node의 JSON.stringify로 쓰고 JSON.parse로 확인). 작업 중간에도 자주 저장한다.

```json
{
  "id": "clapton-blackie",                 // 영문 소문자-하이픈, 고유
  "artist": "eric-clapton",                // roster.txt 의 id. 명단에 없으면 null
  "artistName": "Eric Clapton",            // 원어 이름
  "artistKo": "에릭 클랩튼",                // 한국어 표기 (roster에 있으면 그 표기를 그대로)
  "nick": "Blackie",                       // 악기 별명. 없으면 null
  "cat": "guitar",                         // guitar | bass | acoustic | amp | keys | synth | drum | cymbal | pedal | other
  "base": {"maker": "Fender", "model": "Stratocaster", "year": "1956–57", "note": "세 대의 부품을 합침"},  // 원래 제품. year는 문자열, 모르면 null
  "mods": [                                // 바꾼 점 목록. 가능한 한 구체적으로
    {"type": "assembly", "what": "1970년 내슈빌 Sho-Bud 기타 가게에서 산 1950년대 스트랫 여섯 대 가운데 세 대의 바디·넥·픽업을 골라 한 대로 조립했다."}
  ],
  "by": "에릭 클랩튼 본인",               // 개조한 사람(본인/기술자 이름/회사). 모르면 null
  "when": "1970",                          // 개조 시기(문자열). 모르면 null
  "approx": false,
  "why": "...",                            // 개조 이유. 자료에 있을 때만, 없으면 null
  "used": "1970~1985년 무대·녹음의 주력 기타. ...",   // 어디에 썼는지: 앨범·투어·곡
  "fate": "2004년 크리스티 경매에서 959,500달러에 팔렸다.",  // 이후 행방·경매·박물관. 모르면 null
  "result": "2006년 Fender Custom Shop이 'Blackie' 복각 모델을 275대 한정으로 냈다.",  // 시그니처·복각 등 영향. 없으면 null
  "sources": [{"title": "Blackie (guitar) - Wikipedia", "url": "https://en.wikipedia.org/wiki/Blackie_(guitar)"}]
}
```

mods[].type 값: pickup(픽업), finish(도장·칠 벗기기·그림), neck(넥 교체·깎기), frets(프렛 교체·제거·스캘럽), bridge(브리지·트레몰로·테일피스), wiring(배선·스위치·킬스위치·내장 회로), body(바디 가공·라우팅), assembly(부품 조립), circuit(앰프·페달·건반 회로), power(출력·전원·진공관), speaker(스피커·캐비닛), hardware(그 밖의 하드웨어), other.

## 문체
- 설명은 한국어 해라체 평서문('~했다', '~이다'). 장비·모델 이름은 원어(로마자) 그대로.
- 한국어 표기 통일: 마샬, 신디사이저, 리켄배커, 아이바니즈, 앰페그, 비틀스, 드레드넛, 헨드릭스, 무그, 러드윅, 질젼, 사도스키, 시모어 던컨, 이퀴프보드, 일렉트릭 기타, 펜더, 깁슨.
- what·used·fate는 각각 1~3문장. 사실을 꾸미지 말고, 형용사 남발하지 않는다.

## 기존 데이터와의 관계
- `/home/user/rig-archive/data/rigs.json` 의 gear 설명에 이미 개조 언급이 있을 수 있다(grep으로 찾아볼 수 있다). 거기 적힌 내용과 자료가 다르면 note를 달아 알려 달라(최종 보고에 목록으로).
- 뮤지션 명단: `/tmp/claude-0/s/355711483429/scratchpad/mod/roster.txt` (id|원어|한국어|파트|국가). 명단에 있는 뮤지션을 우선하되, 명단 밖이라도 유명하고 출처가 확실한 사례는 넣는다(artist: null).

## 다른 도우미와 겹치지 않게
각자 맡은 범위만 조사한다. 범위 경계에 걸린 사례(예: 베이시스트의 앰프)는 맡은 범위 정의를 따른다.
