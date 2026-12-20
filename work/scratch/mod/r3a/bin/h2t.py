import sys,re,html
for f in sys.argv[1:]:
    h=open(f,encoding='utf8',errors='ignore').read()
    m=re.search(r'<div id="mw-content-text".*',h,re.S)
    if m: h=m.group(0)
    h=re.sub(r'<(script|style)[^>]*>.*?</\1>','',h,flags=re.S)
    h=re.sub(r'<sup[^>]*class="reference"[^>]*>.*?</sup>','',h,flags=re.S)
    h=re.sub(r'</(p|li|h[1-6]|tr|div)>','\n',h)
    t=html.unescape(re.sub(r'<[^>]+>','',h))
    t=re.sub(r'\n\s*\n+','\n',t)
    open(f[:-5]+'.txt','w').write(t)
