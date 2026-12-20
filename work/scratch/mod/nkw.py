import sys,re,urllib.parse,subprocess,html
q=sys.argv[1]; kw=sys.argv[2] if len(sys.argv)>2 else '개조|교체|바꿨|달았|떼어|깎|도색|리피니시|프렛리스'
where=sys.argv[3] if len(sys.argv)>3 else 'news'
for start in (1,11,21):
    u="https://search.naver.com/search.naver?where=%s&start=%d&query=%s"%(where,start,urllib.parse.quote(q))
    h=subprocess.run(["curl","-s","-A","Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36","--max-time","25",u],capture_output=True).stdout.decode("utf8","ignore")
    h=re.sub(r'<(script|style).*?</\1>','',h,flags=re.S)
    # tokens: links and text
    toks=re.split(r'(<a[^>]+href="https?://[^"]+"[^>]*>)',h)
    cur=None
    for t in toks:
        m=re.match(r'<a[^>]+href="(https?://[^"]+)"',t)
        if m: cur=m.group(1); continue
        txt=html.unescape(re.sub(r'<[^>]+>',' ',t)); txt=re.sub(r'\s+',' ',txt)
        for mm in re.finditer(kw,txt):
            if cur and 'naver.com' not in cur or (cur and 'n.news.naver' in cur):
                print(cur,'|',txt[max(0,mm.start()-120):mm.end()+120]); break
