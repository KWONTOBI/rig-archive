# 제조사 계보 리서치 사양

한국어 장비 아카이브 앱 "리그 아카이브"에 **악기·장비 제조사의 역사**를 넣는다. 화면에서는 회사의 뿌리(창업)부터 현재 또는 폐업까지 연표가 내려오고, 연표의 제품마다 그 장비를 쓴 뮤지션이 가지처럼 달린다. 엔지니어(창업자·설계자)와 아티스트가 장비를 통해 이어지는 구조다.

## 절대 규칙
- **사실을 지어내지 말 것.** 연도·인명·제품명·인수 관계는 웹에서 확인한 것만 쓴다. 확인 못 하면 빼라. 빈칸이 틀린 내용보다 낫다.
- 자료마다 연도가 다르면 흔히 쓰는 쪽을 쓰고 t에 "(1965년설도 있음)"처럼 적는다. 대략인 연도는 `"approx":true`.
- 2026년 현재 상태까지 반영(폐업·인수·브랜드 매각 등). 최근 사건은 특히 출처를 확인.
- 출처: 회사 공식 연혁, 위키백과(영·일·한), Vintage Guitar, Premier Guitar, Guitar World, Sound On Sound, MusicRadar, Reverb 뉴스/기사, NAMM Oral History, Equipboard는 보조로만. 회사당 출처 2~5개.
- WebSearch와 WebFetch를 쓰라. 웹 검색이 한도에 걸리면 WebFetch로 위키백과 원문(https://en.wikipedia.org/wiki/...)을 직접 읽어도 된다.
- 한국어 문장은 담백하게. 과장·광고 문구 금지("전설적인", "혁명적인" 같은 말 자제). 제품명·인명은 원어, 처음 나오는 인명은 한국어 표기 병기 가능.

## 출력 형식
지정된 경로에 JSON 배열을 쓴다(입력 회사 순서대로). 쓰고 나서 `node -e "JSON.parse(require('fs').readFileSync('경로','utf8'))"`로 검증하라.

```json
{
  "id": "입력 id 그대로",
  "name": "공식 영문 회사명",
  "ko": "한국어 표기",
  "country": "미국|영국|일본|독일|한국 ... (한국어)",
  "city": "창업 도시 (한국어, 예: 캘리포니아주 풀러턴)",
  "founded": 1946,
  "ended": null,
  "status": "active | defunct | revived",
  "founders": ["Leo Fender"],
  "blurb": "2~3문장. 이 회사가 무엇으로 알려졌고 업계에 무엇을 남겼는지.",
  "owners": [{"from":1965,"to":1985,"name":"CBS"}],
  "people": [{"name":"Leo Fender","ko":"레오 펜더","role":"창업자·설계자","note":"한 문장"}],
  "timeline": [
    {"y":1946,"t":"레오 펜더가 Fender Electric Instrument Company 설립.","kind":"corp"},
    {"y":1950,"t":"Esquire와 Broadcaster 출시. 이듬해 상표 분쟁으로 Telecaster로 이름을 바꿈.","kind":"product","match":["Telecaster","Broadcaster","Esquire"],"by":"Leo Fender"}
  ],
  "links": [{"to":"music-man","rel":"people","y":1975,"note":"레오 펜더가 Music Man 제품 설계를 맡음"}],
  "firsts": ["최초로 양산된 솔리드바디 일렉트릭 기타 중 하나 (1950)"],
  "sources": [{"title":"...","url":"https://..."}]
}
```

### 필드 설명
- `founded`: 회사(또는 브랜드의 직접 전신) 설립 연도. 더 오래된 뿌리(예: 수리점, 모회사)는 timeline 첫 줄에 적는다.
- `ended`: 생산 중단·파산 연도. 지금도 운영 중이면 null. 브랜드만 다른 회사가 이어받았으면 `status:"revived"`, `ended`는 원 회사가 끝난 해.
- `owners`: 인수·매각으로 소유주가 바뀐 기간. 없으면 빈 배열.
- `people`: 창업자와 핵심 설계자 1~6명. 해당 회사 제품을 실제 설계한 엔지니어를 우선(예: Ken Bran, Dick Denney, Seth Lover, Ted McCarty, Susumu Tamura). role은 "창업자", "수석 엔지니어", "설계자" 등.
- `timeline`: 연도순. 중요 회사(입력 archiveArtists가 20 이상이거나 역사적으로 중요한 회사)는 15~35개, 나머지는 6~15개.
  - `kind`: "corp"(설립·인수·이전·파산·소유주 변경 등), "product"(제품 출시), "first"(업계 최초로 널리 인정되는 것).
  - `t`: 한국어 1~2문장. 무엇이 왜 중요했는지 짧게.
  - `match`: product/first 항목에만. 그 제품 계열이 아카이브 장비 이름에 나올 때 잡히도록, **입력의 archiveGear 이름에 실제로 들어 있는 부분 문자열**(대소문자 무시)을 1~4개. 너무 일반적인 단어("Bass", "Amp", "Reverb")만 단독으로 쓰지 말 것. 예: ["Stratocaster","Strat"], ["Les Paul"], ["JCM800"], ["Tube Screamer","TS808","TS9"]. 아카이브에 없는 제품이면 그래도 제품명을 넣어도 된다(나중에 추가될 수 있음).
  - **archiveGear에 있는 주요 제품 계열은 가능한 한 timeline에 출시 연도와 함께 넣어라.** 이게 아티스트와 연결되는 고리다.
  - `by`: 그 제품을 설계한 사람이 확실하면 이름(원어). people에도 있어야 한다.
- `links`: 다른 회사와의 관계. `to`는 아래 "회사 id 목록"의 id만 쓴다(목록에 없으면 생략하고 timeline 문장에만 언급). `rel`:
  - "parent": to가 이 회사를 소유·인수함 (예: epiphone → gibson)
  - "child": 이 회사가 to를 만들거나 소유·인수함 (예: roland → boss)
  - "people": 이 회사 사람이 나가서 to를 세우거나 to로 옮김 (예: ace-tone → roland, fender → music-man)
  - "influence": 이 회사 제품이 to의 제품에 직접 영향/복제됨 (예: fender → marshall, Bassman 회로가 JTM45의 바탕)
  - "oem": 이 회사가 to의 제품을 생산함 (예: maxon → ibanez, fujigen → fender 일본 생산)
- `firsts`: 업계 최초로 널리 인정되는 것만, 한국어 짧은 문구. 논쟁이 있으면 "~중 하나"로.

## 회사 id 목록 (links.to에 쓸 수 있는 id)
fender squier music-man gl rhodes bigsby danelectro silvertone kay harmony gibson epiphone maestro rickenbacker gretsch valco dobro mosrite guild martin ovation ibanez tama maxon esp fernandes guyatone teisco shin-ei univox aria tokai greco fujigen free-the-tone vemuram yamaha roland boss korg ace-tone kawai casio akai marshall vox orange hiwatt laney wem selmer sola-sound dallas-arbiter burns trace-elliot blackstar pete-cornish roger-mayer mesa peavey ampeg acoustic-control sunn gallien-krueger hartke magnatone standel soldano bogner dumble matchless randall rivera evh friedman two-rock victoria ray-butts engl hughes-kettner diezel markbass eden aguilar alembic warwick spector sadowsky fodera lakland hofner travis-bean steinberger hohner farfisa binson meazzi emt mxr dunlop electro-harmonix morley dod digitech eventide lexicon tc-electronic rocktron scholz echoplex dearmond musitronics alesis line6 fractal kemper neural-dsp strymon earthquaker fulltone zvex keeley xotic klon analogman way-huge wampler jhs tech21 chase-bliss voodoo-lab mad-professor moog buchla arp ems sequential oberheim emu fairlight ppg mellotron behringer novation native-instruments kurzweil young-chang ensoniq clavia linn simmons hammond leslie wurlitzer ampex neumann shure akg electro-voice ludwig slingerland leedy rogers pearl sonor dw mapex premier zildjian sabian paiste meinl remo prs jackson kramer bc-rich schecter dean hamer washburn cort samick moollon swing suhr carvin

## 마치면
마지막 메시지에: 쓴 파일 경로, 회사별 timeline 개수, 확인 못 해서 뺀 것이나 출처끼리 엇갈린 점을 짧게 보고.
