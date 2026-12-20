const pats={
 '이(가)류':/[이은을와]\((가|는|를|과)\)/g,
 '되어진/되어졌':/되어[진졌지]/g,
 '에 의해':/에 의해/g,
 '에 있어서':/에 있어서/g,
 '그것은/그것이':/그것[은이을]/g,
 '것이 가능':/것이 가능/g,
 '를 가지고 있':/[을를] 가지고 있/g,
 '가지고 있는':/가지고 있는/g,
 '중 하나이다':/중 하나이다/g,
 '마침표 중복':/[가-힣]\.\./g,
 '공백 중복':/[가-힣]  +[가-힣]/g,
 '공백+마침표':/[가-힣] \./g,
 '영문 문장 잔재':/\b(the|and|was|were|used|with)\b [a-z]/g,
 '~하였다':/하였다/g,
 '~되었다(빈도)':/되었다/g,
 '적인 ':/[가-힣]적인 [가-힣]/g,
 '~를 통해':/[을를] 통해/g,
 '사용되':/사용되/g,
 '이용하':/이용하/g,
 '것으로 알려':/것으로 알려/g,
 '라고 한다':/라고 한다/g,
 '~에서의':/에서의/g,
 '~으로의/로의':/으?로의/g,
 '~에게서':/에게서/g,
 '함께하':/함께하/g,
 '의 의':/의 [가-힣]+의 [가-힣]+의/g,
};
const fs=require('fs');
for(const f of process.argv.slice(2)){const txt=[];const walk=(o)=>{if(typeof o==='string'){if(/[가-힣]/.test(o))txt.push(o)}else if(o&&typeof o==='object')for(const v of Object.values(o))walk(v)};walk(JSON.parse(fs.readFileSync(f)));
 const all=txt.join('\n');console.log('##',f,txt.length);
 for(const [k,re] of Object.entries(pats)){const m=all.match(re);if(m)console.log(k.padEnd(14),m.length)}}
