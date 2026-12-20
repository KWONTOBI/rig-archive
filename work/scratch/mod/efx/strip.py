import sys,re,html
for f in sys.argv[1:]:
    s=open(f,errors='ignore').read()
    s=re.sub(r'(?is)<(script|style|noscript)[^>]*>.*?</\1>',' ',s)
    s=re.sub(r'(?s)<[^>]+>',' ',s)
    s=html.unescape(s)
    s=re.sub(r'\s+',' ',s)
    open(f[:-5]+'.txt','w').write(s)
