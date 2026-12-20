# broader search: one generator=search call per gear (cleaned name), pick best-matching article with a free lead image
import json,subprocess,re,time,urllib.parse,os,sys
W='/home/user/rig-archive/img-work/'
gear=json.load(open(sys.argv[1] if len(sys.argv)>1 else W+'gear.json'))
have=json.load(open('/home/user/rig-archive/data/photos.json'))
CF=W+'cache3.json'; cache=json.load(open(CF)) if os.path.exists(CF) else {}
UA='rig-archive-imgbot/0.2 (personal non-commercial; low volume)'
def get(params,host):
    data=urllib.parse.urlencode({**params,'format':'json','formatversion':2})
    for i in range(8):
        r=subprocess.run(['curl','-s','-A',UA,'--data',data,'https://%s/w/api.php'%host],capture_output=True,text=True)
        try: return json.loads(r.stdout)
        except Exception: time.sleep(15*(i+1))
    return None
def clean(n):
    n=re.sub(r'\(.*?\)|“.*?”|".*?"|‘.*?’|\'[A-Z][^\']*\'','',n); n=n.split(' — ')[0]
    n=re.sub(r'\b(custom|signature|prototype|modified|reissue|vintage|replica|copy|model unknown|maker unspecified)\b','',n,flags=re.I)
    return re.sub(r'\s+',' ',n).strip(' -/·,')
GEN=set('company companies audio electronics electronic devices instruments instrument drums drum amplification amplifiers corporation inc music musical guitars guitar manufacturing co ltd industries products band album song'.split())
def toks(s): return [t for t in re.findall(r'[a-z0-9]+',s.lower())]
def pick(q,res):
    tk=toks(q); mk=tk[0]; rest=[t for t in tk[1:] if t not in GEN]
    best=None
    for p in res:
        t=p['title']; tt=set(toks(t))
        if not p.get('pageimage') or re.search(r'logo|\.svg$|signature|headquarters|factory|building|portrait',p['pageimage'],re.I): continue
        if mk not in tt and not any(mk in x for x in tt): continue
        hit=[x for x in rest if x in tt]
        if not hit: continue
        if not (tt-set(toks(mk))-GEN): continue
        extra=len([x for x in tt if x not in tk and x not in GEN])
        sc=len(hit)/max(1,len(rest))-0.15*extra
        if best is None or sc>best[0]: best=(sc,t,p['pageimage'])
    return best if best and best[0]>=0.34 else None
n=0
for g in gear:
    if g['id'] in have: continue
    q=clean(g['name'])
    if not re.search('[A-Za-z]',q) or len(toks(q))<2: continue
    if q in cache: continue
    d=get({'action':'query','generator':'search','gsrsearch':q,'gsrlimit':6,'gsrnamespace':0,'prop':'pageimages','piprop':'name','pilicense':'free'},'en.wikipedia.org')
    res=(d or {}).get('query',{}).get('pages',[])
    b=pick(q,res)
    cache[q]=b and {'title':b[1],'file':b[2],'score':round(b[0],2)}
    n+=1
    if n%20==0: json.dump(cache,open(CF,'w')); print(n,q,'->',b and b[1],flush=True)
    time.sleep(2.5)
json.dump(cache,open(CF,'w')); print('done',n,'found',sum(1 for v in cache.values() if v),flush=True)
