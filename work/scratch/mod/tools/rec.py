import json,sys,os,shutil,re
B='/tmp/claude-0/s/355711483429/scratchpad/mod/'
mid,f,kind,t,why=sys.argv[1:6]
ids=[x for x in mid.split(',')]
log={}
for l in open(B+'dl.log'):
    l=l.strip()
    if l.startswith('{'):
        j=json.loads(l); log[os.path.basename(j['file'])]=j
j=log[os.path.basename(f)]
mods={m['id'] for m in json.load(open('/home/user/rig-archive/data/mods.json'))['mods']}
D=B+'decisions.json'; dec=json.load(open(D)) if os.path.exists(D) else {}
dst='/home/user/rig-archive/img/'+os.path.basename(j['file'])
if os.path.getsize(j['file'])>155000: sys.exit('TOO BIG '+str(os.path.getsize(j['file'])))
shutil.copyfile(j['file'],dst)
a=re.sub(r'\s+',' ',j['a']).strip()
for i in ids:
    assert i in mods, i
    dec[i]={'f':'img/'+os.path.basename(j['file']),'a':a,'l':j['l'],'u':j['u'],'t':t,'kind':kind,'why':why}
    print('OK',i,dec[i]['f'],j['l'],a[:40])
json.dump(dec,open(D,'w'),ensure_ascii=False,indent=0)
os.system('node -e \'const d=require("%s");require("fs").writeFileSync("%smphotos.json",JSON.stringify(d,null,1))\''%(D,B))
