/* ---------- lab: time machine, quiz, compare ---------- */
let ERAS=null,COEV=null,TY=1969,tyRaf=0,QZ=null,VSA='',VSB='';
const Y0=1920,Y1=2026;
const navKey=()=>mode!=='co'?'artist':/^year/.test(coCur)?'year':/^(quiz|vs)/.test(coCur)?'play':'co';
function labIdx(){if(ERAS)return;ERAS=[];for(const a of ALL){if(a.ai||!a.eras)continue;for(const e of a.eras){const f=+e.from;if(!Number.isFinite(f))continue;const t=Number.isFinite(+e.to)&&+e.to>=f?+e.to:f;ERAS.push({a,e,f,t,gs:[...new Set([...flat(e.chain||[]),...(e.other||[])])]})}}
 COEV=[];for(const c of CO)for(const t of c.timeline)if(t.y)COEV.push({c,t})}
const aliveIn=(c,y)=>c.founded&&c.founded<=y&&(c.status==='active'||!c.ended||c.ended>=y);
function yearPage(y){labIdx();TY=Math.min(Y1,Math.max(Y0,y|0||1969));
 view.innerHTML=`<div class="head"><div><h2>연도 타임머신</h2><div class="role">한 해를 고르면 그해 나온 장비, 회사 소식, 녹음실과 무대에서 쓰인 장비가 모입니다.</div></div></div>
 <div class="tm"><div class="tmy"><button class="btn2" data-ty="-1" aria-label="한 해 전">◀</button><b id="tyl">${TY}</b><button class="btn2" data-ty="1" aria-label="한 해 뒤">▶</button></div>
 <input id="ty" type="range" min="${Y0}" max="${Y1}" step="1" value="${TY}" aria-label="연도 고르기">
 <div class="fl" id="tyd">${[1930,1940,1950,1960,1970,1980,1990,2000,2010,2020].map(d=>`<button data-tyd="${d}" aria-pressed="${TY>=d&&TY<d+10}">${d}년대</button>`).join('')}</div></div>
 <div id="tyb"></div>`;
 yearBody()}
