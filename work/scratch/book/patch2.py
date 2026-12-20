import sys
P='/home/user/rig-archive/index.html'
s=open(P,encoding='utf-8').read()
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    if n!=cnt: sys.exit(f'count {n}!={cnt} for: {old[:100]!r}')
    s=s.replace(old,new)

rep("const safeUrl=u=>","const AI=!!(self.claude&&self.claude.use);\nconst safeUrl=u=>")
# show
rep(" if(fromHash){if(was==='co')window.scrollTo(0,0);return}"," document.body.classList.remove('all');if(fromHash){Book.top();return}")
rep(" window.scrollTo({top:0,behavior:'smooth'})}"," Book.top()}")
rep("if(mode==='co'&&m!=='co'&&coCur)SCR[coCur]=scrollY;","if(mode==='co'&&m!=='co'&&coCur)SCR[coCur]=Book.page();")
# openCo
rep("if(mode==='co'&&coCur===h){if(click)window.scrollTo({top:0});return}","document.body.classList.remove('all');if(mode==='co'&&coCur===h){if(click)Book.top();return}")
rep(" if(mode==='co'&&coCur)SCR[coCur]=scrollY;coCur=h;"," if(mode==='co'&&coCur)SCR[coCur]=Book.page();coCur=h;")
rep(" else coHome();\n window.scrollTo({top:click?0:(SCR[h]||0)})}"," else if(h==='saved')savedPage();\n else if(h==='about')aboutPage();\n else if(h==='credits')creditsPage();\n else coHome();\n Book.top();if(!click&&SCR[h])Book.go(SCR[h],{anim:false})}")
# route
rep("(co|eng|year|quiz|vs|circ|grp|kr|mod)(\\/|$)","(co|eng|year|quiz|vs|circ|grp|kr|mod|saved|about|credits)(\\/|$)",2)
rep(" if(!id||id==='all'){if(mode==='co'){setMode('artist');draw()}return}\n const a=ALL.find(x=>x.id===id);if(a&&(a!==cur||mode!=='artist'))show(a,true)}",
    " if(id==='all'){if(mode==='co')setMode('artist');document.body.classList.add('all');drawChips();Book.top();return}\n if(!id){const w=document.body.classList.contains('all');document.body.classList.remove('all');if(mode==='co'){setMode('artist');draw()}if(w||mode!=='co')Book.top();return}\n const a=ALL.find(x=>x.id===id);if(a&&(a!==cur||mode!=='artist'||document.body.classList.contains('all')))show(a,true)}")
