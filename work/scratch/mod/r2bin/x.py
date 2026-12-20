import re,html,sys
t=open(sys.argv[1],encoding='utf8',errors='ignore').read()
t=re.sub(r'(?s)<script.*?</script>|<style.*?</style>','',t)
t=html.unescape(re.sub(r'<[^>]+>',' ',t)); t=re.sub(r'\s+',' ',t)
open(sys.argv[1][:-5]+'.txt','w').write(t)
print('len',len(t))
pat=re.compile(sys.argv[2],re.I)
for m in re.finditer(r'[^.!?]*[.!?]',t):
  s=m.group(0)
  if pat.search(s): print('-',s.strip()[:500])
