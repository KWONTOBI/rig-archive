#!/bin/bash
# usage: ext.sh url outname
curl -sL -A "Mozilla/5.0" "$1" -o /tmp/claude-0/s/355711483429/scratchpad/r9/pages/$2.html
python3 -I - "$2" <<'PY'
import re,html,sys
n=sys.argv[1]
b=open('/tmp/claude-0/s/355711483429/scratchpad/r9/pages/'+n+'.html','rb').read()
for enc in ('utf-8','euc-kr','cp949'):
    try: t=b.decode(enc); break
    except: pass
else: t=b.decode('utf-8','ignore')
t=re.sub(r'(?s)<script.*?</script>|<style.*?</style>','',t)
t=re.sub(r'(?i)<br\s*/?>|</p>|</div>','\n',t)
t=html.unescape(re.sub(r'<[^>]+>','',t))
t=re.sub(r'[ \t]+',' ',t)
t=re.sub(r'\n\s*\n+','\n',t)
open('/tmp/claude-0/s/355711483429/scratchpad/r9/pages/'+n+'.txt','w').write(t)
print(len(t))
PY
