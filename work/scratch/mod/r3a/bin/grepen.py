import sys,re
kw=re.compile(r'\b(modif\w+|customi[sz]\w+|rewir\w+|retrofit\w+|altered|adapted|converted|hot-?rodd\w+|re-?voic\w+|sawn|cut down|cut off|removed the|stripped|repaint\w*|refinish\w*|souped|tweaked|hacked|circuit-bent|circuit bending)\b',re.I)
for f in sys.argv[1:]:
    t=open(f,encoding='utf8',errors='ignore').read()
    hits=[t[max(0,m.start()-220):m.end()+160].replace('\n',' ') for m in kw.finditer(t)]
    if hits:
        print('=====',f,len(hits))
        for h in hits[:12]: print(' -',h)
