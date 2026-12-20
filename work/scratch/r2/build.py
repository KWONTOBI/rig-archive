import json
W="https://en.wikipedia.org/wiki/"
EB="https://equipboard.com/pros/"
def src(wiki,wt,eb,et,extra=()):
    s=[{"title":wt+" – Wikipedia","url":W+wiki},{"title":et+" Gear – Equipboard","url":EB+eb}]
    s+= [{"title":t,"url":u} for t,u in extra]
    return s
def era(title,kind,f,t,where,note,chain,other=()):
    return {"title":title,"kind":kind,"from":f,"to":t,"where":where,"note":note,"chain":chain,"other":list(other)}
A=[]
def art(id,name,ko,alias,role,blurb,eras,sources):
    A.append({"id":id,"name":name,"ko":ko,"alias":alias,"role":role,"part":"guitar","country":"intl","blurb":blurb,"eras":eras,"sources":sources})

art("gary-moore","Gary Moore","게리 무어",["gary moore","무어","thin lizzy","씬 리지","skid row","스키드 로우","colosseum ii","콜로세움 ii","g-force","bbm"],
"기타 · 스키드 로우, 씬 리지, 콜로세움 II, 솔로",
"북아일랜드 출신으로 씬 리지와 솔로 활동을 거치며 하드록과 블루스를 오간 기타리스트다.",
[era("Back on the Streets","studio",1978,1978,"","피터 그린에게서 넘겨받은 1959년형 레스폴 ‘그리니’가 그의 대표 기타로, 「Parisienne Walkways」가 이 앨범에 실렸다. 이 앨범의 앰프는 따로 기록되지 않았다.",["green-greeny"]),
 era("Thin Lizzy live","live",1978,1978,"호주 시드니 오페라 하우스, 1978년","씬 리지 공연에서 깁슨 멜로디 메이커를 쳤다. 픽업을 디마지오 슈퍼 디스토션으로 바꿨다는 말이 있으나 확인되지 않았다.",["gibson-melody-maker"]),
 era("Corridors of Power","studio",1982,1984,"","토미 스틸이 갖고 있던 1961년형 피에스타 레드 스트랫을 이 앨범과 「Victims of the Future」(1984)에 썼다. 보스 DS-1은 1980년대에 쓴 페달로 기록돼 있으나 이 앨범 개별 증언은 아니다.",["moore-fiesta-red-strat"],["ds1"]),
 era("Still Got the Blues","studio",1990,1990,"","1989년에 산 1959년형 레스폴 ‘스트라이프’와 솔다노 SLO-100을 썼다. 마샬 거버너는 타이틀곡에서 가장 두드러지게 쓰였고, 앨범 뒷면 사진에도 보인다.",["moore-stripe-lp","marshall-guvnor","soldano-slo-100"])],
src("Gary_Moore","Gary Moore","gary-moore","Gary Moore"))

art("michael-schenker","Michael Schenker","마이클 쉥커",["michael schenker","쉥커","ufo","유에프오","scorpions","스콜피온스","msg","michael schenker group","마이클 쉥커 그룹","temple of rock"],
"기타 · 스콜피온스, UFO, 마이클 쉥커 그룹",
"독일 출신으로 UFO와 마이클 쉥커 그룹에서 플라잉 V와 반쯤 밟은 와우 톤으로 알려진 기타리스트다.",
[era("Lights Out","studio",1977,1977,"","UFO 시절 주력은 깁슨 플라잉 V였고, 이 앨범 상당 부분에서 피그노스 앰프를 실험적으로 썼다는 기록이 있다.",["gibson-flying-v","pignose-7-100"]),
 era("Strangers in the Night","live",1978,1979,"1978년 UFO 미국 투어 녹음, 1979년 발매","플라잉 V를 반쯤 밟아 고정한 와우 페달을 거쳐 마샬 앰프로 연주했고, 「Rock Bottom」에서 그 톤이 두드러진다. 와우 기종은 특정되지 않았고, 50W 마샬(1987)은 UFO 시절과 연결된 기록이다.",["gibson-flying-v","generic-wah-pedal","marshall-1987"]),
 era("Temple of Rock Tour","live",2015,2015,"","2004년부터 딘의 시그니처 V로 바꿨고, 2015년 템플 오브 록 투어에서는 75대 한정 딘 USA 10주년 기념 V를 쳤다.",["dean-schenker-v"])],
src("Michael_Schenker","Michael Schenker","michael-schenker","Michael Schenker"))

art("uli-jon-roth","Uli Jon Roth","울리 존 로트",["uli jon roth","uli roth","울리 로스","울리 존 로스","scorpions","스콜피온스","electric sun","일렉트릭 선","sky guitar","스카이 기타"],
"기타 · 스콜피온스, 일렉트릭 선, 솔로",
"1970년대 스콜피온스의 리드 기타를 맡은 뒤 일렉트릭 선과 솔로로 활동하며 프렛을 늘린 ‘스카이 기타’를 만든 독일 기타리스트다.",
[era("In Trance","studio",1975,1977,"","CBS 시기 펜더 스트랫이 스콜피온스 시절 주력이었다. 로트는 100W 마샬 슈퍼 리드 트레몰로를 스콜피온스와 일렉트릭 선 앨범에 썼다고 말했다.",["fender-stratocaster","marshall-1959t"]),
 era("Tokyo Tapes","live",1978,1978,"일본 도쿄, 나카노 선플라자, 1978년 4월","같은 스트랫(앨범 커버에도 등장)을 썼다. 퍼즈 페이스, 롤랜드 제트 페이저, 일렉트릭 미스트리스, RE-301은 ‘스콜피온스 시절’ 이펙터로 전해지며 이 공연 개별 기록은 아니다.",["fender-stratocaster","fuzzface","roland-ap-7","ehx-electric-mistress","roland-re-301","marshall-1959t"]),
 era("Beyond the Astral Skies","studio",1985,1985,"","루시어 안드레아스 데메트리우에게 주문한 첫 스카이 기타(30프렛)로 녹음했다.",["roth-sky-guitar"]),
 era("Under a Dark Sky","studio",2008,2008,"","연주곡 「Benediction」에서 바이브스웨어 기타 레조네이터(서스테이너)로 무한 서스테인을 냈다.",["roth-sky-guitar","vibesware-guitar-resonator"])],
src("Uli_Jon_Roth","Uli Jon Roth","uli-jon-roth","Uli Jon Roth"))

art("george-lynch","George Lynch","조지 린치",["george lynch","린치","dokken","도켄","lynch mob","린치 몹","mr. scary","미스터 스케어리","kxm"],
"기타 · 도켄, 린치 몹",
"도켄과 린치 몹에서 활동한 미국 하드록·헤비메탈 기타리스트로, 타이거 줄무늬 기타로 알려졌다.",
[era("Tooth and Nail","studio",1984,1984,"","1986년 이전에는 샤벨·크레이머의 타이거 줄무늬 기타를, 도켄 초기에는 마샬 ‘플렉시’ 헤드를 썼다. 에코플렉스 EP-2는 「Breaking the Chains」 이후 거의 모든 녹음에 쓰였다. 이 앨범 개별 증언은 아니다.",["lynch-tiger","maestro-echoplex-ep2","marshall"]),
 era("Wicked Sensation","studio",1990,1990,"","린치 몹 데뷔작 녹음에 솔다노 SLO-100을 썼다.",["soldano-slo-100"]),
 era("REvolution","studio",2003,2003,"","솔로는 존 수어가 개조한 JCM800 2203으로, 두 리듬 트랙은 보그너 위버샬과 디젤 VH4로 따로 녹음했다.",["marshall-jcm800-2203"],["bogner-uberschall","diezel-vh4"])],
src("George_Lynch_(musician)","George Lynch","george-lynch","George Lynch"))

