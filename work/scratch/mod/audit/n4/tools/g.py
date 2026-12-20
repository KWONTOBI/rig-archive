import sys,re
# usage: g.py idx[,idx] pattern [maxlen]
ids=sys.argv[1].split(','); pat=re.compile(sys.argv[2],re.I); ml=int(sys.argv[3]) if len(sys.argv)>3 else 500
for i in ids:
    t=open(f'/tmp/claude-0/s/355711483429/scratchpad/mod/audit/n4/pages/{i}.txt',encoding='utf-8',errors='replace').read()
    t=re.sub(r'<ref[^>]*/>','',t); t=re.sub(r'<ref[^>]*>.*?</ref>','',t,flags=re.S)
    sents=re.split(r'(?<=[.!?。다])\s+|\n',t)
    for s in sents:
        if pat.search(s): print(f'[{i}]',s[:ml])
