import json,glob,os,sys
order=[l.strip() for l in open('/tmp/claude-0/s/355711483429/scratchpad/x/work-c/order.txt') if l.strip()]
ids=set(l.split('|')[0].strip() for l in open('/tmp/claude-0/s/355711483429/scratchpad/x/company-ids.txt') if '|' in l)
groups=[]
for gid in order:
    p=f'/tmp/claude-0/s/355711483429/scratchpad/x/work-c/g/{gid}.json'
    if not os.path.exists(p): continue
    g=json.load(open(p))
    assert g['id']==gid
    assert g['co'] is None or g['co'] in ids, (gid,g['co'])
    for h in g['holdings']:
        assert h['co'] is None or h['co'] in ids,(gid,h['co'])
        assert (h['co'] is None)==(h.get('coName') is not None) or h['co'] is not None,(gid,h)
        assert h['how'] in [None,'인수','합병','설립','지분 인수','라이선스','유통'],(gid,h['how'])
        assert h['sources'] and all(s['url'].startswith('https://') for s in h['sources']),(gid,h)
    for f in g.get('fixes',[]):
        assert f['co'] in ids,(gid,f)
    groups.append(g)
out='/home/user/rig-archive/data/x-groups.json'
json.dump({"groups":groups},open(out,'w'),ensure_ascii=False,indent=1)
print(len(groups),'groups',sum(len(g['holdings']) for g in groups),'holdings')