function yearBody(){const y=TY,b=$('#tyb');if(!b)return;
 $('#tyl').textContent=y;const r=$('#ty');if(r&&+r.value!==y)r.value=y;
 document.querySelectorAll('[data-tyd]').forEach(x=>x.setAttribute('aria-pressed',String(y>=+x.dataset.tyd&&y<+x.dataset.tyd+10)));
 const prod=COEV.filter(x=>x.t.y===y&&(x.t.kind==='product'||x.t.kind==='first')),corp=COEV.filter(x=>x.t.y===y&&!(x.t.kind==='product'||x.t.kind==='first'));
 const fs=FIRSTS.filter(f=>f.y===y);
 const live=ERAS.filter(x=>x.f<=y&&x.t>=y),born=ERAS.filter(x=>x.f===y);
 const arts=[...new Set(live.map(x=>x.a))];
 const cnt=new Map();for(const x of live)for(const g of x.gs){if(!GEAR[g])continue;if(!cnt.has(g))cnt.set(g,new Set());cnt.get(g).add(x.a.id)}
 const top=[...cnt].sort((p,q)=>q[1].size-p[1].size).map(([g])=>g);
 const first=new Map();for(const x of ERAS)for(const g of x.gs)if(!first.has(g)||x.f<first.get(g))first.set(g,x.f);
 const debut=[...first].filter(([g,f])=>f===y&&GEAR[g]).map(([g])=>g);
 const alive=CO.filter(c=>aliveIn(c,y)).length;
 const card=g=>{const x=GEAR[g];return `<button class="gc" data-g="${esc(g)}"><span class="pic${PH[g]?' ph':''}">${PH[g]?`<img src="${esc(PH[g].f)}" alt="" loading="lazy">`:art(x.cat,x.color)}</span><span><b>${esc(x.name)}</b><small>${esc(CAT[x.cat]||'')} · 그해 ${cnt.get(g).size}명</small></span></button>`};
 b.innerHTML=`<div class="tmn"><span><b>${arts.length}</b>명이 녹음·공연 중</span><span><b>${prod.length+fs.length}</b>가지 장비가 나옴</span><span><b>${alive}</b>곳의 회사가 운영 중</span></div>
 ${fs.length?`<section class="sec"><h3>${y}년의 “최초”</h3>${fs.map(f=>`<div class="box"><b>${esc(f.title)}</b>${f.product?` · ${esc(f.product)}`:''}<p class="small" style="margin:6px 0">${esc(f.t)}</p><button class="chip2" data-fj="${esc(f.id)}">최초의 장비에서 보기 →</button></div>`).join('')}</section>`:''}
 <section class="sec"><h3>${y}년에 나온 장비</h3>${prod.length?`<ul class="ctl">${prod.map(x=>tiHTML(x.t,x.c,true)).join('')}</ul>`:`<p class="lead">회사 연표에 ${y}년 출시로 적힌 장비가 없어요. 옆 해로 넘겨 보세요.</p>`}</section>
 ${corp.length?`<section class="sec"><h3>${y}년 회사 소식</h3><ul class="ctl">${corp.map(x=>tiHTML(x.t,x.c,true)).join('')}</ul></section>`:''}
 <section class="sec"><h3>${y}년, 녹음실과 무대에서 가장 많이 쓰인 장비</h3><p class="lead">${y}년이 걸쳐 있는 녹음·공연 시기 ${live.length}개를 셌습니다. 숫자는 그해 이 장비를 쓴 뮤지션 수입니다.</p>
  ${top.length?`<div class="grid">${top.slice(0,24).map(card).join('')}</div>${top.length>24?`<details class="more"><summary>나머지 ${top.length-24}종 더 보기</summary><div class="grid">${top.slice(24,120).map(card).join('')}</div></details>`:''}`:'<p class="small">이 해에 기록된 녹음·공연이 없어요.</p>'}</section>
 ${born.length?`<section class="sec"><h3>${y}년에 시작된 녹음과 공연</h3><div class="yl">${born.slice().sort((p,q)=>(USE_N(q.a)-USE_N(p.a))).slice(0,60).map(x=>`<button class="ye" data-a="${esc(x.a.id)}"><b>${esc(nm(x.a))}</b><span>${esc(x.e.title)}</span><small>${x.e.kind==='live'?'라이브':'녹음'} · ${x.f}${x.t!==x.f?'–'+x.t:''}</small></button>`).join('')}</div>${born.length>60?`<p class="small">외 ${born.length-60}개</p>`:''}</section>`:''}
 ${debut.length?`<section class="sec"><h3>${y}년 아카이브에 처음 등장한 장비</h3><p class="lead">이 아카이브의 기록에서 이 해에 처음 쓰인 장비입니다. 실제 출시 연도와는 다를 수 있어요.</p><div class="cps">${gChips(debut,40)}</div></section>`:''}
 ${arts.length?`<section class="sec"><h3>${y}년에 활동 중인 뮤지션 · ${arts.length}명</h3>${aChips(arts.sort((p,q)=>nm(p).localeCompare(nm(q),'ko')),40)}</section>`:''}`}
const USE_N=a=>a.eras?a.eras.length:0;
function setYear(y,push){TY=Math.min(Y1,Math.max(Y0,y));coCur='year/'+TY;history.replaceState(null,'','#'+coCur);cancelAnimationFrame(tyRaf);tyRaf=requestAnimationFrame(yearBody)}

