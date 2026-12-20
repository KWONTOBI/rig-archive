const fs=require('fs');const files=fs.readdirSync('.').filter(f=>/^out-.*\.json$/.test(f));
const F={
'satriani-marshall-jvm410h-proto':m=>{m.when='2009~2010';m.approx=true;m.result='이 개조 JVM들은 새트리아니 시그니처 앰프 JVM410HJS의 프로토타입이 됐다. 새트리아니는 MusicRadar 인터뷰(2012)에서 연구개발이 2009년 Chickenfoot 첫 투어 때 시작됐다고 말했다. 제품은 2012년 3월 Musikmesse에서 공개됐다.';m.sources.push({title:'Interview: Joe Satriani on his new Marshall JVM410HJS signature amp - MusicRadar',url:'https://www.musicradar.com/news/guitars/interview-joe-satriani-on-his-new-marshall-jvm410hjs-signature-amp-537128'})},
'townshend-sound-city-l100-reeves':m=>{m.mods[0].what=m.mods[0].what.replace("위키백과는 타운젠드의 요청에 따른 개조가 DR103 Custom 100이 됐다고 적었지만, 구체적인 회로 변경 내용은 나오지 않는다.","구체적인 회로 변경 내용은 자료에 나오지 않는다.");m.result='리브스의 Sound City 계약이 끝난 뒤 이 개조 L100은 Hiwatt 이름으로 팔렸다. 어느 모델로 이어졌는지는 위키백과 문서마다 다르다. Hiwatt 문서는 DR103 Custom 100, 더 후의 장비 문서는 CP103이라고 적는다.'},
'page-number-two-lp':m=>{m.result=m.result.replace("'Number Two' 복각판 325대를","'Number Two' 복각판을")},
'geddy-lee-1972-jazz':m=>{m.result='2013년 펜더 커스텀숍이 한정판 \'Limited Geddy Lee 1972 Jazz Bass\'(Badass II 브리지 포함)를 냈다.'},
'green-moore-greeny':m=>{m.result=m.result.replace("2010년 Collector's Choice 복각판","2010년 복각판")},
'clarence-white-bbender-telecaster':m=>{m.base.note='선버스트. 연식은 Guitar Player 기준 1954년이고, 위키백과의 B-Bender 문서는 1956년형이라고 적는다.';if(!m.sources.some(s=>/B-Bender/.test(s.url)))m.sources.push({title:'B-Bender - Wikipedia',url:'https://en.wikipedia.org/wiki/B-Bender'})},
'george-duke-dyno-rhodes':m=>{m.when='1974년 이후(위키백과는 1970년대 후반~1980년대라고 적는다)'},
};
let n=0;for(const f of files){const a=JSON.parse(fs.readFileSync(f,'utf8'));let ch=0;for(const m of a)if(F[m.id]){F[m.id](m);ch++;n++;console.log('fixed',m.id,f)}if(ch)fs.writeFileSync(f,JSON.stringify(a,null,1))}
console.log(n);
