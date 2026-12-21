# 진행 상황 (2026-12-21 기준)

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
- 팀 ID `M858Q67JFR` 를 앱 설정과 `src-tauri/Entitlements.plist` 에 넣어 둠

## 남은 것 (순서대로)

1. **애플 심사 결과 기다리기** (보통 1~3일, 메일로 옴). 거절되면 그 메시지를 Claude에게 보여 주기
2. `yourrignroll@gmail.com` 메일 주소가 실제로 있는지 확인(없으면 만들기)

## 기억해 둘 것

- **새 버전 낼 때**: `docs/RELEASE.md` (태그는 `1.0.1` 또는 `v1.0.1` 둘 다 됨). 애플 쪽은 빌드 번호를 올려서 다시 만들기

- **아이폰 빌드 번호**: 지금 `"bundleVersion": "2"` 까지 썼음. 아이폰을 다시 올릴 땐 `3`으로 올려야 함.
- **맥 빌드 번호**: 1.0.0 으로 올림. 맥을 다시 올릴 땐 macOS 쪽에 `"bundleVersion": "2"` 를 추가해야 함(Claude에게 부탁).
- `ios init` 을 다시 하면 아이콘이 기본으로 돌아감 → 그 뒤엔 꼭 `npx tauri icon art/app-icon.png`
- 명령어는 늘 맥 터미널에서 `cd ~/rig-archive` 한 뒤에, 한 줄씩 붙여 넣기
- **안드로이드 서명 열쇠**(`ANDROID-SECRETS.txt`, `rig-release.jks`)는 개인 클라우드·USB에 따로 보관. 저장소에 절대 올리지 않기.
