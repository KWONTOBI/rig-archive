import json,sys,urllib.request,urllib.parse,os
out=sys.argv[1]
import time
for t in sys.argv[2:]:
    time.sleep(4)
    u="https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&redirects=1&titles="+urllib.parse.quote(t)
    req=urllib.request.Request(u,headers={'User-Agent':'rig-archive-research/1.0'})
    try:
        d=json.load(urllib.request.urlopen(req,timeout=30))
        p=list(d['query']['pages'].values())[0]
        txt=p.get('extract','')
        fn=os.path.join(out,t.replace('/','_')+'.txt')
        open(fn,'w').write(p.get('title','')+'\n'+txt)
        print(t,'->',p.get('title'),len(txt))
    except Exception as e: print(t,'ERR',e)
