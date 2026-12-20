const fs=require('fs');
const out=[
{
 id:"yoon-hang-ki-keyboys-banjo-drum",
 artist:null, artistName:"Yoon Hang-ki", artistKo:"윤항기", nick:null, cat:"drum",
 base:{maker:null, model:"밴조", year:null, note:"윤항기가 청계천 고물상에서 구한 밴조다. 제조사와 모델은 기사에 나오지 않는다."},
 mods:[
  {type:"body", what:"드럼을 살 돈이 없어 밴조를 세숫대야 받침대에 얹어 드럼 대신 두드렸다. 조선일보 인터뷰에서는 밴조를 잘라 걸쳐 놓았다고 했다."},
  {type:"hardware", what:"심벌즈 대신 바라를 사서 세숫대 받침대에 용접해 붙였다(헤럴드경제)."}
 ],
 by:"윤항기 본인", when:"1963", approx:true,
 why:"드럼을 살 돈이 없었다.",
 used:"윤항기는 이것을 '키보이스 첫 드럼'이라고 했다. 키보이스는 1963년 차중락·차도균·윤항기·김홍탁·옥성빈으로 결성됐다.",
 fate:null, result:null,
 note:"두 기사의 묘사가 조금 다르다. 헤럴드경제(2026)는 밴조를 달고 바라를 용접해 붙였다고 썼고, 조선일보(2024)는 세숫대야 받침대에 밴조를 잘라 걸쳐 놓았다고 썼다. 같은 자리에서 윤항기는 베이스 차도균이 사촌의 첼로를 가져와 개조해 베이스로 썼다고 말했지만, 어떻게 고쳤는지는 나오지 않는다. 시기는 결성 연도(1963)를 따른 추정이다.",
 region:"kr",
 sources:[
  {title:"‘65주년 헌정’ 윤항기의 대중음악사적 의미 - 헤럴드경제, 2026-10-07", url:"https://biz.heraldcorp.com/article/10895424"},
  {title:"윤복희와 대상 타고 오열했던 서울가요제 음반… ‘여러분’은 영원한... - 조선일보, 2024-04-23", url:"https://www.chosun.com/culture-life/culture_general/2024/04/23/I3O6LC7TYRGCJOEAWPVCF3CRUI/"}
 ]
},
{
 id:"mukimuki-gujanggujang-janggu",
 artist:null, artistName:"Mukimuki Manmansu (Muki)", artistKo:"무키무키만만수 무키", nick:"구장구장", cat:"drum",
 base:{maker:null, model:"장구", year:null, note:"국악 타악기 장구다. 어떤 장구였는지는 기사에 나오지 않는다."},
 mods:[
  {type:"body", what:"장구를 가로로 메지 않고 세로로 바닥에 세웠다. 윗면은 스틱으로 치고 아랫면은 킥드럼처럼 발로 쳤다."},
  {type:"hardware", what:"장구에 심벌즈를 붙였다. 한겨레21은 페달과 심벌까지 갖춘 악기라고 썼다."}
 ],
 by:"무키 본인", when:"2011", approx:false,
 why:"드럼을 한 달 배운 무키가 만수와 학교 '쓰레빠 음악회'에 나가려고 드럼 대신 만들었다. 팀은 음악회 사흘 전에 급조됐다.",
 used:"2011년 5월 한국예술종합학교 앞 거리 음악회에서 처음 썼고, 그 공연 영상이 트위터와 유튜브로 퍼졌다. 이후 무키무키만만수 활동 내내 어쿠스틱 기타(만수)와 구장구장 2인 편성으로 공연했다.",
 fate:null, result:null,
 note:"첫 무대에서 산울림의 '내가 고백을 하면 깜짝 놀랄 거야'를 부르던 중 구장구장에 달린 심벌즈가 뒤집어졌다고 한다.",
 region:"kr",
 sources:[
  {title:"감히 상상 못한 ‘개똥밴드’ 쾌감 보장 안드로메다로! - 한겨레, 2012", url:"https://www.hani.co.kr/arti/culture/music/545072.html"},
  {title:"벽을 눕히면 다리 - 한겨레21, 2014-01-01", url:"https://h21.hani.co.kr/arti/culture/culture_general/36113.html"}
 ]
},
{
 id:"geomungo-factory-damhyeongeum",
 artist:null, artistName:"Geomungo Factory", artistKo:"거문고팩토리", nick:"담현금", cat:"other",
 base:{maker:null, model:"거문고", year:null, note:"전통 거문고다. 제작자는 기사에 나오지 않는다."},
 mods:[
  {type:"body", what:"거문고를 1m로 잘라 짧게 만들고, 허리에 매거나 기타처럼 메고 연주하는 '담현금'으로 바꿨다."},
  {type:"pickup", what:"이정석은 6현 거문고에 전자 음향 픽업 장치를 단 전자 거문고를 주로 쓴다(서울신문, 2021)."},
  {type:"other", what:"이 밖에 줄 수를 늘리고 안족을 세운 실로폰 거문고, 첼로처럼 세워 활로 켜는 첼로 거문고도 만들었다."}
 ],
 by:"거문고팩토리 단원들. 전통악기를 만드는 인간문화재와 기타 수리점 등을 찾아다니며 만들었다.",
 when:"2006", approx:false,
 why:"음량이 작아 국악 합주에서 밀려나던 거문고를 연주자가 직접 매력 있는 소리로 만들어 보이려고 했다.",
 used:"2006년 9월 한국예술종합학교 연극원 소극장 블랙박스 공연 '거문고 이야기를 만나다'에서 1m로 줄인 거문고를 메고 나왔다. 2010년 음반 《메타모퍼시스》를 냈고, 2012년 그리스 워멕스(WOMEX) 공식 쇼케이스에 섰다.",
 fate:null, result:null,
 note:"원래 거문고 길이를 한겨레는 1m50㎝, 서울신문은 160~170㎝라고 적어 서로 다르다. 첫 공연 때 원로 국악인들에게 '전통을 훼손했다'는 비판을 받았다고 한다. 2012년 당시 단원은 거문고 이정석·유미영·정인령, 가야금 김선아였다.",
 region:"kr",
 sources:[
  {title:"기타야 첼로야? 거문고의 무한도전 - 한겨레, 2012-10-18", url:"https://www.hani.co.kr/arti/culture/music/556489.html"},
  {title:"“합주서 거문고 왕따 싫어, 첼로 거문고 만들었죠” - 서울신문, 2014-03-06", url:"http://www.seoul.co.kr/news/newsView.php?id=20140306019002"},
  {title:"[허백윤의 아니리] 도전과 노력이 빚어낸 콘체르토 - 서울신문, 2021-02-22", url:"https://www.seoul.co.kr/news/newsView.php?id=20210222027019"}
 ]
}];
const p='/tmp/claude-0/s/355711483429/scratchpad/mod/out-R4-kr.json';
fs.writeFileSync(p,JSON.stringify(out,null,1));
const a=JSON.parse(fs.readFileSync(p));console.log(a.length,a.map(x=>x.id).join(', '));
