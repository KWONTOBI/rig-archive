# 안드로이드 · 윈도우 설치 파일 배포 (GitHub 릴리스)

구글 플레이 없이, GitHub의 **릴리스(Releases)** 페이지에 설치 파일을 올려 나눠 줍니다.
파일은 GitHub가 클라우드에서 자동으로 만듭니다(`.github/workflows/release.yml`).

## 처음 한 번: 안드로이드 서명 열쇠 넣기

안드로이드 앱은 "누가 만들었는지" 도장(서명)이 찍혀야 설치됩니다. 열쇠는 Claude가 만들어 두었습니다.

1. 저장소 → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**
2. 받은 `ANDROID-SECRETS.txt`에 적힌 세 가지를 하나씩 넣습니다.
   - Name `ANDROID_KEY_ALIAS` → 그 아래 줄 값
   - Name `ANDROID_KEY_PASSWORD` → 그 아래 줄 값
   - Name `ANDROID_KEY_BASE64` → 그 아래 아주 긴 한 줄 전체
3. `ANDROID-SECRETS.txt`와 `rig-release.jks`는 **개인 클라우드나 USB에 따로 보관**하세요.
   잃어버리면 다음 버전을 기존 앱 위에 덮어 설치할 수 없습니다(지우고 다시 설치해야 함).
   이 두 파일은 절대 저장소에 올리지 마세요.

## 새 버전 내기

1. `src-tauri/tauri.conf.json`의 `"version"`을 올립니다(예: `1.0.0` → `1.0.1`).
2. GitHub 저장소 → **Releases** → **Draft a new release** → **Choose a tag**에 `v1.0.1`(또는 `1.0.1`) 입력 → Create new tag → **Publish release**.
3. 10~30분 뒤 그 릴리스 아래에 파일이 붙습니다.
   - `RignRoll-1.0.1-android.apk` : 안드로이드
   - `Rig n Roll_1.0.1_x64-setup.exe` : 윈도우

진행 상황은 저장소의 **Actions** 탭에서 볼 수 있습니다. 빨간 X가 뜨면 Claude에게 그 화면 주소를 알려 주세요.

## 사용자에게 안내할 말

- **안드로이드**: APK를 받아 열면 "출처를 알 수 없는 앱 설치 허용"을 한 번 묻습니다. 허용하면 설치됩니다.
- **윈도우**: 처음 실행할 때 "Windows의 PC 보호" 파란 창이 뜰 수 있습니다. **추가 정보 → 실행**을 누르면 됩니다.
  (코드 서명 인증서가 없어서 생기는 안내이며, 무료 오픈소스라면 SignPath Foundation 같은 무료 서명 지원을 신청할 수 있습니다.)
