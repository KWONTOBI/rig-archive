import sys,re,html
from html.parser import HTMLParser
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.skip=0; s.out=[]; s.cur=[]
    def handle_starttag(s,t,a):
        if t in('script','style','noscript','svg'): s.skip+=1
        if t in('p','li','h1','h2','h3','h4','br','div','tr','figcaption','blockquote'): s.flush()
    def handle_endtag(s,t):
        if t in('script','style','noscript','svg'): s.skip=max(0,s.skip-1)
        if t in('p','li','h1','h2','h3','h4','div','tr','figcaption','blockquote'): s.flush()
    def handle_data(s,d):
        if not s.skip: s.cur.append(d)
    def flush(s):
        t=re.sub(r'\s+',' ',''.join(s.cur)).strip(); s.cur=[]
        if len(t)>2: s.out.append(t)
p=P(); p.feed(open(sys.argv[1],encoding='utf-8',errors='replace').read()); p.flush()
print('\n'.join(p.out))