art("vivian-campbell","Vivian Campbell","비비안 캠벨",["vivian campbell","viv campbell","캠벨","dio","디오","def leppard","데프 레파드","whitesnake","화이트스네이크","last in line","라스트 인 라인","sweet savage"],
"기타 · 디오, 화이트스네이크, 데프 레파드, 라스트 인 라인",
"북아일랜드 출신으로 디오의 초기 앨범을 녹음하고 1992년부터 데프 레파드에서 활동하는 기타리스트다.",
[era("Holy Diver","studio",1983,1983,"","15살 때 산 와인 레드 레스폴 디럭스(미니 험버커를 디마지오 X2N으로 교체)를 JCM800에 꽂아 녹음했다. X2N으로 바꾼 것도 JCM800을 쓰고 있었기 때문이라고 말했다.",["campbell-holy-diver-lp","marshall-jcm800"]),
 era("The Last in Line Tour","live",1984,1984,"미국 필라델피아 스펙트럼 등, 1984년","디오 시절과 화이트스네이크 투어에서 랜달 RG100ES 헤드를 썼다. 1984년 스펙트럼 공연에서는 샤벨 기타를 든 모습이 확인된다.",["randall-rg100es"]),
 era("Adrenalize Tour","live",1992,1993,"영국 런던 웸블리 스타디움(프레디 머큐리 추모 공연, 1992년 4월) 등","데프 레파드 합류 직후 파란 톰 앤더슨 기타를 많이 썼고, 프레디 머큐리 추모 공연 데뷔 무대도 이 기타로 했다.",["tom-anderson-electric"]),
 era("Diamond Star Halos","studio",2022,2022,"원격 녹음","필 콜렌의 권유로 Guitar Rig를 써서 집에서 녹음했고, 솔로 대부분에 ENGL 플러그인을 썼다. 1966년형 텔레캐스터가 앨범 곳곳에 쓰였다.",["fender-telecaster","ni-guitar-rig"])],
src("Vivian_Campbell","Vivian Campbell","vivian-campbell","Vivian Campbell",[("Vivian Campbell used the Holy Diver Les Paul to record the new Def Leppard album – Guitar World","https://guitarworld.com/news/vivian-campbell-holy-diver-les-paul-new-def-leppard-album"),("Interview: Viv Campbell talks guitars – MusicRadar","https://www.musicradar.com/guitarist/interview-viv-campbell-talks-guitars-244269")]))

art("steve-stevens","Steve Stevens","스티브 스티븐스",["steve stevens","스티븐스","billy idol","빌리 아이돌","atomic playboys","bozzio levin stevens"],
"기타 · 빌리 아이돌, 솔로",
"빌리 아이돌의 1980년대 히트곡을 함께 만든 미국 기타리스트로, 「Top Gun Anthem」 연주로도 알려졌다.",
[era("Rebel Yell","studio",1983,1983,"","빌리 아이돌에 합류하며 꾸린 페달보드(보스 CS-2, 프로코 RAT, 보스 CE-2)를 「Rebel Yell」 앨범과 1987년까지의 투어에 썼다. 페달 순서는 일반적인 배치를 따른 것이다.",["boss-cs-2","proco-rat","boss-ce-2"]),
 era("Rebel Yell Tour","live",1984,1984,"","투어에서 롤랜드 GR-707 기타 신시사이저 컨트롤러를 썼다. 같은 페달보드를 함께 썼다.",["roland-gr-707","boss-cs-2","proco-rat","boss-ce-2"])],
src("Steve_Stevens","Steve Stevens","steve-stevens","Steve Stevens"))

art("richie-sambora","Richie Sambora","리치 샘보라",["richie sambora","샘보라","bon jovi","본 조비","rso"],
"기타 · 본 조비, 솔로",
"1983년부터 2013년까지 본 조비의 리드 기타리스트로 활동한 미국 기타리스트다.",
[era("Slippery When Wet Tour","live",1986,1987,"","자신을 위해 만든 오베이션 6현·12현 더블넥(일반과 달리 6현이 위)으로 「Wanted Dead or Alive」를 연주했다. 「Keep the Faith」 투어에서도 썼다.",["ovation-sambora-double-neck"]),
 era("New Jersey Syndicate Tour","live",1988,1990,"","두 대만 만든 오베이션 트리플넥을 이 투어에서 썼다.",["ovation-sambora-triple-neck"]),
 era("Crush","studio",2000,2000,"","「It's My Life」의 헤비한 톤은 마샬 JCM2000 듀얼 슈퍼 리드와 메사 듀얼 렉티파이어를 함께 쓰고 토크박스를 더한 것이라는 증언이 있다.",[["marshall-jcm2000-dsl100","mesa-dual-rectifier"]]),
 era("Have a Nice Day Tour","live",2005,2006,"","디젤 허버트 헤드 두 대를 스테레오로 썼다.",["diezel-herbert"])],
src("Richie_Sambora","Richie Sambora","richie-sambora","Richie Sambora"))

art("reb-beach","Reb Beach","렙 비치",["reb beach","렙 비치","winger","윙어","whitesnake","화이트스네이크","dokken","도켄","night ranger","black swan"],
"기타 · 윙어, 화이트스네이크",
"윙어의 창립 멤버이자 2002년부터 화이트스네이크에서 활동한 미국 기타리스트다.",
[era("Winger","studio",1988,1988,"","윙어 데뷔작에 키티 호크 콰트로 진공관 프리앰프를 썼다(광고로 전해짐). 크레이머 페이서 디럭스는 「Seventeen」 뮤직비디오에서 확인되며, 녹음 기타인지는 불확실하다.",["kramer-pacer","kitty-hawk-quattro"]),
 era("Whitesnake 2004 Tour","live",2004,2004,"","수어가 손본 마샬 헤드와 마샬 캐비닛, 와우·디지테크 와미 II·메탈존·단에코를 페달보드에 두었다.",["crybaby","digitech-whammy-ii","boss-mt-2","danelectro-dan-echo","marshall-head-suhr-mod","m412"]),
 era("Whitesnake 2005 World Tour","live",2005,2005,"","주로 수어 커스텀 기타를 썼고, 앰프를 CAE OD-100으로 바꾸면서 메탈존 대신 풀톤 팻부스트 3을 넣었다.",["suhr-reb-beach","fulltone-fatboost-3","cae-od100"])],
src("Reb_Beach","Reb Beach","reb-beach","Reb Beach"))

