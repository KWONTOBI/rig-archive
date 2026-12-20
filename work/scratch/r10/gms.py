import sys,re,subprocess,urllib.parse,html
BASE=sys.argv[1]
for name in sys.argv[2:]:
    u=""+BASE+""+urllib.parse.quote(name)
    b=subprocess.run(['curl','-sL','-m','25','-A','Mozilla/5.0',u],capture_output=True).stdout.decode('utf-8','ignore')
    res=set()
    for m in re.finditer(r'<a[^>]+href="(https://[a-z.]+/(?:gear|interview|article|news|player|series|feature)/[^"]+)"[^>]*>(.*?)</a>',b,re.S):
        t=html.unescape(re.sub('<[^>]+>','',m.group(2))).strip()
        if name in t or name.split()[0] in t: res.add((m.group(1),t[:120]))
    print('==',name); [print(' ',x) for x in sorted(res)]
