const fixes = [
{id:"bonham-ludwig-setup", set:{
 "base.note":"글리터 그린, 앰버 Vistalite, 스테인리스 스틸 등 여러 Ludwig 키트를 썼다.",
 "mods.0.what":"Ludwig 측이 베이스 드럼 앞 후프에 구멍을 뚫어 베이스 드럼을 고정할 수 있게 했다. 라이저에는 탐 다리·스퍼·하이햇이 꽂히도록 구멍이 나 있었다.",
 "by":"Ludwig(베이스 드럼 후프 구멍)",
 "why":"26인치 베이스 드럼이 밀리지 않게 고정하기 위해서였다."},
 why:"기사는 'Glitter Green' 키트라고 적었다(그린 스파클 아님). 후프 구멍은 '베이스 드럼을 고정하려고'일 뿐 라이저에 고정한다는 말은 없고, 라이저 구멍과 스네어 와이어를 누가 했는지도 나오지 않는다. '공연 중'도 기사에 없다."},
{id:"keith-moon-smothers-bass-drum", set:{"base.year":null},
 why:"1967은 TV 출연 연도이지 베이스 드럼의 제작 연도가 아니다(위키백과에 드럼 연식 없음). 개조 시점은 when 칸에 이미 있다."},
{id:"hisashi-flying-v-laser", set:{"base.note":"히사시가 쓴 깁슨 플라잉 V 두 종류(코리나 나뭇결 바디, 검은색 바디) 가운데 검은색 바디 쪽이다."},
 why:"위키백과는 '2種類'(두 종류)라고 적었고 두 대라고 하지 않았다."},
{id:"hide-army-panther", set:{"by":null},
 why:"위키백과는 개조를 수동형으로만 적고 누가 했는지 밝히지 않는다(조정은 PATA가 해 주기도 했다)."},
{id:"hide-amoeba", set:{"by":"hide 본인(그림)"},
 why:"로디에게 빌린 기타에 hide가 그림을 그린 것만 나오고, 브리지·배선 개조를 누가 했는지는 위키백과에 없다."},
{id:"hide-mg-x-paint", set:{"by":"hide 본인(그림)","used":"메이저 데뷔 초기의 주력 기타였다."},
 why:"『Jealousy』 시기에 썼다는 말은 위키백과 'ペイント' 항목에 없다. hide가 직접 한 것은 그림이고, 스위치 증설·스트랩 핀 이동을 누가 했는지는 나오지 않는다."},
{id:"hide-fernandes-jg-custom", set:{"mods.1.what":"컨트롤을 볼륨 하나로 줄였다. 빈 프런트 픽업 자리가 거슬리자 페르난데스가 케이블을 꽂으면 조명이 켜지는 장치와 가짜 배선을 넣었다."},
 why:"'아키하바라에서 사 온' 가짜 배선이라는 말은 위키백과에 없다."},
{id:"taki-esp-snapper", set:{"used":"SNAPPER CUSTOM이 나오기 전까지 썼다."},
 why:"위키백과는 'SNAPPER CUSTOMの登場まで使用'이라고만 적었고 주력이라고 하지 않았다."},
{id:"ohmura-m-seven-golden-moon", set:{"used":"SNAPPER-7의 서브 기타로 라이브에 종종 나왔다. 오무라의 트위터에 따르면 지금은 녹음 주력으로 쓰는 듯하며, 라이브에 나오는 일은 적다."},
 why:"위키백과는 '지금은 녹음 메인으로 쓰는 듯하고 등장 기회는 적다'고 적었다. '녹음 주력으로도'는 라이브 사용이 이어진다는 뜻으로 읽혀 출처와 어긋난다."},
{id:"yamanaka-cyclone-refinish", set:{"base.note":"2001년경부터 Fender Cyclone을 주력으로 썼고, 2011년 겨울 무렵부터는 Squier Cyclone을 쓴다."},
 why:"Squier Cyclone은 '使用'이라고만 적혀 있고 주력이라고 하지 않았다."},
{id:"nagaoka-telephantom", set:{"result":"テレファントム을 바탕으로 만든 일렉트릭 만돌린 'テレファントム マンドリン'과, 모양은 같고 스트랫 구조인 'ストラトファントム'도 Song Bird에서 만들었다."},
 why:"만돌린은 '텔레팬텀을 모티프로 만든' 것이지 같은 모양이라고 하지 않았다. 같은 모양이라고 한 것은 ストラトファントム뿐이다."},
{id:"nagaoka-songbird-thunderbolt", set:{"nick":"サンダーボルト (Thundervolt)"},
 why:"위키백과가 출전으로 든 리트 뮤직 기사 제목의 영문 표기는 'Thundervolt'다."},
{id:"takeshi-boris-rat-spi", set:{"mods.0.what":"소규모 페달 업체 Soul Power Instruments(S.P.I.)에 맡겨 개조했다. 구체적인 회로 변경은 기사에 없다."},
 why:"MusicRadar 기사는 S.P.I.를 'small effects pedal company'라고만 적었고 일본 업체라는 말은 없다."},
{id:"auerbach-ibanez-lawsuit-sg", set:{"base.note":"Premier Guitar는 첫 SG인 1961년형 Les Paul Custom을 본뜬 '로슈트 시대' 아이바니즈라고 적었다. 아우어바흐는 산 뒤에야 주니어 킴브로의 『All Night Long』에 나오는 것과 같은 로슈트 기타라는 것을 알았다."},
 why:"기사는 'All Night Long에 나오는 것과 같은 lawsuit guitar'라고 했을 뿐 그 음반에서 '들린다'고 하지 않았다."},
{id:"billie-joe-dookie-marshall-super-lead",
 set:{"used":"그린 데이의 1994년 앨범 「Dookie」 기타 녹음에 썼다. 암스트롱은 브리지에 Duncan JB를 단 Fernandes 스트랫형 기타를 이 앰프에 물렸다. Golub은 이 밖에도 그린 데이의 앰프들을 손봤다고 하며, Suhr는 암스트롱의 투어용 앰프 한 대의 회로도가 첫 시제품 앰프와 같았다고 말했다."},
 addSources:[{title:"Dookie - Wikipedia",url:"https://en.wikipedia.org/wiki/Dookie"}],
 why:"'Golub이 「Dookie」 투어용 마샬 몇 대를 같은 방식으로 개조했다'는 말은 기사에 없다(기사는 Golub이 그린 데이의 앰프들을 손봤고, 투어 앰프 하나의 회로도가 첫 시제품과 같았다고만 적었다). 녹음 연도 1993은 Guitar World 기사에 없어 Dookie 위키백과(녹음 1993년 9~10월)를 더했다."},
{id:"kerry-king-jcm800-the-beast", set:{
 "used":"1980년대 중반 킹이 손에 넣은 뒤 그의 라이브·녹음 주력 앰프가 됐다. JCM800 2203은 「Hell Awaits」·「Reign in Blood」·「Seasons in the Abyss」의 리듬 톤을 냈고, 지금도 슬레이어 무대 장비의 중심이다.",
 "result":"2005년 마샬이 이 헤드를 빌려 분석해 2203KK JCM800 시그니처 헤드를 만들었다. RGE-10의 EQ 곡선을 옮긴 'Assault' 노브와 노이즈 게이트를 넣고, 'Beast' 스위치로 둘을 켜게 했다."},
 why:"기사에서 세 앨범과 무대 장비의 중심이라는 말은 JCM800 2203 전반에 대한 것이고, 'The Beast'는 1980년대 중반에 손에 넣어 라이브·녹음 주력이 됐다고 적혀 있다. 2203KK가 KT88을 쓴다는 말은 기사에 없다(KT88은 킹의 마샬 이야기)."},
{id:"obrien-vox-ac30-petersen-steinhardt", set:{
 "why":"단일 채널로 바꾼 앰프는 소리가 무척 컸다. 오브라이언은 브라이언 메이는 유일한 기타리스트라 크게 올릴 수 있고 그것이 소리의 일부지만 자신에게는 맞지 않았다고 말했다.",
 "used":"라디오헤드에서 썼다. 인터뷰 전해에는 Fender Vibro King과 AC30을 함께 물려 썼으나, 음향 엔지니어 짐 워런이 소리가 너무 크다고 해 장비를 줄였다. 그래서 2017년 인터뷰 무렵에는 AC30을 덜 쓰고 Audio Kitchen 앰프를 썼다."},
 why:"'라디오헤드에서는 그렇게 크게 올릴 수 없었다', '오래 썼다'는 말은 기사에 없다. 기사는 'it wasn't working for me'라고만 했고, Vibro King과 함께 쓴 것은 '지난해' 일이다."},
{id:"keel-arredondo-50w-marshalls", set:{
 "mods.0.what":"José Arredondo가 개조했다. 제이의 앰프에는 프리앰프 진공관을 하나 더 넣고 풀 노브를 달아, 노브를 당기면 볼륨은 줄지만 게인은 그대로 남게 했다. 50W 모델은 Arredondo가 잘 손대지 않던 것으로, 이 두 대는 그가 개조한 첫 50W 마샬 가운데 하나였다. 제이는 그 까닭을, Arredondo가 보통 오래된 마샬의 트랜스포머와 부품을 새 마샬에 옮겨 넣었는데 50W는 그만큼 오래된 모델이 없어 부품을 구할 수 없었기 때문일 것이라고 짐작했다."},
 why:"기사에서 '오래된 마샬의 트랜스포머를 옮겨 넣었다'는 것은 Arredondo의 일반적인 방식이고, 50W는 그 부품을 구할 수 없었을 것이라는 제이의 추측으로 나온다. 이 앰프에 실제로 한 개조는 프리앰프 진공관 추가와 풀 노브다."},
{id:"gilmour-stratocaster-elite-charvel", set:{
 "used":"CBS Fender UK 창고(엔필드)에서 57V·62V 스트랫, 52V 텔레캐스터와 함께 직접 골라 1984년 1월 31일 받았다. 1984년 About Face 투어에 블랙 스트랫의 예비 기타로 가져갔고, 이후 스튜디오용으로 뒀다."},
 why:"크리스티 설명에는 기타를 받은 날(1984년 1월 31일)만 있고, 창고에서 고른 것이 1월이라는 날짜는 없다."},
{id:"gilmour-cream-strat-57v", set:{
 "mods.0.what":"EMG SA 픽업과 SPC·EXG 톤 컨트롤을 달아 잡음 간섭을 없앴다. 케이스 라벨에는 'EMG+STAINLESS S. FRETS'라고 적혀 있다.",
 "why":"픽업 교체는 잡음 간섭을 없애려는 것이었다. 넥 교환은 블랙 스트랫을 2006년 솔로 앨범 On an Island 녹음에 쓰려고 급히 새 넥이 필요했기 때문이다."},
 why:"크리스티 설명은 'to eliminate noisy audio interference'라고만 했고 '무대' 잡음이라고 하지 않았다."},
{id:"atkins-gibson-l10-dearmond", set:{
 "mods.1.what":"플로팅 DeArmond 픽업을 달았다. Premier Guitar는 앳킨스가 가진 거의 모든 기타를 이렇게 개조했다고 적었다."},
 addSources:[{title:"Chet Atkins - Wikipedia",url:"https://en.wikipedia.org/wiki/Chet_Atkins"}],
 why:"기사는 '거의 모든 기타를 개조했다'고 했을 뿐 모든 기타에 DeArmond를 달았다고 하지 않았고, '상판에 구멍을 내지 않는'이라는 설명도 기사에 없다. 1940년대는 기사에 없어, 첫 라디오 활동(1942년 WNOX)과 첫 녹음(1946년)을 적은 위키백과를 더했다."},
{id:"gary-moore-1963-telecaster", set:{
 "mods.0.what":"무어가 사기 전에 누군가 후대 넥으로 바꿔 놓았다. Bonhams의 스티브 클라크는 넥의 프렛(2.12mm)이 원래 것으로 보인다고 했다. 점보 프렛을 단 무어의 다른 기타 대부분과 다르다."},
 why:"기사에서 원래 프렛이라는 것은 클라크의 판단('look like original frets')이다. 다른 기타들도 '대부분'이 점보 프렛이었다고 했다."},
{id:"marr-white-stratocaster-1962", set:{
 "mods.0.what":"이전 소유자는 Sweet Sensation의 게리 쇼너시였다. 기타는 1970년대에 5단 픽업 셀렉터와, 이와 병렬로 단 5단 스위치 하나를 더 다는 개조를 거쳤다. 두 번째 스위치는 마가 사기 전에 이미 기능이 끊겨 있었다.",
 "mods.3.what":"1987년 무렵 복제용으로 로저 기핀에게 보낸 것으로 알려진 원래 슬래브 보드 넥은 돌아오지 않았고, 이름 모를 넥(아마 기핀 복제 넥)을 달았다. 복원 때 1960년대 초 넥으로 바꿨다.",
 "by":"도장과 복원은 빌 퍼플릿(이중 스위치는 마가 사기 전인 1970년대 개조)"},
 why:"크리스티 설명에 따르면 1970년대 개조로 5단 셀렉터와 병렬 5단 스위치가 함께 들어갔다. 누가 했는지, 쇼너시 소유 때였는지는 나오지 않는다. 넥을 기핀에게 보낸 일은 'It's believed'로 적혀 있다."}
];
require("fs").writeFileSync("/tmp/claude-0/s/355711483429/scratchpad/mod/audit/fix2.json", JSON.stringify(fixes,null,1));
const a=require("/tmp/claude-0/s/355711483429/scratchpad/mod/audit/set2.json");const ids=new Set(a.map(e=>e.id));
for(const f of fixes){ if(!ids.has(f.id)) console.log("BAD ID",f.id);
 const e=a.find(x=>x.id===f.id);
 for(const k of Object.keys(f.set||{})){ const p=k.split("."); let o=e; for(const q of p.slice(0,-1)) o=o?.[q]; if(o===undefined) console.log("BAD PATH",f.id,k); }}
console.log(fixes.length);