art("jake-e-lee","Jake E. Lee","제이크 E. 리",["jake e. lee","jake e lee","제이크 이 리","ozzy osbourne","오지 오스본","badlands","배드랜즈","red dragon cartel","레드 드래곤 카르텔"],
"기타 · 오지 오스본, 배드랜즈, 레드 드래곤 카르텔",
"1980년대 중반 오지 오스본 밴드의 기타리스트로 「Bark at the Moon」과 「The Ultimate Sin」을 녹음했다.",
[era("Bark at the Moon","studio",1983,1983,"","타이틀곡 솔로에 아이바네즈 SF10 스웰 플랜저를 썼다. 보스 SD-1은 이 앨범부터 「The Ultimate Sin」 투어(1986)까지 썼다.",["boss-sd-1","ibanez-sf10"]),
 era("US Festival","live",1983,1983,"미국 캘리포니아 샌버너디노, 1983년 5월","오지 오스본 무대에서 마샬 JCM800 2203을 썼다.",["boss-sd-1","marshall-jcm800-2203"]),
 era("A Fine Pink Mist","studio",1996,1996,"","곡마다 페달을 바꿨다. TS9는 「The Rapture」, CH-1은 「Exithouse」·「I Magnify」, DD-3는 「Exithouse」에 쓰였다.",["ibanez-ts9","boss-ch1","boss-dd-3"])],
src("Jake_E._Lee","Jake E. Lee","jake-e-lee","Jake E. Lee"))

art("vinnie-moore","Vinnie Moore","비니 무어",["vinnie moore","비니 무어","ufo","유에프오","shrapnel","슈랩넬"],
"기타 · 솔로, UFO",
"슈랩넬 레코드에서 솔로 앨범을 내고 2003년부터 UFO의 기타리스트로 활동한 미국 기타리스트다.",
[era("Meltdown","studio",1991,1991,"","이 시기 펜더 산하 하트필드의 탤런 모델을 쓰며 펜더 광고에 나왔다.",["fender-heartfield-talon"]),
 era("UFO Brazil Tour","live",2010,2010,"브라질, 2010년","UFO 공연과 녹음에 딘 USA 빈맨 2000을 썼고, 브라질 투어 보드에 보스 DD-3가 있었다. 아날로그맨 미니 코러스는 2012년 UFO 투어에 가져갔다.",["dean-vinman-2000","boss-dd-3"],["analogman-mini-chorus"])],
src("Vinnie_Moore","Vinnie Moore","vinnie-moore","Vinnie Moore"))

art("andy-timmons","Andy Timmons","앤디 팀먼스",["andy timmons","팀먼스","danger danger","데인저 데인저","andy timmons band"],
"기타 · 데인저 데인저, 솔로",
"데인저 데인저를 거쳐 솔로와 세션으로 활동하는 미국 기타리스트로, 아이바네즈 시그니처 모델을 써 왔다.",
[era("Danger Danger","studio",1989,1991,"","데인저 데인저 시절 크레이머를 쓰다가 피비 록마스터 프리앰프와 울트라버브를 플라이트케이스에 담아 썼다. 앨범 녹음에 쓰였는지는 확인되지 않았다.",["peavey-rockmaster","peavey-ultraverb"]),
 era("Resolution","studio",2006,2006,"","1994년부터 주력인 아이바네즈 AT100 프로토타입과, 리드 톤을 만든 B.K. 버틀러 튜브 드라이버를 썼다.",["ibanez-at100","bk-butler-tube-driver"]),
 era("Electric Truth","studio",2022,2022,"","1994년부터 쓴 AT100 프로토타입으로 「Shuggy」 「Apocryphal」 등의 솔로를 녹음했다.",["ibanez-at100"])],
src("Andy_Timmons","Andy Timmons","andy-timmons","Andy Timmons"))

art("tony-macalpine","Tony MacAlpine","토니 맥알파인",["tony macalpine","맥알파인","planet x","플래닛 엑스","cab","psms","shrapnel","슈랩넬"],
"기타·키보드 · 솔로, 플래닛 X, CAB",
"클래식 피아노를 배운 뒤 슈랩넬에서 데뷔해 기타와 키보드를 함께 연주해 온 미국 기타리스트다.",
[era("Edge of Insanity","studio",1986,1986,"","앨범 크레디트에 크레이머 기타, 디마지오 픽업, 피비 앰프가 적혀 있다. 기종은 명시되지 않았다.",["kramer-guitar","peavey-amplifier"]),
 era("Maximum Security","studio",1987,1987,"","크레디트는 B.C. 리치 기타, 피비 앰프, 아이바네즈 이펙터다. 이 시기 B.C. 리치 ST-3을 연주한 모습이 남아 있다.",["bc-rich-st-3","peavey-amplifier"]),
 era("Madness","studio",1993,1993,"","워시번 머큐리 시리즈 기타와 휴즈 앤 케트너 앰프로 녹음했다(크레디트).",["washburn-mercury","hughes-kettner-amp"]),
 era("Tony MacAlpine","studio",2011,2011,"","2010년 아이바네즈로 옮겨 RG 프레스티지 8현 커스텀을 쓰기 시작했다. 녹음에는 휴즈 앤 케트너 트라이앰프를, 투어에는 코어블레이드를 쓴다.",["ibanez-rg-prestige-8","hk-triamp"],["hk-coreblade"])],
src("Tony_MacAlpine","Tony MacAlpine","tony-macalpine","Tony MacAlpine"))

art("greg-howe","Greg Howe","그렉 하우",["greg howe","그렉 하우","howe ii","maragold","shrapnel","슈랩넬"],
"기타 · 솔로, 하우 II",
"1988년 슈랩넬에서 데뷔해 록과 퓨전을 섞은 연주로 알려진 미국 기타리스트다.",
[era("Greg Howe","studio",1988,1988,"","2007년 인터뷰에서 ‘대부분의 앨범을 듀얼 쇼맨으로 녹음했고 90%는 튜브 스크리머를 앞에 둔다’고 말했다. 이 데뷔작에 대한 개별 증언은 아니다.",["ibanez-tube-screamer","fender-dual-showman"])],
src("Greg_Howe","Greg Howe","greg-howe","Greg Howe",[("The Tone Odyssey: Greg Howe's Six-String Journey – Premier Guitar","https://www.premierguitar.com/the-tone-odyssey-greg-howes-six-string-journey?page=2")]))

art("richie-kotzen","Richie Kotzen","리치 코첸",["richie kotzen","코첸","poison","포이즌","mr. big","미스터 빅","the winery dogs","와이너리 독스","smith/kotzen"],
"기타·보컬 · 포이즌, 미스터 빅, 더 와이너리 독스, 솔로",
"슈랩넬 솔로 데뷔 뒤 포이즌·미스터 빅·더 와이너리 독스를 거친 미국 기타리스트이자 보컬이다.",
[era("The Winery Dogs","live",2013,2013,"","경력 대부분 펜더 시그니처 텔레캐스터를 썼고, 2013년 와이너리 독스 활동에서는 펜더 바이브로킹 앰프를 썼다.",["fender-kotzen-telecaster","fender-vibro-king"]),
 era("The Winery Dogs 2014 Tour","live",2014,2014,"","Tech 21 RK5 플라이 리그의 최종 프로토타입을 투어 대부분에 썼다.",["fender-kotzen-telecaster","tech21-rk5-fly-rig"])],
src("Richie_Kotzen","Richie Kotzen","richie-kotzen","Richie Kotzen"))

