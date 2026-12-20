p='/home/user/rig-archive/index.html';s=open(p).read()
def R(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:80])
    s=s.replace(a,b)

# ---- CSS
R(".fl button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}",
".fl button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n"
".pgn{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:20px 0 4px}\n"
".pgn button{min-width:40px;min-height:40px;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--card);font-size:15px}\n"
".pgn button[aria-current=page]{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n"
".pgn button:disabled{opacity:.35}\n"
".pgn .gap{padding:0 2px;color:var(--mute)}\n"
".pgn small{margin-left:6px;color:var(--mute);font-size:13px}\n"
".mcg{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;margin-top:12px}\n"
".mcg button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:var(--card);min-height:96px}\n"
".mcg button:hover{border-color:var(--ink)}\n"
".mcg b{font-size:18px}.mcg b small{font-size:14px;font-weight:400;color:var(--mute);margin-left:6px}\n"
".mcg span{font-size:13px;color:var(--mute);line-height:1.45}\n"
".dcj{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 0}\n"
".dcj button{min-height:34px;padding:4px 12px;border-radius:999px;border:1px dashed var(--line);background:transparent;font-size:14px}\n")

# ---- pager core (insert before modFilter)
R("function modFilter(){const q=vq(MF.q).trim().toLowerCase();return MODS.filter(m=>(MF.cat==='all'||mgOf(m)===MF.cat)&&(MF.t==='all'||m.mods.some(x=>(x.type||'other')===MF.t))&&(MF.r==='all'||(m.region||'intl')===MF.r)&&",
"""const PG={},PGS={},PGF={};
function pgSlice(key,items,size,sig){if(sig!==undefined&&PGS[key]!==sig){PGS[key]=sig;PG[key]=0}const n=Math.max(1,Math.ceil(items.length/size));const p=Math.min(Math.max(PG[key]|0,0),n-1);PG[key]=p;return{sl:items.slice(p*size,p*size+size),p,n,off:p*size}}
function pgNav(key,o,total,size,unit){const{p,n}=o;if(n<2)return'';const show=new Set([0,n-1,p-1,p,p+1]);let h='',last=-1;
 for(let i=0;i<n;i++){if(!show.has(i))continue;if(last>=0&&i-last>1)h+='<span class="gap">…</span>';h+=`<button data-pg="${key}:${i}"${i===p?' aria-current="page"':''} aria-label="${i+1}쪽">${i+1}</button>`;last=i}
 return `<nav class="pgn" aria-label="쪽 넘기기"><button data-pg="${key}:${p-1}"${p?'':' disabled'}>← 이전</button>${h}<button data-pg="${key}:${p+1}"${p<n-1?'':' disabled'}>다음 →</button><small>${p*size+1}–${Math.min(total,(p+1)*size)} / ${total}${unit||'건'}</small></nav>`}
function pgBlock(key,items,size,render,unit,sig){const inner=()=>{const o=pgSlice(key,items,size,sig);return render(o.sl,o)+pgNav(key,o,items.length,size,unit)};PGF[key]=()=>{const el=document.getElementById('pg-'+key);if(el)el.innerHTML=inner()};return `<div id="pg-${key}" data-pga="${key}">${inner()}</div>`}
function pgGo(key,v){PG[key]=v;if(PGF[key])PGF[key]();const a=document.querySelector(`[data-pga="${key}"]`);if(a){const y=a.getBoundingClientRect().top+scrollY-12;if(y<scrollY||y>scrollY+innerHeight*0.6)window.scrollTo({top:Math.max(0,y)})}}
function modMatch(m,F,q){return (F.cat==='all'||mgOf(m)===F.cat)&&(F.t==='all'||m.mods.some(x=>(x.type||'other')===F.t))&&(F.r==='all'||(m.region||'intl')===F.r)&&(!q||[m.nick,m.artistName,m.artistKo,modWho(m),modBase(m),m.by,...m.mods.map(x=>x.what)].filter(Boolean).join(' ').toLowerCase().includes(q))}
function modFilter(){const q=vq(MF.q).trim().toLowerCase();return MODS.filter(m=>(MF.cat==='all'||mgOf(m)===MF.cat)&&(MF.t==='all'||m.mods.some(x=>(x.type||'other')===MF.t))&&(MF.r==='all'||(m.region||'intl')===MF.r)&&""")

