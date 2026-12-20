const fs=require('fs');const F='/home/user/rig-archive/index.html';let s=fs.readFileSync(F,'utf8');
const rep=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error(n+' miss '+a.slice(0,80));s=s.replace(a,b)};
// nav
rep(`<button type="button" data-mode="play" aria-pressed="false">퀴즈·비교</button></nav>`,`<button type="button" data-mode="play" aria-pressed="false">퀴즈·비교</button><button type="button" data-mode="mod" aria-pressed="false">개조 악기 <small id="modN"></small></button></nav>`);
rep(`const navKey=()=>mode!=='co'?'artist':/^year/.test(coCur)?'year':/^(quiz|vs)/.test(coCur)?'play':'co';`,`const navKey=()=>mode!=='co'?'artist':/^year/.test(coCur)?'year':/^(quiz|vs)/.test(coCur)?'play':/^mod/.test(coCur)?'mod':'co';`);
rep(`else if(d.mode==='play'){if(CO.length)go(/^vs/.test(coCur)?coCur:'quiz')}`,`else if(d.mode==='play'){if(CO.length)go(/^vs/.test(coCur)?coCur:'quiz')}else if(d.mode==='mod'){if(CO.length)go('mod')}`);
// routes (2 regexes)
s=s.split(`(co|eng|year|quiz|vs|circ|grp|kr)(\\/|$)`).join(`(co|eng|year|quiz|vs|circ|grp|kr|mod)(\\/|$)`);
rep(` else if(h==='quiz')quizPage();`,` else if(h==='quiz')quizPage();\n else if(h==='mod'||h.startsWith('mod/')){if(MODM[h.slice(4)])modPage(MODM[h.slice(4)]);else modHome()}`);
// chips
rep(` if(mode==='co'){chips.innerHTML=\`<button class="chip" id="corand"`,` if(nk==='mod'){chips.innerHTML=\`<button class="chip" data-mr="1" style="background:var(--red,#d63a2f);color:#fff;border-color:transparent">아무 개조나 ↻</button><button class="chip" data-go="mod">전체 목록</button>\`+Object.entries(MGRP).filter(([k])=>MODS.some(m=>mgOf(m)===k)).map(([k,t])=>\`<button class="chip" data-mcat="\${k}">\${t}</button>\`).join('');return}\n if(mode==='co'){chips.innerHTML=\`<button class="chip" id="corand"`);
// load
rep(` try{const r=await fetch('data/companies.json');if(r.ok)initCo(await r.json())}catch(e){}`,` try{const r=await fetch('data/mods.json');if(r.ok)initMods(await r.json())}catch(e){}\n try{const r=await fetch('data/companies.json');if(r.ok)initCo(await r.json())}catch(e){}`);
// artist page section
rep(` \${coChips(ids,a)}\n \${(a.sources||[]).length?`,` \${modSec(a)}\n \${coChips(ids,a)}\n \${(a.sources||[]).length?`);
// gear drawer
rep(` \${co?\`<div class="cps" style="margin:0 0 12px">\${coChip(co,' 연표 보기 →')}</div>\`:''}`,` \${co?\`<div class="cps" style="margin:0 0 12px">\${coChip(co,' 연표 보기 →')}</div>\`:''}\n \${(MODG[id]||[]).length?\`<div class="small">개조 기록</div><div class="used">\${MODG[id].map(m=>\`<button class="chip" style="color:var(--ink);border-color:var(--red)" data-go="mod/\${esc(m.id)}">\${esc(modTitle(m))} · 바꾼 점 \${m.mods.length}가지 →</button>\`).join('')}</div>\`:''}`);
// company page section
rep(` \${gs.length?\`<section class="gearsec"><h3>아카이브에 있는 \${esc(coName(c))} 장비 \${gs.length}종 · 많이 쓰인 순</h3>\${gridG(gs)}</section>\`:''}\n \${srcs(c.sources)}\`}`,` \${gs.length?\`<section class="gearsec"><h3>아카이브에 있는 \${esc(coName(c))} 장비 \${gs.length}종 · 많이 쓰인 순</h3>\${gridG(gs)}</section>\`:''}\n \${(()=>{const l=MODS.filter(m=>m.co===c.id);return l.length?\`<section class="sec"><h3>뮤지션이 개조한 \${esc(coName(c))} 제품 · \${l.length}건</h3><p class="lead">이 회사 제품을 사서 손본 기록입니다.</p><div class="mgrid">\${l.map(modCard).join('')}</div></section>\`:''})()}\n \${srcs(c.sources)}\`}`);
// click selector
rep(`[data-qs],[data-qn],[data-vr]');`,`[data-qs],[data-qn],[data-vr],[data-mf],[data-mr],[data-mcat]');`);
rep(` if(d.qs){quizShow();return true}`,` if(d.qs){quizShow();return true}\n if(d.mf){const [k,v]=d.mf.split(':');MF[k]=MF[k]===v&&v!=='all'?'all':v;if(coCur!=='mod')go('mod');else modList();return true}\n if(d.mcat){MF.cat=d.mcat;MF.t='all';MF.r='all';MF.q='';if(coCur!=='mod')go('mod');else modHome();return true}\n if(d.mr){const l=MODS.filter(m=>'mod/'+m.id!==coCur);const m=l[Math.random()*l.length|0];if(m)go('mod/'+m.id);return true}`);
// CSS
rep(`.cbx{position:relative}`,`.cbx{position:relative}
.mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin-top:12px}
.mc{display:flex;flex-direction:column;gap:6px;text-align:left;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:14px 16px;min-height:44px}
.mc:hover{border-color:var(--ink)}
.mc .mcb{font-size:13px;color:var(--mute)}
.mc b{font-size:18px;line-height:1.3}
.mc .mca{font-size:14px}
.mc p{margin:0;font-size:14px;color:var(--mute);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.mts{display:flex;flex-wrap:wrap;gap:4px}
.mt{font-size:12px;line-height:20px;padding:0 8px;border-radius:99px;background:var(--bg);border:1px solid var(--line);color:var(--ink);white-space:nowrap}
.mt.hl{background:var(--red);border-color:var(--red);color:#fff}
.mfs{display:flex;flex-direction:column;gap:8px;margin-top:20px}
.mfs .fl{margin:0}
.mfs input{height:44px;border-radius:10px;border:1px solid var(--line);background:var(--card);padding:0 14px;font-size:16px;color:var(--ink);max-width:420px;width:100%}
.mcmp{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1.6fr);gap:14px;align-items:stretch;margin-top:20px}
.mbx{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:16px}
.mbx h4{margin:0 0 8px;font-size:13px;color:var(--mute);font-weight:600;letter-spacing:.02em}
.mbx .mbm{font-size:20px;font-weight:700;line-height:1.3}
.mbx.to{border:2px solid var(--red)}
.marr{align-self:center;font-size:28px;color:var(--red)}
.mml{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.mml li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:start}
.mml p{margin:0}
.mdl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 16px;margin:20px 0 0}
.mdl dt{color:var(--mute);font-size:14px}.mdl dd{margin:0}
.mby{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
@media (max-width:640px){.mcmp{grid-template-columns:minmax(0,1fr)}.marr{transform:rotate(90deg);justify-self:center}}`);
// functions: before "/* ---------- lab" 
rep(`/* ---------- lab: time machine, quiz, compare ---------- */`,`/* ---------- mods ---------- */
let MODS=[],MODM={},MODA={},MODG={},MF={cat:'all',t:'all',r:'all',q:''};
const MGRP={gtr:'기타',bass:'베이스',amp:'앰프',fx:'이펙터',keys:'건반·신스',drum:'드럼·심벌',etc:'그 밖'};
const mgOf=m=>({guitar:'gtr',acoustic:'gtr',bass:'bass',amp:'amp',pedal:'fx',keys:'keys',synth:'keys',drum:'drum',cymbal:'drum'})[m.cat]||'etc';
const MT={pickup:'픽업',finish:'도장',neck:'넥',frets:'프렛',bridge:'브리지·트레몰로',wiring:'배선·스위치',body:'바디 가공',assembly:'부품 조립',circuit:'회로',power:'출력·진공관',speaker:'스피커',hardware:'하드웨어',other:'그 밖'};
const MREG={intl:'해외',jp:'일본',kr:'국내'};
function initMods(d){MODS=(d.mods||[]).filter(m=>m&&m.id&&(m.mods||[]).length);MODM={};MODA={};MODG={};for(const m of MODS){MODM[m.id]=m;if(m.artist)(MODA[m.artist]=MODA[m.artist]||[]).push(m);for(const g of m.gear||[])(MODG[g]=MODG[g]||[]).push(m)}const n=$('#modN');if(n)n.textContent=MODS.length||''}
const modBase=m=>[m.base&&m.base.maker,m.base&&m.base.model].filter(Boolean).join(' ');
const modTitle=m=>m.nick?\`“\${m.nick}”\`:modBase(m);
const modWho=m=>{const a=m.artist&&ALL.find(x=>x.id===m.artist);return a?nm(a):(m.artistKo||m.artistName||'')};
const mTags=(m,hl)=>{const t=[...new Set(m.mods.map(x=>x.type||'other'))];return \`<span class="mts">\${t.map(k=>\`<span class="mt\${hl===k?' hl':''}">\${esc(MT[k]||k)}</span>\`).join('')}</span>\`};
function modCard(m){return \`<button class="mc" data-go="mod/\${esc(m.id)}"><span class="mcb">\${esc(CAT[m.cat]||MGRP[mgOf(m)])} · \${esc(modBase(m))}\${m.base&&m.base.year?' · '+esc(m.base.year):''}</span><b>\${esc(modTitle(m))}</b><span class="mca">\${esc(modWho(m))}\${m.when?\` · \${esc(m.when)}\${m.approx?' 무렵':''} 개조\`:''}</span>\${mTags(m,MF.t)}<p>\${esc(m.mods[0].what||'')}</p></button>\`}
function modFilter(){const q=vq(MF.q).trim().toLowerCase();return MODS.filter(m=>(MF.cat==='all'||mgOf(m)===MF.cat)&&(MF.t==='all'||m.mods.some(x=>(x.type||'other')===MF.t))&&(MF.r==='all'||(m.region||'intl')===MF.r)&&(!q||[m.nick,m.artistName,m.artistKo,modWho(m),modBase(m),m.by,...m.mods.map(x=>x.what)].filter(Boolean).join(' ').toLowerCase().includes(q)))}
function modList(){const l=modFilter();const cnt=(k,v)=>MODS.filter(m=>k==='cat'?mgOf(m)===v:k==='t'?m.mods.some(x=>(x.type||'other')===v):(m.region||'intl')===v).length;
 const row=(k,opts)=>\`<div class="fl">\${[['all','전체'],...opts].filter(([v])=>v==='all'||cnt(k,v)).map(([v,t])=>\`<button data-mf="\${k}:\${v}" aria-pressed="\${MF[k]===v}">\${esc(t)}\${v!=='all'?' '+cnt(k,v):''}</button>\`).join('')}</div>\`;
 const fw=$('#mfw');if(fw)fw.innerHTML=row('cat',Object.entries(MGRP))+row('t',Object.entries(MT))+row('r',Object.entries(MREG));
 const ml=$('#ml');if(ml)ml.innerHTML=\`<p class="small" style="margin:12px 0 0">\${l.length}건\${l.length!==MODS.length?\` / 전체 \${MODS.length}건\`:''}</p>\${l.length?\`<div class="mgrid">\${l.map(modCard).join('')}</div>\`:'<p class="lead">조건에 맞는 기록이 없어요.</p>'}\`}
function modHome(){const ta={};MODS.forEach(m=>new Set(m.mods.map(x=>x.type||'other')).forEach(k=>ta[k]=(ta[k]||0)+1));const top=Object.entries(ta).sort((a,b)=>b[1]-a[1])[0];
 const who=new Set(MODS.map(m=>m.artist||m.artistName)).size;
 const bys={};MODS.forEach(m=>{if(m.by&&!/본인|직접|스스로/.test(m.by))(bys[m.by]=bys[m.by]||[]).push(m)});const tech=Object.entries(bys).filter(([,l])=>l.length>=2).sort((a,b)=>b[1].length-a[1].length);
 view.innerHTML=\`<div class="head"><div><h2>개조 악기</h2><div class="role">매장에서 산 기타·베이스·앰프·페달·건반을 뮤지션이 뜯고 바꿔 자기 소리로 만든 기록입니다. 원래 제품이 무엇이었고 무엇을 바꿨는지 나란히 적었습니다. 출처로 확인되는 것만 실었습니다.</div></div></div>
 <div class="tmn"><span><b>\${MODS.length}</b>건의 개조 기록</span><span><b>\${who}</b>명의 뮤지션</span>\${top?\`<span>가장 많이 바꾼 곳 <b>\${esc(MT[top[0]]||top[0])}</b>\${top[1]}건</span>\`:''}</div>
 <div class="mfs"><input id="mq" type="search" placeholder="뮤지션, 모델, 별명, 기술자로 찾기 (예: 블래키, 마샬, 픽업)" value="\${esc(MF.q)}" autocomplete="off" aria-label="개조 기록 찾기"><div id="mfw" class="mfs" style="margin:0"></div></div>
 <div id="ml"></div>
 \${tech.length?\`<section class="sec"><h3>여러 뮤지션의 장비를 손본 사람들</h3><p class="lead">이름을 누르면 그 사람이 손본 기록만 모아 봅니다.</p><div class="cps">\${tech.map(([b,l])=>\`<button class="chip2" data-mq="\${esc(b)}">\${esc(b)} <small>\${l.length}건</small></button>\`).join('')}</div></section>\`:''}\`;
 modList();const q=$('#mq');q.addEventListener('input',()=>{MF.q=q.value;modList()});
 view.querySelectorAll('[data-mq]').forEach(b=>b.addEventListener('click',()=>{MF.q=b.dataset.mq;MF.cat=MF.t=MF.r='all';q.value=MF.q;modList();$('#ml').scrollIntoView({behavior:'smooth',block:'start'})}))}
function modPage(m){const a=m.artist&&ALL.find(x=>x.id===m.artist),co=m.co&&COM[m.co];
 const same=(m.artist?MODA[m.artist]:MODS.filter(x=>x.artistName===m.artistName)).filter(x=>x!==m);
 const byL=m.by&&!/본인|직접|스스로/.test(m.by)?MODS.filter(x=>x!==m&&x.by===m.by):[];
 const bm=m.base&&m.base.model?String(m.base.model).split(/[\\s(]/)[0].toLowerCase():'';
 const sib=bm?MODS.filter(x=>x!==m&&!same.includes(x)&&!byL.includes(x)&&x.base&&x.base.maker===m.base.maker&&String(x.base.model||'').toLowerCase().startsWith(bm)).slice(0,8):[];
 const dl=[['개조한 사람',m.by],['개조 시기',m.when?m.when+(m.approx?' 무렵':''):null],['이유',m.why]].filter(x=>x[1]);
 view.innerHTML=\`<div class="crumb"><button class="lk" data-go="mod">← 개조 악기</button></div>
 <div class="head" style="grid-template-columns:minmax(0,1fr)"><div><div class="small">\${esc(CAT[m.cat]||MGRP[mgOf(m)])} 개조</div><h2>\${esc(modTitle(m))}</h2><div class="role">\${a?\`<button class="lk" data-a="\${esc(a.id)}">\${esc(nm(a))}</button>\`:esc(modWho(m))}\${m.nick?' · '+esc(modBase(m)):''}</div></div></div>
 <div class="mcmp"><div class="mbx"><h4>원래 제품</h4><div class="mbm">\${esc(modBase(m))}</div>\${m.base&&m.base.year?\`<div class="small">\${esc(m.base.year)}</div>\`:''}\${m.base&&m.base.note?\`<p style="margin:8px 0 0">\${esc(m.base.note)}</p>\`:''}\${co?\`<div class="cps" style="margin-top:10px">\${coChip(co,' 연표 →')}</div>\`:''}</div>
 <div class="marr" aria-hidden="true">→</div>
 <div class="mbx to"><h4>바꾼 점 \${m.mods.length}가지</h4><ul class="mml">\${m.mods.map(x=>\`<li><span class="mt">\${esc(MT[x.type]||x.type||'그 밖')}</span><p>\${esc(x.what)}</p></li>\`).join('')}</ul></div></div>
 \${dl.length?\`<dl class="mdl">\${dl.map(([k,v])=>\`<dt>\${k}</dt><dd>\${esc(v)}</dd>\`).join('')}</dl>\`:''}
 \${m.used?\`<section class="sec"><h3>어디에 썼나</h3><p>\${esc(m.used)}</p></section>\`:''}
 \${m.fate||m.result?\`<section class="sec"><h3>그 뒤</h3>\${m.fate?\`<p>\${esc(m.fate)}</p>\`:''}\${m.result?\`<p>\${esc(m.result)}</p>\`:''}</section>\`:''}
 \${(m.gear||[]).filter(g=>GEAR[g]).length?\`<section class="sec"><h3>아카이브 장비 카드</h3>\${gridG(m.gear.filter(g=>GEAR[g]))}</section>\`:''}
 \${same.length?\`<section class="sec"><h3>\${esc(modWho(m))}의 다른 개조 악기</h3><div class="mgrid">\${same.map(modCard).join('')}</div></section>\`:''}
 \${byL.length?\`<section class="sec"><h3>\${esc(m.by)}\${jo(m.by,'이','가')} 손본 다른 장비</h3><div class="mgrid">\${byL.map(modCard).join('')}</div></section>\`:''}
 \${sib.length?\`<section class="sec"><h3>같은 모델을 바탕으로 한 개조</h3><div class="mgrid">\${sib.map(modCard).join('')}</div></section>\`:''}
 \${srcs(m.sources)}\`}
function modSec(a){const l=(MODA[a.id]||[]);return l.length?\`<section class="sec"><h3>개조해서 쓴 악기 · \${l.length}</h3><p class="lead">매장에서 산 제품을 손봐서 쓴 기록입니다. 누르면 원래 제품과 바꾼 점을 나란히 봅니다.</p><div class="mgrid">\${l.map(modCard).join('')}</div></section>\`:''}

/* ---------- lab: time machine, quiz, compare ---------- */`);
fs.writeFileSync(F,s);console.log('ok');
