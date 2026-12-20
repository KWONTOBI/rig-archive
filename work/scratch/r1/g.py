import json,sys
r=json.load(open('/home/user/rig-archive/data/rigs.json'))['gear']
for q in sys.argv[1:]:
    ql=q.lower()
    hits=[(k,v['name']) for k,v in r.items() if ql in k.lower() or ql in v['name'].lower() or ql in v.get('maker','').lower()]
    print('##',q, hits[:40])
