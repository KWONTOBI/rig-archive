const fs=require('fs');const f='/home/user/rig-archive/index.html';let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw new Error('not unique: '+a.slice(0,80));s=s.replace(a,()=>b)};
// ---------- modHome: banners + tech cards
rep(`${'$'}{tech.length?\`<section class="sec"><h3>여러 뮤지션의 장비를 손본 사람들</h3>`,
`${'$'}{TECH.length||M2P.length?\`<div class="mbn">\${TECH.length?\`<button class="kb" data-go="mod/tech"><small>인물</small><b>개조를 맡은 사람들 · \${TECH.length}명</b><span>앰프 기술자, 기타 테크니션, 루시어. 누가 어떤 뮤지션의 소리를 만졌는지 모았습니다.</span><em>보러 가기 →</em></button>\`:''}\${M2P.length?\`<button class="kb" data-go="mod/line"><small>계보</small><b>개조에서 제품으로 · \${M2P.length}건</b><span>뮤지션의 개조가 정식 모델, 시그니처, 새 회사로 이어진 과정을 연도순으로 봅니다.</span><em>보러 가기 →</em></button>\`:''}<button class="kb" data-go="quiz/mod"><small>퀴즈</small><b>누구의 개조 악기일까</b><span>원래 제품과 바꾼 점만 보고 주인을 맞혀 보세요.</span><em>풀러 가기 →</em></button></div>\`:''}
 ${'$'}{tech.length&&!TECH.length?\`<section class="sec"><h3>여러 뮤지션의 장비를 손본 사람들</h3>`);
// ---------- modPage additions
rep(` ${'$'}{m.used?\`<section class="sec"><h3>어디에 썼나</h3>`,
` ${'$'}{(TECHOF[m.id]||[]).length?\`<div class="cps" style="margin-top:12px">\${TECHOF[m.id].map(t=>\`<button class="chip2" data-go="mod/tech/\${esc(t.id)}">\${esc(t.ko||t.name)} 인물 페이지 →</button>\`).join('')}\${myear(m)&&myear(m)>=Y0&&myear(m)<=Y1?\`<button class="chip2" data-go="year/\${myear(m)}">\${myear(m)}년으로 타임머신 →</button>\`:''}</div>\`:myear(m)&&myear(m)>=Y0&&myear(m)<=Y1?\`<div class="cps" style="margin-top:12px"><button class="chip2" data-go="year/\${myear(m)}">\${myear(m)}년으로 타임머신 →</button></div>\`:''}
 ${'$'}{m.used?\`<section class="sec"><h3>어디에 썼나</h3>`);
rep(` ${'$'}{(m.gear||[]).filter(g=>GEAR[g]).length?\`<section class="sec"><h3>아카이브 장비 카드</h3>`,
` ${'$'}{(M2PM[m.id]||[]).length?\`<section class="sec"><h3>이 개조가 제품이 되기까지</h3><ul class="ltl">\${M2PM[m.id].map(x=>lineItem(x,true)).join('')}</ul></section>\`:''}
 <section class="sec"><h3>지금 중고로 구하려면</h3><p class="lead">개조 전 원래 모델\${(M2PM[m.id]||[]).length?'과 이 개조를 옮긴 제품':''}의 매물을 찾아봅니다. 링크는 검색 결과로 이어집니다.</p>
  <div class="mpl"><div><b>원래 모델</b> <span class="small">\${esc(mq(m))}</span><div class="links">\${links(mq(m))}</div></div>\${(M2PM[m.id]||[]).map(x=>\`<div><b>\${esc(PKIND[x.kind]||'제품')}</b> <span class="small">\${esc(x.to)}</span><div class="links">\${links(x.to)}</div></div>\`).join('')}</div></section>
 ${'$'}{(m.gear||[]).filter(g=>GEAR[g]).length?\`<section class="sec"><h3>아카이브 장비 카드</h3>`);
