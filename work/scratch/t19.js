const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://localhost:8765/#quiz');await p.waitForSelector('.qo');
console.log(w,'q:',await p.evaluate(()=>document.querySelector('.stage h3').textContent),'| btns:',await p.evaluate(()=>[...document.querySelectorAll('.fl button')].map(x=>x.textContent).join(',')));
await p.evaluate(()=>localStorage.removeItem('rig:quiz'));
await p.click('[data-qs]');await p.waitForSelector('.qr');
console.log(' reveal:',await p.evaluate(()=>document.querySelector('.qr').textContent+' | ok-btn:'+document.querySelectorAll('.qb.ok').length+' no:'+document.querySelectorAll('.qb.no').length+' | '+[...document.querySelectorAll('.head .tag')].map(x=>x.textContent).join(',')));
if(w===1280)await p.screenshot({path:'/tmp/claude-0/s/355711483429/scratchpad/quiz-reveal.png'});
await p.click('[data-qn]');await p.waitForSelector('[data-qs]');console.log(' next ok');
await p.goto('http://localhost:8765/#vs/cobain');await p.waitForTimeout(500);console.log(' vs:',await p.evaluate(()=>[...document.querySelectorAll('h3')].map(x=>x.textContent).filter(t=>/비슷/.test(t)).join()));
await p.goto('http://localhost:8765/');await p.waitForTimeout(300);await p.fill('#q','마셜');await p.waitForTimeout(300);console.log(' sug 마셜:',await p.evaluate(()=>document.querySelector('#sug').innerText.slice(0,80).replace(/\n/g,' / ')));
console.log(' title:',await p.title(),'| h1:',await p.evaluate(()=>document.querySelector('h1').textContent));
}
console.log('errs',errs);await b.close()})();
