import json, re, sys
sys.path.insert(0, '/tmp/claude-0/s/355711483429/scratchpad/gen_r3')
from gear import G
from artists import A
rigs = json.load(open('/home/user/rig-archive/data/rigs.json'))
RG = rigs['gear']; RA = {a['id'] for a in rigs['artists']}
RES = {"fuzzface","voxwah","univibe","marshall","hiwatt","ts808","echoplex","ds1","ds2","smallclone","twin","crybaby"}
new = {k: v for k, v in G.items() if k not in RG and k not in RES}
def ids(e):
    for x in e.get('chain', []) + e.get('other', []):
        if isinstance(x, list): yield from x
        else: yield x
used = {i for a in A for e in a['eras'] for i in ids(e)}
new = {k: v for k, v in new.items() if k in used}
valid = set(RG) | RES | set(new)
errs = []
for a in A:
    if a['id'] in RA: errs.append('dup artist ' + a['id'])
    if not 2 <= len(a['eras']) <= 4: errs.append('eras ' + a['id'])
    if not 2 <= len(a['sources']) <= 5: errs.append('sources ' + a['id'])
    if any(x != x.lower() for x in a['alias']): errs.append('alias case ' + a['id'])
    for e in a['eras']:
        if 'jazzb' in set(ids(e)): errs.append('jazzb')
        for i in ids(e):
            if i not in valid: errs.append(f'missing {a["id"]}: {i}')
ids_a = [a['id'] for a in A]
if len(ids_a) != len(set(ids_a)): errs.append('dup ids in batch')
for k in new:
    if k != k.lower() or not re.fullmatch(r'[a-z0-9-]+', k): errs.append('bad id ' + k)
print('artists', len(A), 'new gear', len(new), 'unused dropped', sorted(set(G) - set(new) - set(RG)))
print('errors', errs)
if not errs:
    out = {"artists": A, "gear": dict(sorted(new.items()))}
    open('/home/user/rig-archive/data/batch-r3.json', 'w', encoding='utf-8').write(json.dumps(out, ensure_ascii=False, indent=1) + '\n')
    print('written')