# ---- modList rewrite
import re
i=s.index("function modList(){");j=s.index("function modHome(){")
s=s[:i]+r"""function modList(){const l=modFilter();const q=vq(MF.q).trim().toLowerCase();
 const own=MLK==='r'?'r':'cat';
 const cnt=(k,v)=>MODS.filter(m=>modMatch(m,{...MF,[k]:v},q)).length;
 const row=(k,opts)=>`<div class="fl">${[['all','전체'],...opts].filter(([v])=>v==='all'||v===MF[k]||cnt(k,v)).map(([v,t])=>{const nav=k===own;const tgt=v==='all'?'mod/all':(k==='cat'?'mod/cat/':'mod/r/')+v;return `<button ${nav?`data-go="${tgt}"`:`data-mf="${k}:${v}"`} aria-pressed="${MF[k]===v}">${esc(t)}${v!=='all'?' '+cnt(k,v):''}</button>`}).join('')}</div>`;
 const fw=$('#mfw');if(fw)fw.innerHTML=(MLK==='cat'?'':row('cat',Object.entries(MGRP)))+row('t',Object.entries(MT))+(MLK==='r'?'':row('r',Object.entries(MREG)));
 const ml=$('#ml');if(!ml)return;
 PGF.ml=modList;
 const o=pgSlice('ml',l,24,MLR+'|'+MF.cat+'|'+MF.t+'|'+MF.r+'|'+q);
 ml.innerHTML=`<p class="small" style="margin:12px 0 0">조건에 맞는 기록 ${l.length}건</p>${l.length?`<div class="mgrid">${o.sl.map(modCard).join('')}</div>`:'<p class="lead">조건에 맞는 기록이 없어요.</p>'}${pgNav('ml',o,l.length,24)}`}
let MLK='all',MLR='';
function modListPage(kind,val){const h=coCur;if(MLR!==h){MLR=h;MF={cat:kind==='cat'?val:'all',t:'all',r:kind==='r'?val:'all',q:''}}MLK=kind;
 const tot=MODS.filter(m=>modMatch(m,{cat:MF.cat==='all'||kind!=='cat'?(kind==='cat'?val:'all'):MF.cat,t:'all',r:kind==='r'?val:'all'},'')).length;
 const title=kind==='cat'?`${MGRP[val]} 개조`:kind==='r'?`${MREG[val]} 뮤지션의 개조`:'전체 개조 기록';
 const role=kind==='cat'?`${MGRP[val]} 개조 기록 ${tot}건입니다. 바꾼 부분이나 지역으로 더 좁혀 볼 수 있습니다.`:kind==='r'?`${MREG[val]} 뮤지션이 손본 악기 ${tot}건입니다. 분야나 바꾼 부분으로 더 좁혀 볼 수 있습니다.`:`개조 기록 ${MODS.length}건 전체입니다. 분야를 누르면 그 분야 페이지로 갑니다.`;
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="mod">← 개조 악기</button></div><div class="head"><div><h2>${esc(title)}</h2><div class="role">${esc(role)}</div></div></div>
 <div class="mfs" data-pga="ml"><input id="modq" type="search" placeholder="뮤지션, 모델, 별명, 기술자로 찾기 (예: 블래키, 마샬, 픽업)" value="${esc(MF.q)}" autocomplete="off" aria-label="개조 기록 찾기"><div id="mfw" class="mfs" style="margin:0"></div></div>
 <div id="ml"></div>`;
 modList();const qi=$('#modq');qi.addEventListener('input',()=>{MF.q=qi.value;modList()})}
function modPicks(){const by={};for(const m of MODS)(by[mgOf(m)]=by[mgOf(m)]||[]).push(m);const ks=Object.keys(by).sort(()=>Math.random()-.5);const out=[];
 for(let r=0;out.length<6&&r<6;r++)for(const k of ks){if(out.length>=6)break;const l=by[k].filter(m=>!out.includes(m));if(l.length)out.push(l[Math.random()*l.length|0])}return out}
"""+s[j:]

