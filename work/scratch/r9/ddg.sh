#!/bin/bash
# usage: ddg.sh "query"
q=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$1")
curl -s -A 'Mozilla/5.0' "https://html.duckduckgo.com/html/?q=$q" | python3 -I -c "
import sys,re,html,urllib.parse
t=sys.stdin.read()
for m in re.finditer(r'class=\"result__a\" href=\"([^\"]+)\"[^>]*>(.*?)</a>.*?class=\"result__snippet\"[^>]*>(.*?)</a>',t,re.S):
  u=html.unescape(m.group(1))
  if 'uddg=' in u: u=urllib.parse.unquote(u.split('uddg=')[1].split('&')[0])
  print('*',re.sub('<[^>]+>','',html.unescape(m.group(2))),'|',u)
  print('   ',re.sub('<[^>]+>','',html.unescape(m.group(3)))[:250])
"
