import json, sys, importlib.util
order=[c['id'] for c in json.load(open('/tmp/claude-0/s/355711483429/scratchpad/co/in-b09.json'))]
C={}
for f in ['d1.py','d2.py','d3.py']:
    try:
        ns={}
        exec(open(f,encoding='utf-8').read(), ns)
        C.update(ns['C'])
    except FileNotFoundError:
        pass
out=[C[i] for i in order if i in C]
for c in out:
    c['timeline'].sort(key=lambda e:e['y'])
json.dump(out, open('/home/user/rig-archive/data/co-b09.json','w',encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(out), [ (c['id'],len(c['timeline'])) for c in out])
missing=[i for i in order if i not in C]
print('missing', missing)