/* quiz */
function maskFor(a){const ts=new Set();for(const s of [a.name,a.ko,...(a.alias||[])].filter(Boolean))for(const w of String(s).split(/[\s.,'’()\-]+/)){if(/[가-힣]/.test(w)?w.length>=2:w.length>=3)ts.add(w)}
 const re=ts.size?new RegExp('('+[...ts].sort((p,q)=>q.length-p.length).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi'):null;return s=>re?String(s).replace(re,'○○'):String(s)}
function newQ(){labIdx();const pool=ERAS.filter(x=>flat(x.e.chain||[]).filter(g=>GEAR[g]||x.a.gear&&x.a.gear[g]).length>=3);if(!pool.length)return null;
 const x=pool[Math.random()*pool.length|0],a=x.a;
 const same=ALL.filter(o=>o!==a&&!o.ai&&o.eras&&o.part===a.part),any=ALL.filter(o=>o!==a&&!o.ai&&o.eras);
 const opts=[a];const take=l=>{let n=0;while(opts.length<4&&n++<50){const o=l[Math.random()*l.length|0];if(o&&!opts.includes(o))opts.push(o)}};take(same);take(any);
 opts.sort(()=>Math.random()-.5);return {x,opts,pick:null,hint:false}}
function quizPage(){if(!QZ)QZ=newQ();const s=store.get('rig:quiz')||{n:0,ok:0,run:0,best:0};
 if(!QZ){view.innerHTML='<p class="msg">문제를 만들 데이터가 아직 없어요.</p>';return}
 const {x,opts,pick}=QZ,a=x.a,m=maskFor(a),done=!!pick;
 const node=id=>{const g=gearOf(a,id),ph=PH[id];return `<${done?'button':'div'} class="node qn"${done?` data-g="${esc(id)}"`:''}>${ph?`<span class="qp"><img src="${esc(ph.f)}" alt="" loading="lazy"></span>`:art(g.cat,g.color)}<b>${esc(done?g.name:m(g.name))}</b><small>${esc(CAT[g.cat]||'')}</small></${done?'button':'div'}>`};
 const arr='<svg class="arr" viewBox="0 0 28 20" aria-hidden="true"><path d="M2 10h20m-6-6 6 6-6 6" stroke="#e9dcc0" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
 const chain=(x.e.chain||[]).map((n,i)=>(i?arr:'')+(Array.isArray(n)?`<div class="par"><span>동시에 연결</span>${n.map(node).join('')}</div>`:node(n))).join('');
 view.innerHTML=`<div class="head"><div><h2>누구의 리그일까</h2><div class="role">시그널 체인만 보고 뮤지션을 맞혀 보세요. 시그니처 모델의 이름은 ○○로 가렸습니다.</div></div>
 <div><span class="tag">${s.ok}/${s.n} 정답</span><span class="tag">연속 ${s.run} · 최고 ${s.best}</span></div></div>
 <section class="stage" style="margin-top:20px"><span class="kind" style="color:${x.e.kind==='live'?'#ff7a6e':'#e9dcc0'}">${x.e.kind==='live'?'라이브':'녹음'} · ${x.f}${x.t!==x.f?'–'+x.t:''}</span>
  <h3 style="margin-top:6px">${done?esc(x.e.title):'이 시기, 이 순서로 연결한 사람은?'}</h3>${done&&x.e.where?`<div class="where">${esc(x.e.where)}</div>`:''}
  <div class="chain">${chain}${arr}<span class="end">${x.e.kind==='live'?'무대 PA':'마이크 → 녹음'}</span></div>
  ${(x.e.other||[]).length?`<div class="small" style="color:#a99f90">함께 쓴 장비: ${x.e.other.map(id=>esc(done?gearOf(a,id).name:m(gearOf(a,id).name))).join(', ')}</div>`:''}
  ${!done&&QZ.hint?`<p class="note">힌트: ${esc(PART[a.part]||'')} · ${a.country==='kr'?'국내':a.country==='jp'?'일본':'해외'} 뮤지션${a.eras.length>1?` · 이 아카이브에 시기 ${a.eras.length}개`:''}</p>`:''}
  ${done?`<p class="note">${esc(x.e.note||'')}</p>`:''}</section>
 <div class="qo">${opts.map(o=>`<button class="qb${done?(o===a?' ok':o===pick?' no':''):''}" data-qa="${esc(o.id)}"${done?' disabled':''}><b>${esc(nm(o))}</b><small>${esc(PART[o.part]||'')}${o.name!==nm(o)?' · '+esc(o.name):''}</small></button>`).join('')}</div>
 <div class="fl">${done?`<p class="qr ${pick===a?'ok':'no'}">${pick===a?'정답!':'아쉬워요. 정답은 '+esc(nm(a))+'입니다.'}</p><button class="btn2" data-a="${esc(a.id)}">${esc(nm(a))}의 장비 보기 →</button><button class="go" data-qn="1">다음 문제</button>`:`<button class="btn2" data-qh="1"${QZ.hint?' disabled':''}>힌트 보기</button><button class="btn2" data-qn="1">건너뛰기</button>`}</div>`}
function quizAnswer(id){if(!QZ||QZ.pick)return;const o=QZ.opts.find(p=>p.id===id);if(!o)return;QZ.pick=o;const s=store.get('rig:quiz')||{n:0,ok:0,run:0,best:0};s.n++;if(o===QZ.x.a){s.ok++;s.run++;s.best=Math.max(s.best,s.run)}else s.run=0;store.set('rig:quiz',s);quizPage()}

/* compare */
const gsetOf=a=>new Set(a&&a.eras?gsets(a).filter(g=>GEAR[g]):[]);
const csetOf=gs=>{const m=new Map();for(const g of gs){const c=GCO[g];if(c&&COM[c]){if(!m.has(c))m.set(c,[]);m.get(c).push(g)}}return m};
const jac=(p,q)=>{let i=0;for(const x of p)if(q.has(x))i++;const u=p.size+q.size-i;return u?i/u:0};
function similar(a,n=8){const A=gsetOf(a),AC=new Set(csetOf(A).keys());if(!A.size)return[];
 return ALL.filter(o=>o!==a&&!o.ai&&o.eras).map(o=>{const B=gsetOf(o);return [o,jac(A,B)*2+jac(AC,new Set(csetOf(B).keys()))]}).filter(x=>x[1]>0).sort((p,q)=>q[1]-p[1]).slice(0,n).map(x=>x[0])}
const findA=v=>{v=String(v||'').trim().toLowerCase();if(!v)return null;return ALL.find(a=>!a.ai&&a.eras&&keysOf(a).includes(v))||match(v).find(a=>!a.ai&&a.eras)||null};
function vsPage(h){const p=h.split('/');VSA=p[1]||VSA;VSB=p[2]||'';const a=AMAP[VSA],b=AMAP[VSB];
 const pick=(id,o,ph)=>`<label class="vsp"><span class="small">${id==='va'?'왼쪽':'오른쪽'} 뮤지션</span><input id="${id}" list="vsl" type="search" value="${o?esc(nm(o)):''}" placeholder="${ph}" autocomplete="off"></label>`;
 let body='';
 if(a&&b){const A=gsetOf(a),B=gsetOf(b),both=[...A].filter(g=>B.has(g)),oa=[...A].filter(g=>!B.has(g)),ob=[...B].filter(g=>!A.has(g));
  const CA=csetOf(A),CB=csetOf(B),cs=[...CA.keys()].filter(c=>CB.has(c)).sort((p,q)=>(CA.get(q).length+CB.get(q).length)-(CA.get(p).length+CB.get(p).length));
  const span=o=>{const ys=o.eras.flatMap(e=>[+e.from,+e.to]).filter(Number.isFinite);return [Math.min(...ys),Math.max(...ys)]};
  const [a0,a1]=span(a),[b0,b1]=span(b),o0=Math.max(a0,b0),o1=Math.min(a1,b1);
  const cats=[...new Set([...A,...B].map(g=>GEAR[g].cat))].sort((p,q)=>Object.keys(CAT).indexOf(p)-Object.keys(CAT).indexOf(q));
  const cc=(S,c)=>[...S].filter(g=>GEAR[g].cat===c).length,mx=Math.max(1,...cats.map(c=>Math.max(cc(A,c),cc(B,c))));
  body=`<div class="vsh"><button class="vsn" data-a="${esc(a.id)}"><b>${esc(nm(a))}</b><small>${esc(PART[a.part]||'')} · ${a0}–${a1} · 장비 ${A.size}종</small></button><span class="vsx">vs</span><button class="vsn" data-a="${esc(b.id)}"><b>${esc(nm(b))}</b><small>${esc(PART[b.part]||'')} · ${b0}–${b1} · 장비 ${B.size}종</small></button></div>
  <div class="tmn"><span><b>${both.length}</b>종을 둘 다 씀</span><span><b>${cs.length}</b>곳의 회사 장비를 둘 다 씀</span><span>${o0<=o1?`<b>${o0}–${o1}</b> 같은 시기에 활동`:'활동 시기가 겹치지 않음'}</span></div>
  <section class="sec"><h3>둘 다 쓴 장비</h3>${both.length?gridG(both):'<p class="lead">같은 모델을 쓴 기록은 없어요. 아래에서 같은 회사의 다른 모델을 보세요.</p>'}</section>
  ${cs.length?`<section class="sec"><h3>같은 회사, 각자의 모델</h3><div class="vsc">${cs.map(c=>`<div class="vsr">${coChip(COM[c])}<div class="cps">${gChips(CA.get(c),4)}</div><div class="cps">${gChips(CB.get(c),4)}</div></div>`).join('')}</div></section>`:''}
  <section class="sec"><h3>장비 구성 비교</h3><div class="vsb">${cats.map(c=>`<div class="vbr"><span class="vl"><i style="width:${(cc(A,c)/mx*100).toFixed(1)}%"></i><b>${cc(A,c)}</b></span><span class="vc">${esc(CAT[c]||c)}</span><span class="vr"><i style="width:${(cc(B,c)/mx*100).toFixed(1)}%"></i><b>${cc(B,c)}</b></span></div>`).join('')}</div></section>
  <section class="sec"><h3>${esc(nm(a))}만 쓴 장비 · ${oa.length}종</h3>${oa.length?gridG(oa):''}</section>
  <section class="sec"><h3>${esc(nm(b))}만 쓴 장비 · ${ob.length}종</h3>${ob.length?gridG(ob):''}</section>`}
 const base=a||b,sim=base?similar(base):[];
 view.innerHTML=`<div class="head"><div><h2>두 뮤지션 리그 비교</h2><div class="role">두 사람이 같은 장비를 썼는지, 같은 회사의 다른 모델을 골랐는지 나란히 봅니다.</div></div></div>
 <form class="vsf" id="vsf">${pick('va',a,'예: 지미 헨드릭스')}${pick('vb',b,'예: 스티비 레이 본')}<button class="go" type="submit">비교</button><button class="btn2" type="button" data-vr="1">아무나 둘 ↻</button></form>
 <datalist id="vsl">${ALL.filter(o=>!o.ai&&o.eras).map(o=>`<option value="${esc(nm(o))}">${esc(o.name!==nm(o)?o.name:PART[o.part]||'')}</option>`).join('')}</datalist>
 ${body}
 ${sim.length?`<section class="sec"><h3>${esc(nm(base))}와 리그가 가장 비슷한 뮤지션</h3><p class="lead">같은 장비와 같은 회사를 많이 쓴 순서입니다. 누르면 나란히 비교합니다.</p><div class="cps">${sim.map(o=>`<button class="chip2" data-go="vs/${esc(base.id)}/${esc(o.id)}">${esc(nm(o))} <small>${esc(PART[o.part]||'')}</small></button>`).join('')}</div></section>`:''}`}
function vsSubmit(){const a=findA($('#va').value),b=findA($('#vb').value);if(!a&&!b)return;go('vs/'+(a?a.id:b.id)+(a&&b?'/'+b.id:''))}
function vsRand(){const l=ALL.filter(o=>!o.ai&&o.eras&&gsetOf(o).size>=4);const a=l[Math.random()*l.length|0];const s=similar(a,12);const b=s.length&&Math.random()<.7?s[Math.random()*s.length|0]:l[Math.random()*l.length|0];if(a&&b&&a!==b)go('vs/'+a.id+'/'+b.id)}
function handleLab(m){const d=m.dataset;
 if(d.ty){setYear(TY+(+d.ty));return true}
 if(d.tyd){setYear(+d.tyd);return true}
 if(d.qa){quizAnswer(d.qa);return true}
 if(d.qh){if(QZ){QZ.hint=true;quizPage()}return true}
 if(d.qn){QZ=newQ();quizPage();window.scrollTo({top:0});return true}
 if(d.vr){vsRand();return true}
 return false}
