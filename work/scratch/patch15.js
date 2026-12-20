const fs=require('fs');const f='/home/user/rig-archive/index.html';let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw new Error('not unique: '+a.slice(0,80));s=s.replace(a,()=>b)};
// state + init
rep(`let MODS=[],MODM={},MODA={},MODG={},MF={cat:'all',t:'all',r:'all',q:''};`,
`let MODS=[],MODM={},MODA={},MODG={},MF={cat:'all',t:'all',r:'all',q:''},TECH=[],TECHM={},TECHOF={},M2P=[],M2PM={},M2K='all';
const TKIND={amp:'앰프',guitar:'기타',bass:'베이스',fx:'이펙터',keys:'건반',drum:'드럼',mixed:'여러 분야'};
const PKIND={brand:'회사가 됨',model:'정식 모델',signature:'시그니처',replica:'복각',feature:'부품·기능'};
const myear=m=>{const r=String(m.when||'').match(/(?:18|19|20)\\d\\d/);return r?+r[0]:null};`);
rep(`for(const g of m.gear||[])(MODG[g]=MODG[g]||[]).push(m)}const n=$('#modN');`,
`for(const g of m.gear||[])(MODG[g]=MODG[g]||[]).push(m)}
 TECH=(d.techs||[]).filter(t=>t&&t.id&&t.name);TECHM={};TECHOF={};for(const t of TECH){TECHM[t.id]=t;t.mods=(t.mods||[]).filter(id=>MODM[id]);for(const id of t.mods)(TECHOF[id]=TECHOF[id]||[]).push(t)}
 M2P=(d.m2p||[]).filter(x=>x&&x.id&&x.to).sort((p,q)=>(p.y_prod||p.y_mod||9999)-(q.y_prod||q.y_mod||9999));M2PM={};for(const x of M2P)if(x.mod&&MODM[x.mod])(M2PM[x.mod]=M2PM[x.mod]||[]).push(x);
 const n=$('#modN');`);
// openCo routing
rep(`else if(h==='quiz')quizPage();`,`else if(h==='quiz'||h==='quiz/mod'){QK=h==='quiz/mod'?'mod':'rig';quizPage()}`);
rep(`else if(h==='mod'||h.startsWith('mod/')){if(MODM[h.slice(4)])modPage(MODM[h.slice(4)]);else modHome()}`,
`else if(h==='mod/tech')techHome();
 else if(h.startsWith('mod/tech/')&&TECHM[h.slice(9)])techPage(TECHM[h.slice(9)]);
 else if(h==='mod/line')lineHome();
 else if(h==='mod'||h.startsWith('mod/')){if(MODM[h.slice(4)])modPage(MODM[h.slice(4)]);else modHome()}`);
// chips
rep(`if(nk==='play'){chips.innerHTML=[['quiz','누구의 rig일까'],['vs','두 뮤지션 rig 비교']].map(([k,t])=>\`<button class="chip" data-go="\${k}" aria-pressed="\${coCur.split('/')[0]===k}">\${t}</button>\`).join('');return}`,
`if(nk==='play'){chips.innerHTML=[['quiz','누구의 rig일까'],...(MODS.length?[['quiz/mod','누구의 개조 악기일까']]:[]),['vs','두 뮤지션 rig 비교']].map(([k,t])=>\`<button class="chip" data-go="\${k}" aria-pressed="\${k==='vs'?/^vs/.test(coCur):coCur===k}">\${t}</button>\`).join('');return}`);
rep(`<button class="chip" data-go="mod">전체 목록</button>\`+`,`<button class="chip" data-go="mod">전체 목록</button>\`+(TECH.length?\`<button class="chip" data-go="mod/tech" aria-pressed="\${/^mod\\/tech/.test(coCur)}">손본 사람들</button>\`:'')+(M2P.length?\`<button class="chip" data-go="mod/line" aria-pressed="\${coCur==='mod/line'}">개조에서 제품으로</button>\`:'')+`);
fs.writeFileSync(f,s);console.log('ok')
