/* ---------- companies ---------- */
let coCur='',fgp='all',mk='all',mcn='all',ms='line',mq='',minf=false,AMAP={};const SCR={};
try{history.scrollRestoration='manual'}catch(e){}
const slug=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9가-힣]+/g,'-').replace(/^-+|-+$/g,'');
const coName=c=>c?(c.ko&&c.ko!==c.name?c.ko:c.name):'';
const splitBy=s=>String(s||'').split(/\s*(?:,|&|·|\/|\s+and\s+)\s*/).map(x=>x.trim()).filter(x=>x.length>1&&x.length<60);
const MK={gb:['기타·베이스',['guitar','bass','acoustic']],amp:['앰프',['amp']],fx:['이펙터',['effect']],keys:['건반·신스',['keys','synth']],drum:['드럼·심벌',['drum','cymbal']],studio:['스튜디오',['studio']]};
const GRP={guitar:'기타',bass:'베이스',amp:'앰프',effect:'이펙터',effects:'이펙터',fx:'이펙터',studio:'스튜디오',recording:'스튜디오',keys:'건반',keyboard:'건반',synth:'신디사이저',drums:'드럼',drum:'드럼',cymbal:'심벌',percussion:'타악기',electronic:'전자악기'};
const STATUS={active:'운영 중',defunct:'문 닫음',revived:'브랜드 부활'};
const REL_UP={own:'모회사·인수자',people:'사람의 뿌리',influence:'설계에 영향을 줌',oem:'제품을 생산해 줌'};
const REL_DN={own:'자회사·브랜드·인수',people:'사람이 옮겨 가 세움·합류',influence:'영향을 받음',oem:'이 회사가 생산해 줌'};
const gsets=a=>a.eras.flatMap(x=>[...flat(x.chain||[]),...(x.other||[])]);
function buildUse(){USE={};AMAP={};for(const a of ALL){AMAP[a.id]=a;if(a.ai||!a.eras)continue;for(const g of gsets(a))(USE[g]||(USE[g]=new Set())).add(a.id)}}
function initCo(d){
 const cs=(d&&d.companies||[]).filter(c=>c&&c.id&&c.name);if(!cs.length)return;
 CO=cs;COM={};for(const c of CO){for(const k of ['founders','owners','people','timeline','links','firsts','sources'])c[k]=c[k]||[];COM[c.id]=c}
 FIRSTS=(d.firsts||[]).filter(f=>f&&f.title&&f.y).sort((a,b)=>a.y-b.y);
 GCO=d.gearco||{};COG={};for(const[g,c]of Object.entries(GCO))if(COM[c]&&GEAR[g])(COG[c]||(COG[c]=[])).push(g);
 buildUse();
 EDGES=[];const ek=new Map();
 for(const c of CO)for(const l of c.links){if(!COM[l.to]||l.to===c.id)continue;let a=c.id,b=l.to,r=l.rel;
  if(r==='parent'){a=l.to;b=c.id;r='own'}else if(r==='child')r='own';if(!REL_UP[r])continue;
  const k=r+'|'+a+'|'+b,o=ek.get(k);
  if(o){if(l.y&&(!o.y||l.y<o.y))o.y=l.y;if(l.note&&!o.notes.includes(l.note))o.notes.push(l.note)}
  else{const e={a,b,r,y:l.y||null,notes:l.note?[l.note]:[]};ek.set(k,e);EDGES.push(e)}}
 const P={};const find=x=>{while(P[x]!==x){P[x]=P[P[x]];x=P[x]}return x};
 for(const c of CO)P[c.id]=c.id;
 for(const e of EDGES)if(e.r!=='influence'){const x=find(e.a),y=find(e.b);if(x!==y)P[y]=x}
 FAM={};for(const c of CO)FAM[c.id]=find(c.id);
 PEOPLE={};
 const addP=(name,ko)=>{name=String(name||'').trim();const k=slug(name);if(!k||name.length>60)return null;const p=PEOPLE[k]||(PEOPLE[k]={k,name,ko:'',roles:[],items:[],firsts:[]});if(ko&&!p.ko)p.ko=ko;return p};
 for(const c of CO){for(const p of c.people){const q=addP(p.name,p.ko);if(q)q.roles.push({co:c.id,role:p.role,note:p.note})}
  for(const t of c.timeline)if(t.by)for(const n of splitBy(t.by)){const q=addP(n);if(q&&!q.items.some(x=>x.t===t))q.items.push({co:c.id,t})}}
 for(const f of FIRSTS)for(const p of f.people||[]){const q=addP(p.name,p.ko);if(q&&!q.firsts.includes(f))q.firsts.push(f)}
 for(const p of Object.values(PEOPLE)){const gs=new Set();for(const it of p.items)for(const g of mg(it.t.match,it.co))gs.add(g);for(const f of p.firsts)for(const g of fGear(f))gs.add(g);p.g=[...gs];p.as=artistsOf(p.g)}
 const n=$('#coN');if(n)n.textContent=CO.length;
}
function mg(terms,cid){if(!terms||!terms.length)return[];const ts=terms.map(x=>String(x).toLowerCase()).filter(x=>x.length>1);if(!ts.length)return[];
 const pool=cid?(COG[cid]||[]):Object.keys(GEAR);
 return pool.filter(g=>{const n=String(GEAR[g]&&GEAR[g].name||'').toLowerCase();return ts.some(t=>n.includes(t))}).sort((x,y)=>(USE[y]?USE[y].size:0)-(USE[x]?USE[x].size:0))}
