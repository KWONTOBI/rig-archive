import sys,json
d=json.load(open('/tmp/claude-0/s/355711483429/scratchpad/mod/audit/notes-in.json'))
for k in sys.argv[1:]:
    e=dict(d[k]['entry']); [e.pop(x,None) for x in ('artist','region','co','cat','approx')]
    print('##',k); print('NOTE:',d[k]['note']); print(json.dumps(e,ensure_ascii=False))