art("phil-collen","Phil Collen","필 콜렌",["phil collen","콜렌","def leppard","데프 레파드","girl","걸","man raze","delta deep"],
"기타 · 걸, 데프 레파드",
"걸을 거쳐 1982년 「Pyromania」 녹음 중 데프 레파드에 합류한 영국 기타리스트다.",
[era("Pyromania","studio",1983,1983,"","1981년 걸의 일본 투어 뒤 아이바네즈 디스트로이어 커스텀이 주력이 됐고 「Photograph」 등의 솔로를 쳤다. 녹음 앰프는 100W JCM800 2203이며, 레스폴 커스텀도 솔로에 썼다.",["ibanez-destroyer-collen","marshall-jcm800-2203"],["gibson-les-paul-custom"]),
 era("Hysteria","studio",1987,1987,"","21번째 생일 선물로 받은 일본제 스트랫이 주력이었고, 록맨 X100도 썼다.",["fender-stratocaster","rockman-x100"]),
 era("Hysteria Tour","live",1987,1988,"","1986년에 얻은 잭슨 ‘크래클 잭’이 이 투어의 주력이었고 「Pour Some Sugar on Me」 인트로에서 들린다.",["collen-crackle-jack"]),
 era("Slang World Tour","live",1996,1996,"","잭슨 PC1 ‘커밋’이 주력이었고 「Promises」에서 들린다.",["collen-pc1-kermit"])],
src("Phil_Collen","Phil Collen","phil-collen","Phil Collen"))

art("mick-mars","Mick Mars","믹 마스",["mick mars","믹 마스","mötley crüe","motley crue","머틀리 크루","모틀리 크루"],
"기타 · 머틀리 크루",
"1981년 결성부터 2022년 투어 은퇴까지 머틀리 크루의 기타리스트였다.",
[era("Too Fast for Love","studio",1981,1981,"","초기 앨범을 1972년형 검은 레스폴 커스텀으로 녹음했다.",["gibson-les-paul-custom"]),
 era("Shout at the Devil Tour","live",1983,1984,"","이 투어에서 깁슨 플라잉 V를 썼다.",["gibson-flying-v"]),
 era("Girls, Girls, Girls Tour","live",1987,1988,"","이 시기 페인트칠한 크레이머 텔레 커스텀과 미러 도금 버전을 썼다.",["kramer-mars-tele"]),
 era("Dr. Feelgood","studio",1989,1989,"캐나다 밴쿠버, 리틀 마운틴 사운드","이 앨범에 가넷 앰프를 썼다는 인터뷰 기록이 있으나 기종과 쓰임새는 분명하지 않다.",["garnet-amp"])],
src("Mick_Mars","Mick Mars","mick-mars","Mick Mars"))

art("ace-frehley","Ace Frehley","에이스 프렐리",["ace frehley","에이스","spaceman","스페이스맨","kiss","키스","frehley's comet","프렐리스 코멧"],
"기타 · 키스, 프렐리스 코멧, 솔로",
"키스의 초대 리드 기타리스트로, 연기를 뿜는 레스폴 등 무대 장치로 알려졌다.",
[era("Hotter Than Hell","studio",1974,1974,"","「Strange Ways」 솔로에 일렉트로-하모닉스 빅 머프를 썼고, 초기 키스 음반의 오버드라이브에도 썼다고 말했다.",["bigmuff"]),
 era("Alive!","live",1975,1975,"","1973년형 타바코 버스트 레스폴 디럭스가 이 시기 주력이었고, 앰프는 마샬 슈퍼 리드였다.",["gibson-les-paul-deluxe","marshall"]),
 era("Ace Frehley","studio",1978,1978,"","솔로 앨범 스튜디오 녹음에 1959년형 레스폴 스탠더드를 썼다는 기록이 있다.",["gibson-les-paul-standard"]),
 era("Dynasty Tour","live",1979,1979,"","스티브 카가 만든 라이트업 레스폴을 무대에서 썼다.",["frehley-light-up-lp"])],
src("Ace_Frehley","Ace Frehley","ace-frehley","Ace Frehley"))

art("brian-setzer","Brian Setzer","브라이언 셋처",["brian setzer","셋처","stray cats","스트레이 캐츠","brian setzer orchestra","브라이언 셋처 오케스트라"],
"기타·보컬 · 스트레이 캐츠, 브라이언 셋처 오케스트라",
"스트레이 캐츠로 로커빌리를 되살리고 브라이언 셋처 오케스트라로 스윙을 이끈 미국 기타리스트이자 보컬이다.",
[era("Top of the Pops","live",1980,1980,"영국 BBC 「Top of the Pops」, 1980년 12월 12일","스트레이 캐츠 출연분에서 1970년대 중반 아이바네즈 2616 아티스트를 쳤다.",["ibanez-2616"]),
 era("Stray Cats","studio",1981,1981,"","스트레이 캐츠 시절 원래 기타는 1959년형 그레치 6120이다(프리미어 기타 릭 런다운).",["gretsch-6120"]),
 era("Woodstock '99","live",1999,1999,"미국 뉴욕주 롬, 1999년 7월","그레치 실버 제트를 쳤다.",["gretsch-silver-jet"]),
 era("13","studio",2006,2006,"","리켄배커 330/12를 「Mini Bar Blues」와 투어에서 썼다.",["rickenbacker-330-12"])],
src("Brian_Setzer","Brian Setzer","brian-setzer","Brian Setzer"))

art("steve-morse","Steve Morse","스티브 모스",["steve morse","모스","dixie dregs","딕시 드렉스","deep purple","딥 퍼플","kansas","캔자스","flying colors","플라잉 컬러스"],
"기타 · 딕시 드렉스, 캔자스, 딥 퍼플, 솔로",
"딕시 드렉스를 이끌고 1994년부터 2022년까지 딥 퍼플의 기타를 맡은 미국 기타리스트다.",
[era("What If","studio",1978,1978,"","1970~80년대 내내 텔레캐스터 바디에 스트랫 넥을 단 자작 ‘프랑켄텔레’를 썼다. 이 앨범 개별 증언은 아니다.",["morse-frankentele"]),
 era("High Tension Wires","studio",1989,1989,"","이 시기 IVL 피치라이더 피치-투-미디 장치로 개조한 엔소닉 ESQ-M 모듈을 울려 신스 소리를 냈다. 이 앨범 녹음에 직접 쓰였는지는 확인되지 않았다.",["ivl-pitchrider","ensoniq-esq-m"]),
 era("Infinite","studio",2017,2017,"","딥 퍼플 「The Surprising」의 옥타브 업에 TC 일렉트로닉 퀸테센스 하모나이저를 썼다고 전해진다. 기타는 시그니처 뮤직맨이다.",["musicman-steve-morse","tc-quintessence"])],
src("Steve_Morse","Steve Morse","steve-morse","Steve Morse"))

art("dave-navarro","Dave Navarro","데이브 나바로",["dave navarro","나바로","jane's addiction","제인스 어딕션","red hot chili peppers","레드 핫 칠리 페퍼스","rhcp","deconstruction"],
"기타 · 제인스 어딕션, 레드 핫 칠리 페퍼스",
"제인스 어딕션의 기타리스트로, 1993~1998년에는 레드 핫 칠리 페퍼스에서 활동했다.",
[era("Nothing's Shocking","studio",1988,1988,"","제인스 어딕션의 첫 두 앨범에 아이바네즈 RG와 깁슨 레스폴을 썼다.",["ibanez-rg"],["gibson-les-paul"]),
 era("Woodstock '94","live",1994,1994,"미국 뉴욕주 소거티스, 1994년 8월","레드 핫 칠리 페퍼스로 출연해 토터스 픽가드의 선버스트 멕시코산 스트랫을 쳤다. 이 시기 보스 DS-2를 썼고, 어쿠스틱 소리가 필요한 곡에는 파란 파커 플라이를 썼다.",["fender-stratocaster","ds2"],["parker-fly-deluxe"]),
 era("The Great Escape Artist Tour","live",2012,2012,"","2012년 기타 긱 리그 다이어그램에서 시그니처 PRS 두 대와 마샬 JCM900, '65 트윈 리버브를 함께 썼다.",["prs-navarro",["marshall-jcm900","twin"]])],
src("Dave_Navarro","Dave Navarro","dave-navarro","Dave Navarro"))

