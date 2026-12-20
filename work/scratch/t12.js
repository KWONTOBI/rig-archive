const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const sw=async t=>{const v=await p.evaluate(()=>document.documentElement.scrollWidth);if(v>w)errs.push(t+' overflow '+v)};
await p.goto('http://localhost:8765/#year/1969');await p.waitForSelector('#ty',{timeout:15000});await p.waitForTimeout(500);
console.log(w,'year',await p.evaluate(()=>document.querySelector('.tmn').textContent),await p.locator('#tyb .sec').count());await sw('year');
if(w===1280)await p.screenshot({path:'y1969.png',fullPage:false});
await p.click('[data-ty="1"]');console.log('after next',await p.textContent('#tyl'),await p.evaluate(()=>location.hash));
await p.click('[data-tyd="1980"]');console.log('decade',await p.textContent('#tyl'));
await p.locator('#ty').fill('1994');await p.waitForTimeout(100);console.log('slider',await p.textContent('#tyl'),await p.evaluate(()=>location.hash));await sw('year94');
for(const y of [1920,1935,1950,2026]){await p.locator('#ty').fill(String(y));await p.waitForTimeout(60)}await sw('years');
await p.click('[data-mode="play"]');await p.waitForSelector('.qb');console.log('quiz',await p.evaluate(()=>[...document.querySelectorAll('.qn b')].map(x=>x.textContent).join(' > ')));
if(w===1280)await p.screenshot({path:'quiz.png'});
await p.click('[data-qh]');await p.locator('.qb').first().click();console.log('answered',await p.textContent('.qr'));await sw('quiz');
if(w===390)await p.screenshot({path:'quiz-m.png',fullPage:true});
for(let i=0;i<15;i++){await p.click('[data-qn]');await p.locator('.qb').nth(i%4).click()}
console.log('score',await p.evaluate(()=>localStorage.getItem('rig:quiz')));
await p.click('[data-go="vs"]');await p.waitForSelector('#vsf');await p.fill('#va','지미 헨드릭스');await p.fill('#vb','스티비 레이 본');await p.click('#vsf .go');await p.waitForTimeout(300);
console.log('vs',await p.evaluate(()=>location.hash),await p.evaluate(()=>document.querySelector('.tmn')&&document.querySelector('.tmn').textContent));await sw('vs');
if(w===1280)await p.screenshot({path:'vs.png',fullPage:true});if(w===390)await p.screenshot({path:'vs-m.png',fullPage:false});
for(let i=0;i<8;i++){await p.click('[data-vr]');await p.waitForTimeout(80);await sw('vsr')}
await p.goBack();await p.waitForTimeout(200);console.log('back',await p.evaluate(()=>location.hash));
await p.click('[data-mode="artist"]');await p.waitForSelector('.stage');await p.click('.stage [data-go^="year/"]');await p.waitForSelector('#ty');console.log('artist->year',await p.evaluate(()=>location.hash));
await p.goBack();await p.waitForSelector('.stage');await p.click('[data-go^="vs/"]');await p.waitForSelector('#vsf');console.log('artist->vs',await p.evaluate(()=>location.hash),await p.locator('[data-go^="vs/"]').count());
await p.locator('.cps [data-go^="vs/"]').first().click();await p.waitForTimeout(200);console.log('sim',await p.evaluate(()=>location.hash));await sw('sim');
console.log(w,'errs',errs);await p.close()}
await b.close()})();
