import json, glob, os, re, sys
W='/tmp/claude-0/s/355711483429/scratchpad/x/work-a'
OUT='/home/user/rig-archive/data/x-circuits-a.json'
cos=set(l.split('|')[0].strip() for l in open('/tmp/claude-0/s/355711483429/scratchpad/x/company-ids.txt') if l.strip())
gear=[l.split('|')[1].strip() for l in open('/tmp/claude-0/s/355711483429/scratchpad/x/gear-list.txt') if l.count('|')>=2]
def matches(term,name):
    t=term.lower(); n=name.lower(); i=0
    while True:
        i=n.find(t,i)
        if i<0: return False
        j=i+len(t)
        if j>=len(n): return True
        c=n[j]
        if t[-1].isdigit() and c.isdigit(): pass
        elif t[-1].isalpha() and c.isalpha(): pass
        else: return True
        i+=1
fams=[]
for f in sorted(glob.glob(W+'/fam-*.json')):
    fam=json.load(open(f))
    ids=[n['id'] for n in fam['nodes']]
    assert len(ids)==len(set(ids)), f
    for n in fam['nodes']:
        assert n.get('co') is None or n['co'] in cos, (f,n['id'],n['co'])
        for k in ['id','name','y','co','coName','by','t','match','sources']: assert k in n,(f,n['id'],k)
        assert n['sources'], (f,n['id'])
        for s in n['sources']: assert s['url'].startswith('https://')
        for m in n['match']:
            hits=[g for g in gear if matches(m,g)]
            print(f"  {n['id']}: '{m}' -> {hits}")
    for e in fam['edges']:
        assert e['from'] in ids and e['to'] in ids, (f,e)
        assert e['rel'] in ('derived','variant','reissue','clone','inspired')
        assert e['sources'], (f,e)
    fams.append(fam)
json.dump({'families':fams},open(OUT,'w'),ensure_ascii=False,indent=1)
print(len(fams),'families',sum(len(x['nodes']) for x in fams),'nodes',sum(len(x['edges']) for x in fams),'edges')
