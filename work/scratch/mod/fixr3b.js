const fs=require('fs');const files=fs.readdirSync('.').filter(f=>/^out-.*\.json$/.test(f));
const F={
'frehley-light-up-les-paul':m=>{m.by="키스의 특수 효과 기타를 만든 엔지니어 John Elder Robison(전자 장치 설계), 롱아일랜드 기타 제작자 Steve Carr(프렛·셋업)"},
'clapton-blackie':m=>{m.by="위키백과는 내슈빌 루시어 Ted Newman Jones가 조립했다고 적지만, Guitar World는 이것이 클랩튼이 직접 말하는 이야기와 다르다고 썼다";if(!m.sources.some(s=>/newman-guitars/.test(s.url)))m.sources.push({title:'Newman guitars history and comeback - Guitar World',url:'https://www.guitarworld.com/features/newman-guitars-history-comeback'})},
'entwistle-explorer-bird':m=>{m.by="엔트위슬 측(만든 사람은 인용한 자료에 나오지 않는다)"},
'flick-maestro-fz1-tone-bender':m=>{if(!/부인/.test(m.result||''))m.result=(m.result||'')+' 다만 위키백과의 Tone Bender 문서에 따르면 플릭은 자기 FZ-1이 개조됐다는 이야기를 부인했고, 세션 기타리스트 빅 짐 설리번은 자기가 Hurst에게 개조를 부탁했다고 말한다.'},
'frehley-rocket-lp':m=>{m.by="로켓 장치 설계는 Steve Carr(Guitar World). John Elder Robison은 블로그에서 키스의 로켓 기타도 자기가 설계했다고 적어 엇갈린다";if(!m.sources.some(s=>/jerobison/.test(s.url)))m.sources.push({title:'The KISS guitars, now and then - John Elder Robison',url:'https://jerobison.blogspot.com/2012/07/the-kiss-guitars-now-and-then-in-words.html'})},
};
let n=0;for(const f of files){const a=JSON.parse(fs.readFileSync(f,'utf8'));let ch=0;for(const m of a)if(F[m.id]){F[m.id](m);ch++;n++;console.log('fixed',m.id,f)}if(ch)fs.writeFileSync(f,JSON.stringify(a,null,1))}
