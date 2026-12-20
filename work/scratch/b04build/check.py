import json, re, sys
spec = open('/tmp/claude-0/s/355711483429/scratchpad/co/SPEC.md', encoding='utf-8').read()
ids_block = spec.split('## 회사 id 목록')[1].split('##')[0]
allowed = set(' '.join(l for l in ids_block.split('\n')[1:] if l.strip()).split())
inp = {c['id']: c for c in json.load(open('/tmp/claude-0/s/355711483429/scratchpad/co/in-b04.json', encoding='utf-8'))}
data = json.load(open('/home/user/rig-archive/data/co-b04.json', encoding='utf-8'))
for c in data:
    gear = [g.lower() for g in inp[c['id']].get('archiveGear') or []]
    tl = c['timeline']
    ys = [t['y'] for t in tl]
    probs = []
    if ys != sorted(ys): probs.append('NOT SORTED')
    names = {p['name'] for p in c['people']}
    hooked = set()
    for t in tl:
        if 'match' in t and t['kind'] not in ('product','first'): probs.append('match on corp %s' % t['y'])
        if 'by' in t and t['by'] not in names: probs.append('by not in people: %s' % t['by'])
        for m in t.get('match', []):
            for g in gear:
                if m.lower() in g: hooked.add(g)
    for l in c['links']:
        if l['to'] not in allowed: probs.append('bad link %s' % l['to'])
        if l['rel'] not in ('parent','child','people','influence','oem'): probs.append('bad rel')
    unhooked = [g for g in gear if g not in hooked]
    print(c['id'], 'timeline', len(tl), 'people', len(c['people']), 'sources', len(c['sources']), 'hooked %d/%d' % (len(hooked), len(gear)), probs)
    print('   unhooked:', unhooked)
