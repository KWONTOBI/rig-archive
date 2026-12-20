// convert sentence-final 합쇼체 to 해라체 in data strings
const fs=require('fs');
const H=c=>{const n=c.charCodeAt(0)-0xAC00;return n>=0&&n<11172?n:null};
const fin=c=>{const n=H(c);return n==null?null:n%28};
const setFin=(c,f)=>String.fromCharCode(0xAC00+(H(c)-H(c)%28)+f);
const ADJ_B={'다르':'다르','아니':'아니','크':'크','드무':'드물','기':'길','머':'멀','비싸':'비싸','싸':'싸','나쁘':'나쁘','바쁘':'바쁘'};
const ADJ_S=new Set(['같','많','높','낮','좋','넓','짧','굵','얇','작','깊','낡','늦','옅','짙','밝','어둡','가볍','무겁','어렵','쉽','가깝','두껍','뜨겁','차갑','날카롭','부드럽','새롭','자연스럽','적','괜찮','싫','옳','길']);
const ADJ_H=new Set(['유명','느슨','비슷','독특','특별','가능','필요','중요','분명','확실','충분','다양','동일','유사','흔','명확','단순','간단','정확','불분명','불확실','유일','적합','부족','가까','익숙','특이','풍부','뚜렷','희귀','강력','미묘','선명','깨끗','부드럽','묵직','따뜻','화려','소박','조용','유력','일정','불명확','모호','애매','다르']);
const ANH_ADJ=/(하지|이지|있지|없지|같지|많지|적지|크지|높지|낮지|좋지)$/;
let log=[];
function conv(s){
 return s.replace(/([가-힣]+)( ?)(입니다|습니다|ㅂ니다|니다)(?=[.)」』"'”,!?]|\s|$)/g,(all,w,sp,e)=>{
  if(sp)return all;
  if(e==='니다'&&w.endsWith('습')){w=w.slice(0,-1);e='습니다'}else if(e==='니다'&&w.endsWith('입')&&w.length>1){w=w.slice(0,-1);e='입니다'}
  if(!w&&e==='습니다')return all;
  // w ends right before 니다 / 습니다 / 입니다
  if(e==='입니다'){if(!w)return '이다';if(w==='보'||w==='쓰')return w+'인다';if(w.length===1||/보$/.test(w))return w+'이다';const f=fin(w.slice(-1));return w+(f===0?'다':'이다')}
  if(e==='습니다'){const last=w.slice(-1);const f=fin(last);
    if(f===20||['있','없'].includes(last))return w+'다';
    if(last==='않'){return null}
    // consonant stem
    for(const a of ADJ_S)if(w.endsWith(a))return w+'다';
    return w+'는다'}
  if(e==='니다'){ // w ends in syllable with final ㅂ
    const last=w.slice(-1);if(fin(last)!==17)return all;
    const base=w.slice(0,-1)+setFin(last,0);
    // 하다 adjectives
    if(base.endsWith('하')){const st=base.slice(0,-1);for(const a of ADJ_H)if(st.endsWith(a))return base+'다';return base.slice(0,-1)+'한다'}
    if(base.endsWith('이')&&w.length===1)return all;
    for(const [k,v] of Object.entries(ADJ_B))if(base.endsWith(k)&&(base.length===k.length||!/[가-힣]/.test(base.slice(-k.length-1,-k.length))||k.length>1))return base.slice(0,-k.length)+v+'다';
    return w.slice(0,-1)+setFin(last,4)+'다'}
  return all});
}
function fixAnh(s){return s.replace(/([가-힣]+) 않습니다/g,(a,w)=>w+(ANH_ADJ.test(w)||/[하이]지는?$/.test(w)?' 않다':' 않는다'))}
function run(s){if(!/니다/.test(s))return s;let t=fixAnh(s);t=t.replace(/([가-힣]+)(습니다|니다)/g,m=>m); // placeholder
 t=t.replace(/([가-힣]*?)(입니다|습니다)(?=[.)」』"'”,!?]|\s|$)/g,(all,w,e)=>{const r=conv(w+e);return r});
 t=t.replace(/([가-힣]+니다)(?=[.)」』"'”,!?]|\s|$)/g,(all,w)=>{if(/[입습]니다$/.test(w))return all;return conv(w)});
 return t}
// quoted speech protection: skip text inside quotes “ ” or " "
function runQ(s){return s.split(/(“[^”]*”|"[^"]*"|‘[^’]*’)/).map((p,i)=>i%2?p:run(p)).join('')}
const files=process.argv.slice(2);const dry=files[0]==='--dry';if(dry)files.shift();
let n=0;const samples=[];
for(const f of files){const d=JSON.parse(fs.readFileSync(f,'utf8'));
 const walk=o=>{if(Array.isArray(o)){for(let i=0;i<o.length;i++){if(typeof o[i]==='string'){const t=runQ(o[i]);if(t!==o[i]){n++;samples.push([o[i],t]);o[i]=t}}else walk(o[i])}}else if(o&&typeof o==='object'){for(const k of Object.keys(o)){if(typeof o[k]==='string'){const t=runQ(o[k]);if(t!==o[k]){n++;samples.push([o[k],t]);o[k]=t}}else walk(o[k])}}};
 walk(d);if(!dry)fs.writeFileSync(f,JSON.stringify(d));}
fs.writeFileSync('/tmp/claude-0/s/355711483429/scratchpad/plain-diff.json',JSON.stringify(samples,null,0));
console.log('changed strings',n);
