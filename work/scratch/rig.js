const fs=require('fs');
const P=[['를','을'],['는','은'],['가','이'],['로서','으로서'],['로써','으로써'],['로','으로'],['와','과'],['라고','이라고'],['라는','이라는'],['라면','이라면'],['라서','이라서'],['다\\.','이다.'],['다,','이다,'],['나','이나'],['였','이었'],['여서','이어서'],['예요','이에요'],['야','이야'],['지만','이지만'],['며','이며'],['면서','이면서']];
function fix(s){
  s=s.replace(/드레드노트/g,'드레드넛');
  // protect names
  s=s.replace(/기그리그/g,'\u0001').replace(/마이클 리그/g,'\u0002');
  for(const [a,b] of P)s=s.replace(new RegExp('리그'+a,'g'),'rig'+b.replace('\\.','.'));
  s=s.replace(/리그/g,'rig');
  return s.replace(/\u0001/g,'기그리그').replace(/\u0002/g,'마이클 리그');
}
let tot=0;
for(const f of process.argv.slice(2)){const s=fs.readFileSync(f,'utf8');const t=fix(s);if(t!==s){fs.writeFileSync(f,t);const n=(s.match(/리그|드레드노트/g)||[]).length-(t.match(/리그|드레드노트/g)||[]).length;tot+=n;console.log(f,n)}}
console.log('total',tot);
