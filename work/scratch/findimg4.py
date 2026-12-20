# Commons File: search per gear name; picks best-matching photo, keeps license metadata
import json,subprocess,re,time,urllib.parse,os,sys,html
W='/home/user/rig-archive/img-work/'
gear=json.load(open(sys.argv[1] if len(sys.argv)>1 else W+'gear.json'))
have=json.load(open('/home/user/rig-archive/data/photos.json'))
CF=sys.argv[2] if len(sys.argv)>2 else W+'cache4.json'; cache=json.load(open(CF)) if os.path.exists(CF) else {}
UA='rig-archive-imgbot/0.3 (personal non-commercial; low volume)'
def get(params):
    data=urllib.parse.urlencode({**params,'format':'json','formatversion':2})
    for i in range(6):
        r=subprocess.run(['curl','-s','-A',UA,'--data',data,'https://commons.wikimedia.org/w/api.php'],capture_output=True,text=True)
        try: return json.loads(r.stdout)
        except Exception: time.sleep(20*(i+1))
    return None
def clean(n):
    n=re.sub(r'\(.*?\)|“.*?”|".*?"|‘.*?’|\'[A-Z][^\']*\'','',n); n=n.split(' — ')[0]
    n=re.sub(r'\b(custom shop|signature|prototype|modified|reissue|vintage|replica|copy|model unknown|maker unspecified|various|unknown)\b','',n,flags=re.I)
    return re.sub(r'\s+',' ',n).strip(' -/·,')
GEN=set('company audio electronics electronic instruments instrument amplification amplifiers corporation inc music musical manufacturing co ltd industries products the and with of series model'.split())
BAD=re.compile(r'logo|concert|perform|festival|live at|portrait|headquarter|factory|store front|storefront|signature|autograph|\bband\b|on stage|onstage|playing|tour\b|\bmeets?\b|with his|with her|crowd',re.I)
def toks(s): return re.findall(r'[a-z0-9]+',s.lower())
def strip(t): return re.sub(r'^File:|\.(jpe?g|png|tiff?|webp)$','',t,flags=re.I)
def pick(q,res):
    tk=[t for t in toks(q) if t not in GEN]
    if len(tk)<2: return None
    mk=tk[0]; rest=tk[1:]
    best=None
    for p in res:
        t=strip(p['title']); sq=re.sub('[^a-z0-9]','',t.lower())
        ii=(p.get('imageinfo') or [{}])[0]
        if BAD.search(t) or not ii.get('thumburl'): continue
        if ii.get('width',0)<300 or ii.get('mime') not in ('image/jpeg','image/png','image/webp'): continue
        if mk not in sq: continue
        hit=[x for x in rest if x in sq]
        if not hit: continue
        extra=len([x for x in toks(t) if x not in tk and not x.isdigit()])
        sc=len(hit)/len(rest)-0.04*extra
        if best is None or sc>best[0]: best=(sc,p['title'],ii)
    return best if best and best[0]>=0.5 else None
def txt(x): return html.unescape(re.sub(r'<[^>]+>','',x or '')).strip()
n=0
for g in gear:
    if g['id'] in have: continue
    q=clean(g['name'])
    if not re.search('[A-Za-z]',q) or len(toks(q))<2 or q in cache: continue
    d=get({'action':'query','generator':'search','gsrsearch':q+' filetype:bitmap','gsrnamespace':6,'gsrlimit':10,
           'prop':'imageinfo','iiprop':'url|size|mime|extmetadata','iiurlwidth':480,'iiextmetadatafilter':'LicenseShortName|Artist|UsageTerms'})
    b=pick(q,(d or {}).get('query',{}).get('pages',[]))
    if b:
        ii=b[2]; em=ii.get('extmetadata',{})
        cache[q]={'file':b[1],'score':round(b[0],2),'thumb':ii['thumburl'],'page':ii.get('descriptionurl'),
                  'l':txt(em.get('LicenseShortName',{}).get('value')),'a':txt(em.get('Artist',{}).get('value'))[:120]}
    else: cache[q]=None
    n+=1
    if n%20==0: json.dump(cache,open(CF,'w'),ensure_ascii=False); print(n,q,'->',b and b[1],flush=True)
    time.sleep(1.5)
json.dump(cache,open(CF,'w'),ensure_ascii=False); print('done',n,'found',sum(1 for v in cache.values() if v),flush=True)