# handleCo
rep("else if(mode==='co')show(cur||ARTISTS[1]);return}","else if(d.mode==='saved'){if(CO.length)go('saved')}else show(cur||ARTISTS[1]);return}")
rep("if(d.jump){const s=document.getElementById(d.jump);if(s)s.scrollIntoView({behavior:'smooth',block:'start'});return}","if(d.jump){const s=document.getElementById(d.jump);if(s)Book.reveal(s);return}")
rep("const a=view.querySelector('.cst');if(a){const y=a.getBoundingClientRect().top+scrollY-12;if(y<scrollY)window.scrollTo({top:y})}","const a=view.querySelector('.cst');if(a)Book.reveal(a,{anim:false})")
rep("if(s){s.scrollIntoView({behavior:'smooth',block:'start'});s.classList.add('hl')","if(s){Book.reveal(s);s.classList.add('hl')")
rep("const s=document.getElementById('f-'+d.fj);if(s)s.scrollIntoView({block:'start'});return}","const s=document.getElementById('f-'+d.fj);if(s)Book.reveal(s,{anim:false});return}")
# pager
rep("if(a){const y=a.getBoundingClientRect().top+scrollY-12;if(y<scrollY||y>scrollY+innerHeight*0.6)window.scrollTo({top:Math.max(0,y)})}}","if(a)Book.reveal(a,{anim:false})}")
rep('<nav class="pgn" aria-label="쪽 넘기기"><button data-pg="${key}:${p-1}"${p?\'\':\' disabled\'}>← 이전</button>','<nav class="pgn" aria-label="목록 넘기기"><button data-pg="${key}:${p-1}"${p?\'\':\' disabled\'}>← 앞 목록</button>')
rep('<button data-pg="${key}:${p+1}"${p<n-1?\'\':\' disabled\'}>다음 →</button>','<button data-pg="${key}:${p+1}"${p<n-1?\'\':\' disabled\'}>다음 목록 →</button>')
rep('aria-label="${i+1}쪽">','aria-label="목록 ${i+1}">')
rep("quizPage();window.scrollTo({top:0});return true}","quizPage();Book.top();return true}")
rep("draw();if(t.dataset.close)$('.stage').scrollIntoView({behavior:'smooth',block:'start'})}","draw();Book.reveal($('.stage'),{anim:!t.dataset.close})}")
rep("const SZ=innerWidth<700?12:24;","const SZ=Book.colW()<620?12:24;")
rep("전체 ${ALL.length}명 보기 ↓","전체 ${ALL.length}명 보기 →")
# nav key + chips
rep("const navKey=()=>mode!=='co'?'artist':","const navKey=()=>mode!=='co'?'artist':/^saved/.test(coCur)?'saved':/^(about|credits)/.test(coCur)?'none':")
rep(" if(nk==='year'){"," if(nk==='saved'||nk==='none'){chips.innerHTML=[['saved','책갈피'],['about','앱 정보'],['credits','사진·글꼴 출처']].map(([k,t])=>`<button class=\"chip\" data-go=\"${k}\" aria-pressed=\"${coCur===k}\">${t}</button>`).join('');return}\n if(nk==='year'){")
# AI gating
rep("+(q.trim()&&!exact?`<button type=\"button\" data-ai=\"1\">","+(AI&&q.trim()&&!exact?`<button type=\"button\" data-ai=\"1\">")
rep("||'<p class=\"small\">맞는 뮤지션이 없어요. 위 검색창에 이름을 넣으면 Claude가 웹에서 찾아 정리합니다.</p>';","||`<p class=\"small\">맞는 뮤지션이 없어요. ${AI?'위 검색창에 이름을 넣으면 Claude가 웹에서 찾아 정리합니다.':'다른 표기(영문/한글)로 찾아보세요.'}</p>`;")
rep("아직 기본 수록 목록에 없어요</b>Claude와 연결된 화면에서 열면 어떤 뮤지션이든 웹을 검색해 장비 이력을 정리합니다.</div>`","아직 수록되지 않았어요</b>${AI?'Claude와 연결된 화면에서 열면 어떤 뮤지션이든 웹을 검색해 장비 이력을 정리합니다.':`수록된 뮤지션 ${ALL.length}명 가운데 있는지 다른 표기(영문/한글)로 찾아보세요. 위쪽 ‘전체 보기’에서 이름순으로도 볼 수 있습니다.`}</div>`")
rep("let h='<h3>현재 중고 시세</h3>';","let h=AI?'<h3>현재 중고 시세</h3>':'<h3>중고 시세 찾아보기</h3>';")
rep("}else h+=`<p class=\"small\" style=\"margin-top:6px\">뮬, 번개장터, 중고나라, Reverb의 현재 매물과 최근 거래를 웹에서 찾아 가격대로 정리합니다.</p>`;",
    "}else h+=AI?`<p class=\"small\" style=\"margin-top:6px\">뮬, 번개장터, 중고나라, Reverb의 현재 매물과 최근 거래를 웹에서 찾아 가격대로 정리합니다.</p>`:`<p class=\"small\" style=\"margin-top:6px\">위 단추는 Reverb와 번개장터의 검색 결과, 그리고 구글 검색(뮬 게시판, 실물 사진)으로 이어집니다. 중고 가격은 상태와 연식에 따라 크게 다르니 여러 매물을 함께 비교하세요. 이 앱은 거래 사이트와 관계가 없고, 가격 정보를 모으거나 보내지 않습니다.</p>`;")
rep(" else h+=`<p class=\"small\">Claude 연결이 없는 화면이라 위 거래소 링크로 바로 확인할 수 있어요.</p>`;"," else if(AI)h+=`<p class=\"small\">Claude 연결이 없는 화면이라 위 거래소 링크로 바로 확인할 수 있어요.</p>`;")

