/* ---------- circuits, groups, korea ---------- */
let CIRC=[],CIRM={},GRPS=[],GRPM={},KOREA=null;
const CREL={derived:'회로를 바탕으로',variant:'개정·변형',reissue:'재발매',clone:'복제·“스타일”',inspired:'영향을 받음'};
const CGRP={amp:'앰프',drive:'드라이브',fuzz:'퍼즈',mod:'모듈레이션',echo:'에코·딜레이',synth:'신스'};
const GKIND={conglomerate:'대기업',['instrument-group']:'악기 그룹',investor:'투자사',distributor:'유통사'};
function initX(d){
 CIRC=(d.circuits||[]).filter(f=>f&&f.id&&(f.nodes||[]).length);CIRM={};
 for(const f of CIRC){f.edges=(f.edges||[]).filter(e=>f.nodes.some(n=>n.id===e.from)&&f.nodes.some(n=>n.id===e.to));CIRM[f.id]=f;
  for(const n of f.nodes){n.by=n.by||[];n._g=null}}
 GRPS=(d.groups||[]).filter(g=>g&&g.id&&(g.holdings||[]).length);GRPM={};for(const g of GRPS)GRPM[g.id]=g;
 KOREA=d.korea&&(d.korea.chapters||[]).length?d.korea:null}
const nGear=n=>n._g||(n._g=(()=>{let g=n.co&&COM[n.co]?mg(n.match,n.co):[];if(!g.length)g=mg(n.match,null);return g})());
const xCo=(id,name)=>id&&COM[id]?coChip(COM[id]):name?`<span class="tag">${esc(name)}</span>`:'';
function circLayout(f){const ns=f.nodes.slice(),kids={},par={};for(const e of f.edges){(kids[e.from]=kids[e.from]||[]).push(e.to);if(!par[e.to])par[e.to]=e.from}
 const yOf=n=>n.y||9999;const order=[],seen=new Set();
 const visit=id=>{if(seen.has(id))return;seen.add(id);order.push(id);for(const k of (kids[id]||[]).slice().sort((a,b)=>yOf(f.nodes.find(n=>n.id===a))-yOf(f.nodes.find(n=>n.id===b))))visit(k)};
 for(const n of ns.slice().sort((a,b)=>yOf(a)-yOf(b)))if(!par[n.id])visit(n.id);for(const n of ns)visit(n.id);
 const ys=ns.map(n=>n.y).filter(Boolean),y0=Math.min(...ys),y1=Math.max(...ys,y0+1);return {order,par,y0,y1}}
function circDiagram(f){const {order,y0,y1}=circLayout(f),R=38,H=order.length*R+8;const row={};order.forEach((id,i)=>row[id]=i);
 const X=y=>4+92*((y||y0)-y0)/(y1-y0),Y=i=>i*R+R/2+4,N=id=>f.nodes.find(n=>n.id===id);
 const lines=f.edges.map(e=>{const a=N(e.from),b=N(e.to);return `<path class="cl r-${esc(e.rel)}" d="M${X(a.y).toFixed(2)} ${Y(row[a.id])} V${Y(row[b.id])} H${X(b.y).toFixed(2)}"/>`}).join('');
 const ticks=[];const st=(y1-y0)>40?20:(y1-y0)>15?10:5;for(let y=Math.ceil(y0/st)*st;y<=y1;y+=st)ticks.push(y);
 return `<div class="cd" style="height:${H+26}px"><div class="cax">${ticks.map(y=>`<span style="left:${X(y)}%">${y}</span>`).join('')}</div>
 <svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" style="height:${H}px" aria-hidden="true">${lines}</svg>
 ${order.map((id,i)=>{const n=N(id),x=X(n.y),rt=x>58;return `<button class="cn${rt?' rt':''}" data-cj="${esc(n.id)}" style="top:${Y(i)+26}px;${rt?`right:calc(${(100-x).toFixed(2)}% - 6px)`:`left:calc(${x.toFixed(2)}% - 6px)`}"><i></i><span>${esc(n.name)} <small>${n.y||''}${n.approx?'무렵':''}</small></span></button>`}).join('')}</div>`}