# ---- modHome rewrite
i=s.index("function modHome(){");j=s.index("function modPage(m){")
s=s[:i]+r"""function modHome(){const ta={};MODS.forEach(m=>new Set(m.mods.map(x=>x.type||'other')).forEach(k=>ta[k]=(ta[k]||0)+1));const top=Object.entries(ta).sort((a,b)=>b[1]-a[1])[0];
 const who=new Set(MODS.map(m=>m.artist||m.artistName)).size;
 const ex=l=>l.slice().sort((a,b)=>(b.sources||[]).length-(a.sources||[]).length||(b.gear?1:0)-(a.gear?1:0)).slice(0,3).map(m=>modTitle(m)).join(', ');
 const cats=Object.entries(MGRP).map(([k,t])=>[k,t,MODS.filter(m=>mgOf(m)===k)]).filter(x=>x[2].length);
 const regs=Object.entries(MREG).map(([k,t])=>[k,t,MODS.filter(m=>(m.region||'intl')===k)]).filter(x=>x[2].length);
 view.innerHTML=`<div class="head"><div><h2>개조 악기</h2><div class="role">매장에서 산 기타·베이스·앰프·페달·건반을 뮤지션이 뜯고 바꿔 자기 소리로 만든 기록입니다. 원래 제품이 무엇이었고 무엇을 바꿨는지 나란히 적었습니다. 출처로 확인되는 것만 실었습니다.</div></div></div>
 <div class="tmn"><span><b>${MODS.length}</b>건의 개조 기록</span><span><b>${who}</b>명의 뮤지션</span>${top?`<span>가장 많이 바꾼 곳 <b>${esc(MT[top[0]]||top[0])}</b>${top[1]}건</span>`:''}</div>
 <div class="mbn">${TECH.length?`<button class="kb" data-go="mod/tech"><small>인물</small><b>개조를 맡은 사람들 · ${TECH.length}명</b><span>앰프 기술자, 기타 테크니션, 루시어. 누가 어떤 뮤지션의 소리를 만졌는지 모았습니다.</span><em>보러 가기 →</em></button>`:''}${M2P.length?`<button class="kb" data-go="mod/line"><small>계보</small><b>개조에서 제품으로 · ${M2P.length}건</b><span>뮤지션의 개조가 정식 모델, 시그니처, 새 회사로 이어진 과정을 연도순으로 봅니다.</span><em>보러 가기 →</em></button>`:''}<button class="kb" data-go="quiz/mod"><small>퀴즈</small><b>누구의 개조 악기일까</b><span>원래 제품과 바꾼 점만 보고 주인을 맞혀 보세요.</span><em>풀러 가기 →</em></button></div>
 <section class="sec"><h3>분야별로 보기</h3><div class="mcg">${cats.map(([k,t,l])=>`<button data-go="mod/cat/${k}"><b>${esc(t)}<small>${l.length}건</small></b><span>${esc(ex(l))}</span></button>`).join('')}<button data-go="mod/all"><b>전체 목록<small>${MODS.length}건</small></b><span>모든 기록을 한곳에서 걸러 봅니다.</span></button></div></section>
 <section class="sec"><h3>어디 뮤지션의 개조인가</h3><div class="mcg">${regs.map(([k,t,l])=>`<button data-go="mod/r/${k}"><b>${esc(t)}<small>${l.length}건</small></b><span>${esc(ex(l))}</span></button>`).join('')}</div></section>
 <section class="sec"><h3>찾아보기</h3><div class="mfs" data-pga="mh"><input id="modq" type="search" placeholder="뮤지션, 모델, 별명, 기술자로 찾기 (예: 블래키, 마샬, 픽업)" value="${esc(MF.q&&MLR==='mod'?MF.q:'')}" autocomplete="off" aria-label="개조 기록 찾기"></div><div id="mhr"></div></section>
 <section class="sec"><h3>골라 본 개조 6건</h3><div class="fl" style="margin:0 0 4px"><button data-mpk="1">다른 6건 보기 ↻</button></div><div class="mgrid" id="mpk">${modPicks().map(modCard).join('')}</div></section>`;
 const qi=$('#modq'),hr=$('#mhr');const run=()=>{const q=vq(qi.value).trim().toLowerCase();MF.q=qi.value;MLR='mod';if(!q){hr.innerHTML='';return}const l=MODS.filter(m=>modMatch(m,{cat:'all',t:'all',r:'all'},q));
  PGF.mh=run;const o=pgSlice('mh',l,12,q);hr.innerHTML=`<p class="small" style="margin:12px 0 0">“${esc(qi.value.trim())}” 기록 ${l.length}건</p>${l.length?`<div class="mgrid">${o.sl.map(modCard).join('')}</div>`:'<p class="lead">맞는 기록이 없어요.</p>'}${pgNav('mh',o,l.length,12)}`};
 qi.addEventListener('input',run);if(qi.value)run()}
"""+s[j:]

