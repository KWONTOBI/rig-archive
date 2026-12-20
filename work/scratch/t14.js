const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('http://localhost:8765/#hendrix');await p.waitForTimeout(2500);
const r=await p.evaluate(async()=>{const d=await (await fetch('data/companies.json')).json();const ids=[...document.querySelectorAll('.gearsec .gc')].map(x=>x.dataset.g);return ids.map(i=>i+' → '+(d.gearco[i]||'-'))});console.log(r.join('\n'));
await p.goto('http://localhost:8765/#srv');await p.waitForTimeout(1500);
const r2=await p.evaluate(async()=>{const d=await (await fetch('data/companies.json')).json();const ids=[...document.querySelectorAll('.gearsec .gc')].map(x=>x.dataset.g+' '+x.querySelector('b').textContent);return ids.map(i=>i+' → '+(d.gearco[i.split(' ')[0]]||'-'))});console.log(r2.join('\n'));await b.close()})();
