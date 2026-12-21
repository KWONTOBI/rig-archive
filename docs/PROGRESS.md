# 진행 상황 (2026-12-21 오후 기준)

다음에 이어서 할 때 이 파일을 Claude에게 보여 주거나 "PROGRESS.md 보고 이어서 해 줘"라고 하면 됩니다.

## 끝난 것

- 앱 이름 **Rig n' Roll**, 번들 ID `com.rignroll.app`, 문의 메일 `yourrignroll@gmail.com`
- GitHub 저장소 공개, 지원·개인정보 페이지: https://kwontobi.github.io/rig-archive/
- **안드로이드·윈도우 자동 빌드 성공** (GitHub Actions, 서명 열쇠 3개 등록 완료)
- **아이폰 앱 업로드 완료**: 1.0.0 **(2)** 전송함
  - 처음 올린 1.0.0 (1.0.0)은 기본 아이콘이 들어간 잘못된 빌드 → **심사 때 고르지 말 것**
- **맥 앱 업로드 완료**: 1.0.0 (1.0.0) 전송함 (2026-12-21 11:18). 처음 시도는 인증서가 달라 거절(90284) → 프로파일의 인증서로 다시 서명해서 해결
- **아이폰·맥 앱 심사 제출 완료** (2026-12-21 11:49 / 11:55, 둘 다 "심사 대기 중"). 중국 본토는 판매 국가에서 뺌
- **GitHub 배포 완료**: https://github.com/KWONTOBI/rig-archive/releases/tag/1.0.0 (안드로이드 APK, 윈도우 설치파일)
- 스토어 스크린샷·설명글 준비 완료: `store/` 폴더
- **아이폰 심사 결과(12-21)**: "2.1 Information Needed" — 실제 기기 화면 녹화와 7가지 질문 답을 요청함. 답장 글은 `store/APP-REVIEW-REPLY.md`
- TestFlight로 아이폰에 설치해 봄 → 책처럼 쪽을 나누니 내용이 중간에 잘려 보여서 **위아래 스크롤 방식으로 바꿈** (12-21)
  - 긴 목록은 처음 8개만 보이고 "나머지 ○개 더 보기" 단추로 펼침
  - 책장 넘기기는 '앱 정보 → 읽는 방식'에서 고를 수 있게 남겨 둠
  - 아이폰·아이패드 스크린샷 새로 찍음(`store/screenshots/iphone-6.3`, `iphone-6.9`, `ipad-13`). 맥 스크린샷은 그대로
- 팀 ID `M858Q67JFR` 를 앱 설정과 `src-tauri/Entitlements.plist` 에 넣어 둠

## 남은 것 (순서대로)

1. **아이폰 새 빌드 (3) 만들어 올리기**: 맥 터미널에서 `git pull` → `npx tauri ios build --export-method app-store-connect` → Transporter로 전달
2. TestFlight에서 (3)을 아이폰에 설치해 스크롤 확인 → 그 빌드로 **화면 녹화**(홈 화면에서 앱 여는 장면부터)
3. App Store Connect 아이폰 1.0.0 화면에서: 빌드를 (3)으로 바꾸기, 스크린샷 새 것으로 바꾸기(6.3형·6.9형·iPad 13형), 설명의 "책처럼 넘기기" 문단을 `store/STORE-TEXT.md` 새 글로 바꾸기, 앱 심사 정보에 녹화 영상 첨부·메모에 답장 글 붙이기 → "앱 심사에 회신" → 다시 제출
4. 맥 앱 심사 결과 기다리기 (맥은 아직 책장 방식 빌드. 다음 버전 1.0.1 때 스크롤 방식으로 올리면 됨)
5. `yourrignroll@gmail.com` 메일 주소가 실제로 있는지 확인(없으면 만들기)

## 기억해 둘 것

- **새 버전 낼 때**: `docs/RELEASE.md` (태그는 `1.0.1` 또는 `v1.0.1` 둘 다 됨). 애플 쪽은 빌드 번호를 올려서 다시 만들기

- **아이폰 빌드 번호**: 설정을 `"bundleVersion": "3"` 으로 올려 둠(아직 안 올림). 그다음엔 `4`.
- **맥 빌드 번호**: 1.0.0 으로 올림. 맥을 다시 올릴 땐 macOS 쪽에 `"bundleVersion": "2"` 를 추가해야 함(Claude에게 부탁).
- `ios init` 을 다시 하면 아이콘이 기본으로 돌아감 → 그 뒤엔 꼭 `npx tauri icon art/app-icon.png`
- 명령어는 늘 맥 터미널에서 `cd ~/rig-archive` 한 뒤에, 한 줄씩 붙여 넣기
- **안드로이드 서명 열쇠**(`ANDROID-SECRETS.txt`, `rig-release.jks`)는 개인 클라우드·USB에 따로 보관. 저장소에 절대 올리지 않기.
