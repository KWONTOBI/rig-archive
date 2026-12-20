import sys,re,urllib.parse,subprocess,html
q,ds,de=sys.argv[1],sys.argv[2],sys.argv[3]
out=set()
for start in (1,11,21,31):
    u=("https://search.naver.com/search.naver?where=news&sort=1&pd=3&ds=%s&de=%s&nso=so:dd,p:from%sto%s&start=%d&query=%s"%(ds,de,ds.replace('.',''),de.replace('.',''),start,urllib.parse.quote(q)))
    h=subprocess.run(["curl","-s","-A","Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36","--max-time","25",u],capture_output=True).stdout.decode("utf8","ignore")
    n=0
    for m in re.finditer(r'<a[^>]+href="(https?://[^"]+)"[^>]*>(.*?)</a>',h,re.S):
        href,t=m.group(1),html.unescape(re.sub(r'<[^>]+>','',m.group(2)).strip())
        if '신공' in t and (href,t) not in out: out.add((href,t)); n+=1
    if n==0: break
for h,t in sorted(out): print(h,'|',t)
