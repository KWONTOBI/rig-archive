const fs=require('fs');const dir='/tmp/claude-0/s/355711483429/scratchpad/x/work-b/fam/';
const fams=fs.readdirSync(dir).filter(f=>f.endsWith('.json')).sort().map(f=>JSON.parse(fs.readFileSync(dir+f,'utf8')));
const ids=new Set(fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/x/company-ids.txt','utf8').split('\n').filter(Boolean).map(l=>l.split('|')[0].trim()));
const rels=new Set(['derived','variant','reissue','clone','inspired']);
for(const f of fams){const nid=new Set();
  for(const n of f.nodes){ if(nid.has(n.id))throw 'dup '+n.id; nid.add(n.id);
    if(n.co&&!ids.has(n.co))throw 'bad co '+n.co+' in '+n.id;
    if(!n.co&&!n.coName)console.warn('no co/coName',n.id);
    for(const s of n.sources) if(!s.url.startsWith('https://'))throw 'url '+s.url;}
  for(const e of f.edges){ if(!nid.has(e.from)||!nid.has(e.to))throw 'edge '+e.from+'->'+e.to; if(!rels.has(e.rel))throw 'rel '+e.rel;}
  console.log(f.id, f.nodes.length,'nodes',f.edges.length,'edges');}
const out='/home/user/rig-archive/data/x-circuits-b.json';
fs.writeFileSync(out,JSON.stringify({families:fams},null,1)+'\n');
JSON.parse(fs.readFileSync(out,'utf8'));console.log('ok',fams.length);
