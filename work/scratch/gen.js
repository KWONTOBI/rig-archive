const ja = t => "https://ja.wikipedia.org/wiki/" + encodeURIComponent(t);
const S = (t, title) => ({ title: title || ("Wikipedia(일본어) - " + t), url: ja(t) });
const EB = (slug, n) => ({ title: "Equipboard - " + n, url: "https://equipboard.com/pros/" + slug });
const artists = [
{
 id:"masayoshi-takanaka", name:"Masayoshi Takanaka", ko:"다카나카 마사요시",
 alias:["高中正義","takanaka","다카나카","サディスティック・ミカ・バンド","sadistic mika band","사디스틱 미카 밴드","高中"],
 role:"기타 · 사디스틱 미카 밴드, 솔로", part:"guitar", country:"jp",
 blurb:"사디스틱 미카 밴드 출신으로 1976년 솔로 데뷔 후 'BLUE LAGOON' 등으로 일본 퓨전 기타를 대표해 온 기타리스트다.",
 eras:[
  {title:"TAKANAKA", kind:"studio", from:1977, to:1977, where:"두 번째 솔로 앨범",
   note:"1958년 바디에 1964년 메이플 넥을 조합한 올드 스트랫이 앨범 재킷에 등장한다. 첫 야마하 SG인 SG1000(빨간 선버스트, 큰 헤드)도 1976~77년 무렵부터 썼다.",
   chain:["fender-stratocaster"], other:["yamaha-sg1000"]},
  {title:"JOLLY JIVE", kind:"studio", from:1979, to:1979, where:"'BLUE LAGOON' 수록 앨범",
   note:"Equipboard는 'BLUE LAGOON' 녹음에 SG1000을 썼다고 정리했고, 1979~80년 무렵 스튜디오 셋업에 MXR Distortion+와 Boss CE-1이 있었다는 인터뷰를 인용한다. 페달 순서는 확인되지 않았다.",
   chain:["yamaha-sg1000","mxr-distortion-plus","boss-ce-1"], other:[]},
  {title:"虹伝説 THE RAINBOW GOBLINS LIVE", kind:"live", from:1981, to:1981, where:"일본 부도칸 (1981년)",
   note:"콘셉트 앨범 '虹伝説'(1981) 무대 공연에서 에어브러시 무지개 도장을 한 커스텀 SG1000을 썼다. 앰프 구성은 확인되지 않았다.",
   chain:["takanaka-rainbow-goblins-sg"], other:[]},
  {title:"SUPER TAKANAKA WORLD LIVE 2025-2026", kind:"live", from:2025, to:2026, where:"가나가와 공연, 미국 LA 윌셔 극장 등",
   note:"2025년 공연부터 경량 세미할로 구조의 'SG KARUIZAWA'를 썼고, ESP 에드워즈 Karmaster도 이 투어에서 확인된다. Equipboard는 2025년 투어 보드에서 Fractal FM9과 Boss FB-2를 사진으로 확인했다고 적었다.",
   chain:["yamaha-sg-karuizawa","fractal-fm9"], other:["edwards-karmaster","boss-fb-2"]}
 ],
 sources:[S("高中正義"), EB("masayoshi-takanaka","Masayoshi Takanaka")]
},
{
 id:"kazumi-watanabe", name:"Kazumi Watanabe", ko:"와타나베 가즈미",
 alias:["渡辺香津美","kylyn","키린","ymo","옐로 매직 오케스트라","watanabe kazumi","와타나베"],
 role:"기타 · 솔로, KYLYN, YMO 투어 서포트", part:"guitar", country:"jp",
 blurb:"1971년 데뷔한 재즈·퓨전 기타리스트로, 1979년 YMO 해외 투어 서포트와 'THE SPICE OF LIFE' 트리오 활동으로 알려졌다.",
 eras:[
  {title:"KYLYN", kind:"studio", from:1979, to:1979, where:"KYLYN 프로젝트 앨범",
   note:"본인 인터뷰에 따르면 Alembic SSG는 1977년에 사서 그 뒤 공연과 녹음에 써 왔다. 이 앨범 곡별 사용 기타는 따로 기록되어 있지 않다.",
   chain:["alembic-ssg"], other:[]},
  {title:"TO CHI KA", kind:"studio", from:1980, to:1980, where:"뉴욕 녹음",
   note:"1980년 맨해튼에서 데이비드 스피노자가 시험해 본 1956년형 레스폴 스페셜을 샀고, 이 기타가 앨범 뒷면 재킷에 실렸다. P-90 두 개에 로토매틱 줄감개와 윌킨슨 브리지로 바뀐 개체다.",
   chain:["gibson-les-paul-special-1956"], other:[]}
 ],
 sources:[S("渡辺香津美"), EB("kazumi-watanabe","Kazumi Watanabe")]
},
{
 id:"issei-noro", name:"Issei Noro", ko:"노로 잇세이",
 alias:["野呂一生","casiopea","カシオペア","카시오페아","issei noro inspirits","노로"],
 role:"기타 · 카시오페아", part:"guitar", country:"jp",
 blurb:"카시오페아의 리더이자 기타리스트로, 데뷔 때부터 야마하 SG 계열 기타와 야마하 장비를 써 왔다.",
 eras:[
  {title:"CASIOPEA", kind:"studio", from:1979, to:1979, where:"카시오페아 데뷔 앨범",
   note:"1976년 야마하 'EastWest '76' 상품으로 받은 SG-2000이 데뷔 시기 메인이었고, 데뷔 앨범 녹음과 무대에 폴리톤 앰프를 썼다. 오렌지 스퀴저와 Boss CE-1은 '초기'에 쓴 것으로만 기록되어 있어 이 앨범에서 썼는지는 확실하지 않다.",
   chain:["yamaha-sg2000","dan-armstrong-orange-squeezer","boss-ce-1","polytone-amp"], other:[]},
  {title:"HALLE", kind:"studio", from:1985, to:1985, where:"카시오페아 앨범",
   note:"1984년부터 쓴 시그니처 ISSEI MODEL(SG-I) 시기로, 'DOWN UPBEAT'부터 쓴 야마하 E1010 딜레이와 맥슨 HD-1000/HD-1501, 'HALLE'까지 쓴 야마하 F100-115 콤보 두 대(스테레오)로 구성됐다.",
   chain:["yamaha-sg-i-issei","yamaha-e1010","maxon-hd-1000","yamaha-f100-115"], other:[]},
  {title:"MADE IN MELBOURNE", kind:"live", from:1992, to:1992, where:"호주 멜버른 (라이브 영상)",
   note:"ISSEI MODEL과 IN-1 프로토타입 '모모짱'을 함께 썼다. 'SUN SUN'부터는 야마하 PG1 랙 프리앰프로 PA에 직접 보냈고, 1980년대 말부터 테크니컬 디자인 CGC90도 병용했다.",
   chain:["yamaha-sg-i-issei","yamaha-pg1"], other:["noro-momo-chan","technical-design-cgc90","yamaha-p2200"]},
  {title:"TURNING", kind:"studio", from:2017, to:2017, where:"ISSEI NORO INSPIRITS 앨범",
   note:"2016년부터 야마하 IN-DX가 메인이고, 2017년부터 Line 6 Helix(플로어형) 한 대로 모든 톤을 만든다. 2015~17년 무렵에는 야마하 DXR12 파워드 모니터를 썼다.",
   chain:["yamaha-in-dx","line6-helix"], other:["yamaha-dxr12"]}
 ],
 sources:[S("野呂一生")]
},
{
 id:"tetsuo-sakurai", name:"Tetsuo Sakurai", ko:"사쿠라이 데쓰오",
 alias:["櫻井哲夫","桜井哲夫","casiopea","カシオペア","카시오페아","jimsaku","ジンサク","짐사쿠","사쿠라이"],
 role:"베이스 · 카시오페아, JIMSAKU", part:"bass", country:"jp",
 blurb:"카시오페아 창립 멤버 베이시스트로, 슬랩 연주와 야마하 BB·TRB 시리즈 개발로 알려졌다.",
 eras:[
  {title:"CASIOPEA", kind:"studio", from:1979, to:1979, where:"카시오페아 데뷔 앨범",
   note:"데뷔 시기에는 펜더 재즈 베이스를 썼다. 세부 연식은 기록되어 있지 않다.",
   chain:["fender-jazz-bass"], other:[]},
  {title:"SUPER FLIGHT", kind:"studio", from:1979, to:1979, where:"카시오페아 2집",
   note:"수록곡 'Sailing Alone'에서 처음으로 프렛리스 야마하 BB-2000을 썼다. 1980년대에는 프렛 BB-2000과 BB 프로토타입이 주력이었다.",
   chain:["yamaha-bb2000"], other:[]},
  {title:"MINT JAMS", kind:"studio", from:1982, to:1982, where:"카시오페아 앨범",
   note:"BB-3000의 프로토타입인 흰색 'BB-2000 MILK BASS'를 썼다. 같은 베이스를 2009년 DVD 'SAKURAI STYLE SLAP BASS'에서도 다시 썼다.",
   chain:["sakurai-milk-bass"], other:[]},
  {title:"Nothin' but the Bass", kind:"studio", from:2015, to:2015, where:"솔로 앨범",
   note:"2012년부터 워윅 Infinity 5현 커스텀('Tetsuo Sakurai Custom Model')이 주력이고 2013년 워윅과 엔도스 계약을 맺었다. 이 앨범에서 쓴 개체가 어느 것인지는 확인되지 않았다.",
   chain:["warwick-infinity-5"], other:[]}
 ],
 sources:[S("櫻井哲夫")]
},
{
 id:"minoru-mukaiya", name:"Minoru Mukaiya", ko:"무카이야 미노루",
 alias:["向谷実","casiopea","カシオペア","카시오페아","무카이야"],
 role:"키보드 · 카시오페아", part:"keys", country:"jp",
 blurb:"카시오페아의 키보디스트로, 신시사이저 활용과 철도 시뮬레이터 게임 'Train Simulator' 제작으로도 알려졌다.",
 eras:[
  {title:"CASIOPEA (데뷔 무대)", kind:"live", from:1979, to:1979, where:"아마추어 시절~1979년 데뷔 무렵 무대",
   note:"73건반 로즈 스위트케이스 피아노와 동급생에게 빌린 코르그 800DV를 무대에서 썼고, 데뷔 직후 롤랜드 VP-330을 샀다. 첫 앨범 녹음에는 야마하 EX-1을 썼다.",
   chain:["rhodes-suitcase-73"], other:["korg-800dv","roland-vp330"]},
  {title:"MAKE UP CITY", kind:"studio", from:1980, to:1980, where:"카시오페아 앨범",
   note:"마쓰타케 히데키와 함께 프로펫-5를 녹음에 썼다.",
   chain:["prophet-5"], other:[]},
  {title:"EYES OF THE MIND", kind:"studio", from:1980, to:1981, where:"미국 로스앤젤레스 녹음",
   note:"프로펫-5, 폴리무그, ARP 2600을 녹음에 썼다.",
   chain:["prophet-5"], other:["polymoog","arp-2600"]},
  {title:"PHOTOGRAPHS", kind:"studio", from:1983, to:1983, where:"카시오페아 앨범",
   note:"출시 전 시제품 야마하 DX9을 썼다. DX7은 발매 뒤 라이브와 녹음에 썼다.",
   chain:["yamaha-dx9"], other:["yamaha-dx7"]}
 ],
 sources:[S("向谷実")]
},
{
 id:"akira-jimbo", name:"Akira Jimbo", ko:"진보 아키라",
 alias:["神保彰","casiopea","カシオペア","카시오페아","jimsaku","ジンサク","짐사쿠","진보"],
 role:"드럼 · 카시오페아, JIMSAKU", part:"drums", country:"jp",
 blurb:"카시오페아 드러머로, 트리거와 MIDI로 드럼만으로 반주까지 연주하는 '원맨 오케스트라'로 알려졌다.",
 eras:[
  {title:"CASIOPEA PERFECT LIVE LIVE II", kind:"live", from:1987, to:1987, where:"카시오페아 라이브 앨범",
   note:"1986년부터 라이브에서 Simmons 대신 야마하 전자 드럼을 썼고, 앨범 인서트에는 질젼 A New Beat 하이햇, 야마하 RX21L, 아카이 S900, SPX90, MEP4가 적혀 있다. 이 앨범에 드럼 솔로가 실렸다.",
   chain:["yamaha-drum-kit","zildjian-a-new-beat-hihats","yamaha-electronic-drums","akai-s900","yamaha-spx90"], other:["yamaha-rx21l","yamaha-mep4"]},
  {title:"Metamorphosis", kind:"live", from:1992, to:1992, where:"데모 연주 영상",
   note:"1990년대 초 야마하와 개발한 첫 드럼 트리거 시스템(피에조 픽업과 전자 패드 신호를 MIDI로 변환)을 썼고, 1995년 'PULSE'에서도 썼다.",
   chain:["yamaha-drum-kit","yamaha-drum-trigger-system"], other:[]},
  {title:"A.J.FINAL", kind:"live", from:2022, to:2022, where:"CASIOPEA-P4 마지막 투어 (4~5월)",
   note:"데뷔 때부터 야마하 드럼을 써 왔고, 공식 사이트 셋업에는 그와 함께 개발한 질젼 K Custom Hybrid 심벌이 올라 있다. 이 투어 사진으로 개별 확인한 것은 아니다.",
   chain:["yamaha-drum-kit","zildjian-k-custom-hybrid"], other:[]}
 ],
 sources:[S("神保彰"), EB("akira-jimbo","Akira Jimbo")]
},
{
 id:"masahiro-andoh", name:"Masahiro Andoh", ko:"안도 마사히로",
 alias:["安藤正容","t-square","the square","ザ・スクェア","티스퀘어","안도"],
 role:"기타 · T-SQUARE", part:"guitar", country:"jp",
 blurb:"THE SQUARE(현 T-SQUARE)의 창립 멤버 기타리스트이자 주요 작곡가로, 2021년 밴드를 떠났다.",
 eras:[
  {title:"MAGIC", kind:"studio", from:1981, to:1981, where:"THE SQUARE 앨범",
   note:"데뷔~'MAGIC' 시기에는 깁슨 레스폴 스탠더드와 쉑터 커스텀숍 ST를 썼고, 초기에는 마샬 앰프였다. 위키백과의 기재이며 출처가 부족하다고 표시돼 있다.",
   chain:["gibson-les-paul-standard","marshall-amp-unspecified"], other:["schecter-custom-st"]},
  {title:"R・E・S・O・R・T", kind:"studio", from:1985, to:1985, where:"THE SQUARE 앨범",
   note:"'R・E・S・O・R・T'~'TRUTH'(1987) 시기에는 빨간 문(Moon) ST-MA238(바르톨리니 픽업, 플로이드 로즈)을 썼다. 이토 다케시 재적 시기에는 메사 부기 300TOP 두 대와 펜더 콘서트 두 대를 스테레오로 썼다.",
   chain:["moon-st-ma238",["mesa-boogie-300-top","fender-concert"]], other:[]},
  {title:"33", kind:"studio", from:2007, to:2007, where:"T-SQUARE 앨범",
   note:"'GROOVE GLOBE'~'33' 시기에는 PRS 프라이빗 스톡 #502와 커스텀 24를 썼다.",
   chain:["prs-private-stock"], other:["prs-custom-24"]},
  {title:"FLY! FLY! FLY!", kind:"studio", from:2021, to:2021, where:"T-SQUARE 앨범 (재적 마지막 작품)",
   note:"'Wonderful Days'~'FLY! FLY! FLY!' 시기에는 1961년 선버스트·1960년 화이트 스트랫과 마이클 랜도 시그니처 커스텀숍 스트랫을 썼다. 2014년 말부터 Axe-FX를 쓰다가 2020년부터 켐퍼가 메인이다.",
   chain:["fender-stratocaster","kemper-profiler"], other:[]}
 ],
 sources:[S("安藤正容")]
},
{
 id:"hiroyuki-noritake", name:"Hiroyuki Noritake", ko:"노리타케 히로유키",
 alias:["則竹裕之","t-square","the square","ザ・スクェア","티스퀘어","노리타케"],
 role:"드럼 · T-SQUARE", part:"drums", country:"jp",
 blurb:"1985년부터 약 15년 동안 T-SQUARE 드러머로 활동했고, 진보 아키라와의 Synchronized DNA로도 알려졌다.",
 eras:[
  {title:"TRUTH", kind:"studio", from:1987, to:1987, where:"T-SQUARE 앨범",
   note:"1994년까지는 펄 드럼과 세이비언 심벌을 썼다. 위키백과에는 메이커만 있고 모델명은 없다.",
   chain:["pearl-kit","sabian-cymbals"], other:[]},
  {title:"DREAMS CAN GO", kind:"studio", from:1999, to:1999, where:"솔로 앨범",
   note:"1999~2001년에는 타마 드럼과 파이스테 심벌을 썼다. 모델명은 기록되어 있지 않다.",
   chain:["tama-kit","paiste-cymbals"], other:[]},
  {title:"Sky, River and Friends on the Earth", kind:"studio", from:2024, to:2024, where:"4GENEXYZ 앨범",
   note:"2015~2024년에는 사카에 드럼과 질젼 심벌을 썼고, 2025년부터 다시 펄로 바꿨다.",
   chain:["sakae-kit","zildjian-cymbals"], other:[]}
 ],
 sources:[S("則竹裕之")]
},
{
 id:"tatsuro-yamashita", name:"Tatsuro Yamashita", ko:"야마시타 다쓰로",
 alias:["山下達郎","sugar babe","シュガー・ベイブ","슈가 베이브","야마시타 타츠로","yamashita tatsuro"],
 role:"기타·보컬 · 슈가 베이브, 솔로", part:"guitar", country:"jp",
 blurb:"슈가 베이브 출신 싱어송라이터로, 'RIDE ON TIME' 등으로 시티팝을 대표하며 커팅 기타로도 알려졌다.",
 eras:[
  {title:"FOR YOU", kind:"studio", from:1982, to:1982, where:"솔로 앨범",
   note:"친구에게 5만 엔에 산 갈색 미국제 텔레캐스터를 이 앨범부터 녹음·라이브의 커팅과 솔로에 써 왔다. Equipboard는 1978~80년부터 오래 쓴 메인으로 적어 시작 시점은 자료마다 다르다.",
   chain:["fender-telecaster"], other:[]},
  {title:"PERFORMANCE 투어 (근년 페달보드)", kind:"live", from:2010, to:2022, where:"PERFORMANCE 시리즈 공연 (해당 기사의 투어 연도는 특정 못 함)",
   note:"투어 기사에 따르면 Boss CE-3 코러스를 일렉·어쿠스틱에 한 대씩 쓰며 거의 항상 켜 두고, 솔로에서만 SansAmp GT2를 밟는다. 커스텀 오디오 재팬 MLS-2로 라인과 앰프를 전환한다.",
   chain:["fender-telecaster","boss-ce-3","tech21-sansamp-gt2","custom-audio-japan-mls-2"], other:["martin-d28"]}
 ],
 sources:[S("山下達郎"), EB("tatsuro-yamashita","Tatsuro Yamashita")]
},
{
 id:"yukihiro-takahashi", name:"Yukihiro Takahashi", ko:"다카하시 유키히로",
 alias:["高橋幸宏","ymo","yellow magic orchestra","イエロー・マジック・オーケストラ","옐로 매직 오케스트라","サディスティック・ミカ・バンド","sadistic mika band","사디스틱 미카 밴드","유키히로"],
 role:"드럼·보컬 · 사디스틱 미카 밴드, YMO", part:"drums", country:"jp",
 blurb:"사디스틱 미카 밴드와 YMO의 드러머·보컬로, 신디드럼과 전자 드럼을 일찍 받아들였다.",
 eras:[
  {title:"イエロー・マジック・オーケストラ", kind:"studio", from:1978, to:1978, where:"YMO 1집",
   note:"1978~80년에 Pollard Syndrum Quad를 드럼 모듈과 함께 썼고, 처음 세 장의 스튜디오 앨범에서 들을 수 있다. 어쿠스틱 키트 모델은 확인되지 않았다.",
   chain:["pollard-syndrum-quad"], other:[]},
  {title:"TRANS ATLANTIC TOUR", kind:"live", from:1979, to:1979, where:"YMO 첫 해외 투어 (1979년)",
   note:"Equipboard는 1979년 투어 셋업을 야마하 YD9000AJ 키트로 정리했다. 신디드럼도 이 시기에 썼다.",
   chain:["yamaha-yd9000aj","pollard-syndrum-quad"], other:["rogers-supreme-hihat-stand"]},
  {title:"FROM TOKIO TO TOKYO", kind:"live", from:1980, to:1980, where:"YMO 1980년 월드 투어",
   note:"1980년 월드 투어에는 타마 슈퍼스타 커스텀을 썼다. 드럼 잡지 기사에 따르면 YMO 시절부터 뮤트가 내장된 초기형 타마 벨 브라스 스네어를 써 왔다.",
   chain:["tama-superstar","tama-bell-brass","pollard-syndrum-quad"], other:[]},
  {title:"YMO 1983 JAPAN TOUR (散開)", kind:"live", from:1983, to:1983, where:"YMO 1983년 투어",
   note:"1983년 투어에서 Simmons SDS-V 모듈과 육각형 패드를 썼다.",
   chain:["simmons-pads","simmons-sds-v"], other:[]}
 ],
 sources:[S("高橋幸宏"), EB("yukihiro-takahashi","Yukihiro Takahashi")]
},
{
 id:"haruomi-hosono", name:"Haruomi Hosono", ko:"호소노 하루오미",
 alias:["細野晴臣","はっぴいえんど","happy end","해피 엔드","ymo","yellow magic orchestra","イエロー・マジック・オーケストラ","옐로 매직 오케스트라","ティン・パン・アレー","tin pan alley","틴 팬 앨리","호소노"],
 role:"베이스·건반 · 해피 엔드, 틴 팬 앨리, YMO", part:"bass", country:"jp",
 blurb:"해피 엔드와 YMO의 베이시스트로, 솔로 작업에서는 기타·건반·신시사이저까지 직접 연주했다.",
 eras:[
  {title:"HOSONO HOUSE", kind:"studio", from:1973, to:1973, where:"사야마시 자택 녹음",
   note:"리트 뮤직 기사에 따르면 고사카 추에게 빌린 깁슨 J-50을 이 앨범에 썼다. 베이스 모델은 확인되지 않았다.",
   chain:["gibson-j-50"], other:[]},
  {title:"はらいそ", kind:"studio", from:1978, to:1978, where:"Harry Hosono & The Yellow Magic Band 명의",
   note:"라이너 노트에 야마하 CP-30 전기 피아노가 적혀 있다.",
   chain:["yamaha-cp30"], other:[]},
  {title:"FROM TOKIO TO TOKYO", kind:"live", from:1980, to:1980, where:"YMO 1980년 월드 투어",
   note:"Equipboard는 이 투어 셋업에 ARP Odyssey(초기형)와 프로펫-5(rev2)가 있었다고 정리했다. 투어에서 쓴 베이스 모델은 확인되지 않았다.",
   chain:["arp-odyssey"], other:["prophet-5"]},
  {title:"フィルハーモニー (Philharmony)", kind:"studio", from:1982, to:1982, where:"솔로 앨범",
   note:"2014년 레드불 뮤직 아카데미 강연에서 이 앨범을 위해 E-mu 이뮬레이터를 샀다고 말했다.",
   chain:["emu-emulator"], other:[]}
 ],
 sources:[S("細野晴臣"), EB("haruomi-hosono","Haruomi Hosono")]
},
{
 id:"yoshihiro-naruse", name:"Yoshihiro Naruse", ko:"나루세 요시히로",
 alias:["鳴瀬喜博","ナルチョ","naruchō","casiopea","カシオペア","카시오페아","나루쵸"],
 role:"베이스 · 카시오페아, 金子マリ&バックスバニー", part:"bass", country:"jp",
 blurb:"'나루쵸'라는 별명의 슬랩 베이시스트로, 1990년 카시오페아에 합류했고 TUNE의 다현 베이스를 써 왔다.",
 eras:[
  {title:"THE PARTY", kind:"studio", from:1990, to:1990, where:"카시오페아 합류 첫 해",
   note:"카시오페아 합류 전에 갖고 있던 TUNE 커스텀 8현 베이스를 카시오페아에서 처음 썼다. 이 앨범 곡별 사용 여부는 확인되지 않았다.",
   chain:["tune-custom-8-string"], other:[]},
  {title:"FULL COLORS", kind:"studio", from:1991, to:1991, where:"카시오페아 앨범",
   note:"붉은 목재의 8현 베이스 '아캇파치'를 수록곡 'AKAPPACHI-ISM'에 썼다.",
   chain:["naruse-akappachi"], other:[]}
 ],
 sources:[S("鳴瀬喜博")]
},
{
 id:"hideki-ishima", name:"Hideki Ishima", ko:"이시마 히데키",
 alias:["石間秀機","flower travellin' band","フラワー・トラベリン・バンド","플라워 트래블린 밴드","ftb","이시마"],
 role:"기타 · 플라워 트래블린 밴드", part:"guitar", country:"jp",
 blurb:"플라워 트래블린 밴드의 기타리스트로, 1998년부터 시타르를 배워 시타르와 기타를 합친 '시타라'를 만들었다.",
 eras:[
  {title:"SATORI", kind:"studio", from:1971, to:1971, where:"플라워 트래블린 밴드 앨범",
   note:"플라워 트래블린 밴드 시절(1970~73년 무렵)에는 깁슨 레스폴을 썼다. 세부 모델과 앰프는 기록되어 있지 않다. 1960년대부터 오래 쓴 메인 기타는 텔레캐스터다.",
   chain:["gibson-les-paul"], other:["fender-telecaster"]},
  {title:"NEO.JP 활동", kind:"live", from:2002, to:2007, where:"NEO.JP 결성(2002) 이후",
   note:"2000년 무렵 직접 고안한 시타르·기타 혼합 악기 '시타라'를 NEO.JP, VIEW 등 이후 활동에 썼다.",
   chain:["ishima-sitara"], other:[]}
 ],
 sources:[S("石間秀機")]
},
{
 id:"shigeru-narumo", name:"Shigeru Narumo", ko:"나루모 시게루",
 alias:["成毛滋","フライド・エッグ","fried egg","프라이드 에그","ストロベリー・パス","strawberry path","더 핑거스","ザ・フィンガーズ","the fingers"],
 role:"기타·키보드 · 더 핑거스, 스트로베리 패스, 프라이드 에그", part:"guitar", country:"jp",
 blurb:"1960년대 엘레키 붐 때 아마추어 콘테스트로 이름을 알렸고, 1970년대 초 프라이드 에그를 이끈 기타리스트다.",
 eras:[
  {title:"勝ち抜きエレキ合戦", kind:"live", from:1966, to:1966, where:"후지TV 아마추어 경연 (4주 연속 그랜드 챔피언)",
   note:"그레코의 전신 구야톤 기타를 스트랫처럼 개조한 '우소라토캐스터'로 콘테스트에서 진짜 스트랫을 쓴 밴드를 이겼다는 일화가 있다. 어느 대회였는지는 특정되지 않는다.",
   chain:["narumo-usoratocaster"], other:[]},
  {title:"大烏が地球にやってきた日", kind:"studio", from:1971, to:1971, where:"스트로베리 패스 명의 (1971년 6월 발매)",
   note:"1970년에 후지겐(당시 그레코 제조사)에 주문한 레스폴형 커스텀을 무대와 녹음에 썼다. 이 앨범에서는 키보드를 치며 발 페달로 베이스 라인도 연주했다(모델 미상).",
   chain:["fujigen-narumo-custom"], other:[]}
 ],
 sources:[S("成毛滋")]
}
];
const gear = {
 "yamaha-sg1000":{name:"Yamaha SG1000",cat:"guitar",color:"#7a2a1c",maker:"야마하 · 1976년~",desc:"SG2000과 같은 더블 컷어웨이 넥스루 구조에서 브라스 서스테인 블록을 뺀 모델이다."},
 "takanaka-rainbow-goblins-sg":{name:"Takanaka 'Rainbow Goblins' SG1000 (1981 custom)",cat:"guitar",color:"#c84a7a",maker:"야마하 · 1981년 커스텀",desc:"'虹伝説' 공연을 위해 무지개 에어브러시 도장을 한 다카나카의 SG1000이다."},
 "yamaha-sg-karuizawa":{name:"Yamaha SG KARUIZAWA",cat:"guitar",color:"#5f8a4a",maker:"야마하 · 2025년",desc:"다카나카용으로 만든 경량 세미할로 SG로, 신록·단풍 두 가지 색에 고토 트레몰로와 던컨 험버커를 달았다."},
 "edwards-karmaster":{name:"ESP EDWARDS Karmaster Platinum Edition",cat:"guitar",color:"#1a1a1a",maker:"ESP(에드워즈) · 2024년",desc:"다카나카가 2025~26년 투어에서 쓴 검은색 에드워즈 기타다."},
 "boss-fb-2":{name:"Boss FB-2 Feedbacker/Booster",cat:"pedal",color:"#e0e0e0",maker:"보스 · 2000년대",desc:"부스터와 피드백 유도 기능을 합친 컴팩트 페달이다."},
 "alembic-ssg":{name:"Alembic SSG",cat:"guitar",color:"#8a5a2a",maker:"알레믹 · 1970년대",desc:"액티브 전자회로를 쓴 알레믹의 소형 솔리드바디 기타다."},
 "gibson-les-paul-special-1956":{name:"Gibson Les Paul Special (1956)",cat:"guitar",color:"#d8c27a",maker:"깁슨 · 1956년",desc:"P-90 픽업 두 개를 단 레스폴 스페셜로, 와타나베 개체는 줄감개와 브리지가 교체됐다."},
 "dan-armstrong-orange-squeezer":{name:"Dan Armstrong Orange Squeezer",cat:"pedal",color:"#e87a1a",maker:"댄 암스트롱 · 1970년대",desc:"기타 잭에 바로 꽂는 소형 컴프레서다."},
 "polytone-amp":{name:"Polytone amp (model unspecified)",cat:"amp",color:"#1a1a1a",maker:"폴리톤 · 미국",desc:"재즈 기타리스트들이 많이 쓴 트랜지스터 앰프로, 노로가 쓴 모델명은 기록되어 있지 않다."},
 "yamaha-sg-i-issei":{name:"Yamaha ISSEI MODEL (SG-I)",cat:"guitar",color:"#2a2a5a",maker:"야마하 · 1984년",desc:"노로 잇세이의 시그니처 SG로, 1984~91년 무렵 주력이었다."},
 "yamaha-e1010":{name:"Yamaha E1010",cat:"rack",color:"#2a2a2a",maker:"야마하 · 1980년경",desc:"BBD 방식의 랙형 아날로그 딜레이다."},
 "maxon-hd-1000":{name:"Maxon HD-1000 / HD-1501",cat:"rack",color:"#2a2a2a",maker:"맥슨(닛신 온파) · 1980년대",desc:"맥슨의 랙형 하모나이저·딜레이로, 노로는 두 기종을 썼다."},
 "yamaha-f100-115":{name:"Yamaha F100-115",cat:"amp",color:"#1a1a1a",maker:"야마하 · 1980년대",desc:"15인치 스피커를 단 야마하 콤보 앰프로, 노로는 두 대를 스테레오로 썼다."},
 "yamaha-pg1":{name:"Yamaha PG-1",cat:"rack",color:"#1a1a1a",maker:"야마하 · 1980년대",desc:"야마하의 랙형 기타 프리앰프다."},
 "yamaha-p2200":{name:"Yamaha P2200",cat:"rack",color:"#2a2a2a",maker:"야마하 · 1980년대",desc:"야마하의 랙형 파워 앰프로, 노로는 모니터용으로 썼다."},
 "technical-design-cgc90":{name:"Technical Design CGC90",cat:"rack",color:"#2a2a2a",maker:"테크니컬 디자인 · 1980년대",desc:"일본 테크니컬 디자인의 기타 프리앰프다."},
 "noro-momo-chan":{name:"Yamaha IN-1 prototype 'Momo-chan'",cat:"guitar",color:"#e8a0b0",maker:"야마하 · 1992년",desc:"IN-1의 프로토타입으로, 노로가 1992~93년에 썼다."},
 "yamaha-in-dx":{name:"Yamaha IN-DX",cat:"guitar",color:"#2a2a2a",maker:"야마하 · 2016년",desc:"노로 잇세이의 IN 시리즈 기타로, 2016년부터 메인이다."},
 "yamaha-dxr12":{name:"Yamaha DXR12",cat:"other",color:"#1a1a1a",maker:"야마하 · 2010년대",desc:"12인치 우퍼의 파워드 스피커다."},
 "yamaha-bb2000":{name:"Yamaha BB-2000",cat:"bass",color:"#5a2a1a",maker:"야마하 · 1970년대 말",desc:"넥스루 구조의 야마하 BB 시리즈 상위 모델로, 프렛·프렛리스 사양이 있었다."},
 "sakurai-milk-bass":{name:"Yamaha BB-2000 'MILK BASS'",cat:"bass",color:"#f2f0e6",maker:"야마하 · 1982년",desc:"BB-3000의 프로토타입인 흰색 BB-2000으로, 사쿠라이가 'MINT JAMS'에서 썼다."},
 "warwick-infinity-5":{name:"Warwick Infinity 5-string (Tetsuo Sakurai Custom)",cat:"bass",color:"#6a4a2a",maker:"워윅 · 2012년~",desc:"사쿠라이 사양으로 만든 워윅 Infinity 5현 베이스다."},
 "rhodes-suitcase-73":{name:"Rhodes Suitcase Piano 73",cat:"keys",color:"#1f1f1f",maker:"로즈 · 1970년대",desc:"앰프와 스피커가 든 캐비닛과 한 몸인 73건반 로즈 전기 피아노다."},
 "korg-800dv":{name:"Korg 800DV (Maxikorg)",cat:"synth",color:"#2a2a2a",maker:"코르그 · 1975년",desc:"두 음을 동시에 낼 수 있는 듀오포닉 아날로그 신시사이저다."},
 "yamaha-dx9":{name:"Yamaha DX9",cat:"synth",color:"#5a4a3a",maker:"야마하 · 1983년",desc:"DX7과 같은 해 나온 4오퍼레이터 FM 신시사이저다."},
 "yamaha-drum-kit":{name:"Yamaha drum kit (model unspecified)",cat:"drum",color:"#2a2a2a",maker:"야마하",desc:"시기별 정확한 모델이 기록되지 않은 야마하 드럼 키트다."},
 "yamaha-electronic-drums":{name:"Yamaha electronic drums (1980s)",cat:"other",color:"#1a1a1a",maker:"야마하 · 1980년대",desc:"진보 아키라가 1986년부터 카시오페아 라이브에서 쓴 야마하 전자 드럼으로, 모델명은 기록되어 있지 않다."},
 "zildjian-a-new-beat-hihats":{name:"Zildjian A New Beat Hi-Hats 14\"",cat:"other",color:"#c9a24a",maker:"질젼",desc:"질젼의 대표적인 14인치 하이햇이다."},
 "akai-s900":{name:"Akai S900",cat:"rack",color:"#d8d8d0",maker:"아카이 · 1986년",desc:"12비트 랙형 디지털 샘플러다."},
 "yamaha-rx21l":{name:"Yamaha RX21L",cat:"other",color:"#2a2a2a",maker:"야마하 · 1980년대",desc:"라틴 타악기 음색을 담은 드럼 머신이다."},
 "yamaha-mep4":{name:"Yamaha MEP4",cat:"rack",color:"#2a2a2a",maker:"야마하 · 1980년대",desc:"MIDI 이벤트를 가공하는 랙형 MIDI 프로세서다."},
 "yamaha-drum-trigger-system":{name:"Yamaha drum trigger system (prototype)",cat:"other",color:"#2a2a2a",maker:"야마하 · 1990년대 초",desc:"드럼 피에조 픽업과 전자 패드 신호를 MIDI로 바꾸는 시스템으로, 진보와 함께 개발했다."},
 "schecter-custom-st":{name:"Schecter Custom Shop ST",cat:"guitar",color:"#c8a060",maker:"쉑터 · 1970~80년대",desc:"쉑터 커스텀숍의 스트랫형 기타다."},
 "moon-st-ma238":{name:"Moon ST-MA238",cat:"guitar",color:"#b02a2a",maker:"문(Moon) · 1980년대",desc:"앨더 바디에 바르톨리니 픽업과 플로이드 로즈를 단 빨간 스트랫형 기타다."},
 "mesa-boogie-300-top":{name:"Mesa/Boogie '300TOP'",cat:"amp",color:"#1b1b1b",maker:"메사 부기",desc:"안도 마사히로 기록에 '300TOP'으로만 적힌 메사 부기 헤드로, 정확한 모델은 확인되지 않았다."},
 "fender-concert":{name:"Fender Concert",cat:"amp",color:"#1a1a1a",maker:"펜더",desc:"펜더의 진공관 콤보 앰프다."},
 "prs-private-stock":{name:"PRS Private Stock",cat:"guitar",color:"#8a3a2a",maker:"PRS",desc:"PRS의 주문 제작 라인으로, 안도의 개체는 #502다."},
 "prs-custom-24":{name:"PRS Custom 24",cat:"guitar",color:"#3a5a8a",maker:"PRS · 1985년~",desc:"24프렛에 험버커 두 개와 트레몰로를 단 PRS의 대표 모델이다."},
 "tama-kit":{name:"Tama drum kit (model unspecified)",cat:"drum",color:"#2a2a2a",maker:"타마",desc:"모델명이 기록되지 않은 타마 드럼 키트다."},
 "sakae-kit":{name:"Sakae drum kit (model unspecified)",cat:"drum",color:"#3a2a1a",maker:"사카에 · 일본 오사카",desc:"일본 사카에 리듬의 드럼 키트로, 모델명은 기록되어 있지 않다."},
 "zildjian-cymbals":{name:"Zildjian Cymbals (series unspecified)",cat:"other",color:"#c9a24a",maker:"질젼",desc:"시리즈가 기록되지 않은 질젼 심벌이다."},
 "boss-ce-3":{name:"Boss CE-3 Chorus",cat:"pedal",color:"#3a6ea5",maker:"보스 · 1982년",desc:"스테레오 출력을 갖춘 보스의 아날로그 코러스 페달이다."},
 "custom-audio-japan-mls-2":{name:"Custom Audio Japan MLS-2",cat:"pedal",color:"#2a2a2a",maker:"커스텀 오디오 재팬",desc:"신호를 라인과 앰프 쪽으로 나눠 보내는 스위처다."},
 "martin-d28":{name:"Martin D-28",cat:"acoustic",color:"#c89a5a",maker:"마틴",desc:"드레드넛 바디의 마틴 대표 어쿠스틱 기타다."},
 "pollard-syndrum-quad":{name:"Pollard Syndrum Quad",cat:"other",color:"#2a2a2a",maker:"폴라드 인더스트리즈 · 1970년대 말",desc:"패드를 치면 전자음을 내는 초기 전자 드럼 신시사이저다."},
 "yamaha-yd9000aj":{name:"Yamaha YD9000AJ",cat:"drum",color:"#3a2a1a",maker:"야마하 · 1970년대",desc:"1970년대 야마하의 상위 드럼 키트다."},
 "rogers-supreme-hihat-stand":{name:"Rogers Supreme Hi-Hat Stand",cat:"other",color:"#c0c0c0",maker:"로저스 · 빈티지",desc:"다카하시가 YMO 시절에 쓴 빈티지 하이햇 스탠드다."},
 "gibson-j-50":{name:"Gibson J-50",cat:"acoustic",color:"#d8b070",maker:"깁슨",desc:"라운드 숄더 드레드넛의 깁슨 어쿠스틱으로, J-45의 내추럴 마감판이다."},
 "yamaha-cp30":{name:"Yamaha CP-30",cat:"keys",color:"#1c1c1c",maker:"야마하 · 1976년",desc:"전자식 음원의 야마하 전기 피아노다."},
 "emu-emulator":{name:"E-mu Emulator",cat:"synth",color:"#c8c8c0",maker:"E-mu 시스템즈 · 1981년",desc:"초기 8비트 샘플링 키보드다."},
 "tune-custom-8-string":{name:"TUNE custom 8-string bass",cat:"bass",color:"#5a3a2a",maker:"TUNE · 일본",desc:"나루세가 주문한 TUNE의 8현 베이스다."},
 "naruse-akappachi":{name:"TUNE 8-string 'Akappachi'",cat:"bass",color:"#a03020",maker:"TUNE · 일본",desc:"붉은 목재로 만든 나루세의 8현 베이스로, 이름을 딴 곡도 있다."},
 "ishima-sitara":{name:"Sitara (Ishima original)",cat:"guitar",color:"#a0703a",maker:"이시마 히데키 고안 · 2000년경",desc:"시타르와 기타를 합쳐 이시마가 고안한 악기다."},
 "narumo-usoratocaster":{name:"Narumo 'Usoratocaster' (modified Guyatone)",cat:"guitar",color:"#c84a2a",maker:"구야톤 개조",desc:"나루모가 구야톤 기타를 스트랫처럼 개조한 악기다."},
 "fujigen-narumo-custom":{name:"Fujigen custom Les Paul-type (Narumo)",cat:"guitar",color:"#b5651d",maker:"후지겐 · 1970년",desc:"나루모가 후지겐에 주문한 레스폴형 기타로, 뒤에 그레코 '나루모 시게루 모델'이 나왔다."}
};
require('fs').writeFileSync('/home/user/rig-archive/data/batch-j1.json', JSON.stringify({artists, gear}, null, 1));
