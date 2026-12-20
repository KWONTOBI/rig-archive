# Batch file format (write valid JSON, UTF-8, no comments)

{
  "artists": [
    {
      "id": "kebab-case-ascii-unique (e.g. eric-clapton, shin-joong-hyun)",
      "name": "Original-script name (English for western artists; for Korean artists romanized or band-style name, e.g. 'Shin Joong-hyun')",
      "ko": "한국어 표기 (e.g. 에릭 클랩튼, 신중현)",
      "alias": ["lowercase search aliases: band names in English and Korean, nicknames"],
      "role": "파트 · 소속 (Korean, e.g. '기타 · 크림, 솔로')",
      "part": "guitar | bass | keys | drums",
      "country": "intl | kr",
      "blurb": "한 문장 한국어 소개 (사실만, 과장·슬로건 금지)",
      "eras": [
        {
          "title": "실제 앨범명/투어명/공연명 (원어)",
          "kind": "studio | live",
          "from": 1970, "to": 1971,
          "where": "장소·스튜디오·날짜 (한국어, 아는 만큼)",
          "note": "1~2문장 한국어. 불확실하면 '증언이 엇갈림' 등으로 밝힘",
          "chain": ["gear-id", "gear-id", ["gear-id-a", "gear-id-b"]],
          "other": ["gear-id"]
        }
      ],
      "sources": [{"title": "출처 제목", "url": "https://..."}]
    }
  ],
  "gear": {
    "gear-id": {
      "name": "Model name in original language (e.g. 'Fender Stratocaster', 'Hammond B-3')",
      "cat": "guitar | acoustic | bass | pedal | round | rack | amp | cab | rotary | mic | keys | synth | drum | console | other",
      "color": "#hex — the real object's dominant colour",
      "maker": "제조사 · 연식 (Korean text ok)",
      "desc": "1~2문장 한국어, 사실만"
    }
  }
}

Rules
- chain = signal order from instrument to output. A nested array = signals split to several units at the same time (e.g. two amps). For keys: instrument → effects (e.g. Leslie 122 rotary, Echoplex) → amp. For drums: put kit (cat drum), snare, cymbals (cat other) in chain in a natural order; no arrows meaning needed.
- Gear ids: kebab-case "maker-model", e.g. fender-stratocaster, gibson-les-paul-standard, marshall-1959-super-lead, vox-ac30, fender-twin-reverb, boss-ds-1, ibanez-ts808, hammond-b3, leslie-122, fender-rhodes-mark-i, minimoog-model-d, ampeg-svt, fender-precision-bass, fender-jazz-bass, ludwig-vistalite, zildjian-a-cymbals.
  Use a one-off id only for a single famous instrument with its own name (e.g. clapton-blackie, may-red-special).
  Reuse these exact ids where they apply (already defined, you may omit them from your gear map):
  fuzzface (Dallas Arbiter Fuzz Face), voxwah (Vox V846 wah), univibe, marshall (Marshall Super Lead 100W 1959), m412 (Marshall 4x12),
  hiwatt (Hiwatt DR103), bigmuff (EHX Big Muff), ts808 (Ibanez TS808), echoplex (Maestro Echoplex EP-3), ds1 (Boss DS-1), ds2 (Boss DS-2),
  smallclone (EHX Small Clone), twin (Fender Twin Reverb), bassman (Fender Bassman), crybaby (Vox/Cry Baby wah), jazzb is Jaco's own bass (do not reuse).
- 2–4 eras per artist, mixing studio and live where documented, each with real album/tour names and years.
- Never invent. If a detail is uncertain, leave the item out or say so in note. If you can find almost nothing reliable on an artist, drop them and say so in your report (or replace with a better-documented artist of the same group and say so).
- 2–5 sources per artist, real URLs you actually saw (interviews, Premier Guitar Rig Rundown, Equipboard, Guitar World, Bass Player, Keyboard Magazine, Modern Drummer, Korean press like 뮬 매거진/기사, Wikipedia ok as one of them).

Additions (round 3)
- country may also be "jp" (Japanese artists). For jp: "name" = romanized name as commonly used (e.g. "Tak Matsumoto"), "ko" = 한국어 표기 (e.g. 마쓰모토 다카히로), "alias" must include the Japanese script name(s) and band names in Japanese, English and Korean (e.g. "松本孝弘","b'z","비즈").
- Optional "rank": short Korean label of the ranking that put them on the list, e.g. "롤링스톤 기타리스트 250 · 12위" or "영기타 일본 기타리스트 순위 · 3위". Copy it exactly from the roster entry you were given.
- Japanese Wikipedia (ja.wikipedia.org) pages often have a 使用機材 / 機材 section; fetch them directly with WebFetch (URL-encode the title). English Wikipedia and Equipboard (equipboard.com/pros/<slug>) and Premier Guitar Rig Rundowns also fetch directly. Prefer fetching known URLs over WebSearch: WebSearch has a small shared budget.
