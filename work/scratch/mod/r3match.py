import sys,re,unicodedata
roster=[l.rstrip('\n').split('|') for l in open(sys.argv[1]) if l.strip()]
urls=[u.strip() for u in open(sys.argv[2]) if 'rig-rundown' in u]
def slug(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    s=re.sub(r"[’'\.]","",s); return re.sub(r'[^a-z0-9]+','-',s).strip('-')
for r in roster:
    sl=slug(r[1])
    if len(sl)<5: continue
    hits=[u for u in urls if re.search(r'(^|[-/_])'+re.escape(sl)+r'($|[-/_s])',u.lower())]
    if hits: print(r[0]+'|'+r[1]+'|'+r[3]+'\t'+' '.join(hits))
