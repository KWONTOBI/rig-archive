import json, os, sys, re
base='/tmp/claude-0/s/355711483429/scratchpad'
inp=json.load(open(base+'/co/in-b07.json'))
spec=open(base+'/co/SPEC.md').read()
ids=set(spec.split('## 회사 id 목록')[1].split('\n## ')[0].split('\n')[1].split())
out=[];warn=[]
items = inp if isinstance(inp,list) else inp.get('companies',inp)
for c in items:
    p=f"{base}/b07out/{c['id']}.json"
    if not os.path.exists(p): continue
    o=json.load(open(p))
    assert o['id']==c['id']
    gear=[g.lower() for g in c.get('archiveGear',[])]
    ys=[e['y'] for e in o['timeline']]
    if ys!=sorted(ys): warn.append(f"{o['id']}: timeline not sorted")
    pn={x['name'] for x in o['people']}
    for e in o['timeline']:
        assert e['kind'] in ('corp','product','first'),e
        if 'match' in e:
            assert e['kind']!='corp',e
            for m in e['match']:
                if not any(m.lower() in g for g in gear): warn.append(f"{o['id']}: match '{m}' not in archiveGear (ok if intentional)")
        if 'by' in e and e['by'] not in pn: warn.append(f"{o['id']}: by {e['by']} not in people")
    for l in o['links']:
        if l['to'] not in ids: warn.append(f"{o['id']}: link to {l['to']} not allowed")
        assert l['rel'] in ('parent','child','people','influence','oem')
    assert o['status'] in ('active','defunct','revived')
    out.append(o)
    print(o['id'], len(o['timeline']))
s=json.dumps(out,ensure_ascii=False,indent=1)
open('/home/user/rig-archive/data/co-b07.json','w').write(s+'\n')
print('wrote',len(out)); print('\n'.join(warn))
