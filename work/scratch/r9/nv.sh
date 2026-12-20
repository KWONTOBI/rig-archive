#!/bin/bash
# usage: nv.sh "query" [where=news|web]
w=${2:-news}
q=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$1")
curl -s -A 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' "https://search.naver.com/search.naver?where=$w&query=$q" | python3 -I -c "
import sys,re,html
t=sys.stdin.read()
seen=set()
for m in re.finditer(r'<a[^>]*href=\"(https?://[^\"]+)\"[^>]*>(.*?)</a>',t,re.S):
  u=html.unescape(m.group(1)); s=re.sub(r'<[^>]+>','',html.unescape(m.group(2))).strip()
  if not s or len(s)<8: continue
  if re.search(r'naver\.com|pstatic|navercorp',u) and 'n.news.naver' not in u and 'blog.naver' not in u: continue
  k=(u,s[:30])
  if k in seen: continue
  seen.add(k); print('*',s[:160],'|',u)
"
