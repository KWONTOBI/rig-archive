// usage: node mk9.js partN  (reads edits JSON array from stdin as [[i,after],...])
const fs=require('fs');const d=JSON.parse(fs.readFileSync(0,'utf8'));
fs.writeFileSync('/tmp/claude-0/s/355711483429/scratchpad/pf/out-9.'+process.argv[2]+'.json',JSON.stringify(d.map(([i,a])=>({i,after:a})),null,0));
console.log(d.length);
