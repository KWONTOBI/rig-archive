import json,sys
d=json.load(open('/home/user/rig-archive/data/rigs.json'))
for a in d['artists']:
    if a.get('id') in sys.argv[1:]:
        ids=[]
        for e in a.get('eras',[]):
            def walk(x):
                if isinstance(x,list):
                    for y in x: walk(y)
                elif isinstance(x,dict): walk(x.get('id') or x.get('gear'))
                elif isinstance(x,str) and x not in ids: ids.append(x)
            walk(e.get('chain',[])); walk(e.get('other',[]))
        for g in ids:
            v=d['gear'].get(g)
            if v: print(a['id'],'|',g,'|',v.get('name'),'|',(v.get('desc') or '')[:250])
