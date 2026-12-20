const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
const d=JSON.parse(fs.readFileSync('/home/user/rig-archive/data/mods.json'));
const P={f:'img/b4373791d6.jpg',a:'User:Lightburst',l:'CC BY-SA 4.0',u:'https://commons.wikimedia.org/wiki/File:Full_front_R9_Les_Paul.jpg',t:'Gibson Les Paul'};
d.mods.find(m=>m.id==='clapton-blackie').photo={...P,kind:'exact'};const m2=d.mods.find(m=>m.cat==='guitar'&&m.id!=='clapton-blackie'&&m.region==='kr');m2.photo={...P,kind:'model'};
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/data/mods.json',r=>r.fulfill({body:JSON.stringify(d),contentType:'application/json'}));
await p.goto('http://localhost:8765/#mod/clapton-blackie');await p.waitForTimeout(1200);await p.screenshot({path:`t28-ex-${w}.png`});
await p.goto('http://localhost:8765/#mod/'+m2.id);await p.waitForTimeout(800);await p.screenshot({path:`t28-mo-${w}.png`});
await p.goto('http://localhost:8765/#mod/cat/gtr');await p.waitForTimeout(800);await p.fill('#modq','blackie');await p.waitForTimeout(300);await p.screenshot({path:`t28-card-${w}.png`});
console.log(w,errs)}
await b.close()})();
