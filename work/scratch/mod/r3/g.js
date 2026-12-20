const d=JSON.parse(require("fs").readFileSync("/home/user/rig-archive/data/rigs.json"));
const re=new RegExp(process.argv[2],"i");
for(const [k,v] of Object.entries(d.gear)){const s=JSON.stringify(v); if(re.test(k+s)) console.log(k,"::",s.slice(0,700));}
