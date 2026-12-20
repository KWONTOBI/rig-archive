const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:850}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
const st=async()=>p.evaluate(()=>location.hash+' H'+document.documentElement.scrollHeight+' y'+Math.round(scrollY)+' cards'+document.querySelectorAll('#view .mc').length+' h2:'+(document.querySelector('#view h2')||{}).textContent);
await p.goto('http://localhost:8765/#mod');await p.waitForTimeout(1200);console.log(w,'home',await st());
await p.screenshot({path:`t26-home-${w}.png`,fullPage:false});
for(const sel of ['#chips [data-go="mod/cat/gtr"]','#chips [data-go="mod/cat/bass"]','#chips [data-go="mod/all"]','#chips [data-go="mod/line"]','#chips [data-go="mod/tech"]','#chips [data-go="mod/cat/keys"]']){await p.click(sel);await p.waitForTimeout(400);console.log(' ',sel,await st(),await p.$eval(sel,e=>e.getAttribute('aria-pressed')))}
await p.goto('http://localhost:8765/#mod/cat/gtr');await p.waitForTimeout(500);
await p.click('#mfw [data-mf^="t:pickup"]');await p.waitForTimeout(300);console.log(' filter',await st(),await p.$eval('.pgn small',e=>e.textContent));
await p.click('.pgn button:last-of-type');await p.waitForTimeout(300);console.log(' next',await st(),await p.$eval('.pgn small',e=>e.textContent));
await p.screenshot({path:`t26-cat-${w}.png`});
const c=await p.$('#ml .mc');await c.click();await p.waitForTimeout(400);console.log(' card',await st());await p.goBack();await p.waitForTimeout(600);console.log(' back',await st(),await p.$eval('.pgn small',e=>e.textContent));
await p.goto('http://localhost:8765/#mod');await p.waitForTimeout(500);await p.fill('#modq','마샬');await p.waitForTimeout(300);console.log(' search',await st(),await p.$eval('#mhr .small',e=>e.textContent));
await p.click('[data-mpk]');await p.waitForTimeout(200);
await p.click('.mcg [data-go="mod/r/kr"]');await p.waitForTimeout(300);console.log(' kr',await st());
await p.goto('http://localhost:8765/#mod/line');await p.waitForTimeout(500);await p.click('.dcj button:nth-child(5)');await p.waitForTimeout(300);console.log(' line dec',await st(),await p.$eval('.pgn small',e=>e.textContent));
await p.screenshot({path:`t26-line-${w}.png`});
await p.goto('http://localhost:8765/#mod/tech');await p.waitForTimeout(500);await p.click('[data-tk="amp"]');await p.waitForTimeout(300);console.log(' tech amp',await st());
await p.goto('http://localhost:8765/#co');await p.waitForTimeout(1500);console.log(' co',await st());await p.click('#fl .pgn button:last-of-type');await p.waitForTimeout(300);console.log(' co next',await st(),await p.$eval('#fl .pgn small',e=>e.textContent));
await p.goto('http://localhost:8765/#co/fender');await p.waitForTimeout(800);console.log(' fender',await st());
await p.goto('http://localhost:8765/#hendrix');await p.waitForTimeout(800);console.log(' hendrix',await st());await p.click('#alp .pgn button:last-of-type');await p.waitForTimeout(300);console.log(' al next',await st(),await p.$eval('#alp small',e=>e.textContent));
await p.click('[data-fp="bass"]');await p.waitForTimeout(300);console.log(' al bass',await p.$eval('#alp small',e=>e.textContent));
console.log('errs',errs);await p.close()}
await b.close()})();
