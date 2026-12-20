import sys,re,urllib.parse,subprocess,html
q=sys.argv[1]; where=sys.argv[2] if len(sys.argv)>2 else 'news'
u="https://search.naver.com/search.naver?where=%s&query=%s"%(where,urllib.parse.quote(q))
h=subprocess.run(["curl","-s","-A","Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36","--max-time","25",u],capture_output=True).stdout.decode("utf8","ignore")
d={}; order=[]
for m in re.finditer(r'<a[^>]+href="(https?://[^"]+)"[^>]*>(.*?)</a>',h,re.S):
    href,t=m.group(1),html.unescape(re.sub(r'<[^>]+>','',m.group(2)).strip())
    if len(t)<12 or 'naver.com' in href or 'navercorp' in href: continue
    href=href.replace('&amp;','&')
    if href not in d: d[href]=[]; order.append(href)
    if t not in d[href]: d[href].append(t)
for k in order: print(k,'|',' || '.join(d[k])[:400].replace('새 창 열림',''))
