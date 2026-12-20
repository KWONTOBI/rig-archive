import sys,re,subprocess
f=sys.argv[1]; pat=re.compile(sys.argv[2],re.I)
out=subprocess.run([sys.executable,'-I','/tmp/claude-0/s/355711483429/scratchpad/mod/techs/bin/txt.py',f],capture_output=True,text=True).stdout
for para in out.split('\n'):
    if pat.search(para): print('*',para.strip()[:1500])
