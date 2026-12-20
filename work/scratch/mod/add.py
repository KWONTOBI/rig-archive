import json,sys,os
F='/tmp/claude-0/s/355711483429/scratchpad/mod/out-G-japan.json'
data=json.load(open(F)) if os.path.exists(F) else []
new=json.load(sys.stdin)
ids={e['id'] for e in data}
for e in new:
    if e['id'] in ids: data=[x for x in data if x['id']!=e['id']]
    data.append(e)
json.dump(data,open(F,'w'),ensure_ascii=False,indent=1)
print(len(data),[e['id'] for e in data])
