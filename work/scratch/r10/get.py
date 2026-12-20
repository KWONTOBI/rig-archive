import sys,re,html,subprocess
url,out=sys.argv[1],sys.argv[2]
r=subprocess.run(['curl','-sL','-m','30','-A','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36','-w','\n%{http_code}',url],capture_output=True)
b=r.stdout
code=b.rsplit(b'\n',1)[-1].decode()
t=b.decode('utf-8','ignore')
title=re.search(r'<title[^>]*>(.*?)</title>',t,re.S)
t=re.sub(r'(?is)<(script|style|noscript)[^>]*>.*?</\1>','',t)
t=re.sub(r'(?i)<br\s*/?>|</p>|</li>|</h\d>|</div>','\n',t)
t=re.sub(r'<[^>]+>','',t); t=html.unescape(t)
t=re.sub(r'\n\s*\n+','\n',t)
open('web/'+out+'.txt','w').write(t)
print(out,code,len(t),(title.group(1).strip() if title else '')[:120])
