#!/bin/bash
q=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$1")
curl -s -A 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' -H 'Accept-Language: ko-KR,ko;q=0.9' "https://www.bing.com/search?q=$q&cc=KR" | python3 -I -c "
import sys,re,html,base64
t=sys.stdin.read()
for m in re.finditer(r'<li class=\"b_algo\".*?<h2[^>]*><a[^>]*href=\"([^\"]+)\"[^>]*>(.*?)</a>(.*?)</li>',t,re.S):
  u=html.unescape(m.group(1))
  mm=re.search(r'[?&]u=a1([^&]+)',u)
  if mm:
    s=mm.group(1); s+='='*(-len(s)%4)
    try: u=base64.urlsafe_b64decode(s).decode()
    except: pass
  sn=re.search(r'<p[^>]*>(.*?)</p>',m.group(3),re.S)
  print('*',re.sub('<[^>]+>','',html.unescape(m.group(2))),'|',u)
  if sn: print('   ',re.sub('<[^>]+>','',html.unescape(sn.group(1)))[:250])
"
