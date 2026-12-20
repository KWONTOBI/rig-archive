import json,subprocess,time,urllib.parse,re,html
W='/home/user/rig-archive/img-work/'
m=json.load(open(W+'match.json'))
files=sorted({v['file'] for v in m.values()})
print('files',len(files))
def get(params):
    data=urllib.parse.urlencode({**params,'format':'json','formatversion':2})
    for i in range(8):
        r=subprocess.run(['curl','-s','-A','rig-archive-imgbot/0.1 (personal non-commercial; low volume)','--data',data,'https://en.wikipedia.org/w/api.php'],capture_output=True,text=True)
        try: return json.loads(r.stdout)
        except Exception: time.sleep(10*(i+1))
def strip(s): return html.unescape(re.sub('<[^>]+>','',s or '')).strip()
meta={}
for i in range(0,len(files),50):
    d=get({'action':'query','titles':'|'.join('File:'+f for f in files[i:i+50]),'prop':'imageinfo','iiprop':'url|extmetadata|size|mime','iiurlwidth':480})
    for p in d['query']['pages']:
        ii=(p.get('imageinfo') or [None])[0]
        if not ii: continue
        e=ii.get('extmetadata',{})
        meta[p['title'][5:]]={'thumb':ii.get('thumburl'),'page':ii.get('descriptionurl'),'mime':ii.get('mime'),'w':ii.get('width'),'h':ii.get('height'),
          'artist':strip(e.get('Artist',{}).get('value'))[:80],'license':strip(e.get('LicenseShortName',{}).get('value')),'lurl':e.get('LicenseUrl',{}).get('value','')}
    time.sleep(3)
json.dump(meta,open(W+'meta.json','w'),ensure_ascii=False,indent=0)
from collections import Counter
print(len(meta),Counter(v['license'] for v in meta.values()).most_common(12),Counter(v['mime'] for v in meta.values()))
