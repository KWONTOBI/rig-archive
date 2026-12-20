import sys,re,subprocess,html
u=sys.argv[1]
b=subprocess.run(["curl","-sL","-A","Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120","--max-time","25",u],capture_output=True).stdout
for enc in ("utf8","cp949"):
    try: h=b.decode(enc); break
    except: pass
else: h=b.decode("utf8","ignore")
t=re.search(r'<title>(.*?)</title>',h,re.S)
print("TITLE:",html.unescape(t.group(1).strip()) if t else None)
m=re.search(r'(?:id="article-view-content-div"[^>]*>|id="articleBodyContents"|id="dic_area"|class="article_view"|id="realArtcContents"|itemprop="articleBody")(.*?)(?:</article>|<!-- 저작권|class="view-copyright|<div class="article-copy|<!-- //article|class="byline")',h,re.S)
body=m.group(1) if m else h
body=re.sub(r'<(script|style).*?</\1>','',body,flags=re.S)
body=re.sub(r'<br\s*/?>|</p>','\n',body)
body=html.unescape(re.sub(r'<[^>]+>','',body))
body=re.sub(r'\n\s*\n+','\n',body)
d=re.search(r'(입력|승인|기사입력)\s*[:]?\s*(\d{4}[.-]\d{2}[.-]\d{2})',h)
print("DATE:",d.group(2) if d else None)
print(body.strip()[:int(sys.argv[2]) if len(sys.argv)>2 else 8000])
