import sys,urllib.parse,subprocess,re,html
q=sys.argv[1]
u="https://search.naver.com/search.naver?where=news&query="+urllib.parse.quote(q)
h=subprocess.run(["curl","-s","-A","Mozilla/5.0",u],capture_output=True).stdout.decode('utf-8','ignore')
# extract anchors with text
for m in re.finditer(r'<a[^>]+href="(https?://[^"]+)"[^>]*>(.*?)</a>',h,re.S):
    t=re.sub('<[^>]+>','',m.group(2)).strip()
    t=html.unescape(t)
    if len(t)>15 and 'naver.com' not in m.group(1): print(m.group(1),'|',t[:200])
