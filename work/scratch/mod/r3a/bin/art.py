import sys,re,html
h=open(sys.argv[1],encoding=sys.argv[2] if len(sys.argv)>2 else 'utf8',errors='ignore').read()
h=re.sub(r'<(script|style|nav|header|footer)[^>]*>.*?</\1>','',h,flags=re.S)
t=html.unescape(re.sub(r'<[^>]+>','\n',re.sub(r'<br\s*/?>','\n',h)))
t=re.sub(r'[ \t]+',' ',t); t=re.sub(r'\n\s*\n+','\n',t)
print(t)
