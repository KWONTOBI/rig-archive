# 리그 아카이브 확장 리서치 사양 (회로 족보 · 소유 그룹 · 한국 악기 산업사)

"리그 아카이브"는 한국어 장비 아카이브 웹앱이다. 이미 다음 데이터가 있다.
- 뮤지션 784명과 그들이 쓴 장비 (장비 목록: `/tmp/claude-0/s/355711483429/scratchpad/x/gear-list.txt`, 형식 `장비id | 장비 이름 | 회사id`)
- 제조사 187곳의 연표 (회사 목록: `/tmp/claude-0/s/355711483429/scratchpad/x/company-ids.txt`, 형식 `회사id | 이름 | 한국어 | 나라 | 창업연도`)

이번에는 그 위에 새 층을 얹는다. 너는 그중 한 부분을 맡는다.

## 절대 규칙
- **사실을 지어내지 말 것.** 연도·인명·제품명·회로 관계·인수 관계는 웹에서 직접 읽어 확인한 것만 쓴다. 확인 못 하면 빼라. 빈칸이 틀린 내용보다 낫다. 검색 결과 요약만 보고 쓰지 말고, 출처로 적는 페이지는 실제로 열어 읽은 페이지여야 한다.
- 자료마다 연도가 다르면 흔히 쓰는 쪽을 쓰고 t에 "(1965년설도 있음)"처럼 적는다. 대략인 연도는 `"approx":true`.
- "A가 B를 베꼈다/기반으로 했다" 같은 회로 관계는 특히 조심: 설계자 인터뷰, 회사 공식 설명, 신뢰할 만한 기사(Premier Guitar, Vintage Guitar, Guitar World, Sound On Sound, MusicRadar, Reverb 기사, ElectroSmash 회로 분석 등)나 위키백과에서 그 관계를 명시한 문장이 있을 때만 쓴다.
- 2026년 12월 현재까지 반영. 최근 사건은 특히 출처 확인.
- 출처는 항목마다 1~3개, 전체로는 충분히. URL은 https.
- WebSearch가 한도에 걸리면 WebFetch로 위키백과 원문(https://en.wikipedia.org/wiki/...)이나 기사 페이지를 직접 읽어라. 403을 주는 사이트는 버리고 다른 출처를 써라.
- 한국어 문장은 담백하게. 과장·광고 문구 금지. 제품명·인명은 원어.
- `co`/`company` 필드에는 company-ids.txt에 있는 회사 id만 쓴다. 목록에 없는 회사면 null로 두고 이름은 `coName`에 쓴다.
- `match`는 gear-list.txt의 장비 이름에 **부분 문자열로 들어가는** 짧은 용어(대소문자 무시)다. 예: "TS808", "Tube Screamer", "Big Muff", "JTM45". 단, 앱은 용어 끝이 숫자면 바로 뒤에 숫자가, 끝이 글자면 바로 뒤에 글자가 이어지는 경우는 매치로 치지 않는다("AC10"은 "AC100"에 안 붙음). 너무 넓은 용어("Fuzz", "Marshall")는 금지. 아카이브에 없는 제품이면 match를 비워도 된다.
- **작업 중 자주 저장하라.** 한 단위(가지/그룹/장)를 마칠 때마다 출력 파일을 다시 써서, 중간에 끊겨도 결과가 남게 하라. 쓸 때마다 `node -e "JSON.parse(require('fs').readFileSync('경로','utf8'))"`로 검증.
- 출력 파일 말고는 프로젝트 파일을 건드리지 마라. 도우미 파일은 `/tmp/claude-0/s/355711483429/scratchpad/x/work-<너의 파트>/`에만.

## 파트 A · B: 회로 족보 (circuits)
회로가 어떻게 이어지고 갈라졌는지 보여 주는 "족보 가지"들. 한 가지(family)는 뿌리 회로 하나에서 시작해 개량·변형·재발매·복제·영향으로 뻗는다.

출력: 객체 하나 `{"families":[...]}`.

```json
{
  "id": "bassman-to-marshall",
  "title": "Bassman에서 Marshall로",
  "group": "amp | drive | fuzz | mod | echo | synth",
  "blurb": "2~3문장. 이 족보가 왜 중요한지.",
  "nodes": [
    {"id":"fender-5f6a","name":"Fender Bassman 5F6-A","y":1958,"co":"fender","coName":null,
     "by":["Leo Fender"],
     "t":"이 회로의 특징과 다음 세대에 넘겨준 것 1~2문장.",
     "match":["Bassman"],
     "sources":[{"title":"...","url":"https://..."}]}
  ],
  "edges": [
    {"from":"fender-5f6a","to":"marshall-jtm45","rel":"derived","y":1962,
     "t":"Ken Bran과 Dudley Craven이 5F6-A 회로를 바탕으로 영국 부품으로 JTM45를 만듦.",
     "sources":[{"title":"...","url":"https://..."}]}
  ],
  "sources": [{"title":"...","url":"https://..."}]
}
```
- rel: `derived`(같은 회로를 바탕으로 고쳐 만듦), `variant`(같은 회사의 개정판·버전), `reissue`(재발매), `clone`(다른 회사의 복제·"~스타일" 제품, 그렇게 명시된 경우만), `inspired`(영향을 받았다고 설계자나 믿을 만한 출처가 밝힘).
- 노드 5~15개. 노드의 `by`는 설계자 이름(확인된 경우만, 없으면 []).
- edge의 from/to는 같은 family의 node id.
- 가지 하나를 다 쓰면 바로 저장.

**파트 A (앰프·에코·모듈레이션·신스)** — 출력 `/home/user/rig-archive/data/x-circuits-a.json`. 후보(확인되는 것만, 8~10가지):
- Fender Bassman 5F6-A → Marshall JTM45 → 1959 Super Lead(Plexi) → JMP → JCM800 2203 (그리고 Bluesbreaker 1962 등)
- Fender Princeton → Mesa/Boogie Mark I → Mark II/IIC+/III/IV …
- Vox AC30 (Top Boost) 계열과 그 영향(Matchless 등, 확인되면)
- Dumble Overdrive Special과 그 영향을 밝힌 앰프들
- Marshall JCM800 → Soldano SLO / 하이게인 계보 (확인되는 관계만)
- Fender Blackface/Twin Reverb, Deluxe Reverb 계열 (확인되면)
- 테이프/아날로그 에코: Echoplex EP-1 → EP-2 → EP-3 → EP-4, Binson Echorec, Roland RE-201 Space Echo, BOSS DM-2 → DM-2W 등
- 모듈레이션: Shin-ei Uni-Vibe → Univox → Dunlop 재발매; BOSS CE-1 → CE-2 → CE-2W; Electric Mistress, Small Clone 등 확인되는 것
- 신스 필터: Moog 래더 필터와 그 계보 (Minimoog, ARP와의 관계, TB-303 등) — 확인되는 것만

**파트 B (드라이브·퍼즈·디스토션 페달)** — 출력 `/home/user/rig-archive/data/x-circuits-b.json`. 후보(확인되는 것만, 8~10가지):
- Maestro FZ-1 Fuzz-Tone → FZ-1A → … 그리고 영향(Tone Bender 등)
- Sola Sound Tone Bender MkI → MkI.5 → MkII → MkIII, 파생
- Arbiter Fuzz Face → Dallas-Arbiter → Dunlop 재발매·변형
- Dallas Rangemaster 트레블 부스터와 그 복제
- Electro-Harmonix Big Muff π: Triangle → Ram's Head → NYC → Russian(Sovtek) → 재발매
- Ibanez/Maxon Tube Screamer: TS808 → TS9 → TS10 → 재발매·변형, 그리고 BOSS OD-1과의 관계(확인되면), 대표적 TS 계열 모드
- Klon Centaur → KTR, 그리고 "Klone"이라 명시된 제품들
- ProCo RAT → RAT2 → 변형
- MXR Distortion+ / DOD 250 계열
- BOSS DS-1, SD-1(OD-1과의 관계) 등 확인되는 것

## 파트 C: 소유 그룹 (groups)
누가 언제 어느 브랜드를 사고 팔았는지. 출력 `/home/user/rig-archive/data/x-groups.json`, 객체 `{"groups":[...]}`.
기존 데이터의 소유 기록은 `/tmp/claude-0/s/355711483429/scratchpad/x/owners-now.txt`에 있다. 참고만 하고 그대로 믿지 말고 다시 확인하라. 틀린 게 보이면 `"fixes":[{"co":"...","note":"무엇이 틀렸고 근거는 무엇인지"}]`에 적어라.

```json
{
  "id": "cbs",
  "name": "Columbia Broadcasting System (CBS)",
  "ko": "CBS",
  "kind": "conglomerate | instrument-group | investor | distributor",
  "country": "미국",
  "co": null,
  "blurb": "2~3문장. 이 그룹이 악기 업계에 무엇을 했는지(품질 논란 등 평가가 갈리는 부분은 출처가 있는 선에서).",
  "holdings": [
    {"co":"fender","coName":null,"from":1965,"to":1985,"how":"인수","t":"1965년 1월 1,300만 달러에 Fender를 인수. 1985년 경영진·투자자 그룹에 매각.","sources":[{"title":"...","url":"https://..."}]}
  ],
  "sources": [{"title":"...","url":"https://..."}]
}
```
- `co`: 그룹 자체가 company-ids.txt에 있는 회사면 그 id(예: fender, gibson, roland, yamaha, korg). 아니면 null.
- `how`: 인수 | 합병 | 설립 | 지분 인수 | 라이선스 | 유통.
- `to`: 매각·폐업 연도. 계속 보유면 null.
- 대상 후보(확인되는 대로 18~25개): CBS, Chicago Musical Instrument(CMI)/Norlin, Fender Musical Instruments Corporation, Gibson(Gibson Brands), Yamaha, Roland, Korg, Hoshino Gakki, inMusic, Focusrite, Music Tribe(Behringer), Harman International, Peavey, Dunlop Manufacturing, Kaman/KMC Music, Exertis | JAM(JAM Industries), Gear4music, Steinway Musical Instruments / Conn-Selmer, Marshall Group, Avid, Sears(Silvertone 판매), Cortek, Samick, Fujigen 같은 OEM 제작사(생산 관계는 how:"유통" 대신 t에 "OEM 생산"으로) 등.
- 아카이브에 없는 브랜드도 holdings에 넣어도 된다(co:null, coName에 이름). 단 악기·음향과 관련된 것만.
- 그룹 하나를 다 쓰면 바로 저장.

## 파트 D: 한국 악기 산업사 (korea)
한국 회사들이 세계 악기 생산에서 어떤 몫을 했는지 보여 주는 특집. 출력 `/home/user/rig-archive/data/x-korea.json`.
기존 한국 회사 데이터(삼익·영창·콜트·물론·스윙)는 `/tmp/claude-0/s/355711483429/scratchpad/x/korea-now.json`에 있다. 겹치는 내용은 다시 쓰지 말고, 업계 전체의 흐름과 회사 사이의 관계, OEM 관계에 집중하라.

```json
{
  "title": "한국 악기 산업사",
  "intro": "3~4문장.",
  "chapters": [
    {"from":1950,"to":1969,"title":"피아노와 기타 공장의 시작","t":"4~8문장.","co":["samick","young-chang"],"sources":[{"title":"...","url":"https://..."}]}
  ],
  "timeline": [
    {"y":1958,"t":"...","co":"samick","coName":null,"sources":[{"title":"...","url":"https://..."}]}
  ],
  "oem": [
    {"maker":"cort","makerName":null,"brand":"ibanez","brandName":null,"from":1990,"to":null,"approx":true,"t":"무엇을 만들었는지","sources":[{"title":"...","url":"https://..."}]}
  ],
  "companies": [
    {"name":"World Musical Instrument Co. (WMIC)","ko":"월드악기","founded":1976,"ended":null,"city":"...","t":"2~3문장","sources":[...]}
  ],
  "people": [{"name":"...","ko":"...","role":"...","note":"한 문장","sources":[...]}],
  "sources": [...]
}
```
- chapters 4~7개(대략 1950년대 ~ 2020년대).
- timeline 20~40항목, 연도순.
- oem: 한국 공장이 해외 브랜드 제품을 만든 관계. 확인된 것만(예: 어느 시기 어느 브랜드의 어떤 라인). maker/brand는 company-ids.txt의 id, 없으면 null과 이름.
- companies: company-ids.txt에 **없는** 한국 회사(월드악기, 세영악기 등 실제로 확인되는 회사)만.
- 노동 분쟁, 공장 해외 이전, 피아노 산업의 흥망 같은 역사도 출처가 있으면 담담하게 다룬다.
- 영어 자료와 한국어 자료(한국어 위키백과, 신문 기사 등)를 모두 쓴다.
- 장(chapter) 하나를 다 쓸 때마다 저장.

## 마칠 때
- 최종 검증 후, 짧게 보고: 몇 개를 썼는지, 얇은 곳, 확인하지 못해 뺀 것, 출처끼리 엇갈린 곳.
