import sys,re
kw=re.compile(r'改造|交換|塗装|ペイント|リフィニッシュ|削っ|削り|取り外|付け替|載せ替|リフレット|ザグリ|組み上げ|組み込|手を加え|剥が|はがし|自作|マスター・?ボリューム|モディファイ|カスタマイズ|リペア|塗り|自ら塗|描い|取り付け|増設|改良')
for f in sys.argv[1:]:
    t=open(f,encoding='utf-8',errors='ignore').read()
    sents=re.split(r'(?<=。)|\n',t)
    hits=[s.strip() for s in sents if kw.search(s)]
    print('=== '+f, len(hits))
    for s in hits[:25]: print('  -',s[:350])
