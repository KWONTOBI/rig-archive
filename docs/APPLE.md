# 아이폰 앱스토어 · 맥 앱스토어 올리는 순서

아이폰과 맥 앱은 **Mac 컴퓨터와 Xcode**(애플의 무료 개발 프로그램)가 있어야 만들 수 있습니다.
아래 순서를 한 번만 따라 하면 되고, 다음 업데이트부터는 3단계와 5단계만 반복합니다.

> 앱 이름은 **Rig n' Roll**, 번들 ID(identifier)는 **`com.rignroll.app`** 입니다.
> 번들 ID는 애플에 한 번 등록하면 **영영 바꿀 수 없으니** 아래 모든 곳에 똑같이 적습니다.

---

## 1단계. Mac 준비 (처음 한 번)

1. App Store에서 **Xcode**를 설치하고 한 번 실행해 추가 구성요소 설치를 마칩니다.
2. Xcode → Settings → Accounts에서 애플 개발자 계정으로 로그인합니다.
3. **터미널**(응용 프로그램 → 유틸리티)을 열고 아래를 차례로 붙여 넣습니다.

```bash
xcode-select --install
```

```bash
sudo xcode-select --switch /Applications/Xcode.app
```

(맥 로그인 비밀번호를 물으면 입력하고 Enter. 입력하는 글자는 화면에 안 보이는 게 정상입니다.)
아래를 넣었을 때 `/Applications/Xcode.app/...iPhoneOS...sdk` 같은 경로가 나오면 준비된 것입니다.
`cannot be located` 가 나오면 Xcode → Settings → **Components**에서 **iOS** 옆 **Get**을 눌러 받습니다.

```bash
xcrun --sdk iphoneos --show-sdk-path
```

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

(중간에 `1) Proceed with standard installation` 을 묻으면 그냥 **Enter**를 누릅니다. 끝나면 아래 한 줄을 붙여 넣거나 터미널을 껐다 켭니다.)

```bash
source "$HOME/.cargo/env"
```

```bash
rustup target add aarch64-apple-ios x86_64-apple-darwin aarch64-apple-darwin
```

잘 깔렸는지 확인합니다. `cargo 1.xx.x` 처럼 숫자가 나오면 됩니다. `command not found` 가 나오면 위 Rust 설치부터 다시 합니다.

```bash
cargo --version
```

```bash
brew install node cocoapods
```

