const fs=require('fs');
const R=[[/비틀즈/g,'비틀스'],[/아이바네즈/g,'아이바니즈'],[/앰펙/g,'앰페그'],[/일렉트로[- ]하모닉스/g,'일렉트로하모닉스'],[/이벤타이드/g,'이븐타이드'],[/피베이/g,'피비'],[/(?<![가-힣])모그(?=[\s의가는를와로·,.)"]|$)/g,'무그'],[/세이비언/g,'사비안'],[/루트비히|루딕|루드윅/g,'러드윅'],[/질지언/g,'질젼'],[/톤벤더/g,'톤 벤더'],[/도어즈/g,'도어스'],[/에디 반 헤일런/g,'에디 밴 헤일런'],[/(?<![가-힣])반 헤일런/g,'밴 헤일런'],[/잉위 맘스틴/g,'잉베이 맘스틴'],[/조 사트리아니/g,'조 새트리아니'],[/세이모어 던컨/g,'시모어 던컨'],[/앰프는 (?:자료|출처)에 없다\./g,'앰프는 확인되지 않았다.'],[/([가-힣]+[은는]) (?:자료|출처|기사)에 (?:없다|나오지 않는다)\./g,'$1 확인되지 않았다.']];
const cnt={};
for(const f of process.argv.slice(2)){const d=JSON.parse(fs.readFileSync(f,'utf8'));let ch=false;
 const fix=s=>{let t=s;for(const [re,b] of R){const m=t.match(re);if(m){cnt[b]=(cnt[b]||0)+m.length;t=t.replace(re,b)}}return t};
 const walk=(o,k)=>{if(Array.isArray(o)){if(k==='alias')return;for(let i=0;i<o.length;i++){if(typeof o[i]==='string'){const t=fix(o[i]);if(t!==o[i]){o[i]=t;ch=true}}else walk(o[i],k)}}else if(o&&typeof o==='object'){for(const kk of Object.keys(o)){if(kk==='alias')continue;if(typeof o[kk]==='string'){const t=fix(o[kk]);if(t!==o[kk]){o[kk]=t;ch=true}}else walk(o[kk],kk)}}};
 walk(d);if(ch)fs.writeFileSync(f,JSON.stringify(d));}
console.log(cnt);
