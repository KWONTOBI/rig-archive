import json,subprocess,re,time,urllib.parse,os
W='/home/user/rig-archive/img-work/'
gear=json.load(open(W+'gear.json'))
def get(params,host='en.wikipedia.org'):
    url='https://%s/w/api.php'%host
    data=urllib.parse.urlencode({**params,'format':'json','formatversion':2})
    for i in range(8):
        r=subprocess.run(['curl','-s','-A','rig-archive-imgbot/0.1 (personal non-commercial; low volume)','--data',data,url],capture_output=True,text=True)
        try: d=json.loads(r.stdout); return d
        except Exception: print('retry',i,r.stdout[:60],flush=True); time.sleep(10*(i+1))
    return None
def clean(n):
    n=re.sub(r'\(.*?\)|“.*?”|".*?"|‘.*?’','',n)
    n=n.split(' — ')[0]
    return re.sub(r'\s+',' ',n).strip(' -/·')
SK=set('custom signature prototype modified model unknown reissue vintage replica copy'.split())
def cands(n):
    q=clean(n); w=[x for x in q.split() if x.lower() not in SK]
    w2=[x for x in w if not re.fullmatch(r"'?\d\ds|(19|20)\d\d(s)?",x)]
    out=[]
    for ws in (w,w2):
        for k in range(len(ws),1,-1):
            t=' '.join(ws[:k])
            if t not in out and re.search('[A-Za-z]',t): out.append(t)
    return out
def toks(s): return set(re.findall(r'[a-z0-9]+',s.lower()))
C={g['id']:cands(g['name']) for g in gear}
titles=sorted({t for v in C.values() for t in v})
print('titles',len(titles),flush=True)
info={}  # requested title -> (final title, image)
for i in range(0,len(titles),50):
    chunk=titles[i:i+50]
    d=get({'action':'query','titles':'|'.join(chunk),'prop':'pageimages','piprop':'name','pilicense':'free','redirects':1})
    q=d['query'];m={}
    for k in ('normalized','redirects'):
        for x in q.get(k,[]): m[x['from']]=x['to']
    pages={p['title']:p for p in q['pages']}
    for t in chunk:
        f=t
        while f in m and m[f]!=f: f=m[f]
        p=pages.get(f)
        if p and not p.get('missing') and p.get('pageimage'): info[t]=(f,p['pageimage'])
    print(i,len(info),flush=True); time.sleep(3)
out={}
for g in gear:
    for t in C[g['id']]:
        if t in info:
            f,img=info[t]
            # final page must share a non-maker token with the requested title
            rq=toks(t); ft=toks(f); mk=t.split()[0].lower()
            if len((rq&ft)-{mk})==0: continue
            if re.search(r'logo|\.svg$|signature|headquarters|factory|building',img,re.I): continue
            out[g['id']]={'q':t,'title':f,'file':img}; break
json.dump(out,open(W+'match.json','w'),ensure_ascii=False,indent=0)
print('matched',len(out),'of',len(gear))