EXTRA=r'''
/* ---------- app shell: search toggle, tab bar, bookmarks, about ---------- */
const FOOT_AI='수록된 뮤지션은 인터뷰·장비 매체·공연 기록을 웹에서 확인해 정리한 편집 요약이고, 그 밖의 이름은 Claude가 웹을 검색해 정리합니다. 장비 이력은 증언마다 다를 수 있으니 출처를 함께 확인하세요. 장비 사진은 위키미디어 커먼즈의 자유 라이선스 사진(같은 모델의 예시)이고, 사진이 없는 장비는 일러스트로 그립니다. 제조사 연표는 회사 공식 연혁, 위키백과, 장비 매체를 확인해 정리했으며 연도는 자료마다 다를 수 있습니다.';
const FOOT_APP='수록된 뮤지션은 인터뷰·장비 매체·공연 기록을 확인해 정리한 편집 요약입니다. 장비 이력은 증언마다 다를 수 있으니 출처를 함께 확인하세요. 장비 사진은 위키미디어 커먼즈의 자유 라이선스 사진이고, 사진이 없는 장비는 일러스트로 그립니다. 제조사 연표는 회사 공식 연혁, 위키백과, 장비 매체를 확인해 정리했으며 연도는 자료마다 다를 수 있습니다. 제품명과 상표는 각 권리자의 것이며, 이 앱은 제조사·뮤지션·거래 사이트와 관계가 없습니다.';
$('#foot').textContent=AI?FOOT_AI:FOOT_APP;
{const top=$('#top'),sb=$('#srch');sb.addEventListener('click',()=>{const on=!top.classList.contains('so');top.classList.toggle('so',on);sb.setAttribute('aria-expanded',String(on));if(on)$('#q').focus();else $('#sug').innerHTML=''});
 $('#f').addEventListener('submit',()=>{if(matchMedia('(max-width:699px)').matches){top.classList.remove('so');sb.setAttribute('aria-expanded','false');$('#q').blur()}});
 const mm=matchMedia('(max-width:699px)'),nav=$('#modes'),tb=$('#tabbar'),home=$('#top .wrap'),chp=$('#chips');
 const place=()=>{if(mm.matches){if(nav.parentElement!==tb)tb.appendChild(nav)}else if(nav.parentElement!==home)home.insertBefore(nav,chp)};place();mm.addEventListener('change',place)}
const BMK=()=>store.get('rig:bm')||[];
function here(){if(document.body.classList.contains('all'))return{h:'all',t:'모든 뮤지션',k:'목록'};
 if(mode!=='co'){if(!cur||cur.ai)return null;return{h:cur.id,t:nm(cur),k:'뮤지션'}}
 const h=coCur;if(!h||/^(saved|about|credits|quiz)/.test(h))return null;
 const h2=view.querySelector('h2');let t=(h2&&h2.textContent||'').trim();
 if(h.startsWith('year'))t=TY+'년';if(h.startsWith('vs/')){const p=h.split('/');t=[AMAP[p[1]],AMAP[p[2]]].filter(Boolean).map(nm).join(' 대 ')||t}
 const k=h.startsWith('co/')?'제조사':h.startsWith('eng/')?'만든 사람':h.startsWith('mod/tech/')?'개조한 사람':h==='mod/tech'?'개조 악기':h.startsWith('mod')?'개조 악기':h.startsWith('circ/')?'회로 족보':h.startsWith('grp/')?'소유 그룹':h==='kr'?'특집':h.startsWith('year')?'연도 타임머신':h.startsWith('vs')?'rig 비교':h==='co'?'제조사 계보':'페이지';
 return t?{h,t,k}:null}
let lastH='';
function bmSync(){const x=here(),b=$('#bmk');b.disabled=!x;const on=!!x&&BMK().some(o=>o.h===x.h);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'책갈피 빼기':'이 페이지에 책갈피 꽂기');
 if(x&&x.h!==lastH){lastH=x.h;const l=(store.get('rig:hist')||[]).filter(o=>o.h!==x.h);l.unshift({h:x.h,t:x.t,k:x.k});store.set('rig:hist',l.slice(0,30))}}
Book.onPage(bmSync);
$('#bmk').addEventListener('click',()=>{const x=here();if(!x)return;let l=BMK();if(l.some(o=>o.h===x.h))l=l.filter(o=>o.h!==x.h);else l.unshift({...x,at:Date.now()});store.set('rig:bm',l.slice(0,300));bmSync()});
function nav(h){if(h==='all'){if(location.hash!=='#all')location.hash='all';else route();return}const a=ALL.find(o=>o.id===h);if(a){show(a);return}go(h)}
function savedPage(){const l=BMK(),hs=(store.get('rig:hist')||[]).filter(x=>!l.some(b=>b.h===x.h)).slice(0,24);
 const item=(x,rm)=>`<div class="svi"><button data-nav="${esc(x.h)}"><b>${esc(x.t)}</b><small>${esc(x.k)}</small></button>${rm?`<button class="rm" data-bmrm="${esc(x.h)}" aria-label="${esc(x.t)} 책갈피 빼기">×</button>`:''}</div>`;
 view.innerHTML=`<div class="head"><div><h2>책갈피</h2><div class="role">꽂아 둔 페이지 ${l.length}곳</div><p>뮤지션, 제조사, 개조 악기 페이지를 보다가 위쪽 책갈피 단추를 누르면 여기에 모입니다. 책갈피와 최근 기록은 이 기기 안에만 저장되고 어디로도 보내지지 않습니다.</p></div></div>
 <section class="sec"><h3>꽂아 둔 페이지</h3>${l.length?`<div class="saved-l">${l.map(x=>item(x,1)).join('')}</div>`:'<p class="lead">아직 꽂아 둔 페이지가 없어요.</p>'}</section>
 <section class="sec"><h3>최근 본 페이지</h3>${hs.length?`<div class="saved-l">${hs.map(x=>item(x,0)).join('')}</div><p style="margin-top:14px"><button class="btn2" data-histclr="1">최근 기록 지우기</button></p>`:'<p class="lead">아직 기록이 없어요.</p>'}</section>`}
const APP_VER='1.0.0',CONTACT='';
function aboutPage(){const nPh=Object.keys(PH).length,nMp=MODS.filter(m=>m.photo).length;
 view.innerHTML=`<div class="head"><div><h2>앱 정보</h2><div class="role">버전 ${APP_VER}</div><p>유명 뮤지션이 녹음과 공연에서 쓴 장비를 시기별로, 소리가 지나가는 순서대로 정리한 장비 도감입니다. 뮤지션 ${ALL.filter(a=>!a.ai).length}명, 제조사 ${CO.length}곳, 개조 악기 기록 ${MODS.length}건을 담았습니다.</p></div></div>
 <section class="sec abt"><h3>넘겨 보는 법</h3><ul><li>화면을 왼쪽으로 밀면 다음 쪽, 오른쪽으로 밀면 앞 쪽으로 넘어갑니다.</li><li>키보드의 ←, → 키나 트랙패드를 옆으로 쓸어도 넘어갑니다.</li><li>아래쪽 막대는 지금 몇 쪽을 보고 있는지 알려 줍니다.</li><li>마음에 드는 페이지는 위쪽 책갈피 단추로 꽂아 두세요.</li></ul></section>
 <section class="sec abt"><h3>자료에 대해</h3><p>장비 기록은 인터뷰, 장비 매체, 공연 기록처럼 공개된 자료를 확인해 정리한 편집 요약입니다. 같은 장비라도 증언이 엇갈리는 경우가 많아, 자료가 서로 다르면 다르다고 적었습니다. 각 페이지의 출처 링크에서 원문을 확인할 수 있습니다.</p><p>제품명, 회사명, 상표는 각 권리자의 것입니다. 이 앱은 어떤 제조사, 뮤지션, 거래 사이트와도 관계가 없고 후원을 받지 않습니다.</p></section>
 <section class="sec abt"><h3>중고 시세 링크</h3><p>장비 상세의 링크는 Reverb, 번개장터의 검색 결과와 구글 검색으로 이어집니다. 앱이 가격을 정하거나 보증하지 않으며, 링크를 누르면 기기의 브라우저에서 해당 사이트가 열립니다.</p></section>
 <section class="sec abt"><h3>개인정보</h3><p>이 앱은 이름, 연락처, 위치, 사용 기록 같은 어떤 정보도 모으지 않고 어디로도 보내지 않습니다. 광고와 분석 도구도 넣지 않았습니다. 책갈피, 최근 본 페이지, 퀴즈 점수는 이 기기 안에만 저장되고, 앱을 지우면 함께 지워집니다.</p></section>
 <section class="sec abt"><h3>사진과 글꼴</h3><p>장비 사진 ${nPh}장과 개조 악기 사진 ${nMp}장은 위키미디어 커먼즈에 자유 라이선스(CC0, 퍼블릭 도메인, CC BY, CC BY-SA)로 공개된 사진입니다. 화면에 맞게 크기만 줄여 실었고, 찍은 사람과 라이선스는 사진마다 표시했습니다.</p><p><button class="btn2" data-go="credits">사진·글꼴 출처 전체 보기</button></p></section>
 ${CONTACT?`<section class="sec abt"><h3>문의</h3><p>틀린 내용이나 빠진 장비를 알려 주세요: <a href="mailto:${esc(CONTACT)}">${esc(CONTACT)}</a></p></section>`:''}`}
function creditsPage(){const seen=new Set(),it=[];
 for(const[g,p]of Object.entries(PH)){if(!p||!p.f||seen.has(p.f))continue;seen.add(p.f);it.push({t:p.t||(GEAR[g]&&GEAR[g].name)||g,a:p.a,l:p.l,u:p.u,k:'장비'})}
 for(const m of MODS){const p=m.photo;if(!p||!p.f||seen.has(p.f))continue;seen.add(p.f);it.push({t:p.t||modTitle(m),a:p.a,l:p.l,u:p.u,k:'개조 악기'})}
 const lic={};it.forEach(x=>lic[x.l]=(lic[x.l]||0)+1);
 view.innerHTML=`<div class="head"><div><h2>사진·글꼴 출처</h2><div class="role">사진 ${it.length}장 · 글꼴 2종</div><p>모든 사진은 위키미디어 커먼즈에서 가져왔고, 화면 크기에 맞게 줄이기만 했습니다. 각 사진의 원본 페이지에서 전체 라이선스 조건을 볼 수 있습니다.</p></div></div>
 <section class="sec abt"><h3>글꼴</h3><p><b>Black Han Sans</b> — Zess Type, SIL Open Font License 1.1<br><b>IBM Plex Sans KR</b> — IBM Corp., SIL Open Font License 1.1</p></section>
 <section class="sec abt"><h3>라이선스별 사진 수</h3><p>${Object.entries(lic).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${esc(k)} ${v}장`).join(' · ')}</p></section>
 <section class="sec"><h3>사진 목록</h3>${pgBlock('crd',it,40,sl=>sl.map(x=>`<div class="crd"><b>${esc(x.t)}</b><small>${esc(x.k)} · 사진: ${esc(x.a||'미상')} · ${esc(x.l||'')}${safeUrl(x.u)?` · <a href="${esc(x.u)}" target="_blank" rel="noopener">원본 보기</a>`:''}</small></div>`).join(''),'장')}</section>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-nav],[data-bmrm],[data-histclr]');if(!t)return;
 if(t.dataset.nav){nav(t.dataset.nav);return}
 if(t.dataset.bmrm){store.set('rig:bm',BMK().filter(o=>o.h!==t.dataset.bmrm));savedPage();bmSync();return}
 if(t.dataset.histclr){store.set('rig:hist',[]);lastH='';savedPage()}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="http"]');if(!a)return;const T=window.__TAURI__;if(T&&T.opener&&T.opener.openUrl){e.preventDefault();T.opener.openUrl(a.href).catch(()=>{})}},true);
'''
rep("addEventListener('hashchange',route);addEventListener('popstate',route);",EXTRA+"addEventListener('hashchange',route);addEventListener('popstate',route);")
open(P,'w',encoding='utf-8').write(s)
print('ok')
