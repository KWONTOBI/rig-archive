import json,sys
d={m['id']:m for m in json.load(open('/home/user/rig-archive/data/mods.json'))['mods']}
for i in sys.argv[1:]:
    m=d[i]; print('##',i,'|',m.get('artist'),'|',m.get('nick'),'|',(m.get('base') or {}).get('maker'),(m.get('base') or {}).get('model'),(m.get('base') or {}).get('year'),'| when',m.get('when'))
    print(' by:',m.get('by'))
    for x in m.get('mods',[]): print(' -',x.get('what'))
    for k in ['why','fate','result']:
        if m.get(k): print(' ',k,':',m[k])
    for s in m.get('sources',[]): print('  src',s['url'])
