const {chromium}=require('playwright');const mock=JSON.stringify(require('./mockco.js'));
(async()=>{const b=await chromium.launch();const errs=[];
for(const vp of [{width:1280,height:900},{width:390,height:844}]){
const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(vp.width+' '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(vp.width+' console '+m.text())});
await p.route('**/data/companies.json',r=>r.fulfill({contentType:'application/json',body:mock}));
await p.goto('http://localhost:8765/#co');await p.waitForTimeout(1500);
console.log(vp.width,'coN',await p.textContent('#coN'),'h2',await p.textContent('#view h2'),'rows',await p.$$eval('.mrow',x=>x.length),'lines',await p.$$eval('.ln',x=>x.length),'firsts',await p.$$eval('.fi',x=>x.length),'eng',await p.$$eval('#el .gc',x=>x.length));
await p.screenshot({path:'co_home_'+vp.width+'.png',fullPage:false});
await p.evaluate(()=>document.getElementById('s-map').scrollIntoView());await p.screenshot({path:'co_map_'+vp.width+'.png'});
await p.click('[data-mk=keys]');console.log('keys rows',await p.$$eval('.mrow',x=>x.length));await p.click('[data-mk=all]');
await p.click('[data-ms=year]');await p.click('[data-ms=art]');await p.click('[data-ms=line]');await p.click('[data-minf]');console.log('lines w/ inf',await p.$$eval('.ln',x=>x.length));
await p.fill('#mq','롤랜드');await p.waitForTimeout(100);console.log('mq rows',await p.$$eval('.mrow',x=>x.map(y=>y.dataset.co).join(',')));await p.fill('#mq','');
await p.click('.mrow[data-co=fender]');await p.waitForTimeout(200);console.log('hash',await p.evaluate(()=>location.hash),'h2',await p.textContent('#view h2'),'ti',await p.$$eval('.ti',x=>x.length),'rel li',await p.$$eval('.rel li',x=>x.length));
await p.screenshot({path:'co_fender_'+vp.width+'.png',fullPage:true});
const g=await p.$('.ti [data-g]');if(g){await g.click();await p.waitForTimeout(200);console.log('drawer',await p.textContent('#dr h2'),'co chip',await p.$$eval('#dr [data-co]',x=>x.length));await p.screenshot({path:'co_drawer_'+vp.width+'.png'});await p.click('#dr [data-co]');await p.waitForTimeout(200);console.log('after drawer co',await p.evaluate(()=>location.hash),await p.evaluate(()=>document.getElementById('ov').classList.contains('on')))}
await p.click('[data-p="leo-fender"]');await p.waitForTimeout(200);console.log('person',await p.evaluate(()=>location.hash),await p.textContent('#view h2'),'items',await p.$$eval('.ti',x=>x.length));await p.screenshot({path:'co_person_'+vp.width+'.png',fullPage:true});
await p.goBack();await p.waitForTimeout(200);console.log('back',await p.evaluate(()=>location.hash),await p.textContent('#view h2'));
await p.goBack();await p.waitForTimeout(200);console.log('back2',await p.evaluate(()=>location.hash),await p.textContent('#view h2'));
const a=await p.$('.fi [data-a]');if(a){await a.click();await p.waitForTimeout(300);console.log('artist',await p.evaluate(()=>location.hash),await p.textContent('#view h2'),'mode',await p.getAttribute('[data-mode=artist]','aria-pressed'),'cochips',await p.$$eval('#view [data-co]',x=>x.length));await p.goBack();await p.waitForTimeout(300);console.log('back3',await p.evaluate(()=>location.hash),await p.textContent('#view h2'))}
await p.click('[data-mode=artist]');await p.waitForTimeout(200);console.log('mode artist',await p.evaluate(()=>location.hash),await p.textContent('#view h2'));
await p.fill('#q','펜더');await p.waitForTimeout(100);console.log('sug',await p.$$eval('#sug button',x=>x.map(y=>y.textContent.trim().slice(0,30)).join(' | ')));
await p.press('#q','Enter');await p.waitForTimeout(200);console.log('search',await p.evaluate(()=>location.hash));
await p.fill('#q','Leo Fender');await p.press('#q','Enter');await p.waitForTimeout(200);console.log('search p',await p.evaluate(()=>location.hash));
await p.click('#corand');await p.waitForTimeout(200);console.log('rand',await p.evaluate(()=>location.hash));
const sw=await p.evaluate(()=>document.documentElement.scrollWidth);console.log('scrollW',sw);
await p.close()}
console.log('errs',errs);await b.close()})()
