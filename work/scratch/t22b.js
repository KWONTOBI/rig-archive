const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const errs=[];const d=JSON.parse(fs.readFileSync('/home/user/rig-archive/data/mods.json','utf8'));
d.techs=[{id:'x',name:'X',ko:'엑스',kind:'amp',role:'r',bio:['a'],clients:[],mods:[],sources:[{title:'t',url:'https://example.com'}]}];d.m2p=[{id:'t1',y_mod:1969,y_prod:1972,kind:'brand',to:'Y',from:'f',sources:[{title:'t',url:'https://example.com'}]}];
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.route('**/data/mods.json',r=>r.fulfill({body:JSON.stringify(d),contentType:'application/json'}));
await p.goto('http://localhost:8765/#mod');await p.waitForTimeout(1500);await p.evaluate(()=>scrollTo(0,250));await p.screenshot({path:'/tmp/claude-0/s/355711483429/scratchpad/t22-modhome2.png'});
await p.goto('http://localhost:8765/#mod/melton-princeton-boogie');await p.waitForTimeout(1500);await p.evaluate(()=>scrollTo(0,document.body.scrollHeight));await p.screenshot({path:'/tmp/claude-0/s/355711483429/scratchpad/t22-modpage2.png'});
console.log(errs);await b.close()})();
