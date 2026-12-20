const fs=require('fs');const f='/home/user/rig-archive/index.html';let s=fs.readFileSync(f,'utf8');
const rep=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw new Error('not unique: '+a.slice(0,80));s=s.replace(a,()=>b)};
// handlers
rep(` if(d.qa){quizAnswer(d.qa);return true}
 if(d.qh){if(QZ){QZ.hint=true;quizPage()}return true}`,` if(d.m2k){M2K=d.m2k;lineHome();return true}
 if(d.qa){quizAnswer(d.qa);return true}
 if(d.qh){if(QK==='mod'){if(QM){QM.hint=true;quizPage()}}else if(QZ){QZ.hint=true;quizPage()}return true}`);
rep(` if(d.qn){QZ=newQ();quizPage();window.scrollTo({top:0});return true}`,` if(d.qn){if(QK==='mod')QM=newMQ();else QZ=newQ();quizPage();window.scrollTo({top:0});return true}`);
rep(`[data-qn],[data-vr],[data-mf],[data-mr],[data-mcat]');`,`[data-qn],[data-vr],[data-mf],[data-mr],[data-mcat],[data-m2k]');`);
// quiz dispatch
rep(`function quizPage(){if(!QZ)QZ=newQ();`,`let QK='rig',QM=null;
function newMQ(){const pool=MODS.filter(m=>m.artist&&ALL.some(a=>a.id===m.artist&&!a.ai&&a.eras));if(!pool.length)return null;
 const m=pool[Math.random()*pool.length|0],a=ALL.find(x=>x.id===m.artist);
 const ok=o=>o!==a&&!o.ai&&o.eras;const wm=ALL.filter(o=>ok(o)&&MODA[o.id]&&o.part===a.part),same=ALL.filter(o=>ok(o)&&o.part===a.part),any=ALL.filter(ok);
 const opts=[a];const take=(l,k)=>{let n=0;while(opts.length<k&&n++<60){const o=l[Math.random()*l.length|0];if(o&&!opts.includes(o))opts.push(o)}};take(wm,3);take(same,4);take(any,4);
 opts.sort(()=>Math.random()-.5);return {m,a,opts,pick:null,hint:false}}
function mquizPage(){if(!QM)QM=newMQ();const s=store.get('rig:quizm')||{n:0,ok:0,run:0,best:0};
 if(!QM){view.innerHTML='<p class="msg">문제를 만들 데이터가 아직 없어요.</p>';return}
 const {m,a,opts,pick}=QM,done=!!pick,mk0=maskFor(a);
 const nk=[m.nick,...String(m.nick||'').split(/[\\s/·,]+/).filter(w=>w.length>=3)].filter(Boolean).sort((p,q)=>q.length-p.length);
 const mk=x=>{let t=mk0(x);for(const w of nk)t=t.split(w).join('○○');return t},T=x=>done?String(x||''):mk(x);
 view.innerHTML=\`<div class="head"><div><h2>누구의 개조 악기일까</h2><div class="role">원래 제품과 바꾼 점만 보고 주인을 맞혀 보세요. 이름과 별명은 ○○로 가렸습니다.</div></div>
 <div><span class="tag">\${s.ok}/\${s.n} 정답</span><span class="tag">연속 \${s.run} · 최고 \${s.best}</span></div></div>
 \${done?\`<h3 style="margin:20px 0 0">\${esc(modTitle(m))}</h3>\`:''}
 <div class="mcmp"><div class="mbx"><h4>원래 제품</h4><div class="mbm">\${esc(T(modBase(m)))}</div>\${m.base&&m.base.year?\`<div class="small">\${esc(m.base.year)}</div>\`:''}\${m.base&&m.base.note?\`<p style="margin:8px 0 0">\${esc(T(m.base.note))}</p>\`:''}</div>
 <div class="marr" aria-hidden="true">→</div>
 <div class="mbx to"><h4>바꾼 점 \${m.mods.length}가지</h4><ul class="mml">\${m.mods.map(x=>\`<li><span class="mt">\${esc(MT[x.type]||x.type||'그 밖')}</span><p>\${esc(T(x.what))}</p></li>\`).join('')}</ul></div></div>
 \${!done&&QM.hint?\`<p class="note" style="margin-top:12px">힌트: \${esc(PART[a.part]||'')} · \${a.country==='kr'?'국내':a.country==='jp'?'일본':'해외'} 뮤지션\${m.when?' · 개조 시기 '+esc(mk(m.when))+(m.approx?' 무렵':''):''}</p>\`:''}
 \${done&&m.why?\`<p class="note" style="margin-top:12px">\${esc(m.why)}</p>\`:''}
 <div class="qo">\${opts.map(o=>\`<button class="qb\${done?(o===a?' ok':o===pick?' no':''):''}" data-qa="\${esc(o.id)}"\${done?' disabled':''}><b>\${esc(nm(o))}</b><small>\${esc(PART[o.part]||'')}\${o.name!==nm(o)?' · '+esc(o.name):''}</small></button>\`).join('')}</div>
 <div class="fl">\${done?\`<p class="qr \${QM.shown?'':pick===a?'ok':'no'}">\${QM.shown?'정답은 '+esc(nm(a))+'입니다.':pick===a?'정답!':'아쉬워요. 정답은 '+esc(nm(a))+'입니다.'}</p><button class="btn2" data-go="mod/\${esc(m.id)}">개조 기록 자세히 →</button><button class="btn2" data-a="\${esc(a.id)}">\${esc(nm(a))}의 장비 →</button><button class="go" data-qn="1">다음 문제</button>\`:\`<button class="btn2" data-qh="1"\${QM.hint?' disabled':''}>힌트 보기</button><button class="btn2" data-qs="1">정답 보기</button><button class="btn2" data-qn="1">건너뛰기</button>\`}</div>
 <p class="small" style="margin-top:20px"><button class="lk" data-go="quiz">시그널 체인 퀴즈로 →</button></p>\`}
function quizPage(){if(QK==='mod')return mquizPage();if(!QZ)QZ=newQ();`);
rep(`function quizShow(){if(!QZ||QZ.pick)return;`,`function quizShow(){if(QK==='mod'){if(!QM||QM.pick)return;QM.pick=QM.a;QM.shown=true;const s=store.get('rig:quizm')||{n:0,ok:0,run:0,best:0};s.run=0;store.set('rig:quizm',s);quizPage();return}if(!QZ||QZ.pick)return;`);
rep(`function quizAnswer(id){if(!QZ||QZ.pick)return;`,`function quizAnswer(id){if(QK==='mod'){if(!QM||QM.pick)return;const o=QM.opts.find(p=>p.id===id);if(!o)return;QM.pick=o;const s=store.get('rig:quizm')||{n:0,ok:0,run:0,best:0};s.n++;if(o===QM.a){s.ok++;s.run++;s.best=Math.max(s.best,s.run)}else s.run=0;store.set('rig:quizm',s);quizPage();return}if(!QZ||QZ.pick)return;`);
// link from rig quiz to mod quiz
rep(`<button class="btn2" data-qh="1"\${QZ.hint?' disabled':''}>힌트 보기</button><button class="btn2" data-qs="1">정답 보기</button><button class="btn2" data-qn="1">건너뛰기</button>\`}</div>\`}`,
`<button class="btn2" data-qh="1"\${QZ.hint?' disabled':''}>힌트 보기</button><button class="btn2" data-qs="1">정답 보기</button><button class="btn2" data-qn="1">건너뛰기</button>\`}</div>\${MODS.length?'<p class="small" style="margin-top:20px"><button class="lk" data-go="quiz/mod">개조 악기 퀴즈로 →</button></p>':''}\`}`);
// navKey: quiz/mod is play
// year page section
rep(` <section class="sec"><h3>\${y}년에 나온 장비</h3>`,` \${(()=>{const ml=MODS.filter(m=>myear(m)===y),lp=M2P.filter(x=>x.y_prod===y||x.y_mod===y);return ml.length||lp.length?\`<section class="sec"><h3>\${y}년의 개조</h3>\${ml.length?\`<p class="lead">이해에 뮤지션의 손을 거친 악기 \${ml.length}건입니다.</p><div class="mgrid">\${ml.map(modCard).join('')}</div>\`:''}\${lp.length?\`<h3 style="margin-top:20px;font-size:17px">개조에서 제품으로</h3><ul class="ltl">\${lp.map(x=>lineItem(x)).join('')}</ul>\`:''}</section>\`:''})()}
 <section class="sec"><h3>\${y}년에 나온 장비</h3>`);
