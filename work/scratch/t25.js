const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:700,height:800}});
for(const h of ['','#co','#year/1972','#quiz','#vs/gilmour/j-mascis','#kr','#mod','#mod/tech','#mod/line','#mod/clapton-blackie','#co/fender','#eng/leo-fender','#circ/tube-screamer','#grp/cbs','#mod/tech/jose-arredondo','#hendrix']){await p.goto('http://localhost:8765/'+h);await p.waitForTimeout(h?900:1500);
const r=await p.evaluate(()=>({H:document.documentElement.scrollHeight,secs:[...document.querySelectorAll('#view section, #view .sec, #all, .browse')].map(s=>(s.querySelector('h3,h2')||{}).textContent+':'+Math.round(s.offsetHeight)).filter(x=>+x.split(':').pop()>1500).slice(0,8)}));
console.log(h||'(home)',r.H,JSON.stringify(r.secs))}
await b.close()})();
