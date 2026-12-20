import sys,subprocess,re,html,os
url=sys.argv[1]; out=sys.argv[2]
raw=subprocess.run(['curl','-sL','--compressed','-A','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36','--max-time','40',url],capture_output=True).stdout.decode('utf-8','ignore')
raw=re.sub(r'(?is)<(script|style|noscript)[^>]*>.*?</\1>',' ',raw)
t=re.sub(r'(?i)<br\s*/?>|</p>|</li>|</h\d>|</div>','\n',raw)
t=re.sub(r'<[^>]+>',' ',t); t=html.unescape(t)
t=re.sub(r'[ \t]+',' ',t); t=re.sub(r'\n\s*\n+','\n',t)
open(out,'w').write(t)
print(len(t))