function fGear(f){if(f._g)return f._g;let g=f.company?mg(f.match,f.company):[];if(!g.length)g=mg(f.match,null);return f._g=g}
function artistsOf(gids){const m=new Map();for(const g of gids)for(const id of USE[g]||[])m.set(id,(m.get(id)||0)+1);return[...m].sort((x,y)=>y[1]-x[1]).map(([id])=>AMAP[id]).filter(Boolean)}
const aChip=a=>`<button class="chip2" data-a="${esc(a.id)}">${esc(nm(a))}</button>`;
function aChips(l,max=12){if(!l.length)return'';return `<div class="cps">${l.slice(0,max).map(aChip).join('')}</div>${l.length>max?`<details class="more"><summary>외 ${l.length-max}명 더 보기</summary><div class="cps">${l.slice(max).map(aChip).join('')}</div></details>`:''}`}
const coChip=(c,extra='')=>c?`<button class="chip2 co" data-co="${esc(c.id)}">${esc(coName(c))}${extra}</button>`:'';
function pChip(name,ko){const k=slug(name),p=PEOPLE[k];return p?`<button class="chip2" data-p="${esc(k)}">${esc(p.ko||ko||p.name)}</button>`:`<span class="tag">${esc(ko||name)}</span>`}
const gChip=g=>`<button class="chip2" data-g="${esc(g)}">${esc(GEAR[g].name)}${USE[g]?` <small>${USE[g].size}명</small>`:''}</button>`;
const srcs=l=>(l||[]).length?`<div class="srcs"><b>출처</b> ${l.map(s=>safeUrl(s.url)?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title||s.url)}</a>`:'').join(' ')}</div>`:'';
const yrs=c=>`${c.founded||'?'}–${c.ended&&c.status!=='active'?c.ended:(c.status==='defunct'?'':'현재')}`;
function coMatch(q){q=String(q||'').trim().toLowerCase();if(!q||!CO.length)return[];const ex=[],pre=[],inc=[];
 for(const c of CO){const k=[c.name,c.ko,c.id].filter(Boolean).map(x=>String(x).toLowerCase());if(k.includes(q))ex.push(c);else if(k.some(x=>x.startsWith(q)))pre.push(c);else if(q.length>1&&k.some(x=>x.includes(q)))inc.push(c)}
 return[...ex,...pre,...inc].slice(0,4)}
function pMatch(q){q=String(q||'').trim().toLowerCase();if(!q||q.length<2)return[];const ex=[],pre=[],inc=[];
 for(const p of Object.values(PEOPLE)){const k=[p.name,p.ko].filter(Boolean).map(x=>String(x).toLowerCase());if(k.includes(q))ex.push(p);else if(k.some(x=>x.startsWith(q)||x.split(/\s+/).some(w=>w.startsWith(q))))pre.push(p);else if(q.length>2&&k.some(x=>x.includes(q)))inc.push(p)}
 return[...ex,...pre,...inc].slice(0,3)}
function go(h){$('#sug').innerHTML='';if(ov.classList.contains('on'))closeGear();if(location.hash!=='#'+h)history.pushState(null,'','#'+h);openCo(h,true)}
function openCo(h,click){if(!CO.length)return;if(mode==='co'&&coCur===h){if(click)window.scrollTo({top:0});return}
 if(mode==='co'&&coCur)SCR[coCur]=scrollY;coCur=h;setMode('co');
 if(h.startsWith('co/')&&COM[h.slice(3)])coPage(COM[h.slice(3)]);
 else if(h.startsWith('eng/')&&PEOPLE[h.slice(4)])personPage(PEOPLE[h.slice(4)]);
 else coHome();
 window.scrollTo({top:click?0:(SCR[h]||0)})}
function gridG(gs){const card=g=>{const x=GEAR[g];return `<button class="gc" data-g="${esc(g)}"><span class="pic${PH[g]?' ph':''}">${PH[g]?`<img src="${esc(PH[g].f)}" alt="" loading="lazy">`:art(x.cat,x.color)}</span><span><b>${esc(x.name)}</b><small>${esc(CAT[x.cat]||'')}${USE[g]?` · 뮤지션 ${USE[g].size}명`:''}</small></span></button>`};
 return `<div class="grid">${gs.slice(0,36).map(card).join('')}</div>${gs.length>36?`<details class="more"><summary>나머지 ${gs.length-36}종 더 보기</summary><div class="grid">${gs.slice(36).map(card).join('')}</div></details>`:''}`}

/* home */
function coHome(){
 const np=Object.keys(PEOPLE).length,nl=Object.keys(GCO).filter(g=>COM[GCO[g]]).length;
 view.innerHTML=`<div class="head"><div><h2>제조사 계보</h2><div class="role">회사 ${CO.length}곳 · 최초의 장비 ${FIRSTS.length}가지 · 만든 사람 ${np}명</div>
 <p>전기기타, 앰프, 이펙터, 신디사이저, 드럼을 처음 만든 회사와 사람에서 출발해 회사가 생기고, 합쳐지고, 문을 닫는 흐름을 따라 내려옵니다. 장비를 누르면 그 장비로 음악을 만든 뮤지션으로 이어집니다.</p></div>
 <div><span class="tag">아카이브 장비 ${nl}종과 연결</span></div></div>
 <section class="sec" id="s-first"><h3>뿌리 · 최초의 장비</h3><p class="lead">“최초”는 대개 한 회사의 공이 아닙니다. 널리 인정되는 첫 상용 제품을 적고, 앞선 시도와 다른 주장은 접어 두었습니다.</p><div class="fl" id="fg"></div><div id="fl"></div></section>
 <section class="sec" id="s-map"><h3>줄기와 가지 · 회사 계보 지도</h3><p class="lead">막대 하나가 회사 하나의 수명입니다. 세로선은 인수, 사람의 이동, 위탁 생산이 일어난 해에 두 회사를 잇습니다. 이름을 누르면 회사 연표가 열립니다.</p>
  <div class="fl" id="mkf"></div><div class="fl" id="mcf"></div><div class="fl" id="msf"><input id="mq" type="search" placeholder="회사 이름으로 찾기 (예: 롤랜드)" aria-label="계보 지도에서 회사 찾기" autocomplete="off" value="${esc(mq)}"></div>
  <div class="legend"><span><i style="border-color:var(--ink)"></i>인수·자회사</span><span><i style="border-color:var(--red);border-top-style:dashed"></i>사람이 옮겨 감</span><span><i style="border-color:#7d8a96;border-top-style:dotted"></i>위탁 생산</span><span><i style="border-color:var(--wood);border-top-style:dotted"></i>설계 영향</span><span><i style="border-color:var(--mute);border-top-width:4px"></i>문 닫은 회사</span><span><i style="border-top:4px dashed var(--mute)"></i>브랜드만 다시 쓰임</span></div>
  <div class="map" id="mp"></div></section>
 <section class="sec" id="s-eng"><h3>만든 사람들</h3><p class="lead">제품을 설계한 엔지니어와 창업자입니다. 이 사람이 설계한 장비를 쓴 뮤지션이 많은 순서로 놓았습니다.</p><div id="el"></div></section>`;
 drawFirsts();drawMap();drawEng();
}
function drawFirsts(){const fg=$('#fg'),fl=$('#fl');if(!fg||!fl)return;
 const gs=[...new Set(FIRSTS.map(f=>f.group).filter(Boolean))];if(fgp!=='all'&&!gs.includes(fgp))fgp='all';
 fg.innerHTML=[['all','전체 '+FIRSTS.length],...gs.map(g=>[g,(GRP[g]||g)+' '+FIRSTS.filter(f=>f.group===g).length])].map(([k,t])=>`<button data-fgp="${esc(k)}" aria-pressed="${fgp===k}">${esc(t)}</button>`).join('');
 const l=FIRSTS.filter(f=>fgp==='all'||f.group===fgp);
 fl.innerHTML=l.map(f=>{const c=f.company&&COM[f.company],gs=fGear(f),as=artistsOf(gs),ph=gs.find(g=>PH[g]);
  return `<article class="fi" id="f-${esc(f.id)}"><div class="yr">${f.approx?'<small style="margin:0 0 2px">무렵</small>':''}${f.y}<small>${esc(GRP[f.group]||f.group||'')}</small></div><div>
  ${ph?`<button class="thumb" data-g="${esc(ph)}" aria-label="${esc(GEAR[ph].name)} 보기"><img src="${esc(PH[ph].f)}" alt="" loading="lazy"></button>`:''}
  <h4>${esc(f.title)}</h4>${f.product?`<div class="prod">${esc(f.product)}</div>`:''}
  <div class="cps">${c?coChip(c):f.companyName?`<span class="tag">${esc(f.companyName)}</span>`:''}${(f.people||[]).map(p=>pChip(p.name,p.ko)).join('')}</div>
  <p>${esc(f.t)}</p>
  ${(f.rivals||[]).length?`<details class="more"><summary>앞선 시도·다른 주장 ${f.rivals.length}가지</summary><ul>${f.rivals.map(r=>`<li>${r.y?r.y+' · ':''}<b>${esc(r.what)}</b>${r.note?' — '+esc(r.note):''}</li>`).join('')}</ul></details>`:''}
  ${gs.length?`<div class="small">아카이브에서 이어지는 장비</div><div class="cps">${gs.slice(0,6).map(gChip).join('')}</div>`:''}
  ${as.length?`<div class="small">이 장비들을 쓴 뮤지션 · ${as.length}명</div>${aChips(as,10)}`:''}
  ${srcs(f.sources)}</div></article>`}).join('')||'<p class="small">아직 정리된 항목이 없어요.</p>'}
const mapX=y=>{y=Math.min(Math.max(y||1600,1600),2026);return y<1900?0.08*(y-1600)/300:0.08+0.92*(y-1900)/126};
const xcss=x=>`calc(var(--lw) + (100% - var(--lw) - 8px)*${x.toFixed(4)})`;
const wcss=w=>`calc((100% - var(--lw) - 8px)*${Math.max(w,0).toFixed(4)})`;
const cArt=c=>c._as||(c._as=artistsOf(COG[c.id]||[]));
const lastY=c=>c.ended||Math.max(c.founded||0,...c.timeline.map(t=>t.y||0))||c.founded;
function drawMap(){const mp=$('#mp');if(!mp)return;
 const cn={};for(const c of CO)if(c.country)cn[c.country]=(cn[c.country]||0)+1;
 const top=Object.entries(cn).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]);
 const inK=c=>mk==='all'||(c.kinds||[]).some(k=>MK[mk][1].includes(k));
 const inC=c=>mcn==='all'||(mcn==='etc'?!top.includes(c.country):c.country===mcn);
 $('#mkf').innerHTML=[['all','전부'],...Object.entries(MK).map(([k,v])=>[k,v[0]])].map(([k,t])=>`<button data-mk="${k}" aria-pressed="${mk===k}">${t} ${CO.filter(c=>(k==='all'||(c.kinds||[]).some(x=>MK[k][1].includes(x)))&&inC(c)).length}</button>`).join('');
 $('#mcf').innerHTML=[['all','모든 나라'],...top.map(c=>[c,c]),['etc','그 밖']].map(([k,t])=>`<button data-mcn="${esc(k)}" aria-pressed="${mcn===k}">${esc(t)}</button>`).join('');
 const sf=$('#msf');sf.querySelectorAll('button').forEach(b=>b.remove());
 sf.insertAdjacentHTML('afterbegin',[['line','계보순'],['year','창업순'],['art','뮤지션 많은 순']].map(([k,t])=>`<button data-ms="${k}" aria-pressed="${ms===k}">${t}</button>`).join('')+`<button data-minf="1" aria-pressed="${minf}">설계 영향 선</button>`);
 const q=mq.trim().toLowerCase();
 let L=CO.filter(c=>inK(c)&&inC(c));
 let hot=new Set();
 if(q){const hit=L.filter(c=>[c.name,c.ko,c.id].some(x=>String(x||'').toLowerCase().includes(q)));hot=new Set(hit.map(c=>c.id));
  const nb=new Set(hot);for(const e of EDGES)if(e.r!=='influence'||minf){if(hot.has(e.a))nb.add(e.b);if(hot.has(e.b))nb.add(e.a)}
  const fams=new Set([...hot].map(id=>FAM[id]));L=CO.filter(c=>nb.has(c.id)||(fams.has(FAM[c.id])&&inK(c)&&inC(c)))}
 const fy=c=>c.founded||9999;
 let rows=[],nf=0;
 if(ms==='line'){const by={};for(const c of L)(by[FAM[c.id]]||(by[FAM[c.id]]=[])).push(c);
  const fs=Object.values(by).sort((a,b)=>Math.min(...a.map(fy))-Math.min(...b.map(fy))||b.length-a.length);
  const ids=new Set(L.map(c=>c.id));
  fs.forEach((m,fi)=>{const ms_=new Set(m.map(c=>c.id)),kid={},inc={};
   for(const e of EDGES)if(e.r!=='influence'&&ms_.has(e.a)&&ms_.has(e.b)){(kid[e.a]||(kid[e.a]=[])).push(e.b);inc[e.b]=1}
   const seen=new Set(),out=[];const dfs=id=>{if(seen.has(id))return;seen.add(id);out.push(COM[id]);for(const k of (kid[id]||[]).sort((a,b)=>fy(COM[a])-fy(COM[b])))dfs(k)};
   m.filter(c=>!inc[c.id]).sort((a,b)=>fy(a)-fy(b)).forEach(c=>dfs(c.id));m.sort((a,b)=>fy(a)-fy(b)).forEach(c=>dfs(c.id));
   for(const c of out)rows.push({c,fi})});nf=fs.length-1}
 else rows=L.slice().sort(ms==='year'?(a,b)=>fy(a)-fy(b):(a,b)=>cArt(b).length-cArt(a).length||fy(a)-fy(b)).map(c=>({c,fi:0}));
 if(!rows.length){mp.innerHTML='<p class="small">조건에 맞는 회사가 없어요.</p>';return}
 const pos={};rows.forEach((r,i)=>pos[r.c.id]=[i,r.fi]);
 const T=(i,fi)=>`calc(${i}*var(--rh) + ${fi}*var(--fg))`;
 const ticks=[[1700,'1700','old'],[1800,'1800','old'],...[1900,1920,1940,1960,1980,2000,2020].map(y=>[y,String(y),''])];
 const grid=[1800,...Array.from({length:13},(_,i)=>1900+i*10)].map(y=>`<div class="gl" style="left:${xcss(mapX(y))}${y===1900?';border-left-style:solid':''}"></div>`).join('');
 const bars=rows.map(({c,fi},i)=>{const f=c.founded||lastY(c)||1950,end=c.status==='active'?2026:(lastY(c)||f),n=cArt(c).length;
  let b=`<span class="bar${c.status==='defunct'?' s-defunct':''}${hot.has(c.id)?' hot':''}" style="left:${xcss(mapX(f))};width:${wcss(mapX(end)-mapX(f))}"></span>`;
  if(c.status==='revived'&&c.ended&&c.ended<2026)b+=`<span class="bar rv" style="left:${xcss(mapX(c.ended))};width:${wcss(mapX(2026)-mapX(c.ended))}"></span>`;
  return `<button class="mrow" data-co="${esc(c.id)}" style="top:${T(i,fi)}" aria-label="${esc(coName(c))} ${esc(yrs(c))}${n?' · 뮤지션 '+n+'명':''}"><span class="lb"><b>${esc(coName(c))}</b><small>${esc(yrs(c))}${n?' · '+n+'명':''}</small></span>${b}</button>`}).join('');
 const lines=EDGES.filter(e=>pos[e.a]&&pos[e.b]&&(e.r!=='influence'||minf)).map(e=>{const[ia,fa]=pos[e.a],[ib,fb]=pos[e.b];if(ia===ib)return'';
  const y=e.y||Math.max(COM[e.a].founded||0,COM[e.b].founded||0)||1950;const lo=ia<ib?[ia,fa]:[ib,fb],hi=ia<ib?[ib,fb]:[ia,fa];
  return `<span class="ln ${e.r}" style="left:${xcss(mapX(y))};top:calc(${lo[0]}*var(--rh) + ${lo[1]}*var(--fg) + var(--by));height:calc(${hi[0]-lo[0]}*var(--rh) + ${hi[1]-lo[1]}*var(--fg))"></span>`}).join('');
 mp.innerHTML=`<div class="axis">${ticks.map(([y,t,k])=>`<span class="${k}" style="left:${xcss(mapX(y))}">${t}</span>`).join('')}</div>
 <div class="rows" style="height:calc(${rows.length}*var(--rh) + ${nf}*var(--fg) + 8px)">${grid}${bars}${lines}</div>
 <p class="small">${rows.length}곳${q?` · “${esc(mq.trim())}”와 같은 줄기에 있는 회사까지 함께 보여 줍니다`:''}. 1900년 이전은 좁게 줄여 그렸습니다.</p>`}
function drawEng(){const el=$('#el');if(!el)return;
 const ps=Object.values(PEOPLE).filter(p=>p.roles.length||p.items.length||p.firsts.length).sort((a,b)=>b.as.length-a.as.length||(b.items.length+b.firsts.length)-(a.items.length+a.firsts.length)||a.name.localeCompare(b.name));
 const card=p=>{const cs=[...new Set([...p.roles.map(r=>r.co),...p.items.map(i=>i.co)])].map(id=>COM[id]).filter(Boolean);const role=(p.roles[0]||{}).role||'';
  return `<button class="gc" data-p="${esc(p.k)}" style="display:block"><b>${esc(p.ko||p.name)}</b>${p.ko?`<small style="display:block">${esc(p.name)}</small>`:''}<small style="display:block">${esc(cs.slice(0,3).map(coName).join(' · '))}${role?' · '+esc(role):''}</small><small style="display:block;color:var(--red)">${p.items.length+p.firsts.length?`설계 ${p.items.length+p.firsts.length}건`:''}${p.as.length?` · 뮤지션 ${p.as.length}명`:''}</small></button>`};
 el.innerHTML=`<div class="grid">${ps.slice(0,48).map(card).join('')}</div>${ps.length>48?`<details class="more"><summary>나머지 ${ps.length-48}명 더 보기</summary><div class="grid">${ps.slice(48).map(card).join('')}</div></details>`:''}`}

/* company page */
function relBox(t,es,dir){const R=dir==='up'?REL_UP:REL_DN;es=es.slice().sort((a,b)=>(a.y||9999)-(b.y||9999));
 return `<div class="box"><h4>${t}</h4>${es.length?`<ul>${es.map(e=>{const o=COM[dir==='up'?e.a:e.b];return `<li><span>${e.y||''}</span><div>${coChip(o)} <small class="small">${R[e.r]}</small>${e.notes.length?`<div class="small">${esc(e.notes[0])}</div>`:''}</div></li>`}).join('')}</ul>`:'<p class="small" style="margin:0">기록된 관계가 없어요.</p>'}</div>`}
function tiHTML(t,c,showCo){const gs=t.match?mg(t.match,c.id):[],as=artistsOf(gs),ph=gs.find(g=>PH[g]);
 return `<li class="ti k-${esc(t.kind||'corp')}"><div class="ty">${t.y}${t.approx?'<small>무렵</small>':''}</div><div class="tb">
 ${ph?`<button class="tth" data-g="${esc(ph)}" aria-label="${esc(GEAR[ph].name)} 보기"><img src="${esc(PH[ph].f)}" alt="" loading="lazy"></button>`:''}
 ${showCo?`<div>${coChip(c)}</div>`:''}<p>${t.kind==='first'?'<span class="fst">최초</span>':''}${esc(t.t)}</p>
 ${t.by&&!showCo?`<div class="small">설계 ${splitBy(t.by).map(n=>pChip(n)).join(' ')}</div>`:''}
 ${gs.length?`<div class="cps">${gs.slice(0,5).map(gChip).join('')}${gs.length>5?`<small class="small" style="align-self:center">외 ${gs.length-5}종</small>`:''}</div>`:''}
 ${as.length?`<div class="small">이 장비를 쓴 뮤지션 · ${as.length}명</div>${aChips(as,8)}`:''}</div></li>`}
function coPage(c){
 const gs=(COG[c.id]||[]).slice().sort((a,b)=>(USE[b]?USE[b].size:0)-(USE[a]?USE[a].size:0)),as=cArt(c);
 const up=EDGES.filter(e=>e.b===c.id),dn=EDGES.filter(e=>e.a===c.id),fs=FIRSTS.filter(f=>f.company===c.id);
 const where=[c.country,c.city].filter(Boolean).join(' ');
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="co">← 제조사 계보</button></div>
 <div class="head"><div><h2>${esc(coName(c))}</h2><div class="role">${c.ko&&c.ko!==c.name?esc(c.name)+' · ':''}${esc(where)}${where?' · ':''}${esc(yrs(c))}</div>${c.founders.length?`<div class="cps">창업 ${c.founders.map(n=>pChip(n)).join('')}</div>`:''}<p>${esc(c.blurb)}</p></div>
 <div><span class="tag">${STATUS[c.status]||''}</span>${gs.length?`<span class="tag">아카이브 장비 ${gs.length}종</span>`:''}${as.length?`<span class="tag">뮤지션 ${as.length}명</span>`:''}</div></div>
 ${c.owners.length?`<div class="own">주인이 바뀐 길: ${c.owners.map(o=>`${o.from||''}${o.from||o.to?'–':''}${o.to||''} ${esc(o.name)}`).join(' → ')}</div>`:''}
 <div class="rel">${relBox('뿌리 · 이 회사로 이어진 줄기',up,'up')}${relBox('가지 · 이 회사에서 뻗은 줄기',dn,'dn')}</div>
 <div class="main cm"><section><h3 style="margin-bottom:10px">연표</h3>${c.timeline.length?`<ol class="ctl">${c.timeline.map(t=>tiHTML(t,c)).join('')}</ol>`:'<p class="small">정리된 연표가 아직 없어요.</p>'}</section>
 <aside>${c.people.length?`<div class="box"><h4>만든 사람들</h4><ul>${c.people.map(p=>`<li>${pChip(p.name,p.ko)} <small class="small">${esc(p.role||'')}</small>${p.note?`<div class="small">${esc(p.note)}</div>`:''}</li>`).join('')}</ul></div>`:''}
 ${fs.length||c.firsts.length?`<div class="box"><h4>이 회사의 “최초”</h4><ul>${fs.map(f=>`<li><button class="lk" data-fj="${esc(f.id)}">${f.y} · ${esc(f.title)}</button></li>`).join('')}${c.firsts.filter(x=>!fs.some(f=>x.includes(f.title))).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 ${as.length?`<div class="box"><h4>이 회사 장비를 쓴 뮤지션 · ${as.length}명</h4>${aChips(as,24)}</div>`:''}</aside></div>
 ${gs.length?`<section class="gearsec"><h3>아카이브에 있는 ${esc(coName(c))} 장비 ${gs.length}종 · 많이 쓰인 순</h3>${gridG(gs)}</section>`:''}
 ${srcs(c.sources)}`}
function personPage(p){
 const cs=[...new Set([...p.roles.map(r=>r.co),...p.items.map(i=>i.co)])].map(id=>COM[id]).filter(Boolean);
 const items=p.items.slice().sort((a,b)=>a.t.y-b.t.y),notes=[...new Set(p.roles.map(r=>r.note).filter(Boolean))];
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="co">← 제조사 계보</button></div>
 <div class="head"><div><h2>${esc(p.ko||p.name)}</h2><div class="role">${p.ko?esc(p.name)+' · ':''}${esc([...new Set(p.roles.map(r=>r.role).filter(Boolean))].join(', ')||'엔지니어')}</div>${notes.map(n=>`<p>${esc(n)}</p>`).join('')}</div>
 <div>${items.length+p.firsts.length?`<span class="tag">설계 ${items.length+p.firsts.length}건</span>`:''}${p.as.length?`<span class="tag">뮤지션 ${p.as.length}명</span>`:''}</div></div>
 <div class="cps" style="margin-top:12px">${cs.map(c=>coChip(c,` <small>${esc((p.roles.find(r=>r.co===c.id)||{}).role||'')}</small>`)).join('')}</div>
 <div class="main cm"><section><h3 style="margin-bottom:10px">만든 것</h3>
 ${p.firsts.map(f=>`<div class="box"><span class="fst">최초</span> <b>${f.y} · ${esc(f.title)}</b>${f.product?`<div class="small">${esc(f.product)}</div>`:''}<p style="margin:6px 0 0">${esc(f.t)}</p><button class="lk small" data-fj="${esc(f.id)}">최초의 장비 목록에서 보기</button></div>`).join('')}
 ${items.length?`<ol class="ctl">${items.map(it=>tiHTML(it.t,COM[it.co],true)).join('')}</ol>`:p.firsts.length?'':'<p class="small">이 사람이 설계한 개별 제품은 아직 연표에 연결되지 않았어요. 위 회사 연표에서 함께 볼 수 있습니다.</p>'}</section>
 <aside>${p.as.length?`<div class="box"><h4>이 사람이 만든 장비로 연주한 뮤지션 · ${p.as.length}명</h4>${aChips(p.as,30)}</div>`:''}
 ${p.g.length?`<div class="box"><h4>아카이브의 장비 ${p.g.length}종</h4><div class="cps">${p.g.slice(0,16).map(gChip).join('')}</div></div>`:''}</aside></div>`}
