const a=require(process.argv[2]);const ids=process.argv.slice(3).map(Number);
for(const i of ids){const e=a[i];const c={...e};delete c.artist;delete c.artistName;delete c.cat;delete c.region;delete c.co;console.log("#"+i,JSON.stringify(c,null,1));}
