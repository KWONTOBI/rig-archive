import sys,re,urllib.parse,subprocess,html
q=sys.argv[1]; first=sys.argv[2] if len(sys.argv)>2 else "1"
u="https://www.bing.com/search?setlang=ko&cc=KR&first="+first+"&q="+urllib.parse.quote(q)
h=subprocess.run(["curl","-s","-A","Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36","-H","Accept-Language: ko-KR,ko;q=0.9","--max-time","25",u],capture_output=True).stdout.decode("utf8","ignore")
for m in re.finditer(r'<li class="b_algo".*?</li>',h,re.S):
    b=m.group(0)
    a=re.search(r'<h2[^>]*>\s*<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>',b,re.S)
    if not a: continue
    t=html.unescape(re.sub(r'<[^>]+>','',a.group(2)))
    p=re.search(r'<p[^>]*>(.*?)</p>',b,re.S)
    s=html.unescape(re.sub(r'<[^>]+>','',p.group(1))) if p else ''
    print(a.group(1),'|',t,'|',s[:250])