function circPage(f){const {order}=circLayout(f),N=id=>f.nodes.find(n=>n.id===id);
 const inE=id=>f.edges.filter(e=>e.to===id),outE=id=>f.edges.filter(e=>e.from===id);
 const allG=[...new Set(f.nodes.flatMap(nGear))],as=artistsOf(allG);
 view.innerHTML=`<div class="head"><div><div class="small"><button class="lk" data-go="co">제조사 계보</button> › <button class="lk" data-jump2="s-circ">회로 족보</button></div><h2>${esc(f.title)}</h2><div class="role">${esc(CGRP[f.group]||'')} · 회로 ${f.nodes.length}개 · 이어짐 ${f.edges.length}개</div><p>${esc(f.blurb||'')}</p></div>
 <div>${allG.length?`<span class="tag">아카이브 장비 ${uniqN(allG).length}종</span>`:''}${as.length?`<span class="tag">뮤지션 ${as.length}명</span>`:''}</div></div>
 <section class="sec"><h3>족보 한눈에</h3><p class="lead">가로는 연도, 선은 회로가 이어진 길입니다. 이름을 누르면 아래 설명으로 내려갑니다.</p>
 <div class="legend">${Object.entries(CREL).filter(([k])=>f.edges.some(e=>e.rel===k)).map(([k,t])=>`<span><i class="lg r-${k}"></i>${t}</span>`).join('')}</div>${circDiagram(f)}</section>
 <section class="sec"><h3>한 단계씩</h3><ul class="ctl">${order.map(id=>{const n=N(id),gs=nGear(n),a2=artistsOf(gs),ph=gs.find(g=>PH[g]);
  return `<li class="ti k-product" id="cn-${esc(n.id)}"><div class="ty">${n.y||'?'}${n.approx?'<small>무렵</small>':''}</div><div class="tb">
  ${ph?`<button class="tth" data-g="${esc(ph)}" aria-label="${esc(GEAR[ph].name)} 보기"><img src="${esc(PH[ph].f)}" alt="" loading="lazy"></button>`:''}
  <h4 style="margin:0 0 4px">${esc(n.name)}</h4><div class="cps">${xCo(n.co,n.coName)}${(n.by||[]).map(b=>pChip(b)).join('')}</div>
  ${inE(n.id).map(e=>`<p class="ce"><span class="cr r-${esc(e.rel)}">${esc(CREL[e.rel]||e.rel)}</span> ← <button class="lk" data-cj="${esc(e.from)}">${esc(N(e.from).name)}</button>${e.y&&e.y!==n.y?` (${e.y})`:''}${e.t?' · '+esc(e.t):''}</p>`).join('')}
  <p>${esc(n.t||'')}</p>
  ${outE(n.id).length?`<p class="small">이어지는 회로: ${outE(n.id).map(e=>`<button class="lk" data-cj="${esc(e.to)}">${esc(N(e.to).name)}</button>`).join(', ')}</p>`:''}
  ${gs.length?`<div class="cps">${gChips(gs,6)}</div>`:''}${a2.length?`<div class="small">이 회로의 장비를 쓴 뮤지션 · ${a2.length}명</div>${aChips(a2,10)}`:''}
  ${srcs([...(n.sources||[]),...inE(n.id).flatMap(e=>e.sources||[])].filter((s,i,l)=>l.findIndex(x=>x.url===s.url)===i))}</div></li>`}).join('')}</ul></section>
 ${srcs(f.sources)}`}
function circSection(){if(!CIRC.length)return'';const gs=[...new Set(CIRC.map(f=>f.group))];
 return `<section class="sec" id="s-circ"><h3>회로 족보</h3><p class="lead">한 회로가 개정되고, 복제되고, 다른 회사의 설계에 스며든 길입니다. 관계는 설계자 인터뷰·회사 설명·회로 분석 기사에 적힌 것만 이었습니다.</p>
 <div class="cfam">${CIRC.map(f=>{const g=[...new Set(f.nodes.flatMap(nGear))],ys=f.nodes.map(n=>n.y).filter(Boolean);return `<button class="cf" data-go="circ/${esc(f.id)}"><small>${esc(CGRP[f.group]||'')} · ${Math.min(...ys)}–${Math.max(...ys)}</small><b>${esc(f.title)}</b><span>${f.nodes.slice().sort((a,b)=>(a.y||0)-(b.y||0)).slice(0,4).map(n=>esc(n.name)).join(' → ')}${f.nodes.length>4?' …':''}</span><small>회로 ${f.nodes.length}개${g.length?` · 장비 ${uniqN(g).length}종 · 뮤지션 ${artistsOf(g).length}명`:''}</small></button>`}).join('')}</div></section>`}

