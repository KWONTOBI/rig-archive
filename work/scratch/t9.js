const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
for(const h of process.argv.slice(2)){await p.goto('http://localhost:8765/#'+h);await p.waitForTimeout(1500);console.log(h,'|',await p.textContent('#view h2'),'| ti',await p.$$eval('.ti',x=>x.length),'| rows',await p.$$eval('.mrow',x=>x.length),'| fi',await p.$$eval('.fi',x=>x.length));await p.screenshot({path:'r_'+h.replace(/\W/g,'_')+'.png',fullPage:true})}
console.log('errs',errs);await b.close()})()
