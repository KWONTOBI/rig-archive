import json,subprocess,re,time,urllib.parse,sys,os
W='/home/user/rig-archive/img-work/'
gear=json.load(open(W+'gear.json'))
cache=json.load(open(W+'cache.json')) if os.path.exists(W+'cache.json') else {}
def get(params,host='en.wikipedia.org'):
    url='https://%s/w/api.php?'%host+urllib.parse.urlencode({**params,'format':'json','formatversion':2,'maxlag':5})
    for i in range(5):
        r=subprocess.run(['curl','-s','-A','rig-archive-imgbot/0.1 (personal project)',url],capture_output=True,text=True)
        try:
            d=json.loads(r.stdout)
            if 'error' in d: raise Exception(d['error'].get('code'))
            return d
        except Exception as e:
            time.sleep(2+i*3)
    return None
STOP=set('custom signature prototype modified model unknown the and of with type series kit drum drums set reissue vintage early late 1960s 1970s 1980s 1990s 2000s mk ii'.split())
def clean(n):
    n=re.sub(r'\(.*?\)|“.*?”|".*?"|\'[^\']*\'','',n)
    n=re.split(r' — | - |/',n)[0] if ' — ' in n else n
    n=re.sub(r'\b(19|20)\d\d\b','',n)
    return re.sub(r'\s+',' ',n).strip()
def toks(s): return [t for t in re.findall(r'[a-z0-9]+',s.lower()) if len(t)>1 or t.isdigit()]
out={}
for i,g in enumerate(gear):
    q=clean(g['name'])
    if not re.search('[A-Za-z]',q): continue
    if q in cache: out[g['id']]=cache[q]; continue
    tk=toks(q)
    if len(tk)<2: cache[q]=None; continue
    d=get({'action':'query','list':'search','srsearch':q,'srlimit':5,'srnamespace':0})
    best=None
    if d:
        for r in d['query']['search']:
            tt=set(toks(r['title']))
            if tk[0] not in tt: continue
            rest=[t for t in tk[1:] if t not in STOP]
            hit=[t for t in rest if t in tt]
            if not rest or not hit: continue
            score=len(hit)/len(rest) - 0.1*len([t for t in tt if t not in tk])
            if best is None or score>best[0]: best=(score,r['title'],len(hit),len(rest))
    res=None
    if best and best[0]>=0.3:
        p=get({'action':'query','titles':best[1],'prop':'pageimages','piprop':'name|original','pilicense':'free','redirects':1})
        pg=p and p['query']['pages'][0]
        if pg and pg.get('pageimage') and not re.search(r'logo|\.svg$',pg['pageimage'],re.I):
            res={'title':pg['title'],'file':pg['pageimage'],'score':round(best[0],2)}
    cache[q]=res; out[g['id']]=res
    if i%25==0:
        json.dump(cache,open(W+'cache.json','w'));print(i,q,'->',res and res['title'],flush=True)
    time.sleep(0.3)
json.dump(cache,open(W+'cache.json','w'))
json.dump(out,open(W+'match.json','w'),ensure_ascii=False,indent=0)
print('matched',sum(1 for v in out.values() if v))
