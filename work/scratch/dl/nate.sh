curl -s "$1" | iconv -f euc-kr -t utf-8 -c | python3 -I -c "
import re,sys;t=sys.stdin.read()
print(re.findall(r'<title>(.*?)</title>',t,re.S)[:1])
t=re.sub(r'<script.*?</script>','',t,flags=re.S);t=re.sub(r'<style.*?</style>','',t,flags=re.S);s=re.sub(r'<br\s*/?>','\n',t);s=re.sub(r'<[^>]+>',' ',s);s=re.sub(r'[ \t]+',' ',s);s=re.sub(r'\s*\n\s*','\n',s)
i=s.find('[스포츠한국');j=s.find('화제의 뉴스');print(s[i:j] if i>=0 else s[:3000])"