# ---- routes
R("else if(h==='mod'||h.startsWith('mod/')){if(MODM[h.slice(4)])modPage(MODM[h.slice(4)]);else modHome()}",
"else if(h==='mod'||h.startsWith('mod/')){const r=h.slice(4);if(MODM[r])modPage(MODM[r]);else if(r==='all')modListPage('all');else if(r.startsWith('cat/')&&MGRP[r.slice(4)])modListPage('cat',r.slice(4));else if(r.startsWith('r/')&&MREG[r.slice(2)])modListPage('r',r.slice(2));else modHome()}")

# ---- header chips
R("""<button class="chip" data-go="mod">전체 목록</button>`""","""<button class="chip" data-go="mod/all" aria-pressed="${coCur==='mod/all'}">전체 목록</button>`""")
R("""map(([k,t])=>`<button class="chip" data-mcat="${k}">${t}</button>`)""","""map(([k,t])=>`<button class="chip" data-go="mod/cat/${k}" aria-pressed="${coCur==='mod/cat/'+k}">${t}</button>`)""")

# ---- handlers
R("if(d.mf){const [k,v]=d.mf.split(':');MF[k]=MF[k]===v&&v!=='all'?'all':v;if(coCur!=='mod')go('mod');else modList();return true}",
"if(d.mf){const [k,v]=d.mf.split(':');MF[k]=MF[k]===v&&v!=='all'?'all':v;if(/^mod\\/(all$|cat\\/|r\\/)/.test(coCur))modList();else go('mod/all');return true}\n if(d.pg){const [k,v]=d.pg.split(':');pgGo(k,+v);return true}\n if(d.mpk){const g=$('#mpk');if(g)g.innerHTML=modPicks().map(modCard).join('');return true}\n if(d.tk){TK=d.tk;techHome();return true}")
R("if(d.mcat){MF.cat=d.mcat;MF.t='all';MF.r='all';MF.q='';if(coCur!=='mod')go('mod');else modHome();return true}",
"if(d.mcat){go('mod/cat/'+d.mcat);return true}")
R("[data-mr],[data-mcat],[data-m2k]');","[data-mr],[data-mcat],[data-m2k],[data-pg],[data-mpk],[data-tk]');")

# ---- line page
i=s.index("function lineHome(){");j=s.index("function modSec(a){")
s=s[:i]+r"""function lineHome(){const yy=x=>x.y_prod||x.y_mod||0;const l=M2P.filter(x=>M2K==='all'||x.kind===M2K).slice().sort((p,q)=>(yy(p)||9999)-(yy(q)||9999));const dk=x=>yy(x)?Math.floor(yy(x)/10)*10:0;const SZ=12;
 const decs=[];l.forEach((x,i)=>{const d=dk(x);if(!decs.some(e=>e[0]===d))decs.push([d,i])});
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="mod">← 개조 악기</button></div><div class="head"><div><h2>개조에서 제품으로</h2><div class="role">한 뮤지션이 자기 소리를 찾으려고 손본 악기가 정식 모델, 시그니처, 복각품, 새 회사로 이어진 기록 ${M2P.length}건입니다. 제품이 나온 해를 기준으로 늘어놓았습니다.</div></div></div>
 <div class="fl" style="margin-top:16px">${[['all','전체'],...Object.entries(PKIND)].filter(([k])=>k==='all'||M2P.some(x=>x.kind===k)).map(([k,t])=>`<button data-m2k="${k}" aria-pressed="${M2K===k}">${t}${k!=='all'?' '+M2P.filter(x=>x.kind===k).length:''}</button>`).join('')}</div>
 ${decs.length>1?`<div class="dcj" aria-label="연대로 건너뛰기">${decs.map(([d,i])=>`<button data-pg="ln:${Math.floor(i/SZ)}">${d?d+'년대':'연도 미상'}</button>`).join('')}</div>`:''}
 ${pgBlock('ln',l,SZ,sl=>{let h='',cur=null;for(const x of sl){const d=dk(x);if(d!==cur){if(cur!==null)h+='</ul></section>';h+=`<section class="sec"><h3>${d?d+'년대':'연도 미상'}</h3><ul class="ltl">`;cur=d}h+=lineItem(x)}return h+(cur!==null?'</ul></section>':'')},'건',M2K)}`}
"""+s[j:]