function coChips(ids,a){if(!CO.length||a.ai)return'';const m=new Map();for(const id of ids){const c=GCO[id];if(c&&COM[c])m.set(c,(m.get(c)||0)+1)}if(!m.size)return'';
 return `<section class="gearsec"><h3>이 장비들을 만든 회사 · 누르면 회사의 뿌리와 연표</h3><div class="cps">${[...m].sort((x,y)=>y[1]-x[1]).map(([c,n])=>coChip(COM[c],` <small>${n}</small>`)).join('')}</div></section>`}
function handleCo(m){const d=m.dataset;
 if(d.mode){if(d.mode==='co'){if(CO.length)go('co')}else if(mode==='co')show(cur||ARTISTS[1]);return}
 if(m.id==='corand'){const l=CO.filter(c=>c.timeline.length>=3&&'co/'+c.id!==coCur);const c=l[Math.random()*l.length|0];if(c)go('co/'+c.id);return}
 if(d.co){go('co/'+d.co);return}
 if(d.p){go('eng/'+d.p);return}
 if(d.go){go(d.go);return}
 if(d.jump){const s=document.getElementById(d.jump);if(s)s.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(d.fj){go('co');fgp='all';drawFirsts();const s=document.getElementById('f-'+d.fj);if(s)s.scrollIntoView({block:'start'});return}
 if(d.fgp){fgp=d.fgp;drawFirsts();return}
 if(d.mk){mk=d.mk;drawMap();return}
 if(d.mcn){mcn=d.mcn;drawMap();return}
 if(d.ms){ms=d.ms;drawMap();return}
 if(d.minf){minf=!minf;drawMap();return}}
