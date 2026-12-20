const pw=require('playwright');const S='/tmp/claude-0/s/355711483429/scratchpad/';(async()=>{const b=await pw.chromium.launch();
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('c:'+m.text())});
await p.goto('http://localhost:8765/#mod/all');await p.waitForTimeout(1500);
const r={};r.cards=await p.$$eval('#ml .mc',l=>l.length);r.h2=await p.textContent('main h2').catch(()=>null);
r.filters=await p.$$eval('#mfw [data-mf],#mfw [data-go]',l=>l.length);
await p.click('#mfw [data-go^="mod/cat/"]');await p.waitForTimeout(300);r.afterCat=await p.evaluate(()=>location.hash+' '+document.querySelectorAll('#ml .mc').length);
await p.goto('http://localhost:8765/#mod/all');await p.waitForTimeout(400);
await p.fill('#modq','블레이즈');await p.waitForTimeout(300);r.q=await p.$$eval('#ml .mc',l=>l.length);
await p.fill('#modq','');await p.waitForTimeout(200);
await p.click('#ml .mc');await p.waitForTimeout(500);r.hash=await p.evaluate(()=>location.hash);r.detail=await p.$$eval('.mcmp',l=>l.length);
await p.goto('http://localhost:8765/#dimebag-darrell');await p.waitForTimeout(800);r.modsec=await p.$$eval('.mc',l=>l.length);
await p.goto('http://localhost:8765/#co/fender');await p.waitForTimeout(800);r.co=(await p.textContent('main')).includes('뮤지션이 개조한');
await p.goto('http://localhost:8765/#mod');await p.waitForTimeout(500);await p.click('[data-mr]').catch(e=>errs.push('nomr'));await p.waitForTimeout(400);r.rand=await p.evaluate(()=>location.hash);
console.log(w,JSON.stringify(r),errs);await p.close()}
await b.close()})();
