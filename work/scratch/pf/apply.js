const fs=require('fs');const D='/home/user/rig-archive/data/';const P=__dirname;
const all=JSON.parse(fs.readFileSync(P+'/all.json'));const byI=new Map(all.map(x=>[x.i,x.s]));
const M=new Map();for(const f of ['ok.json','flag.json'])for(const e of JSON.parse(fs.readFileSync(P+'/'+f)))if(e.a)M.set(e.b,e.a);
const man=(i,from,to)=>{const b=byI.get(i);const cur=M.get(b)||b;if(!cur.includes(from))throw new Error('manual miss '+i);M.set(b,cur.replace(from,to))};
man(9119,'71건반','72건반');
man(9081,'윌리엄 F. 러드윅과 형 시어볼드가','윌리엄 F. 러드윅과 시어볼드 러드윅 형제가');
man(645,'웨이터 쇼터','웨인 쇼터');
man(4955,'팻 마티노는 전당포에서 80달러에 산 것을 아내에게 선물받았다','팻 마티노는 아내가 전당포에서 80달러에 산 이 기타를 선물 받았다');
const U=[[/앰페그스/g,'암펙스'],[/암펙(?!스)/g,'앰페그'],[/질쟌|지르잔/g,'질젼'],[/세이모어 덩컨|세이머 덩컨/g,'시모어 던컨'],[/에퀴프보드/g,'이퀴프보드'],[/랜덜/g,'랜달'],[/라딕/g,'러드윅'],[/새도스키/g,'사도스키'],[/콤프레서/g,'컴프레서'],[/딜럭스/g,'디럭스'],[/비그스비/g,'빅스비']];
const stat={edit:0,uni:0};const used=new Set();
function fix(s,k){if(typeof s!=='string')return s;let t=s;if(M.has(t)){used.add(t);t=M.get(t);stat.edit++}if(k!=='alias'){const u=U.reduce((x,[r,v])=>x.replace(r,v),t);if(u!==t){stat.uni++;t=u}}return t}
function walk(o,k){if(Array.isArray(o))return o.map(x=>walk(x,k));if(o&&typeof o==='object'){for(const kk in o)o[kk]=walk(o[kk],kk);return o}return fix(o,k)}
for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.json'))){const raw=fs.readFileSync(D+f,'utf8');let j;try{j=JSON.parse(raw)}catch(e){console.log('skip',f);continue}const before=stat.edit+stat.uni;walk(j,'');if(stat.edit+stat.uni!==before){const pretty=/\n/.test(raw.slice(0,200));fs.writeFileSync(D+f,pretty?JSON.stringify(j,null,2)+'\n':JSON.stringify(j))}}
console.log(stat,'edits',M.size,'used',used.size,'unused',[...M.keys()].filter(k=>!used.has(k)).map(k=>k.slice(0,40)));
