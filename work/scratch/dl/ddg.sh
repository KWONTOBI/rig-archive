q="$1"; curl -s -A "Mozilla/5.0 (X11; Linux x86_64)" --data-urlencode "q=$q" https://html.duckduckgo.com/html/ | python3 -I -c "
import re,sys,html;t=sys.stdin.read()
for m in re.finditer(r'class=\"result__a\" href=\"([^\"]+)\"[^>]*>(.*?)</a>.*?class=\"result__snippet\"[^>]*>(.*?)</a>',t,re.S):
  print('-',html.unescape(re.sub('<[^>]+>','',m.group(2)))[:90],'|',m.group(1)[:120]);print('   ',html.unescape(re.sub('<[^>]+>','',m.group(3)))[:220])
"
