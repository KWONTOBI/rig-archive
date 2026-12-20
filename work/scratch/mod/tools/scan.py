import json,sys,re,subprocess
sys.path.insert(0,'/tmp/claude-0/s/355711483429/scratchpad/mod/tools')
import importlib.util
spec=importlib.util.spec_from_file_location('cs0','/tmp/claude-0/s/355711483429/scratchpad/mod/tools/cslib.py'); cs=importlib.util.module_from_spec(spec); spec.loader.exec_module(cs)
mods=json.load(open('/home/user/rig-archive/data/mods.json'))['mods']
out=open('/tmp/claude-0/s/355711483429/scratchpad/mod/scan.txt','a')
seen=set(l.split('\t')[0] for l in open('/tmp/claude-0/s/355711483429/scratchpad/mod/scan.txt') if l.strip()) if True else set()
CW={'guitar':'guitar','acoustic':'guitar','bass':'bass','amp':'amplifier','pedal':'pedal','keys':'','synth':'synthesizer','drum':'drum','other':''}
KW=re.compile(r'guitar|bass|strat|tele|les paul|museum|exhibit|hall of fame|hrc|hard rock|amp|marshall|vox|fender|gibson|synth|moog|hammond|organ|drum|kit|piano|rhodes|clavinet|pedal|mellotron|keyboard',re.I)
arts={}
for m in mods:
    a=re.sub(r'\(.*?\)','',m['artistName']).strip()
    arts.setdefault((a,CW.get(m['cat'],'')),[]).append(m['id'])
for (a,w),ids in arts.items():
    key=a+'|'+w
    if key in seen: continue
    q='"%s" %s filetype:bitmap'%(a,w)
    d=cs.get({'action':'query','generator':'search','gsrsearch':q,'gsrnamespace':6,'gsrlimit':25,'prop':'imageinfo','iiprop':'extmetadata','iiextmetadatafilter':'LicenseShortName|ImageDescription'})
    ps=sorted(d.get('query',{}).get('pages',[]),key=lambda p:p.get('index',0))
    sur=a.split()[-1].lower() if a.split() else a.lower()
    hits=[]
    for p in ps:
        t=p['title']; em=(p.get('imageinfo') or [{}])[0].get('extmetadata',{})
        desc=cs.txt(em.get('ImageDescription',{}).get('value'))[:200]
        if sur in (t+desc).lower() and KW.search(t+' '+desc):
            hits.append(t+' :: '+cs.txt(em.get('LicenseShortName',{}).get('value'))+' :: '+desc.replace('\n',' ')[:150])
    out.write(key+'\t'+json.dumps({'ids':ids,'hits':hits},ensure_ascii=False)+'\n'); out.flush()
