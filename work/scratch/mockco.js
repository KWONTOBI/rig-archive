// TEST-ONLY mock for UI testing; never written into data/
const gearco=JSON.parse(require('fs').readFileSync(__dirname+'/co/gearco.json','utf8'));
const C=(id,name,ko,kinds,o)=>Object.assign({id,name,ko,kinds,country:'미국',city:'',founded:1946,ended:null,status:'active',founders:[],blurb:'테스트 설명',owners:[],people:[],timeline:[],links:[],firsts:[],sources:[{title:'test',url:'https://example.com'}]},o);
module.exports={companies:[
 C('fender','Fender','펜더',['guitar','bass','amp'],{founders:['Leo Fender'],people:[{name:'Leo Fender',ko:'레오 펜더',role:'창업자',note:'테스트'}],timeline:[{y:1950,t:'테스트 텔레캐스터',kind:'product',match:['Telecaster'],by:'Leo Fender'},{y:1954,t:'테스트 스트랫',kind:'product',match:['Stratocaster','Strat'],by:'Leo Fender'},{y:1965,t:'CBS 인수',kind:'corp'}],links:[{to:'music-man',rel:'people',y:1974,note:'t'},{to:'marshall',rel:'influence',y:1962,note:'t'}],owners:[{from:1965,to:1985,name:'CBS'}]}),
 C('music-man','Music Man','뮤직맨',['guitar','bass','amp'],{founded:1974,timeline:[{y:1976,t:'스팅레이',kind:'product',match:['StingRay'],by:'Leo Fender'}],links:[{to:'gl',rel:'people',y:1979}]}),
 C('gl','G&L','G&L',['guitar','bass'],{founded:1979}),
 C('marshall','Marshall','마샬',['amp'],{country:'영국',founded:1962,people:[{name:'Ken Bran',role:'엔지니어'}],timeline:[{y:1962,t:'JTM45',kind:'first',match:['JTM45'],by:'Ken Bran'}]}),
 C('rhodes','Rhodes','로즈',['keys'],{founded:1959,ended:1987,status:'revived'}),
 C('ace-tone','Ace Tone','에이스톤',['keys'],{country:'일본',founded:1960,ended:1972,status:'defunct',links:[{to:'roland',rel:'people',y:1972}]}),
 C('roland','Roland','롤랜드',['synth','keys'],{country:'일본',founded:1972,links:[{to:'boss',rel:'child',y:1973}]}),
 C('boss','Boss','보스',['effect'],{country:'일본',founded:1973,links:[{to:'roland',rel:'parent',y:1973}],timeline:[{y:1977,t:'OD-1',kind:'product',match:['OD-1','DS-1']}]}),
 C('zildjian','Zildjian','질젼',['cymbal'],{founded:1623,country:'튀르키예'})],
 firsts:[{id:'first-amp',group:'amp',title:'최초의 테스트 앰프',y:1932,approx:true,product:'Test',company:'rickenbacker',companyName:'Rickenbacker',people:[{name:'George Beauchamp'}],t:'테스트',rivals:[{y:1928,what:'x',note:'y'}],match:['Deluxe'],sources:[]},
  {id:'first-st',group:'guitar',title:'솔리드',y:1950,product:'Esquire',company:'fender',people:[{name:'Leo Fender',ko:'레오 펜더'}],t:'t',rivals:[],match:['Telecaster'],sources:[]}],
 gearco};