// ---------- new functions after modSec
rep(`function modSec(a){`,`const mq=m=>[m.base&&m.base.maker,m.base&&m.base.model].filter(Boolean).join(' ').replace(/\\([^)]*\\)/g,'').replace(/[가-힣·]+/g,' ').replace(/\\s+/g,' ').trim()||modBase(m);
function techCard(t){const n=t.mods.length;return \`<button class="mc" data-go="mod/tech/\${esc(t.id)}"><span class="mcb">\${esc(TKIND[t.kind]||'기술자')}\${t.life?' · '+esc(t.life):''}\${t.base?' · '+esc(t.base):''}</span><b>\${esc(t.ko||t.name)}</b><span class="mca">\${t.ko&&t.ko!==t.name?esc(t.name)+' · ':''}\${esc(t.role||'')}</span>\${n?\`<span class="mts"><span class="mt">개조 기록 \${n}건</span>\${(t.clients||[]).length?\`<span class="mt">뮤지션 \${t.clients.length}명</span>\`:''}</span>\`:''}</button>\`}
function techHome(){const g={};for(const t of TECH)(g[t.kind]=g[t.kind]||[]).push(t);
 for(const k in g)g[k].sort((p,q)=>q.mods.length-p.mods.length||(p.ko||p.name).localeCompare(q.ko||q.name,'ko'));
 view.innerHTML=\`<div class="crumb"><button class="lk" data-go="mod">← 개조 악기</button></div><div class="head"><div><h2>개조를 맡은 사람들</h2><div class="role">뮤지션의 앰프를 뜯고, 픽업을 다시 감고, 넥을 깎아 준 기술자와 루시어 \${TECH.length}명입니다. 출처로 확인되는 이력만 적었습니다.</div></div></div>
 \${Object.keys(TKIND).filter(k=>g[k]).map(k=>\`<section class="sec"><h3>\${TKIND[k]} · \${g[k].length}명</h3><div class="mgrid">\${g[k].map(techCard).join('')}</div></section>\`).join('')}\`}
function techPage(t){const ml=t.mods.map(id=>MODM[id]).filter(Boolean);
 const cl=(t.clients||[]).map(id=>ALL.find(a=>a.id===id)).filter(Boolean);
 const lp=M2P.filter(x=>x.mod&&t.mods.includes(x.mod));
 const p=typeof PEOPLE!=='undefined'&&PEOPLE[slug(t.name)];
 const others=TECH.filter(o=>o!==t&&o.kind===t.kind).slice(0,8);
 view.innerHTML=\`<div class="crumb"><button class="lk" data-go="mod/tech">← 개조를 맡은 사람들</button></div>
 <div class="head"><div><div class="small">\${esc(TKIND[t.kind]||'기술자')}\${t.life?' · '+esc(t.life):''}\${t.base?' · '+esc(t.base):''}</div><h2>\${esc(t.ko||t.name)}</h2><div class="role">\${t.ko&&t.ko!==t.name?esc(t.name)+' · ':''}\${esc(t.role||'')}</div>\${(t.bio||[]).length?\`<div class="tbio">\${t.bio.map(x=>\`<p>\${esc(x)}</p>\`).join('')}</div>\`:''}</div>
 <div>\${ml.length?\`<span class="tag">개조 기록 \${ml.length}건</span>\`:''}\${p?\`<button class="btn2" data-go="eng/\${esc(p.k)}" style="margin-top:8px">제조사 계보의 인물 페이지 →</button>\`:''}</div></div>
 \${ml.length?\`<section class="sec"><h3>손본 악기</h3><div class="mgrid">\${ml.map(modCard).join('')}</div></section>\`:''}
 \${cl.length||(t.clientNames||[]).length?\`<section class="sec"><h3>함께 일한 뮤지션</h3>\${aChips(cl,40)}\${(t.clientNames||[]).length?\`<div class="cps" style="margin-top:8px">\${t.clientNames.map(n=>\`<span class="tag">\${esc(n)}</span>\`).join('')}</div>\`:''}</section>\`:''}
 \${(t.products||[]).length?\`<section class="sec"><h3>만든 제품</h3><ul class="tpl">\${t.products.map(x=>\`<li><b>\${esc(x.name)}</b>\${x.year?\` <span class="small">\${esc(x.year)}</span>\`:''}\${x.note?\`<p>\${esc(x.note)}</p>\`:''}</li>\`).join('')}</ul></section>\`:''}
 \${lp.length?\`<section class="sec"><h3>제품으로 이어진 개조</h3><ul class="ltl">\${lp.map(x=>lineItem(x)).join('')}</ul></section>\`:''}
 \${others.length?\`<section class="sec"><h3>같은 분야의 다른 사람들</h3><div class="mgrid">\${others.map(techCard).join('')}</div></section>\`:''}
 \${srcs(t.sources)}\`}
function lineItem(x,here){const a=x.artist&&ALL.find(o=>o.id===x.artist),co=x.co&&COM[x.co],m=x.mod&&MODM[x.mod];
 return \`<li class="lti"><div class="lty">\${x.y_mod?\`<span>\${x.y_mod}</span><i>개조</i>\`:''}\${x.y_prod?\`<span class="p">\${x.y_prod}</span><i>제품</i>\`:''}</div><div class="ltb"><span class="mt">\${esc(PKIND[x.kind]||'제품')}</span><b>\${esc(x.to)}</b>\${x.maker?\` <span class="small">\${esc(x.maker)}</span>\`:''}<div class="ltf">\${esc(x.from||'')}</div>\${x.text?\`<p>\${esc(x.text)}</p>\`:''}
 <div class="cps">\${m&&!here?\`<button class="chip2" data-go="mod/\${esc(m.id)}">개조 기록 \${esc(modTitle(m))} →</button>\`:''}\${a?\`<button class="chip2" data-a="\${esc(a.id)}">\${esc(nm(a))}</button>\`:x.artistName?\`<span class="tag">\${esc(x.artistName)}</span>\`:''}\${co?coChip(co,' 연표 →'):''}</div>\${srcs(x.sources)}</div></li>\`}
function lineHome(){const l=M2P.filter(x=>M2K==='all'||x.kind===M2K);const dec={};for(const x of l){const y=x.y_prod||x.y_mod;const d=y?Math.floor(y/10)*10:0;(dec[d]=dec[d]||[]).push(x)}
 view.innerHTML=\`<div class="crumb"><button class="lk" data-go="mod">← 개조 악기</button></div><div class="head"><div><h2>개조에서 제품으로</h2><div class="role">한 뮤지션이 자기 소리를 찾으려고 손본 악기가 정식 모델, 시그니처, 복각품, 새 회사로 이어진 기록 \${M2P.length}건입니다. 제품이 나온 해를 기준으로 늘어놓았습니다.</div></div></div>
 <div class="fl" style="margin-top:16px">\${[['all','전체'],...Object.entries(PKIND)].filter(([k])=>k==='all'||M2P.some(x=>x.kind===k)).map(([k,t])=>\`<button data-m2k="\${k}" aria-pressed="\${M2K===k}">\${t}\${k!=='all'?' '+M2P.filter(x=>x.kind===k).length:''}</button>\`).join('')}</div>
 \${Object.keys(dec).sort((p,q)=>p-q).map(d=>\`<section class="sec"><h3>\${+d?d+'년대':'연도 미상'}</h3><ul class="ltl">\${dec[d].map(x=>lineItem(x)).join('')}</ul></section>\`).join('')}\`}
function modSec(a){`);
fs.writeFileSync(f,s);console.log('ok')
