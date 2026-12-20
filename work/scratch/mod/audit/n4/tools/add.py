import sys,json,os
p='/tmp/claude-0/s/355711483429/scratchpad/mod/audit/notes-out.json'
d=json.load(open(p)) if os.path.exists(p) else {}
new=json.loads(sys.stdin.read())
d.update(new)
json.dump(d,open(p,'w'),ensure_ascii=False,indent=1)
print(len(d))
