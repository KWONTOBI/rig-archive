import sys,subprocess,re,html
u=sys.argv[1]
b=subprocess.run(["curl","-sL","-A","Mozilla/5.0",u],capture_output=True).stdout
for enc in ('utf-8','euc-kr','cp949'):
    try: t=b.decode(enc); break
    except: pass
else: t=b.decode('cp949','ignore')
t=re.sub(r'(?s)<script.*?</script>|<style.*?</style>','',t)
t=re.sub(r'<br\s*/?>|</p>','\n',t)
t=html.unescape(re.sub('<[^>]+>',' ',t))
t=re.sub(r'[ \t]+',' ',t); t=re.sub(r'\n\s*\n+','\n',t)
k=sys.argv[2:] or None
if k:
  for line in t.split('\n'):
    if any(x in line for x in k): print(line.strip()[:1500])
else: print(t[:8000])
