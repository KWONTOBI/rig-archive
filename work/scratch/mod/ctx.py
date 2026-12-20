import sys,re
f=sys.argv[1]; pats=sys.argv[2:]
t=open(f,encoding='utf-8').read()
t=re.sub(r'<ref[^>]*/>','',t); t=re.sub(r'<ref[^>]*>.*?</ref>','',t,flags=re.S)
lines=t.split('\n')
seen=set()
for i,l in enumerate(lines):
    if any(p in l for p in pats):
        for j in range(max(0,i-3),min(len(lines),i+3)):
            if j not in seen: seen.add(j); print(j, lines[j][:700])
        print('--')
