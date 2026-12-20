// usage: node m.js "term1" "term2" ...
const fs=require('fs');
const lines=fs.readFileSync('/tmp/claude-0/s/355711483429/scratchpad/x/gear-list.txt','utf8').split('\n').filter(Boolean);
for(const t of process.argv.slice(2)){
  const tl=t.toLowerCase(); const last=tl[tl.length-1];
  const hits=[];
  for(const l of lines){const name=l.split('|')[1].trim(); const n=name.toLowerCase(); let i=-1;
    while((i=n.indexOf(tl,i+1))>=0){const nx=n[i+tl.length]||'';
      if(/[0-9]/.test(last)&&/[0-9]/.test(nx))continue;
      if(/[a-z]/.test(last)&&/[a-z]/.test(nx))continue;
      hits.push(name);break;}}
  console.log(`[${t}] ${hits.length}: ${hits.join(' ; ')}`);
}
