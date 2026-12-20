import re,sys,html
t=open(sys.argv[1],encoding='utf-8',errors='ignore').read()
t=re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S)
t=html.unescape(re.sub(r'<[^>]+>',' ',t))
t=re.sub(r'\s+',' ',t)
pat=sys.argv[2]
w=int(sys.argv[3]) if len(sys.argv)>3 else 400
for m in re.finditer(pat,t):
    print('-',t[max(0,m.start()-w):m.end()+w]); print()
