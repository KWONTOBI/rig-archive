import re,sys,html
f=sys.argv[1]; kws=sys.argv[2].split(',')
raw=open(f,'rb').read()
t=None
for enc in ('utf-8','cp949'):
  try: t=raw.decode(enc); break
  except: pass
if t is None: t=raw.decode('utf-8','ignore')
m=re.search(r'<title>(.*?)</title>',t,re.S); print('TITLE',m and html.unescape(m.group(1).strip()))
for k in ['og:regDate','article:published_time']:
  m=re.search(r'%s" content="([^"]+)"'%k,t); 
  if m: print(k, m.group(1))
body=re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S)
body=re.sub(r'<[^>]+>',' ',body); body=html.unescape(re.sub(r'\s+',' ',body))
seen=[]
for kw in kws:
  for mm in re.finditer(re.escape(kw),body):
    if any(abs(mm.start()-s)<300 for s in seen): continue
    seen.append(mm.start())
    print('['+kw+'] ...',body[max(0,mm.start()-300):mm.start()+300]); print()
