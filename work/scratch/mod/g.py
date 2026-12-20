import json,sys,re
d=json.load(open('/home/user/rig-archive/data/rigs.json'))
pat=re.compile(sys.argv[1],re.I)
for k,v in d['gear'].items():
    s=k+' '+json.dumps(v,ensure_ascii=False)
    if pat.search(s): print(k,'|',v.get('name'),'|',v.get('maker'),'|',v.get('desc'))