/* groups */
const hY=h=>[h.from||null,h.to||null];
function grpRows(g){const hs=g.holdings.slice().sort((a,b)=>(a.from||9999)-(b.from||9999));const ys=hs.flatMap(h=>[h.from,h.to]).filter(Boolean),y0=Math.min(...ys),y1=2026;
 const X=y=>(100*((y||y0)-y0)/Math.max(1,y1-y0));
 return `<div class="gx"><div class="cax">${[y0,...[1900,1920,1940,1960,1980,2000,2020].filter(y=>y>y0+4&&y<y1-2)].map(y=>`<span style="left:${X(y)}%">${y}</span>`).join('')}</div>
 ${hs.map(h=>{const c=h.co&&COM[h.co],a=h.from||y0,b=h.to||y1;return `<div class="gr"><div class="glb">${c?`<button class="lk" data-co="${esc(c.id)}">${esc(coName(c))}</button>`:esc(h.coName||'')}</div><div class="gtr"><i class="${h.to?'':'on'}" style="left:${X(a)}%;width:max(4px,${(X(b)-X(a)).toFixed(2)}%)"></i></div></div>`}).join('')}</div>`}
function grpPage(g){const own=g.co&&COM[g.co];const hs=g.holdings.slice().sort((a,b)=>(a.from||9999)-(b.from||9999));
 const allG=[...new Set(hs.flatMap(h=>h.co&&COG[h.co]?COG[h.co]:[]))];
 view.innerHTML=`<div class="head"><div><div class="small"><button class="lk" data-go="co">제조사 계보</button> › <button class="lk" data-jump2="s-grp">소유 그룹</button></div><h2>${esc(g.ko||g.name)}</h2><div class="role">${esc(g.name!==g.ko?g.name+' · ':'')}${esc(GKIND[g.kind]||'')}${g.country?' · '+esc(g.country):''}</div><p>${esc(g.blurb||'')}</p></div>
 <div>${own?coChip(own,' 회사 연표 →'):''}<span class="tag">거쳐 간 브랜드 ${hs.length}곳</span>${allG.length?`<span class="tag">아카이브 장비 ${allG.length}종</span>`:''}</div></div>
 <section class="sec"><h3>언제부터 언제까지</h3><p class="lead">막대 하나가 이 그룹이 한 브랜드를 거느린 기간입니다. 빨간 막대는 지금도 거느리고 있는 브랜드입니다.</p>${grpRows(g)}</section>
 <section class="sec"><h3>사고, 팔고, 세운 기록</h3><ul class="ctl">${hs.map(h=>{const c=h.co&&COM[h.co];return `<li class="ti k-${h.to?'corp':'product'}"><div class="ty">${h.from||'?'}${h.approx?'<small>무렵</small>':''}</div><div class="tb"><div class="cps">${xCo(h.co,h.coName)}<span class="tag">${esc(h.how||'')}</span><span class="small">${h.from||'?'}–${h.to||'현재'}</span></div><p>${esc(h.t||'')}</p>${c&&COG[c.id]?`<div class="cps">${gChips(COG[c.id].slice().sort((x,y)=>(USE[y]?USE[y].size:0)-(USE[x]?USE[x].size:0)),5)}</div>`:''}${srcs(h.sources)}</div></li>`}).join('')}</ul></section>
 ${srcs(g.sources)}`}
function grpSection(){if(!GRPS.length)return'';
 return `<section class="sec" id="s-grp"><h3>소유 그룹 · 누가 누구를 샀나</h3><p class="lead">CBS의 Fender, Norlin의 Gibson처럼 회사의 주인이 바뀌면 소리와 품질도 바뀌곤 했습니다. 브랜드를 사고판 그룹을 모았습니다.</p>
 <div class="cfam">${GRPS.slice().sort((a,b)=>b.holdings.length-a.holdings.length).map(g=>{const now=g.holdings.filter(h=>!h.to).length,ys=g.holdings.map(h=>h.from).filter(Boolean);return `<button class="cf" data-go="grp/${esc(g.id)}"><small>${esc(GKIND[g.kind]||'')}${g.country?' · '+esc(g.country):''}${ys.length?' · '+Math.min(...ys)+'~':''}</small><b>${esc(g.ko||g.name)}</b><span>${g.holdings.slice(0,5).map(h=>esc(h.co&&COM[h.co]?coName(COM[h.co]):h.coName||'')).join(', ')}${g.holdings.length>5?' …':''}</span><small>브랜드 ${g.holdings.length}곳${now?` · 지금 ${now}곳`:''}</small></button>`}).join('')}</div></section>`}
