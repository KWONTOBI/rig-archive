#!/bin/bash
# usage: ext.sh url
curl -s -A "Mozilla/5.0" "$1" -o /tmp/claude-0/s/355711483429/scratchpad/p.html
python3 -I - <<'PY'
import re,html
b=open('/tmp/claude-0/s/355711483429/scratchpad/p.html','rb').read()
for enc in ('utf-8','euc-kr','cp949'):
    try: t=b.decode(enc); break
    except: pass
else: t=b.decode('utf-8','ignore')
t=re.sub(r'(?s)<script.*?</script>|<style.*?</style>','',t)
t=re.sub(r'(?i)<br\s*/?>|</p>|</div>','\n',t)
t=html.unescape(re.sub(r'<[^>]+>','',t))
t=re.sub(r'[ \t]+',' ',t)
t=re.sub(r'\n\s*\n+','\n',t)
print(t)
PY
