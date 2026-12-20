import re,sys
P='/home/user/rig-archive/index.html'
B='/tmp/claude-0/s/355711483429/scratchpad/book/'
s=open(P,encoding='utf-8').read()
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    if n!=cnt: sys.exit(f'count {n}!={cnt} for: {old[:90]!r}')
    s=s.replace(old,new)

# head
rep('<meta name="viewport" content="width=device-width, initial-scale=1">','<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">')
rep('<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap">\n','<link rel="stylesheet" href="fonts/fonts.css">\n')
rep('html{scroll-padding-top:72px}\n','')

# media queries for content -> width classes (header .modes rule stays a real media query)
def mq(m):
    n=int(m.group(1)); body=m.group(2)
    if '.modes' in body or '.axis .old' in body and False: return m.group(0)
    out=[]
    for rule in re.findall(r'([^{}]+)\{([^{}]*)\}',body):
        sels=','.join(f'.w{n} {x.strip()}' for x in rule[0].split(','))
        out.append(f'{sels}{{{rule[1]}}}')
    return ''.join(out)
css_start=s.index('<style>'); css_end=s.index('</style>')
css=s[css_start:css_end]
css2=re.sub(r'@media ?\(max-width:(\d+)px\)\{((?:[^{}]*\{[^{}]*\})+)\}',mq,css)
s=s[:css_start]+css2+s[css_end:]
rep('</style>',open(B+'book.css',encoding='utf-8').read()+'</style>')

# body structure
I={
 'artist':'<path d="M14 10l6-6"/><path d="M18 2.5l3.5 3.5"/><path d="M11.5 8.5c-1.5-1.5-4-1.3-5 .2-.4.6-.5 1.4-1.2 1.8-1.9 1-2.8 2.6-2 4.6.6 1.6 2.6 3.4 4.4 4 2 .7 3.6-.3 4.4-2.1.4-.8 1.2-.8 1.8-1.2 1.5-1 1.7-3.5.2-5z"/><circle cx="9.6" cy="14.2" r="1.3"/>',
 'co':'<path d="M3 21V10.5l5.5 3.5v-3.5l5.5 3.5V7l7-3.5V21z"/><path d="M7 17.5h2M12 17.5h2M17 17.5h1"/>',
 'year':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
 'play':'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .9-1 1.6"/><path d="M12 16.8v.2"/>',
 'mod':'<path d="M15.2 3.6a5 5 0 0 0-5 6.6L3.8 16.6a1.9 1.9 0 0 0 2.7 2.7l6.4-6.4a5 5 0 0 0 6.6-5l-3 1.2-2.2-2.2z"/>',
 'saved':'<path d="M6.5 3.5h11v17l-5.5-3.8-5.5 3.8z"/>',
}
sv=lambda k:f'<svg viewBox="0 0 24 24" aria-hidden="true">{I[k]}</svg>'
old_body=s[s.index('<body>'):s.index('<div id="ov"')]
new_body=f'''<body>
<header class="top" id="top">
 <div class="wrap">
  <div class="bar1"><h1 class="logo" id="logo">rig 아카이브<small>뮤지션의 장비를 시기별로, 시그널 순서대로</small></h1>
  <form id="f" role="search">
   <input id="q" name="q" type="search" placeholder="뮤지션·제조사·엔지니어 (예: 존 메이어, 김도균, 펜더)" autocomplete="off" aria-label="뮤지션, 제조사, 엔지니어 이름">
   <button class="go" type="submit">찾기</button>
   <div id="sug" role="listbox" aria-label="추천 뮤지션"></div>
  </form>
  <button type="button" class="ib" id="srch" aria-label="검색" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg></button>
  <button type="button" class="ib" id="bmk" aria-label="이 페이지에 책갈피 꽂기" aria-pressed="false" title="책갈피">{sv('saved')}</button>
  <button type="button" class="ib" data-go="about" aria-label="앱 정보" title="앱 정보"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.6v.2"/></svg></button>
  </div>
  <nav class="modes" id="modes" aria-label="보기 전환"><button type="button" data-mode="artist" aria-pressed="true">{sv('artist')}뮤지션</button><button type="button" data-mode="co" aria-pressed="false">{sv('co')}제조사<span class="wd"> 계보</span> <small id="coN"></small></button><button type="button" data-mode="year" aria-pressed="false">{sv('year')}<span class="wd">연도 </span>타임머신</button><button type="button" data-mode="play" aria-pressed="false">{sv('play')}퀴즈·비교</button><button type="button" data-mode="mod" aria-pressed="false">{sv('mod')}개조<span class="wd"> 악기</span> <small id="modN"></small></button><button type="button" data-mode="saved" aria-pressed="false">{sv('saved')}책갈피</button></nav>
  <div class="chips" id="chips"></div>
 </div>
</header>

<div id="book">
<main id="flow" class="flow">
 <div class="wrap" id="view"></div>
 <section class="wrap browse" id="all"><h3 id="alh">모든 뮤지션</h3>
  <div class="fl" id="fp"></div><div class="fl" id="fc"><input id="af" type="search" placeholder="목록 안에서 찾기" aria-label="목록 안에서 찾기" autocomplete="off"></div>
  <div class="al" id="al" data-pga="al"></div><div id="alp"></div></section>
 <div class="wrap foot" id="foot"></div>
</main>
<div id="bkfx" aria-hidden="true"></div>
</div>
<div id="pbar"><button type="button" id="pprev" aria-label="앞 쪽">‹</button><div id="ptrk" aria-hidden="true"><i id="pfill"></i></div><span id="pnum" aria-live="polite">1 / 1</span><button type="button" id="pnext" aria-label="다음 쪽">›</button></div>
<div id="tabbar"></div>

'''
s=s.replace(old_body,new_body)
# engine script before main script
eng=open(B+'engine.js',encoding='utf-8').read()
rep('<script>\n{\nconst $=s=>document.querySelector(s);','<script>\n'+eng+'</script>\n<script>\n{\nconst $=s=>document.querySelector(s);')
open(P,'w',encoding='utf-8').write(s)
print('ok',len(s))
