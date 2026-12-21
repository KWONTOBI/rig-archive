# 진행 상황 (2026-12-21 기준)

다음에 이어서 할 때 이 파일을 Claude에게 보여 주거나 "PROGRESS.md 보고 이어서 해 줘"라고 하면 됩니다.

## 끝난 것

- 앱 이름 **Rig n' Roll**, 번들 ID `com.rignroll.app`, 문의 메일 `yourrignroll@gmail.com`
- GitHub 저장소 공개, 지원·개인정보 페이지: https://kwontobi.github.io/rig-archive/
- **안드로이드·윈도우 자동 빌드 성공** (GitHub Actions, 서명 열쇠 3개 등록 완료)
- **아이폰 앱 업로드 완료**: 1.0.0 **(2)** 전송함
  - 처음 올린 1.0.0 (1.0.0)은 기본 아이콘이 들어간 잘못된 빌드 → **심사 때 고르지 말 것**
- 스토어 스크린샷·설명글 준비 완료: `store/` 폴더
- 팀 ID `M858Q67JFR` 를 앱 설정과 `src-tauri/Entitlements.plist` 에 넣어 둠

## 남은 것 (순서대로)

1. **맥 앱** — `docs/APPLE.md` 4단계
   - Xcode에서 Mac Installer Distribution 인증서 만들기 (Apple Distribution이 없으면 그것도)
   - Mac App Store Connect 프로비저닝 프로파일 받아 `src-tauri/appstore/mac.provisionprofile` 로 넣기
   - 맥 앱 만들기 → `RignRoll.pkg` → Transporter로 전송
2. **App Store Connect 심사 제출** — `docs/APPLE.md` 5단계
   - iOS 앱: 빌드 **(2)** 선택, 스크린샷(아이폰 6.9형·아이패드 13형), 설명글(`store/STORE-TEXT.md`)
   - macOS 앱: 맥 빌드 선택, 맥 스크린샷
   - 둘 다 "심사에 추가" → "심사에 제출"
3. **GitHub 배포** — `docs/RELEASE.md`
   - Actions의 최근 성공 빌드에서 APK·설치파일 받아 실제 기기에 깔아 보기
   - Releases → 태그 `v1.0.0` → Publish release
4. `yourrignroll@gmail.com` 메일 주소가 실제로 있는지 확인(없으면 만들기)

## 기억해 둘 것

- **아이폰 빌드 번호**: 지금 `"bundleVersion": "2"` 까지 썼음. 아이폰을 다시 올릴 땐 `3`으로 올려야 함.
- **맥 빌드 번호**: 아직 안 올림(첫 업로드는 1.0.0). 다시 올릴 땐 macOS 쪽 `bundleVersion` 을 추가해야 함.
- `ios init` 을 다시 하면 아이콘이 기본으로 돌아감 → 그 뒤엔 꼭 `npx tauri icon art/app-icon.png`
- 명령어는 늘 맥 터미널에서 `cd ~/rig-archive` 한 뒤에, 한 줄씩 붙여 넣기
- **안드로이드 서명 열쇠**(`ANDROID-SECRETS.txt`, `rig-release.jks`)는 개인 클라우드·USB에 따로 보관. 저장소에 절대 올리지 않기.
