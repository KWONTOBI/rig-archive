import sys,re,html
for f in sys.argv[1:]:
    s=open(f,errors='ignore').read()
    if f.endswith('.html'):
        s=re.sub(r'(?is)<(script|style|noscript)[^>]*>.*?</\1>',' ',s)
        s=re.sub(r'(?s)<[^>]+>',' ',s); s=html.unescape(s); s=re.sub(r'\s+',' ',s)
    i=s.find('See Full Bio'); s=s[i:] if i>0 else s
    j=s.find(' The Latest'); s=s[:j] if j>0 else s
    print('=====',f.split('/')[-1],len(s)); print(s)
