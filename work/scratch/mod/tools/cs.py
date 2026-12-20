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
def mkthumb(ii,sz):
    return _mk(ii,sz).replace('https://upload.wikimedia.org/','https://thumb.wikimedia.org/')
def _mk(ii,sz):
    u=ii['thumburl']
    if re.search(r'/\d+px-',u): return re.sub(r'/(\d+)px-','/%dpx-'%sz,u)
    base=ii['url'].split('?')[0]; m=re.match(r'(https://upload\.wikimedia\.org/wikipedia/commons)/(.+)/([^/]+)$',base)
    return '%s/thumb/%s/%s/%dpx-%s'%(m.group(1),m.group(2),m.group(3),sz,m.group(3))
cmd=sys.argv[1]; arg=' '.join(sys.argv[2:])
if cmd=='s':
    d=get({'action':'query','generator':'search','gsrsearch':arg,'gsrnamespace':6,'gsrlimit':15,**IP})
    ps=sorted(d.get('query',{}).get('pages',[]),key=lambda p:p.get('index',0)); show(ps)
elif cmd=='c':
    d=get({'action':'query','list':'categorymembers','cmtitle':'Category:'+arg,'cmlimit':200})
    for m in d.get('query',{}).get('categorymembers',[]): print(m['ns'],m['title'])
elif cmd=='cf':  # category files with info
    d=get({'action':'query','generator':'categorymembers','gcmtitle':'Category:'+arg,'gcmtype':'file','gcmlimit':50,**IP})
    show(d.get('query',{}).get('pages',[]))
elif cmd=='i':
    for t in arg.split('||'):
        d=get({'action':'query','titles':t.strip(),**IP}); show(d.get('query',{}).get('pages',[]),True)
elif cmd=='d':
    t=arg.strip()
    d=get({'action':'query','titles':t,**IP}); p=d['query']['pages'][0]; ii=p['imageinfo'][0]
    h=hashlib.md5(p['title'].encode()).hexdigest()[:10]
    ext='.png' if ii['thumburl'].lower().endswith('.png') else '.jpg'
    out=DL+'m-'+h+ext
    raw=DL+'raw-'+h
    from PIL import Image
    w0=ii.get('width',9999)
    sz=960 if w0>960 else (500 if w0>500 else 330)
    tu=mkthumb(ii,sz)
    urls=[tu,tu,tu]
    im=None
    for k,uu in enumerate(urls):
        subprocess.run(['curl','-s','-A',UA,'-o',raw,uu])
        try: im=Image.open(raw); im.load(); break
        except Exception: time.sleep(15+10*k)
    if im is None: print('FAIL',t); sys.exit(1)
    if im.mode in ('RGBA','LA','P'):
        im=im.convert('RGBA'); bg=Image.new('RGB',im.size,(255,255,255)); bg.paste(im,mask=im.split()[3]); im=bg
    else: im=im.convert('RGB')
    if im.width>640: im=im.resize((640,round(im.height*640/im.width)),Image.LANCZOS)
    out=DL+'m-'+h+'.jpg'; q=82
    im.save(out,'JPEG',quality=q,optimize=True)
    while os.path.getsize(out)>150000 and q>50:
        q-=8; im.save(out,'JPEG',quality=q,optimize=True)
    os.remove(raw)
    em=ii.get('extmetadata',{})
    print(json.dumps({'file':out,'title':p['title'],'u':ii['descriptionurl'],'l':txt(em.get('LicenseShortName',{}).get('value')),'a':txt(em.get('Artist',{}).get('value')),'size':os.path.getsize(out),'dim':im.size},ensure_ascii=False))
if cmd=='ca':  # all members, paginated, titles only
    cont={}
    while True:
        d=get({'action':'query','list':'categorymembers','cmtitle':'Category:'+arg,'cmlimit':500,**cont})
        for m in d.get('query',{}).get('categorymembers',[]): print(m['ns'],m['title'])
        if 'continue' in d: cont=d['continue']
        else: break
if cmd=='sc':  # search categories
    d=get({'action':'query','list':'search','srsearch':arg,'srnamespace':14,'srlimit':30})
    for m in d.get('query',{}).get('search',[]): print(m['title'])
if cmd=='dc':  # download with crop: dc x0 y0 x1 y1 (fractions) File:...
    x0,y0,x1,y1=[float(v) for v in sys.argv[2:6]]; t=' '.join(sys.argv[6:]).strip()
    d=get({'action':'query','titles':t,**{**IP,'iiurlwidth':1600}}); p=d['query']['pages'][0]; ii=p['imageinfo'][0]
    h=hashlib.md5(p['title'].encode()).hexdigest()[:10]; raw=DL+'raw-'+h
    from PIL import Image
    im=None
    w0=ii.get('width',9999); sz=1280 if w0>1280 else (960 if w0>960 else 500)
    tu=mkthumb(ii,sz)
    for k,uu in enumerate([tu,tu,tu]):
        subprocess.run(['curl','-s','-A',UA,'-o',raw,uu])
        try: im=Image.open(raw); im.load(); break
        except Exception: time.sleep(15)
    im=im.convert('RGB'); W,H=im.size
    im=im.crop((int(x0*W),int(y0*H),int(x1*W),int(y1*H)))
    if im.width>640: im=im.resize((640,round(im.height*640/im.width)),Image.LANCZOS)
    out=DL+'m-'+h+'.jpg'; q=82; im.save(out,'JPEG',quality=q,optimize=True)
    while os.path.getsize(out)>150000 and q>50: q-=8; im.save(out,'JPEG',quality=q,optimize=True)
    os.remove(raw); em=ii.get('extmetadata',{})
    print(json.dumps({'file':out,'title':p['title'],'u':ii['descriptionurl'],'l':txt(em.get('LicenseShortName',{}).get('value')),'a':txt(em.get('Artist',{}).get('value')),'size':os.path.getsize(out),'dim':im.size,'crop':[x0,y0,x1,y1]},ensure_ascii=False))
