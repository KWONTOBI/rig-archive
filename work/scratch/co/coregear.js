const L=require('fs').readFileSync('/home/user/rig-archive/index.html','utf8').split('\n');
const a=L.findIndex(l=>/^const GEAR=\{/.test(l));let b=a;while(b<L.length&&!/^\};?\s*$/.test(L[b]))b++;
if(a<0||b>=L.length)throw new Error('GEAR block not found');
const s=L.slice(a,b+1).join('\n');
const GEAR=eval('('+s.replace(/^const GEAR=/,'').replace(/;\s*$/,'')+')');
module.exports=GEAR;