(`brew`가 없다고 나오면 https://brew.sh 첫 화면의 한 줄을 먼저 붙여 넣습니다.)

4. 이 저장소를 홈 폴더에 받습니다.

```bash
cd ~ && git clone https://github.com/KWONTOBI/rig-archive.git
```

```bash
cd ~/rig-archive && npm ci
```

다음부터 터미널을 새로 열면 `cd ~/rig-archive` 를 먼저 입력하고, 최신 내용은 `git pull` 로 받습니다.

## 2단계. 애플 웹사이트에서 등록 (처음 한 번)

1. https://developer.apple.com/account → Certificates, IDs & Profiles → **Identifiers** → `+`
   → App IDs → App → 설명에 앱 이름, Bundle ID는 **Explicit**으로 `tauri.conf.json`의 `identifier`와 똑같이.
2. 오른쪽 위 **App ID Prefix**(10자리 영문·숫자)가 팀 ID입니다. 적어 둡니다.
3. https://appstoreconnect.apple.com → 나의 앱 → `+` → 새로운 앱
   - 플랫폼: iOS와 macOS 둘 다 체크
   - 이름: `Rig n' Roll`, 기본 언어: 한국어, 번들 ID: `com.rignroll.app`, SKU: 아무 영문(예: `rignroll1`)
4. 가격: **무료**(가격 및 사용 가능 여부 → 0원).

## 3단계. 아이폰 앱 만들기

먼저 필요한 도구를 깝니다(안 깔면 `ios init` 중간의 `[y/n]` 질문에서 멈출 수 있음).

```bash
HOMEBREW_NO_ASK=1 brew install xcodegen libimobiledevice
```

```bash
npx tauri ios init
```

```bash
npx tauri icon art/app-icon.png
```

```bash
npx tauri ios build --export-method app-store-connect
```

팀 ID(`M858Q67JFR`)는 앱 설정에 미리 넣어 두었습니다.

> **아이콘 확인**: Transporter에 노란·파란 동그라미(Tauri 기본 아이콘)가 보이면, `npx tauri icon art/app-icon.png` 를 `ios init` **다음에** 한 번 더 하고 다시 빌드합니다.
>
> **빌드 번호**: 애플은 같은 빌드 번호를 두 번 받지 않습니다. 다시 올릴 때마다 `src-tauri/tauri.conf.json` 의 `"bundleVersion"` 숫자를 1씩 올립니다(지금 아이폰 `"5"`, 맥 `"1.0.2"`). Claude에게 부탁해도 됩니다.

끝나면 `src-tauri/gen/apple/build/arm64/` 안에 `.ipa` 파일이 생깁니다.
Mac App Store에서 **Transporter** 앱(애플이 만든 무료 앱)을 받아 이 `.ipa`를 끌어다 놓고 "전달"을 누릅니다.

> Xcode로 직접 하고 싶으면 `npx tauri ios open` → Product → Archive → Distribute App → App Store Connect.

## 4단계. 맥 앱 만들기

1. **인증서**: Xcode → Settings → Accounts → 내 계정 → **Manage Certificates…** → 왼쪽 아래 `+`
   - **Apple Distribution** (아이폰 빌드 때 이미 생겼으면 건너뜀)
   - **Mac Installer Distribution**
2. **프로비저닝 프로파일**: https://developer.apple.com/account/resources/profiles/list → `+`
   → Distribution의 **Mac App Store Connect** → App ID `com.rignroll.app` → 인증서(Apple Distribution) 선택 → 이름 아무거나 → Generate → Download.
   받은 파일을 아래 명령으로 제자리에 넣습니다(이 폴더는 GitHub에 올라가지 않게 막아 두었습니다).

```bash
mkdir -p ~/rig-archive/src-tauri/appstore && mv ~/Downloads/*.provisionprofile ~/rig-archive/src-tauri/appstore/mac.provisionprofile
```

3. **인증서 이름 확인**: 아래를 넣으면 `"Apple Distribution: 이름 (팀ID)"` 와 `"3rd Party Mac Developer Installer: 이름 (팀ID)"` 가 보입니다. 아래 명령의 `이름` 자리에 그대로 씁니다.

```bash
security find-identity -v
```

4. **만들기** (`이름`을 본인 것으로 바꿔서):

같은 이름의 인증서가 여러 개 있으면 엉뚱한 것으로 도장이 찍혀 Transporter에서 `Invalid Code Signing (90284)` 로 거절됩니다.
그래서 프로파일 안에 든 인증서를 직접 골라 씁니다. 아래 두 줄을 **같은 터미널 창에서** 차례로 넣습니다.
첫 줄 결과에 인증서 한 줄이 같이 나와야 합니다(안 나오면 프로파일을 Apple Distribution 인증서로 다시 만들기).

```bash
cd ~/rig-archive && H=$(security cms -D -i src-tauri/appstore/mac.provisionprofile | python3 -c "import plistlib,sys,hashlib;print(hashlib.sha1(plistlib.loads(sys.stdin.buffer.read())['DeveloperCertificates'][0]).hexdigest().upper())") && echo "프로파일 인증서: $H" && security find-identity -v | grep "$H"
```

```bash
APPLE_SIGNING_IDENTITY="$H" npx tauri build --bundles app --target universal-apple-darwin --config src-tauri/tauri.appstore.conf.json
```

```bash
rm -f RignRoll.pkg && xcrun productbuild --sign "3rd Party Mac Developer Installer: 이름 (M858Q67JFR)" --component "src-tauri/target/universal-apple-darwin/release/bundle/macos/Rig n Roll.app" /Applications RignRoll.pkg
```

5. `~/rig-archive/RignRoll.pkg` 를 Transporter에 끌어다 놓고 **전달**.
   다시 올릴 때마다 `src-tauri/tauri.conf.json` 의 macOS 쪽 `"bundleVersion"` 을 올려야 합니다(지금 `"1.0.2"`, Claude에게 부탁).

## 5단계. 심사 제출 (App Store Connect)

App Store Connect에서 앱을 열면 왼쪽에 **iOS 앱**과 **macOS 앱**이 따로 있습니다. 둘 다 아래를 한 번씩 채웁니다.

1. 아래 표의 내용을 채우고, 스크린샷과 글은 `store/` 폴더에서 가져옵니다.
2. 버전 화면 아래 **빌드** 칸의 `+`를 눌러 Transporter로 올린 빌드를 고릅니다.
   (올린 뒤 10~30분쯤 "처리 중"이었다가 고를 수 있게 됩니다. 이메일이 옵니다.)
3. 오른쪽 위 **심사에 추가** → **심사에 제출**.
4. 보통 1~3일 안에 결과 메일이 옵니다. 거절되면 그 메시지를 Claude에게 보여 주세요.


| 항목 | 넣을 내용 |
|---|---|
| 카테고리 | 음악 (보조: 참고) |
| 연령 등급 | 모든 질문 "없음" → 4+ |
| 개인정보 처리방침 URL | https://kwontobi.github.io/rig-archive/privacy.html |
| 지원 URL | https://kwontobi.github.io/rig-archive/ |
| 앱이 수집하는 데이터 | **데이터를 수집하지 않음** |
| 수출 규정(암호화) | 이미 앱에 "사용 안 함"으로 넣어 두어 다시 묻지 않습니다 |
| 저작권 | 2026 Rig n' Roll |
| 스크린샷 | 만들어 둠: `store/screenshots/` (아이폰 6.3형·6.9형, 아이패드 13형, 맥 각 6장) |
| 부제·설명·키워드·홍보 문구 | 만들어 둠: `store/STORE-TEXT.md` 에서 복사 |

**심사 메모(App Review Information → Notes)에 붙여 넣을 글(영어):**

```
Rig n' Roll is an offline, illustrated reference book of the instruments, amps and effects that well-known musicians used, organized by era and signal chain. All text, photos and fonts are bundled in the app; it makes no network requests and collects no data. Pages scroll vertically; an optional book-style page-turning mode can be turned on in About. Photos are from Wikimedia Commons under free licenses, credited per photo in About > Photo & font credits. Product names and trademarks belong to their owners; the app is not affiliated with any manufacturer, musician or marketplace. External links (sources, marketplace searches) open in the system browser.
```

## 자주 거절되는 이유와 대비해 둔 것

- **4.2 최소 기능(웹사이트를 감싼 앱)**: 내용 전체가 앱 안에 있고 인터넷 없이 동작, 책장 넘김·책갈피·최근 기록·하단 탭 등 앱 고유 동작을 넣었습니다.
- **5.2 지식재산(상표·사진)**: 사진은 자유 라이선스만, 사진마다 출처 표시, 앱 정보에 "관계 없음" 문구.
- **5.1 개인정보**: 수집 없음, 처리방침 페이지 준비.
- **2.1 완성도**: 빈 화면·깨진 링크가 없도록 점검. 심사 전에 실제 기기에서 한 번 넘겨 보세요.
- **이름**: 다른 앱과 겹치거나 유명 상표를 쓰면 거절될 수 있습니다.
