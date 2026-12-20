import json,sys,re
d=json.load(open('/home/user/rig-archive/data/mods.json'))
pat=re.compile(sys.argv[1])
for m in d['mods']:
    def walk(o,path):
        if isinstance(o,str):
            if pat.search(o): print(m['id'],path,':',o[:600]);print()
        elif isinstance(o,dict):
            for k,v in o.items(): walk(v,path+'.'+k)
        elif isinstance(o,list):
            for i,v in enumerate(o): walk(v,path+'[%d]'%i)
    walk(m,'')