# ---- tech home with kind filter + pager
i=s.index("function techHome(){");j=s.index("function techPage(t){")
s=s[:i]+r"""let TK='all';
function techHome(){const kinds=Object.keys(TKIND).filter(k=>TECH.some(t=>t.kind===k));if(TK!=='all'&&!kinds.includes(TK))TK='all';
 const ord=t=>kinds.indexOf(t.kind);
 const l=TECH.filter(t=>TK==='all'||t.kind===TK).slice().sort((p,q)=>ord(p)-ord(q)||q.mods.length-p.mods.length||(p.ko||p.name).localeCompare(q.ko||q.name,'ko'));
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="mod">← 개조 악기</button></div><div class="head"><div><h2>개조를 맡은 사람들</h2><div class="role">뮤지션의 앰프를 뜯고, 픽업을 다시 감고, 넥을 깎아 준 기술자와 루시어 ${TECH.length}명입니다. 출처로 확인되는 이력만 적었습니다.</div></div></div>
 <div class="fl" style="margin-top:16px">${[['all','전체 '+TECH.length],...kinds.map(k=>[k,TKIND[k]+' '+TECH.filter(t=>t.kind===k).length])].map(([k,t])=>`<button data-tk="${k}" aria-pressed="${TK===k}">${esc(t)}</button>`).join('')}</div>
 ${pgBlock('th',l,18,sl=>{let h='',cur=null;for(const t of sl){if(t.kind!==cur){if(cur!==null)h+='</div></section>';h+=`<section class="sec"><h3>${esc(TKIND[t.kind]||'')}</h3><div class="mgrid">`;cur=t.kind}h+=techCard(t)}return h+(cur!==null?'</div></section>':'')},'명',TK)}`}
"""+s[j:]

# ---- co page mods, year mods: pager
R("""<p class="lead">이 회사 제품을 사서 손본 기록입니다.</p><div class="mgrid">${l.map(modCard).join('')}</div></section>`""",
"""<p class="lead">이 회사 제품을 사서 손본 기록입니다.</p>${pgBlock('cm',l,12,sl=>`<div class="mgrid">${sl.map(modCard).join('')}</div>`,'건',c.id)}</section>`""")
R("""<p class="lead">이 해에 뮤지션의 손을 거친 악기 ${ml.length}건입니다.</p><div class="mgrid">${ml.map(modCard).join('')}</div>`""",
"""<p class="lead">이 해에 뮤지션의 손을 거친 악기 ${ml.length}건입니다.</p>${pgBlock('ym',ml,12,sl=>`<div class="mgrid">${sl.map(modCard).join('')}</div>`,'건',y)}`""")

# ---- firsts pager
R("<div class=\"fl\" id=\"fg\"></div><div id=\"fl\"></div></section>","<div class=\"fl\" id=\"fg\" data-pga=\"fi\"></div><div id=\"fl\"></div></section>")
R(" const l=FIRSTS.filter(f=>fgp==='all'||f.group===fgp);\n fl.innerHTML=l.map(f=>{"," const l0=FIRSTS.filter(f=>fgp==='all'||f.group===fgp);PGF.fi=drawFirsts;const fo=pgSlice('fi',l0,10,fgp),l=fo.sl;\n fl.innerHTML=l.map(f=>{")
R("  ${srcs(f.sources)}</div></article>`}).join('')||'<p class=\"small\">아직 정리된 항목이 없어요.</p>'}",
  "  ${srcs(f.sources)}</div></article>`}).join('')+pgNav('fi',fo,l0.length,10,'가지')||'<p class=\"small\">아직 정리된 항목이 없어요.</p>'}")
R("if(d.fj){go('co');fgp='all';drawFirsts();",
  "if(d.fj){go('co');fgp='all';PGS.fi='all';{const i=FIRSTS.findIndex(f=>f.id===d.fj);PG.fi=i<0?0:Math.floor(i/10)}drawFirsts();")

# ---- artist browse pager
R('<div class="al" id="al"></div></section>','<div class="al" id="al" data-pga="al"></div><div id="alp"></div></section>')
R(" $('#alh').textContent=`모든 뮤지션 · ${l.length}명`;\n $('#al').innerHTML=l.map(a=>",
  " $('#alh').textContent=`모든 뮤지션 · ${l.length}명`;PGF.al=drawBrowse;const ao=pgSlice('al',l,60,fpart+'|'+fctry+'|'+q);$('#alp').innerHTML=pgNav('al',ao,l.length,60,'명');\n $('#al').innerHTML=ao.sl.map(a=>")
open(p,'w').write(s)
print('ok')
