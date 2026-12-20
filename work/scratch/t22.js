const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const errs=[];
const d=JSON.parse(fs.readFileSync('/home/user/rig-archive/data/mods.json','utf8'));
d.techs=[{id:'jose-arredondo',name:'Jose Arredondo',ko:'호세 아레돈도',kind:'amp',life:null,base:'LA',role:'테스트 역할',bio:['테스트 문장 하나.','테스트 문장 둘.'],clients:['van-halen','metallica'],clientNames:['Testname'],products:[{name:'X',year:'1980년대',note:'n'}],mods:d.mods.filter(m=>/아레돈도/.test(m.by||'')).map(m=>m.id),sources:[{title:'t',url:'https://example.com'}]}];
d.m2p=[{id:'t1',y_mod:1969,y_prod:1972,kind:'brand',mod:'melton-princeton-boogie',artist:null,artistName:'Barry Melton',from:'테스트 from',to:'Mesa/Boogie Mark I',maker:'Mesa/Boogie',co:null,text:'테스트 텍스트.',sources:[{title:'t',url:'https://example.com'}]}];
for(const [w,h] of [[1280,900],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.route('**/data/mods.json',r=>r.fulfill({body:JSON.stringify(d),contentType:'application/json'}));
for(const h of ['mod','mod/tech','mod/tech/jose-arredondo','mod/line','mod/melton-princeton-boogie','quiz/mod','year/1972','quiz']){await p.goto('http://localhost:8765/#'+h);await p.waitForTimeout(1500);
 const t=await p.evaluate(()=>document.querySelector('#view').innerText.slice(0,200).replace(/\n/g,' / '));console.log(w,h,'|',t.slice(0,150));
 if(w===1280&&['mod','mod/tech/jose-arredondo','mod/line','mod/melton-princeton-boogie','quiz/mod'].includes(h))await p.screenshot({path:'/tmp/claude-0/s/355711483429/scratchpad/t22-'+h.replace(/\//g,'_')+'.png',fullPage:false});}
await p.goto('http://localhost:8765/#quiz/mod');await p.waitForTimeout(1200);await p.click('[data-qh]');await p.click('.qb >> nth=0');await p.waitForTimeout(300);console.log('ans',await p.evaluate(()=>document.querySelector('.qr')&&document.querySelector('.qr').innerText));await p.click('[data-qn]');await p.waitForTimeout(300);console.log('next ok',await p.evaluate(()=>!document.querySelector('.qr')));
await p.goto('http://localhost:8765/#mod/line');await p.waitForTimeout(1200);await p.click('[data-m2k="brand"]');console.log('m2k',await p.evaluate(()=>document.querySelectorAll('.lti').length));
await p.close()}
console.log('errs',errs);await b.close()})();