art("mike-einziger","Mike Einziger","마이크 아인지거",["mike einziger","아인지거","incubus","인큐버스"],
"기타 · 인큐버스",
"인큐버스의 공동 창립 기타리스트로, 아비치의 「Wake Me Up」 공동 작곡에도 참여했다.",
[era("Make Yourself","studio",1999,1999,"","PRS 매카티 아치톱으로 타이틀곡을 녹음했고, 「S.C.I.E.N.C.E.」와 이 앨범에 메사 트레모버브를 썼다.",["prs-mccarty-archtop","mesa-trem-o-verb"]),
 era("Morning View","studio",2001,2001,"","PRS 매카티 아치톱만 썼다. 「The Morning View Sessions」 다큐에 웨이 휴즈 스월른 피클이 보이며, 메사 듀얼 렉티파이어가 이 시기 녹음·투어 주력 헤드였다.",["prs-mccarty-archtop","way-huge-swollen-pickle","mesa-dual-rectifier"]),
 era("A Crow Left of the Murder... Tour","live",2004,2004,"","이 투어부터 펜더 재즈마스터를 쓰기 시작했다.",["fender-jazzmaster"]),
 era("Light Grenades Tour","live",2006,2007,"","P-90 깁슨 SG 주니어(넥 픽업과 셀렉터 추가)를 썼다.",["gibson-sg-junior"])],
src("Mike_Einziger","Mike Einziger","mike-einziger-incubus","Mike Einziger"))

art("phil-x","Phil X","필 X",["phil x","phil xenidis","필 엑스","bon jovi","본 조비","the drills","드릴스","powder","triumph"],
"기타 · 본 조비, 더 드릴스, 세션",
"캐나다 출신 세션 기타리스트로, 2016년부터 본 조비의 정식 멤버로 활동한다.",
[era("Daughtry","studio",2006,2006,"","오버드라이브 없이 오래된 마샬 플렉시에 레스폴 주니어 또는 레스폴을 꽂았다고 말했다(어느 쪽인지 본인도 단정하지 않음).",["gibson-les-paul-junior","marshall"]),
 era("This House Is Not for Sale Tour","live",2017,2017,"미국 내슈빌, 브리지스톤 아레나","프리미어 기타 릭 런다운에서 프리드먼 필 X 시그니처 앰프가 쓰였다. 2025년 인터뷰에서도 100W EL34 프리드먼 X가 본 조비 고정 리그라고 했다.",["friedman-phil-x"])],
src("Phil_X","Phil X","phil-x","Phil X",[("Rig Rundown: Bon Jovi – Premier Guitar","https://www.premierguitar.com/gear/rig-rundown-bon-jovi"),("Phil X on overdrive pedals – MusicRadar","https://www.musicradar.com/news/phil-x-overdrive-pedals-gain-modelling-amps"),("Phil X: Bought & Sold – Guitar World","https://www.guitarworld.com/artists/guitarists/phil-x-bought-and-sold")]))

art("brad-whitford","Brad Whitford","브래드 휘트포드",["brad whitford","휘트포드","aerosmith","에어로스미스","whitford/st. holmes"],
"기타 · 에어로스미스",
"1971년 에어로스미스에 합류한 리듬·리드 기타리스트로, 「Last Child」를 공동 작곡했다.",
[era("Live! Bootleg","live",1978,1978,"","1970년대 후반 에어로스미스 전성기에 칠하지 않은 B.C. 리치 이글을 즐겨 썼다. 이 앨범 공연 개별 기록은 아니다.",["bc-rich-eagle"]),
 era("Global Warming Tour","live",2012,2012,"미국 위스콘신주 밀워키, 2012년 7월","톰 머피 에이징 레스폴 리이슈 등을 썼다. 프램톤 셀렉터로 직접 만든 3 몽키스 앰프와 PRS에게 빌린 앰프를 늘 함께 켜 두었고, B.K. 버틀러 튜브 드라이버·TC 플래시백·풀톤 수파트렘 등을 거쳤다.",["gibson-les-paul-r9","bk-butler-tube-driver","tc-flashback","fulltone-supa-trem",["three-monkeys-amp","prs-amp-whitford"]])],
src("Brad_Whitford","Brad Whitford","brad-whitford","Brad Whitford",[("Rig Rundown: Aerosmith's Joe Perry and Brad Whitford – Premier Guitar","https://www.premierguitar.com/gear/rig-rundown-aerosmiths-joe-perry-and-brad-whitford")]))

art("neal-schon","Neal Schon","닐 숀",["neal schon","닐 숀","journey","저니","santana","산타나","bad english","배드 잉글리시","hardline"],
"기타 · 산타나, 저니, 배드 잉글리시",
"17살에 산타나에 합류하고 저니를 공동 창립해 이끈 미국 기타리스트다.",
[era("Bad English","studio",1989,1989,"","배드 잉글리시 첫 앨범에 랜달 RG100ES를 썼다.",["randall-rg100es"]),
 era("Arrival","studio",2001,2001,"","앨범이 나온 2001년 저니 공연에서 PRS 프라이빗 스톡 커스텀 22를 썼다. 녹음 기타인지는 확인되지 않았다.",["prs-private-stock"])],
src("Neal_Schon","Neal Schon","neal-schon","Neal Schon"))

art("ted-nugent","Ted Nugent","테드 뉴전트",["ted nugent","뉴전트","amboy dukes","앰보이 듀크스","damn yankees","댐 양키스","motor city madman"],
"기타·보컬 · 앰보이 듀크스, 솔로, 댐 양키스",
"앰보이 듀크스와 솔로 활동으로 알려진 미국 디트로이트 출신 하드록 기타리스트로, 깁슨 버드랜드를 써 왔다.",
[era("Ted Nugent","studio",1975,1975,"","「Stranglehold」 인트로 톤을 깁슨 버드랜드와 연결해 말했다.",["gibson-byrdland"]),
 era("Double Live Gonzo!","live",1978,1978,"","1977년 무렵부터 1982년까지 트윈 리버브 대신 슈퍼 트윈 180W 콤보 여섯 대와 듀얼 쇼맨 2x15 캐비닛 여섯 개를 썼다.",["gibson-byrdland",["fender-super-twin","fender-showman-2x15"]]),
 era("Damn Yankees","studio",1990,1990,"","댐 양키스 시절 「High Enough」 등에 던롭 GCB-95 크라이베이비를 썼고, 이 시기 피비 5150을 처음 써 봤다.",["crybaby","peavey-5150"])],
src("Ted_Nugent","Ted Nugent","ted-nugent","Ted Nugent"))

