import sys,re,os
pat=re.compile(r"\b(modifi\w*|modded|mods?\b|rewir\w*|swapp?\w*|refinish\w*|defrett\w*|fretless|convert\w*|rehous\w*|installed|retrofit\w*|routed|scallop\w*|stripped|hot-?rodd?\w*|replaced|added a|upgraded|shaved|Frankenstein|parts?caster|reworked|tweaked|retubed|Variac)",re.I)
W=int(os.environ.get('W','220'))
for f in sys.argv[1:]:
    s=open(f,errors='ignore').read()
    # trim boilerplate
    i=s.find('See Full Bio'); s=s[i:] if i>0 else s
    j=s.find(' The Latest'); s=s[:j] if j>0 else s
    out=[]
    for m in pat.finditer(s):
        a=max(0,m.start()-W); b=min(len(s),m.end()+W)
        out.append((a,b))
    # merge
    merged=[]
    for a,b in out:
        if merged and a<=merged[-1][1]: merged[-1]=(merged[-1][0],max(b,merged[-1][1]))
        else: merged.append((a,b))
    if merged:
        print('=====',os.path.basename(f))
        for a,b in merged: print('  ..',s[a:b].replace('\n',' '))
