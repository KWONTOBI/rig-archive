import sys,re,html
for f in sys.argv[1:]:
    s=open(f,errors='ignore').read()
    m=re.search(r'(?is)<div id="mw-content-text".*',s)
    if m: s=m.group(0)
    s=re.sub(r'(?is)<(script|style|noscript)[^>]*>.*?</\1>',' ',s)
    s=re.sub(r'(?is)<sup[^>]*class="reference".*?</sup>','',s)
    s=re.sub(r'(?i)<(p|br|li|h\d)[^>]*>','\n',s)
    s=re.sub(r'(?s)<[^>]+>',' ',s); s=html.unescape(s); s=re.sub(r'[ \t]+',' ',s); s=re.sub(r'\n\s*\n+','\n',s)
    for cut in ['\n References','\nReferences\n','Retrieved from']:
        k=s.find(cut)
        if k>2000: s=s[:k]; break
    print('=====',f.split('/')[-1],len(s)); print(s)
