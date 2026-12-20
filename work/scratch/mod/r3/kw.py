import re,sys
pat=re.compile(sys.argv[1],re.I)
for f in sys.argv[2:]:
  t=open(f).read().replace("\n"," ")
  t=re.sub(r"\s+"," ",t)
  i=t.find("Price Realised")
  if i<0: i=t.find("Estimate")
  m=re.search(r"Price Realised\s*(\S+ [\d,]+)",t)
  hits=[]
  seen=set()
  for s in re.findall(r"[^.!?]*[.!?]",t[i:]):
    s=s.strip()
    if pat.search(s) and s not in seen:
      seen.add(s); hits.append(s[:350])
  if hits:
    print("=====",f,t[:110],"|",m.group(1) if m else "")
    for h in hits[:8]: print("  -",h)
