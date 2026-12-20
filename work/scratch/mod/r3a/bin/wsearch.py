import sys,re,urllib.parse,subprocess,html
q=sys.argv[1]; lang=sys.argv[2] if len(sys.argv)>2 else 'en'
u="https://%s.wikipedia.org/w/index.php?search=%s&fulltext=1&ns0=1&limit=20"%(lang,urllib.parse.quote(q))
h=subprocess.run(["curl","-s","-A","Mozilla/5.0 research","--max-time","25",u],capture_output=True).stdout.decode("utf8","ignore")
for m in re.finditer(r'<div class="mw-search-result-heading"><a href="([^"]+)"[^>]*>(.*?)</a>.*?<div class="searchresult">(.*?)</div>',h,re.S):
    print(html.unescape(re.sub(r'<[^>]+>','',m.group(2))),'|',html.unescape(re.sub(r'<[^>]+>','',m.group(3)))[:220].replace('\n',' '))
