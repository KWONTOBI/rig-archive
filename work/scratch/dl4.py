# download + convert Commons thumbs found by findimg4 into img-work/out4/<n>.jpg; keeps index in img-work/idx4.json
import json,os,subprocess,time,hashlib,re
from PIL import Image
W='/home/user/rig-archive/img-work/'
c={}
for f in ('cache4.json','cache4b.json'):
    if os.path.exists(W+f): c.update(json.load(open(W+f)))
IF=W+'idx4.json'
idx=json.load(open(IF)) if os.path.exists(IF) else {}
os.makedirs(W+'raw4',exist_ok=True); os.makedirs(W+'out4',exist_ok=True)
UA='rig-archive-imgbot/0.3 (personal non-commercial; low volume)'
for q,v in c.items():
    if not v: continue
    fn=v['file']
    if fn in idx: continue
    h=hashlib.md5(fn.encode()).hexdigest()[:10]; raw=W+'raw4/'+h; out=W+'out4/'+h+'.jpg'
    u=v['thumb'].split('?')[0]
    if '/thumb/' in u: u=re.sub(r'/\d+px-([^/]+)$',r'/500px-\1',u)
    else:
        m=re.match(r'(https://upload\.wikimedia\.org/wikipedia/commons)/(\w/\w\w)/([^/]+)$',u)
        if not m: print('skip',u); continue
        u=f'{m[1]}/thumb/{m[2]}/{m[3]}/330px-{m[3]}'
    r=subprocess.run(['curl','-sL','-A',UA,'-o',raw,'-w','%{http_code}',u],capture_output=True,text=True)
    if r.stdout=='429': print('429, pausing',flush=True); time.sleep(45); continue
    if r.stdout!='200': print('fail',r.stdout,fn); time.sleep(5); continue
    try:
        im=Image.open(raw); im.load()
        if im.mode in ('RGBA','LA','P'):
            im=im.convert('RGBA'); bg=Image.new('RGB',im.size,(0xf3,0xec,0xdc)); bg.paste(im,mask=im.split()[3]); im=bg
        else: im=im.convert('RGB')
        im.thumbnail((480,480)); im.save(out,'JPEG',quality=72,optimize=True,progressive=True)
        idx[fn]=h
    except Exception as e: print('bad',fn,e)
    time.sleep(5)
    if len(idx)%20==0: json.dump(idx,open(IF,'w'),ensure_ascii=False)
json.dump(idx,open(IF,'w'),ensure_ascii=False); print('idx',len(idx))