function grpsOf(cid){return GRPS.filter(g=>g.holdings.some(h=>h.co===cid)||g.co===cid)}

/* korea */
function krPage(){const k=KOREA;if(!k){coHome();return}
 const tl=(k.timeline||[]).slice().sort((a,b)=>(a.y||0)-(b.y||0));
 view.innerHTML=`<div class="head"><div><div class="small"><button class="lk" data-go="co">제조사 계보</button> › 특집</div><h2>${esc(k.title||'한국 악기 산업사')}</h2><p>${esc(k.intro||'')}</p></div>
 <div>${[...new Set((k.chapters||[]).flatMap(c=>c.co||[]))].filter(id=>COM[id]).map(id=>coChip(COM[id])).join(' ')}</div></div>
 ${(k.chapters||[]).map((c,i)=>`<section class="sec kch"><div class="kyr">${c.from||''}${c.to&&c.to!==c.from?'–'+c.to:''}</div><h3>${i+1}. ${esc(c.title)}</h3><p class="kt">${esc(c.t)}</p>${(c.co||[]).filter(id=>COM[id]).length?`<div class="cps">${c.co.filter(id=>COM[id]).map(id=>coChip(COM[id],' 연표 →')).join('')}</div>`:''}${srcs(c.sources)}</section>`).join('')}
 ${(k.oem||[]).length?`<section class="sec"><h3>한국 공장이 만든 해외 브랜드</h3><p class="lead">OEM은 다른 회사의 이름을 달고 나가는 제품을 대신 만드는 일입니다. 확인된 관계만 적었습니다.</p><div class="ko">${k.oem.map(o=>`<div class="kor"><div class="cps">${xCo(o.maker,o.makerName)}<span aria-hidden="true">→</span>${xCo(o.brand,o.brandName)}<span class="small">${o.from?o.from+(o.approx?'무렵':''):''}${o.to?'–'+o.to:o.from?'–':''}</span></div><p>${esc(o.t||'')}</p>${srcs(o.sources)}</div>`).join('')}</div></section>`:''}
 ${tl.length?`<section class="sec"><h3>연표</h3><ul class="ctl">${tl.map(t=>`<li class="ti k-corp"><div class="ty">${t.y}${t.approx?'<small>무렵</small>':''}</div><div class="tb"><div>${xCo(t.co,t.coName)}</div><p>${esc(t.t)}</p>${srcs(t.sources)}</div></li>`).join('')}</ul></section>`:''}
 ${(k.companies||[]).length?`<section class="sec"><h3>그 밖의 한국 회사</h3><div class="ko">${k.companies.map(c=>`<div class="kor"><b>${esc(c.ko||c.name)}</b> <small class="small">${esc(c.ko&&c.ko!==c.name?c.name:'')} · ${c.founded||'?'}–${c.ended||''}${c.city?' · '+esc(c.city):''}</small><p>${esc(c.t||'')}</p>${srcs(c.sources)}</div>`).join('')}</div></section>`:''}
 ${(k.people||[]).length?`<section class="sec"><h3>사람들</h3><div class="ko">${k.people.map(p=>`<div class="kor"><b>${esc(p.ko||p.name)}</b> <small class="small">${esc(p.ko&&p.ko!==p.name?p.name+' · ':'')}${esc(p.role||'')}</small><p>${esc(p.note||'')}</p>${srcs(p.sources)}</div>`).join('')}</div></section>`:''}
 ${srcs(k.sources)}`}
function krBanner(){if(!KOREA)return'';return `<section class="sec" id="s-kr"><button class="kb" data-go="kr"><small>특집</small><b>${esc(KOREA.title||'한국 악기 산업사')}</b><span>${esc(String(KOREA.intro||'').slice(0,120))}${String(KOREA.intro||'').length>120?'…':''}</span><em>읽으러 가기 →</em></button></section>`}
