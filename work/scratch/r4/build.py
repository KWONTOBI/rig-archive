import json,sys
exec(open('a1.py').read()); exec(open('a2.py').read()); exec(open('a3.py').read()); exec(open('gear.py').read())
arts=[]
for a in A+A2+A3:
    for e in a['eras']:
        e['from']=e.pop('from_')
    order=["title","kind","from","to","where","note","chain","other"]
    a['eras']=[{k:e[k] for k in order} for e in a['eras']]
    arts.append({k:a[k] for k in ["id","name","ko","alias","role","part","country","blurb","eras","sources"]})
gear={k:dict(name=v[0],cat=v[1],color=v[2],maker=v[3],desc=v[4]) for k,v in G.items()}
json.dump({"artists":arts,"gear":gear},open('/home/user/rig-archive/data/batch-r4.json','w'),ensure_ascii=False,indent=1)
print(len(arts),len(gear))