art("rick-nielsen","Rick Nielsen","릭 닐슨",["rick nielsen","닐슨","cheap trick","칩 트릭"],
"기타 · 칩 트릭",
"칩 트릭의 기타리스트이자 주요 작곡가로, 해머의 다양한 커스텀 기타로 알려졌다.",
[era("Heaven Tonight","studio",1978,1978,"","1977년형 해머 일렉트릭 만도첼로(CGDA 튜닝)가 첫 앨범의 「Mandocello」와 이 앨범에 쓰였다.",["hamer-mandocello"]),
 era("Rockford","studio",2006,2006,"","해머가 이 앨범을 위해 2006년 더블넥 ‘록퍼드’를 만들었다.",["hamer-rockford-double-neck"])],
src("Rick_Nielsen","Rick Nielsen","rick-nielsen","Rick Nielsen"))

art("tom-scholz","Tom Scholz","톰 숄츠",["tom scholz","숄츠","boston","보스턴","rockman","록맨"],
"기타·키보드 · 보스턴",
"MIT 출신 엔지니어로, 보스턴 데뷔작 대부분을 자택 지하 스튜디오에서 녹음하고 록맨 장비를 만들었다.",
[era("Boston","studio",1976,1976,"미국 매사추세츠, 숄츠 자택 지하 스튜디오","골드톱 레스폴 두 대를 크라이베이비 와우, EQ, 마에스트로 에코플렉스를 거쳐 마샬 헤드에 걸고, 파워 소크 프로토타입으로 작게 울려 EV RE16으로 근접 녹음했다. 인터뷰에는 ‘EQ’로만 나오며 MXR 6밴드라는 것은 전해지는 말이다.",["gibson-les-paul-goldtop","crybaby","mxr-6-band-eq","echoplex","marshall","scholz-power-soak","ev-re16"],["hammond-b3"]),
 era("Don't Look Back","studio",1978,1978,"","에코플렉스를 개조한 자작 ‘하이퍼스페이스’ 페달이 1·2집에서 들린다.",["gibson-les-paul-goldtop","scholz-hyperspace"]),
 era("Walk On","studio",1994,1994,"","야마하 CP-70을 록맨 서스테이너와 코러스에 걸어 썼다.",["yamaha-cp70","rockman-sustainor","rockman-stereo-chorus"])],
src("Tom_Scholz","Tom Scholz","tom-scholz","Tom Scholz",[("Interview: Tom Scholz Recalls Making 'Boston' and 'Don't Look Back' – Guitar World","https://www.guitarworld.com/features/interview-tom-scholz-recalls-making-boston-and-don-t-look-back")]))

art("alvin-lee","Alvin Lee","앨빈 리",["alvin lee","앨빈 리","ten years after","텐 이어스 애프터","ten years later"],
"기타·보컬 · 텐 이어스 애프터, 솔로",
"텐 이어스 애프터를 이끌며 1969년 우드스톡 무대로 이름을 알린 영국 기타리스트다.",
[era("Woodstock","live",1969,1969,"미국 뉴욕주 베설, 1969년 8월","대표 기타는 빨간 깁슨 ES-335 ‘빅 레드’이며, 우드스톡 시절의 원본은 금고에 보관했다고 말했다.",["alvin-big-red"]),
 era("Rockpalast","live",1978,1978,"독일 에센, 1978년 9월 15일","텐 이어스 레이터로 출연해 스피커 출력이 넷인 커스텀 마샬 JMP 1987 50W 헤드에 1982B 4x12 네 대를 물렸다.",["marshall-1987","marshall-1982b"])],
src("Alvin_Lee","Alvin Lee","alvin-lee","Alvin Lee"))

art("paul-kossoff","Paul Kossoff","폴 코소프",["paul kossoff","코소프","free","프리","back street crawler","백 스트리트 크롤러"],
"기타 · 프리, 백 스트리트 크롤러",
"프리의 기타리스트로 「All Right Now」 등을 연주했으며 1976년 25세로 세상을 떠난 영국 기타리스트다.",
[era("Blind Faith 1969 North American Tour","live",1969,1969,"미국, 1969년 중반","블라인드 페이스와 함께한 투어 중 에릭 클랩튼과 기타를 맞바꿔 1958년형 다크버스트 레스폴 스탠더드를 받았다.",["kossoff-1958-darkburst"]),
 era("Isle of Wight Festival","live",1970,1970,"영국 와이트섬, 1970년 8월","피니시를 벗겨 낸 레스폴로 공연했다. ",["kossoff-stripped-lp"])],
src("Paul_Kossoff","Paul Kossoff","paul-kossoff","Paul Kossoff"))

