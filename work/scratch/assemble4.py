# add screened Commons photos (ok4.json) to data/photos.json and img/
import json,re,os,shutil
R='/home/user/rig-archive/'; W=R+'img-work/'
def clean(n):
    n=re.sub(r'\(.*?\)|“.*?”|".*?"|‘.*?’|\'[A-Z][^\']*\'','',n); n=n.split(' — ')[0]
    n=re.sub(r'\b(custom shop|signature|prototype|modified|reissue|vintage|replica|copy|model unknown|maker unspecified|various|unknown)\b','',n,flags=re.I)
    return re.sub(r'\s+',' ',n).strip(' -/·,')
c={}
for f in ('cache4.json','cache4b.json'): c.update(json.load(open(W+f)))
ok=set(json.load(open(W+'ok4.json'))); idx=json.load(open(W+'idx4.json'))
ph=json.load(open(R+'data/photos.json')); gear=json.load(open(W+'gear.json'))
n=0
for g in gear:
    if g['id'] in ph: continue
    q=clean(g['name']); v=c.get(q)
    if not v or q not in ok or v['file'] not in idx: continue
    h=idx[v['file']]; dst='img/c4-'+h+'.jpg'
    if not os.path.exists(R+dst): shutil.copy(W+'out4/'+h+'.jpg',R+dst)
    t=re.sub(r'^File:|\.(jpe?g|png|tiff?|webp)$','',v['file'],flags=re.I).replace('_',' ')
    ph[g['id']]={'f':dst,'a':v['a'] or '작자 미상','l':v['l'] or 'Wikimedia Commons','u':v['page'],'t':t}; n+=1
json.dump(ph,open(R+'data/photos.json','w'),ensure_ascii=False)
print('added',n,'total',len(ph),'files',len(os.listdir(R+'img')))
