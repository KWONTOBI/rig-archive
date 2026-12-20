import json,subprocess,re,time,urllib.parse,sys,html,hashlib,os
UA='rig-archive-imgbot/0.4 (personal non-commercial; low volume)'
API='https://commons.wikimedia.org/w/api.php'
DL='/tmp/claude-0/s/355711483429/scratchpad/mod/dl/'
def get(params):
    data=urllib.parse.urlencode({**params,'format':'json','formatversion':2})
    for i in range(5):
        r=subprocess.run(['curl','-s','-A',UA,'--data',data,API],capture_output=True,text=True)
        time.sleep(1.5)
        try: return json.loads(r.stdout)
        except Exception: time.sleep(10*(i+1))
    return {}
def txt(x): return html.unescape(re.sub(r'<[^>]+>','',x or '')).strip()
IP={'prop':'imageinfo|categories','iiprop':'url|size|mime|extmetadata','iiurlwidth':640,'cllimit':50,'clshow':'!hidden',
    'iiextmetadatafilter':'LicenseShortName|Artist|ImageDescription|ObjectName|DateTimeOriginal'}
def show(pages,full=False):
    for p in pages:
        ii=(p.get('imageinfo') or [{}])[0]; em=ii.get('extmetadata',{})
        cats=[c['title'][9:] for c in p.get('categories',[])]
        lic=txt(em.get('LicenseShortName',{}).get('value'))
        d=txt(em.get('ImageDescription',{}).get('value')).replace('\n',' ')
        print('##',p['title'],'|',ii.get('width'),'x',ii.get('height'),'|',lic,'|',txt(em.get('Artist',{}).get('value'))[:60])
        print('   D:',d[:3000 if full else 220]); print('   C:','; '.join(cats)[:400 if full else 250])
