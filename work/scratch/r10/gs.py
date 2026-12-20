import json,sys,re
g=json.load(open('/home/user/rig-archive/data/rigs.json'))['gear']
for q in sys.argv[1:]:
    terms=q.lower().split('+')
    hits=[(k,v['name'],v['cat']) for k,v in g.items() if all(t in (k+' '+v['name']+' '+v.get('maker','')).lower() for t in terms)]
    print('##',q,'->',hits[:12])
