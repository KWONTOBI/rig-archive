import sys,re
kw=re.compile(r'改造|改良|載せ替|載せかえ|交換し|交換さ|リフィニッシュ|塗装を剥|剥が|塗り替|再塗装|リペイント|削っ|削り|ザグリ|フレットレスに|スキャロップ|モディファイ|組み込|移植|換装|自作|付け替|取り付け|後付け|追加し|改め')
for f in sys.argv[1:]:
    t=open(f,encoding='utf8',errors='ignore').read()
    hits=[]
    for m in kw.finditer(t):
        hits.append(t[max(0,m.start()-150):m.end()+100].replace('\n','⏎'))
    if hits:
        print('=====',f,len(hits))
        for h in hits[:20]: print(' -',h)
