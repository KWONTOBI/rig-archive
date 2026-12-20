const W={t:"Boss SD-1 - Wikipedia",u:"https://en.wikipedia.org/wiki/Boss_SD-1"};
const GW={t:"Boss overdrive pedals: what you need to know - Guitar World (Rod Brakes, 2021)",u:"https://www.guitarworld.com/features/boss-analog-overdrive-pedals"};
const WD={t:"Boss DS-1 - Wikipedia",u:"https://en.wikipedia.org/wiki/Boss_DS-1"};
const BD={t:"All About the DS-1: The Benchmark BOSS Distortion - BOSS Articles",u:"https://articles.boss.info/all-about-the-ds-1-the-benchmark-boss-distortion/"};
const MR={t:"In praise of: Boss DS-1 Distortion - MusicRadar",u:"https://www.musicradar.com/news/guitars/in-praise-of-boss-ds-1-distortion-620822"};
const S=(...a)=>a.map(x=>({title:x.t,url:x.u}));
const N=(id,name,y,t,match,src,extra={})=>Object.assign({id,name,y},extra.approx?{approx:true}:{},{co:"boss",coName:null,by:[],t,match,sources:S(...src)});
const E=(from,to,rel,y,t,src)=>({from,to,rel,y,t,sources:S(...src)});
const f={
 id:"boss-od1-sd1-ds1",
 title:"BOSS OD-1, SD-1과 DS-1",
 group:"drive",
 blurb:"1977년 BOSS 첫 컴팩트 페달 중 하나인 OD-1은 비대칭 소프트 클리핑 오버드라이브의 본보기가 되었고, 1981년 SD-1이 그 회로를 이어받았다. 1978년의 DS-1은 하드 클리핑 디스토션으로 따로 계보를 이루며, 자료에는 두 회로가 서로 이어졌다는 설명이 없어 가지를 나눠 두었다.",
 nodes:[
  N("boss-od1","BOSS OD-1 OverDrive",1977,"BOSS의 첫 소프트 클리핑 오버드라이브로, 1977년 PH-1, SP-1과 함께 나왔다. 대형 케이스였던 DB-5 Driver의 뒤를 이었고 1985년까지 만들었다. 비대칭 클리핑을 쓴 이 회로는 뒤에 나온 오버드라이브 페달들의 본보기가 되었다.",["OD-1"],[W,GW,BD]),
  N("boss-sd1","BOSS SD-1 Super OverDrive",1981,"OD-1의 비대칭 클리핑 회로(양쪽에 다이오드 두 개, 음쪽에 하나)를 바탕으로 톤 노브를 더하고 게인을 높였다. Ibanez Tube Screamer와 겨루려고 내놓았으며 1981년부터 지금까지 계속 만들고 있다.",["SD-1"],[W,GW]),
  N("boss-od2","BOSS OD-2 Turbo OverDrive",1985,"노브 네 개짜리 오버드라이브로, 1985년 OD-1 자리를 대신했다.",["OD-2 Turbo"],[GW]),
  N("boss-od2r","BOSS OD-2R Turbo OverDrive",1994,"OD-2를 이어받아 리모트 스위치를 쓸 수 있게 한 판. 1999년에 단종됐다.",["OD-2R"],[GW]),
  N("boss-sd1w","BOSS SD-1W Super OverDrive (Waza Craft)",2014,"고급 부품을 쓰고 Custom 모드를 더한 Waza Craft 판.",[],[W,GW]),
  N("boss-sd1-40th","BOSS SD-1 40주년판",2021,"색 배치를 뒤집은 40주년 기념판.",[],[W]),
  N("boss-ds1","BOSS DS-1 Distortion",1978,"트랜지스터 부스트단과 하드 클리핑 다이오드를 단 게인단, 톤 컨트롤로 되어 있다. 처음에는 옵앰프가 아닌 Toshiba TA7136AP 프리앰프 칩을 썼고, 1994년 Rohm BA728N, 2000년 Mitsubishi M5223AL로 바뀌었다. 1988년 생산지가 일본에서 대만으로 옮겨졌다. BOSS는 150만 대 넘게 팔렸다고 밝힌다.",["DS-1"],[WD,BD,MR]),
  N("boss-ds2","BOSS DS-2 Turbo Distortion",1987,"두 가지 모드를 가진 디스토션. Turbo I은 DS-1에 가깝고, Turbo II는 게인단을 하나 더하고 중음을 올린다. Kurt Cobain과 John Frusciante가 썼다.",["DS-2"],[WD,BD]),
  N("boss-ds1x","BOSS DS-1X Distortion",2014,"입력 신호를 실시간으로 분석하는 디지털 Multi-Dimensional Processing을 DS-1 소리에 더했다. 원래 DS-1의 은색 배터리 덮개 나사를 되살렸다.",[],[BD,MR]),
  N("boss-ds1-4a","BOSS DS-1-4A (40주년판)",2018,"DS-1 40주년 기념판으로, 검은 몸체에 금색 글씨를 썼다. (2017년설도 있음)",[],[BD,WD]),
  N("boss-ds1w","BOSS DS-1W Distortion (Waza Craft)",2022,"개별 부품으로 아날로그 회로를 새로 고친 Waza Craft 판으로, Standard와 Custom 두 모드가 있다. (2023년설도 있음)",[],[BD,WD])
 ],
 edges:[
  E("boss-od1","boss-sd1","derived",1981,"SD-1은 OD-1의 비대칭 클리핑 회로를 바탕으로 톤 노브를 더하고 게인을 높였다.",[W,GW]),
  E("boss-od1","boss-od2","variant",1985,"1985년 OD-2가 OD-1의 자리를 대신했다. 회로가 어떻게 이어지는지는 자료에 나오지 않는다.",[GW]),
  E("boss-od2","boss-od2r","variant",1994,"리모트 스위치를 쓸 수 있는 OD-2R이 OD-2를 대신했다.",[GW]),
  E("boss-sd1","boss-sd1w","variant",2014,"Waza Craft로 고쳐 낸 판.",[W,GW]),
  E("boss-sd1","boss-sd1-40th","reissue",2021,"색만 바꾼 40주년 기념판.",[W]),
  E("boss-ds1","boss-ds2","variant",1987,"DS-2의 Turbo I 모드는 DS-1에 가까운 소리를 낸다.",[BD]),
  E("boss-ds1","boss-ds1x","derived",2014,"DS-1 소리에 디지털 처리를 더한 판.",[BD,MR]),
  E("boss-ds1","boss-ds1-4a","reissue",2018,"40주년 기념판.",[BD]),
  E("boss-ds1","boss-ds1w","variant",2022,"Waza Craft로 아날로그 회로를 새로 고친 판.",[BD])
 ],
 sources:S(W,GW,BD,WD)
};
require('fs').writeFileSync('fam/10-boss.json',JSON.stringify(f,null,1));