// stats count
rep(`<span><b>\${alive}</b>곳의 회사가 운영 중</span></div>`,`<span><b>\${alive}</b>곳의 회사가 운영 중</span>\${MODS.some(m=>myear(m)===y)?\`<span><b>\${MODS.filter(m=>myear(m)===y).length}</b>건의 개조</span>\`:''}</div>`);
// CSS
rep(`.mby{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}`,`.mby{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.mbn{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-top:20px}
.mbn .kb{margin:0}
.tbio p{margin:8px 0 0;max-width:68ch}
.tpl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}.tpl p{margin:4px 0 0;color:var(--mute);font-size:15px}
.ltl{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:12px}
.lti{display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:14px 16px}
.lty{display:flex;flex-direction:column;align-items:flex-start;gap:0;line-height:1.1}
.lty span{font-family:"Black Han Sans",sans-serif;font-size:22px;color:var(--mute)}.lty span.p{color:var(--red)}
.lty i{font-style:normal;font-size:12px;color:var(--mute);margin-bottom:6px}
.ltb b{font-size:18px;margin-left:6px}.ltf{font-size:14px;color:var(--mute);margin:6px 0 0}.ltb p{margin:8px 0}.ltb .srcs{margin-top:8px}
.mpl{display:flex;flex-direction:column;gap:12px;margin-top:8px}.mpl .links{margin-top:6px}
@media (max-width:640px){.lti{grid-template-columns:minmax(0,1fr)}.lty{flex-direction:row;align-items:baseline;gap:6px}.lty i{margin:0 8px 0 0}}`);
fs.writeFileSync(f,s);console.log('ok')
