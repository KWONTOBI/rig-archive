# Rig n' Roll

유명 뮤지션이 녹음과 공연에서 쓴 장비를 시기별로, 시그널 순서대로 정리한 장비 도감 앱.
책처럼 옆으로 넘겨 봅니다. 완전 무료, 광고·결제·개인정보 수집 없음.

- 뮤지션 784명, 제조사 187곳, 개조 악기 기록 341건
- 장비 사진: 위키미디어 커먼즈 자유 라이선스(사진마다 출처 표시)
- 글꼴: Black Han Sans, IBM Plex Sans KR (SIL Open Font License 1.1)

## 폴더

| 폴더 | 내용 |
|---|---|
| `web/` | 앱 화면 전부(`index.html`, `data/`, `img/`, `fonts/`). 이 폴더가 그대로 앱 안에 들어갑니다 |
| `src-tauri/` | 앱 포장(Tauri 2) 설정: 아이콘, 권한, 애플 설정 |
| `art/` | 앱 아이콘 원본 |
| `docs/` | 지원·개인정보 처리방침 페이지(GitHub Pages), 배포 안내서 |
| `work/` | 자료 조사·정리 작업 기록(앱에는 들어가지 않음) |
| `.github/workflows/` | 안드로이드 APK·윈도우 설치 파일 자동 빌드 |

## 배포

- 아이폰 · 맥 앱스토어: [docs/APPLE.md](docs/APPLE.md)
- 안드로이드 · 윈도우(GitHub 릴리스): [docs/RELEASE.md](docs/RELEASE.md)

## 내용 업데이트

내용은 앱 안에 들어 있습니다(인터넷 없이 동작). `web/data/*.json`을 고친 뒤 버전을 올려
새로 빌드·제출하면 됩니다.

## 내 컴퓨터에서 실행해 보기

```bash
npm ci
```

```bash
npx tauri dev
```

## 고지

제품명과 상표는 각 권리자의 것입니다. 이 앱은 어떤 제조사, 뮤지션, 거래 사이트와도 관계가 없습니다.
