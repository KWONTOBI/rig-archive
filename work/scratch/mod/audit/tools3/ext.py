import re,sys,html
for f in sys.argv[1:]:
    s=open(f,encoding='utf8',errors='replace').read()
    s=re.sub(r'(?is)<(script|style|svg|noscript|head)\b.*?</\1>',' ',s)
    s=re.sub(r'(?i)<br\s*/?>','\n',s)
    s=re.sub(r'(?i)</(p|div|h\d|li|tr|section|span)>','\n',s)
    s=re.sub(r'<[^>]+>',' ',s)
    s=html.unescape(s)
    out=[];seen=set()
    for l in s.split('\n'):
        l=re.sub(r'\s+',' ',l).strip()
        if len(l)<2: continue
        if l in seen and len(l)>40: continue
        seen.add(l); out.append(l)
    open(f.replace('.html','.txt'),'w').write('\n'.join(out))