G={}
def gear(id,name,cat,color,maker,desc): G[id]={"name":name,"cat":cat,"color":color,"maker":maker,"desc":desc}
gear("moore-fiesta-red-strat","Fender Stratocaster 1961 Fiesta Red (Gary Moore)","guitar","#c8102e","펜더 · 1961년","토미 스틸이 갖고 있던 피에스타 레드 스트랫으로, 1980년대 그의 주력 스트랫이었다.")
gear("moore-stripe-lp","Gibson Les Paul Standard 1959 \"Stripe\"","guitar","#b5651d","깁슨 · 1959년","게리 무어가 1989년에 산 1959년형 레스폴로, 2000년대 그의 주력 기타가 됐다.")
gear("marshall-guvnor","Marshall The Guv'nor","pedal","#1a1a1a","마샬 · 1980년대 후반","마샬 앰프 톤을 겨냥한 마샬의 초기 디스토션 페달이다.")
gear("dean-schenker-v","Dean Michael Schenker V","guitar","#1a1a1a","딘 · 2004년~","흑백 분할 피니시를 살린 마이클 쉥커 시그니처 플라잉 V형 기타다.")
gear("roland-ap-7","Roland AP-7 Jet Phaser","pedal","#3a3a3a","롤랜드 · 1970년대","페이저와 퍼즈를 합친 롤랜드의 초기 페달이다.")
gear("ehx-electric-mistress","Electro-Harmonix Electric Mistress","pedal","#c0c0c0","일렉트로-하모닉스 · 1976년~","필터 매트릭스 모드가 있는 아날로그 플랜저다.")
gear("roland-re-301","Roland RE-301 Chorus Echo","other","#1a1a1a","롤랜드 · 1977년~","테이프 에코에 스프링 리버브와 코러스를 더한 롤랜드 장비다.")
gear("roth-sky-guitar","Sky Guitar (Uli Jon Roth)","guitar","#1a1a1a","안드레아스 데메트리우 등 · 1980년대~","바이올린 음역을 내려고 프렛을 30개 이상으로 늘리고 지판을 스캘럽 가공한 울리 존 로트의 커스텀 기타다.")
gear("vibesware-guitar-resonator","Vibesware Guitar Resonator","other","#2b2b2b","바이브스웨어 · 독일","기타 줄을 자기장으로 계속 진동시켜 서스테인을 늘리는 장치다.")
gear("lynch-tiger","\"Tiger\" Strat (George Lynch)","guitar","#d9a400","조지 린치 · 1980년대(샤벨 부품)","샤벨에서 산 부품으로 조립한 타이거 줄무늬 스트랫형 기타로, 뒤에 ESP 시그니처 모델이 됐다.")
gear("maestro-echoplex-ep2","Maestro Echoplex EP-2","other","#3a3a3a","마에스트로 · 1960년대","테이프 루프로 에코를 만드는 진공관식 에코플렉스다.")
gear("campbell-holy-diver-lp","Gibson Les Paul Deluxe (Vivian Campbell)","guitar","#722f37","깁슨 · 1970년대","캠벨이 15살 때 산 와인 레드 레스폴 디럭스로, 미니 험버커를 디마지오로 바꾸고 「Holy Diver」를 녹음했다.")
gear("ni-guitar-rig","Native Instruments Guitar Rig","other","#2a2a2a","네이티브 인스트루먼츠 · 소프트웨어","앰프와 이펙터를 흉내 내는 컴퓨터용 플러그인이다.")
gear("roland-gr-707","Roland GR-707","guitar","#1a1a1a","롤랜드 · 1984년","GR-700 신시사이저를 연주하기 위한 기타형 컨트롤러로, 헤드와 바디를 잇는 막대가 특징이다.")
gear("ovation-sambora-double-neck","Ovation double-neck 6/12 (Richie Sambora)","acoustic","#111111","오베이션 · 1980년대","리치 샘보라를 위해 만든 6현·12현 더블넥 어쿠스틱으로, 6현 넥이 위에 있다.")
gear("ovation-sambora-triple-neck","Ovation triple-neck (Richie Sambora)","acoustic","#111111","오베이션 · 1980년대","리치 샘보라를 위해 두 대만 만든 트리플넥 어쿠스틱이다.")
gear("kitty-hawk-quattro","Kitty Hawk Quattro","rack","#1a1a1a","키티 호크 · 독일, 1980년대","네 채널을 가진 진공관 기타 프리앰프다.")
gear("boss-mt-2","Boss MT-2 Metal Zone","pedal","#2b2b2b","보스 · 1991년~","강한 게인과 3밴드 EQ를 가진 디스토션 페달이다.")
gear("danelectro-dan-echo","Danelectro DE-1 Dan-Echo","pedal","#c8c8c8","댄일렉트로 · 1990년대 후반","테이프 에코 느낌을 내는 디지털 딜레이 페달이다.")
gear("marshall-head-suhr-mod","Marshall head (Suhr-modified)","amp","#1a1a1a","마샬 · 존 수어 개조","존 수어가 손본 마샬 헤드로, 기종은 알려지지 않았다.")
gear("suhr-reb-beach","Suhr custom guitar (Reb Beach)","guitar","#1a1a1a","수어 · 2000년대","렙 비치가 화이트스네이크 투어에서 주로 쓴 수어 커스텀 기타다.")
gear("fulltone-fatboost-3","Fulltone FatBoost 3","pedal","#b87333","풀톤 · 2000년대","볼륨과 드라이브를 올리는 클린 부스트 페달이다.")
gear("cae-od100","Custom Audio Electronics OD-100","amp","#1a1a1a","커스텀 오디오 일렉트로닉스 · 2000년대","밥 브래드쇼의 회사가 만든 100W 진공관 헤드다.")
gear("ibanez-sf10","Ibanez SF10 Swell Flanger","pedal","#4b3f72","아이바네즈 · 1980년대","아이바네즈 10 시리즈의 아날로그 플랜저다.")
gear("fender-heartfield-talon","Fender/Heartfield Talon","guitar","#1a1a1a","하트필드(펜더) · 1990년대 초","펜더가 일본에서 만든 하트필드 브랜드의 하드록용 슈퍼스트랫이다.")
gear("dean-vinman-2000","Dean USA Vinman 2000","guitar","#1a1a1a","딘 · 2000년대","비니 무어 시그니처로 만든 딘의 미국산 기타다.")
gear("analogman-mini-chorus","Analog Man Mini Chorus","pedal","#c0c0c0","아날로그맨 · 미국","작은 케이스에 넣은 아날로그 코러스 페달이다.")
gear("peavey-rockmaster","Peavey Rockmaster","rack","#1a1a1a","피비 · 1980년대 후반","랙 마운트형 진공관 기타 프리앰프다.")
gear("peavey-ultraverb","Peavey Ultraverb","rack","#1a1a1a","피비 · 1980년대 후반","리버브·딜레이 등을 담은 랙 이펙터다.")
gear("ibanez-at100","Ibanez AT100","guitar","#e8e4d8","아이바네즈 · 1990년대~","앤디 팀먼스 시그니처로, 그는 1994년 프로토타입을 주력으로 써 왔다.")
gear("kramer-guitar","Kramer electric guitar (model unspecified)","guitar","#1a1a1a","크레이머 · 1980년대","기종이 밝혀지지 않은 크레이머 일렉트릭 기타다.")
gear("peavey-amplifier","Peavey guitar amplifier (model unspecified)","amp","#1a1a1a","피비 · 1980년대","기종이 밝혀지지 않은 피비 기타 앰프다.")
gear("bc-rich-st-3","B.C. Rich ST-3","guitar","#1a1a1a","B.C. 리치 · 1980년대","B.C. 리치의 스트랫형 기타다.")
gear("washburn-mercury","Washburn Mercury series","guitar","#1a1a1a","워시번 · 1990년대 초","워시번의 슈퍼스트랫형 기타 시리즈다.")
gear("hughes-kettner-amp","Hughes & Kettner amplifier (model unspecified)","amp","#1a1a1a","휴즈 앤 케트너 · 독일","기종이 밝혀지지 않은 휴즈 앤 케트너 앰프다.")
gear("hk-triamp","Hughes & Kettner TriAmp","amp","#1a1a1a","휴즈 앤 케트너 · 독일","세 개의 앰프 회로를 한 헤드에 담은 진공관 헤드다.")
gear("ibanez-rg-prestige-8","Ibanez RG Prestige 8-string (custom)","guitar","#1a1a1a","아이바네즈 · 2010년대","토니 맥알파인이 EMG 픽업을 달아 쓴 RG 프레스티지 8현 커스텀이다.")
gear("ibanez-tube-screamer","Ibanez Tube Screamer (model unspecified)","pedal","#2e8b57","아이바네즈","기종이 밝혀지지 않은 아이바네즈 튜브 스크리머 오버드라이브다.")
gear("fender-kotzen-telecaster","Fender Richie Kotzen Telecaster","guitar","#8b4513","펜더 재팬","플레임 메이플 캡과 디마지오 픽업을 단 리치 코첸 시그니처 텔레캐스터다.")
gear("tech21-rk5-fly-rig","Tech 21 RK5 Fly Rig","pedal","#2b2b2b","Tech 21 · 2014년","리치 코첸 시그니처로 만든 페달보드형 멀티 이펙터다.")
gear("ibanez-destroyer-collen","Ibanez Destroyer (Phil Collen)","guitar","#1a1a1a","아이바네즈 · 1980년대 초","필 콜렌이 「Pyromania」 시기 주력으로 쓴 디스트로이어다.")
gear("rockman-x100","Scholz R&D Rockman X100","other","#1a1a1a","스콜츠 R&D · 1980년대","톰 숄츠가 만든 헤드폰 기타 앰프로, 80년대 음반 녹음에 널리 쓰였다.")
gear("collen-crackle-jack","Jackson \"Crackle Jack\" (Phil Collen)","guitar","#b22222","잭슨 · 1986년","크래클 피니시를 입힌 필 콜렌의 넥스루 잭슨이다.")
gear("collen-pc1-kermit","Jackson PC1 \"Kermit\" (Phil Collen)","guitar","#3cb043","잭슨 · 1990년대","필 콜렌 시그니처 PC1 가운데 초록색 개체다.")
gear("kramer-mars-tele","Kramer Telecaster custom (Mick Mars)","guitar","#c0c0c0","크레이머 · 1987년","믹 마스가 「Girls, Girls, Girls」 시기에 쓴 크레이머 텔레형 커스텀으로, 미러 도금 버전도 있다.")
gear("garnet-amp","Garnet amplifier","amp","#1a1a1a","가넷 · 캐나다","캐나다 위니펙의 앰프 제조사 가넷의 기타 앰프로, 기종은 밝혀지지 않았다.")
gear("frehley-light-up-lp","Light-up Les Paul (Ace Frehley, Steve Carr)","guitar","#e8e8e8","스티브 카 · 1979년","곡 템포에 맞춰 불이 들어오도록 만든 에이스 프렐리의 무대용 레스폴이다.")
gear("ibanez-2616","Ibanez 2616 Artist","guitar","#5a3a1a","아이바네즈 · 1970년대 중반","아이바네즈 아티스트 시리즈의 초기 모델이다.")
gear("morse-frankentele","\"Frankentele\" (Steve Morse)","guitar","#d2b48c","스티브 모스 자작 · 1970년대","텔레캐스터 바디에 스트랫 넥과 험버커·싱글을 섞어 단 스티브 모스의 개조 기타다.")
gear("ivl-pitchrider","IVL Pitchrider","other","#2b2b2b","IVL 테크놀로지스 · 1980년대","기타 음정을 읽어 MIDI 신호로 바꾸는 피치-투-미디 변환기다.")
gear("ensoniq-esq-m","Ensoniq ESQ-M","rack","#2b2b2b","엔소닉 · 1986년","ESQ-1 신시사이저의 랙 모듈 버전이다.")
gear("musicman-steve-morse","Ernie Ball Music Man Steve Morse","guitar","#c49a6c","어니볼 뮤직맨 · 1987년~","험버커 두 개와 싱글 하나를 단 스티브 모스 시그니처 기타다.")
gear("tc-quintessence","TC Electronic Quintessence Harmonizer","pedal","#5b2c83","TC 일렉트로닉 · 2010년대","음정을 더해 화음을 만드는 하모나이저 페달이다.")
gear("ibanez-rg","Ibanez RG","guitar","#f2f2f2","아이바네즈 · 1987년~","24프렛과 플로이드 로즈 계열 브리지를 단 아이바네즈의 슈퍼스트랫 시리즈다.")
gear("parker-fly-deluxe","Parker Fly Deluxe","guitar","#1f4fa0","파커 · 1990년대","피에조 픽업으로 어쿠스틱 소리도 내는 가벼운 솔리드 기타다.")
gear("prs-navarro","PRS Dave Navarro Signature","guitar","#f5f5f5","PRS","커스텀 24를 바탕으로 흰 바디에 금색 하드웨어를 단 데이브 나바로 시그니처다.")
gear("prs-mccarty-archtop","PRS McCarty Archtop","guitar","#a0522d","PRS · 1998년~","두꺼운 할로우 바디에 험버커를 단 PRS의 아치톱이다.")
gear("gibson-sg-junior","Gibson SG Junior","guitar","#8b1a1a","깁슨 · 1961년~","P-90 하나를 단 SG의 보급형 모델이다.")
gear("friedman-phil-x","Friedman Phil X Signature (Friedman X)","amp","#1a1a1a","프리드먼 · 2010년대","EL34 파워관을 쓰는 100W 필 X 시그니처 헤드다.")
gear("bc-rich-eagle","B.C. Rich Eagle","guitar","#c8a165","B.C. 리치 · 1970년대 후반","넥스루 구조의 B.C. 리치 기타로, 브래드 휘트포드는 칠하지 않은 개체를 썼다.")
gear("three-monkeys-amp","3 Monkeys amplifier","amp","#1a1a1a","3 몽키스 앰플리피케이션","브래드 휘트포드가 세운 부티크 앰프 회사의 진공관 앰프다.")
gear("prs-amp-whitford","PRS amplifier (Whitford's loaner)","amp","#1a1a1a","PRS · 2012년","폴 리드 스미스가 아끼던 앰프를 휘트포드에게 투어용으로 빌려준 것으로, 기종은 밝혀지지 않았다.")
gear("gibson-byrdland","Gibson Byrdland","guitar","#8b4513","깁슨 · 1955년~","얇은 바디와 짧은 스케일을 가진 깁슨의 풀할로우 기타다.")
gear("fender-super-twin","Fender Super Twin (Reverb) 180W","amp","#1a1a1a","펜더 · 1975~1980년","180W 출력의 펜더 2x12 콤보다.")
gear("peavey-5150","Peavey 5150","amp","#1a1a1a","피비 · 1992년~","에디 밴 헤일런과 함께 만든 100W 하이게인 헤드다.")
gear("hamer-mandocello","Hamer electric mandocello (1977)","guitar","#8b4513","해머 · 1977년","릭 닐슨을 위해 만든 해머의 일렉트릭 만도첼로다.")
gear("hamer-rockford-double-neck","Hamer \"Rockford\" double-neck","guitar","#1a1a1a","해머 · 2006년","칩 트릭 「Rockford」 앨범을 위해 만든 릭 닐슨의 더블넥이다.")
gear("scholz-power-soak","Scholz R&D Power Soak","other","#1a1a1a","스콜츠 R&D · 1980년 발매","앰프를 세게 몰면서 소리를 줄이는 어테뉴에이터로, 상업용으로는 처음 나온 제품이다.")
gear("ev-re16","Electro-Voice RE16","mic","#a9a9a9","일렉트로-보이스","슈퍼카디오이드 다이내믹 마이크다.")
gear("scholz-hyperspace","\"Hyperspace\" pedal (Tom Scholz)","pedal","#3a3a3a","톰 숄츠 자작 · 1970년대","에코플렉스를 개조해 만든 톰 숄츠의 자작 에코 장치다.")
gear("rockman-sustainor","Scholz R&D Rockman Sustainor","rack","#1a1a1a","스콜츠 R&D · 1980년대","컴프레서와 디스토션을 합친 록맨 랙 장비다.")
gear("rockman-stereo-chorus","Scholz R&D Rockman Stereo Chorus","rack","#1a1a1a","스콜츠 R&D · 1980년대","록맨 랙 시리즈의 스테레오 코러스다.")
gear("alvin-big-red","Gibson ES-335 \"Big Red\" (Alvin Lee)","guitar","#a51c1c","깁슨","피스 마크 스티커가 붙은 앨빈 리의 빨간 ES-335다.")
gear("marshall-1982b","Marshall 1982B 4x12","cab","#1a1a1a","마샬 · 1960~70년대","12인치 스피커 넷을 넣은 마샬 4x12 캐비닛이다.")
gear("kossoff-1958-darkburst","Gibson Les Paul Standard 1958 (Paul Kossoff, ex-Clapton)","guitar","#4a2a12","깁슨 · 1958년","1969년 에릭 클랩튼과 맞바꿔 얻은 짙은 선버스트 레스폴이다.")
gear("kossoff-stripped-lp","Gibson Les Paul (stripped, Paul Kossoff)","guitar","#c8a165","깁슨","피니시를 벗겨 낸 레스폴로, 코소프가 1970년 와이트섬 페스티벌에서 썼다.")

json.dump({"artists":A,"gear":G},open("/home/user/rig-archive/data/batch-r2.json","w"),ensure_ascii=False,indent=1)
print(len(A),len(G))
