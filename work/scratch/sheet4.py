# contact sheets for screening: img-work/sheets4/s<N>.jpg, numbered entries listed in img-work/labels4.json
import json,os,sys,re
from PIL import Image,ImageDraw,ImageFont
W='/home/user/rig-archive/img-work/'
sys.path.insert(0,'/tmp/claude-0/s/355711483429/scratchpad')
c={}
for f in ('cache4.json','cache4b.json'):
    if os.path.exists(W+f): c.update(json.load(open(W+f)))
idx=json.load(open(W+'idx4.json'))
done=set()
for f in ('ok4.json','reject4.json'):
    if os.path.exists(W+f): done|=set(json.load(open(W+f)))
items=sorted({(q,v['file']) for q,v in c.items() if v and v['file'] in idx and q not in done})
os.makedirs(W+'sheets4',exist_ok=True)
try: F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13)
except: F=ImageFont.load_default()
labels=[]
T=260; cols=5; rows=4
for s in range(0,len(items),cols*rows):
    sh=Image.new('RGB',(cols*T,rows*(T+40)),'white'); d=ImageDraw.Draw(sh)
    for k,(q,fn) in enumerate(items[s:s+cols*rows]):
        n=s+k; labels.append({'n':n,'q':q,'file':fn})
        im=Image.open(W+'out4/'+idx[fn]+'.jpg'); im.thumbnail((T-8,T-8))
        x=(k%cols)*T; y=(k//cols)*(T+40)
        sh.paste(im,(x+4,y+4)); d.text((x+4,y+T),f'#{n} {q}'[:36],fill='red',font=F); d.text((x+4,y+T+16),re.sub('^File:','',fn)[:38],fill='black',font=F)
    sh.save(W+f'sheets4/n{s//(cols*rows):02d}.jpg',quality=80)
json.dump(labels,open(W+'labels4.json','w'),ensure_ascii=False,indent=0)
print(len(items),'items',(len(items)+19)//20,'sheets')
