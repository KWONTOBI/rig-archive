import sys,re,html
h=open(sys.argv[1],encoding='utf8',errors='ignore').read()
h=re.sub(r'<(script|style|nav|header|footer)[^>]*>.*?</\1>','',h,flags=re.S|re.I)
h=re.sub(r'<br\s*/?>|</(p|li|h[1-6]|tr|div)>','\n',h)
t=html.unescape(re.sub(r'<[^>]+>','',h))
t=re.sub(r'[ \t]+',' ',t); t=re.sub(r'\n\s*\n+','\n',t)
print(t)
