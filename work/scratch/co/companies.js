// id | 영문명 | 한국어 | kinds | aliases (lowercase; matched against maker base and gear-name prefix)
const C = `
fender|Fender|펜더|guitar,bass,amp|fender,펜더,펜더 재팬,펜더 커스텀숍,펜더 커스텀샵,펜더 커스텀 숍,펜더 커스텀,fender custom shop,fender japan,펜더(멕시코),펜더 스트랫 개조,fender 부품 조합,fender 바디
squier|Squier|스콰이어|guitar,bass|squier,스콰이어,스콰이어(펜더),squier by fender
gibson|Gibson|깁슨|guitar,bass,amp|gibson,깁슨,깁슨 커스텀,깁슨 커스텀숍,gibson custom shop,깁슨(칼라마주 브랜드),깁슨 제작(몽고메리 워드 판매),깁슨 · es-355 기반
epiphone|Epiphone|에피폰|guitar,bass|epiphone,에피폰
maestro|Maestro|마에스트로|effect|maestro,마에스트로,마에스트로(깁슨)
rickenbacker|Rickenbacker|리켄배커|guitar,bass,amp|rickenbacker,리켄배커,리켄베커
gretsch|Gretsch|그레치|guitar,drum|gretsch,그레치
martin|C.F. Martin & Co.|마틴|acoustic|martin,마틴,c.f. 마틴,c.f. martin
guild|Guild|길드|guitar,acoustic,bass|guild,길드
danelectro|Danelectro|댄일렉트로|guitar,bass,amp,effect|danelectro,댄일렉트로,대넬렉트로 제작,dano
valco|Valco · National · Supro|밸코 · 내셔널 · 수프로|guitar,amp|valco,valco/airline,밸코,발코(에어라인 브랜드),supro,수프로,수프로(발코),슈프로,national,내셔널,내셔널 레조포닉,custom kraft (valco 제작),airline
dobro|Dobro|도브로|acoustic|dobro,도브로
harmony|Harmony|하모니|guitar|harmony,하모니,하모니(미국)
kay|Kay|케이|guitar,bass|kay,케이
silvertone|Silvertone (Sears)|실버톤 (시어스)|guitar,amp|silvertone,실버톤,실버톤(시어스),sears/silvertone
mosrite|Mosrite|모즈라이트|guitar|mosrite,모즈라이트
bigsby|Bigsby|빅스비|guitar|bigsby,폴 빅스비
ibanez|Ibanez (Hoshino Gakki)|아이바니즈 (호시노 악기)|guitar,bass,effect,drum|ibanez,아이바네즈,아이바니즈,ibanez la custom shop
tama|Tama (Hoshino Gakki)|타마|drum|tama,타마
maxon|Maxon (Nisshin Onpa)|맥슨 (닛신 온파)|effect|maxon,맥슨,맥슨(닛신 온파)
esp|ESP|ESP|guitar,bass|esp,esp(내비게이터),esp(에드워즈),esp navigator,esp woodstics,esp ltd,esp 커스텀숍,edwards (esp),navigator
fernandes|Fernandes|페르난데스|guitar,bass|fernandes,페르난데스,페르난데스(일본),버니(페르난데스),burny
yamaha|Yamaha|야마하|guitar,bass,keys,synth,drum,amp|yamaha,야마하,야마하 커스텀
roland|Roland|롤랜드|synth,keys,amp,effect|roland,롤랜드
boss|BOSS|보스|effect|boss,보스
korg|Korg|코르그|synth,keys,effect|korg,코르그
ace-tone|Ace Tone (Ace Electronic)|에이스 톤|keys,effect,amp|ace tone,에이스 톤
guyatone|Guyatone|구야톤|guitar,amp,effect|guyatone,과야톤,구야톤 개조
teisco|Teisco|테스코|guitar,amp|teisco,teisco(일본)
shin-ei|Shin-ei|신에이|effect|shin-ei,신에이
univox|Univox (Unicord)|유니복스|effect,amp,guitar|univox,유니복스,유니박스(일본 생산)
aria|Aria|아리아|guitar,bass|aria,아리아,아리아 프로 ii,aria(일본)
tokai|Tokai|도카이|guitar|tokai,도카이
greco|Greco|그레코|guitar|greco,그레코
fujigen|FujiGen|후지겐|guitar|fujigen,후지겐
kawai|Kawai|가와이|keys,synth|kawai,가와이,가와이(일본)
casio|Casio|카시오|keys,synth|casio,카시오
akai|Akai|아카이|synth,studio|akai,아카이
free-the-tone|Free The Tone|프리 더 톤|effect|free the tone,프리 더 톤
vemuram|Vemuram|베무람|effect|vemuram,베무람
marshall|Marshall|마샬|amp|marshall,마샬,마셜,park(마샬 계열),park
vox|Vox (JMI)|복스|amp,effect,keys,guitar|vox,복스,vox(영국),복스(미국 톰스 사)
orange|Orange|오렌지|amp|orange,오렌지,orange (영국)
hiwatt|Hiwatt|하이와트|amp|hiwatt,하이와트
laney|Laney|레이니|amp|laney,레이니,laney(영국)
wem|Watkins / WEM|왓킨스 / WEM|amp,effect|wem,watkins,wem (영국)
selmer|Selmer London|셀머 (영국)|amp|selmer,셀머,셀메르,셀머(영국),selmer(영국)
sola-sound|Sola Sound / Colorsound|솔라 사운드 / 컬러사운드|effect|sola sound,솔라 사운드,컬러사운드,컬러사운드(솔라 사운드),colorsound
dallas-arbiter|Dallas Arbiter|댈러스 아비터|effect|dallas arbiter,arbiter,댈러스,dallas
burns|Burns London|번스|guitar,bass|burns,번스(영국)
trace-elliot|Trace Elliot|트레이스 엘리엇|amp|trace elliot,트레이스 엘리엇,trace elliot(영국)
blackstar|Blackstar|블랙스타|amp|blackstar,블랙스타
premier|Premier|프리미어|drum|premier,프리미어(멀티복스)
pete-cornish|Pete Cornish|피트 코니시|effect|pete cornish,피트 코니시
roger-mayer|Roger Mayer|로저 메이어|effect|roger mayer,로저 메이어
binson|Binson|빈슨|effect|binson,빈슨
meazzi|Meazzi|메아치|effect|meazzi,메아치(이탈리아)
farfisa|Farfisa|파르피사|keys|farfisa,파르피사,파르피사(이탈리아)
emt|EMT|EMT|studio|emt
hammond|Hammond|해먼드|keys|hammond,해먼드,해먼드(스즈키)
leslie|Leslie|레슬리|keys|leslie,레슬리,레슬리 (기종 미상)
rhodes|Rhodes|로즈|keys|rhodes,펜더 로즈,로즈
wurlitzer|Wurlitzer|워리처|keys|wurlitzer,워리처,위르리처
hohner|Hohner|호너|keys,acoustic|hohner,호너(독일),hohner(독일)
moog|Moog|무그|synth|moog,무그,무그 뮤직,모그,r.a. 무그,무그 모듈러 기반 맞춤 시스템
buchla|Buchla|부클라|synth|buchla,부클라,부클라 앤드 어소시에이츠
arp|ARP Instruments|ARP 인스트루먼츠|synth|arp,arp 인스트루먼츠
ems|EMS|EMS|synth|ems,ems(영국)
sequential|Sequential|시퀀셜|synth|sequential,시퀀셜 서킷,sequential circuits,데이브 스미스 인스트루먼츠,dave smith instruments
oberheim|Oberheim|오버하임|synth|oberheim,오버하임
emu|E-mu Systems|E-mu 시스템스|synth|e-mu,e-mu 시스템스,e-mu 시스템즈,이뮤 시스템즈
fairlight|Fairlight|페어라이트|synth|fairlight,페어라이트(호주)
ppg|PPG|PPG|synth|ppg,ppg(독일)
kurzweil|Kurzweil|커즈와일|synth,keys|kurzweil,커즈와일
ensoniq|Ensoniq|엔소닉|synth|ensoniq,엔소닉
clavia|Clavia (Nord)|클라비아 (노드)|synth,keys|clavia,nord,클라비아(스웨덴),노드(클라비아)
linn|Linn Electronics|린 일렉트로닉스|synth,drum|linn,린 일렉트로닉스
simmons|Simmons|시몬스|drum|simmons
mxr|MXR|MXR|effect|mxr,mxr(던롭),mxr 커스텀숍
dunlop|Dunlop Manufacturing|던롭|effect|dunlop,던롭,jim dunlop
electro-harmonix|Electro-Harmonix|일렉트로하모닉스|effect|electro-harmonix,ehx,일렉트로하모닉스,일렉트로-하모닉스,소브텍/일렉트로-하모닉스,sovtek
morley|Morley|몰리|effect|morley,몰리
dod|DOD Electronics|DOD|effect|dod
digitech|DigiTech|디지텍|effect|digitech,디지텍
eventide|Eventide|이븐타이드|effect,studio|eventide,이븐타이드
lexicon|Lexicon|렉시콘|effect,studio|lexicon,렉시콘
tc-electronic|TC Electronic|TC 일렉트로닉|effect|tc electronic,tc 일렉트로닉,tc electronic(덴마크)
rocktron|Rocktron|록트론|effect|rocktron,록트론
scholz|Scholz R&D (Rockman)|스콜츠 R&D (록맨)|effect,amp|scholz r&d,스콜츠 r&d,rockman,톰 숄츠 자작
line6|Line 6|라인 6|effect,amp|line 6,라인6,라인 6
fractal|Fractal Audio|프랙탈 오디오|effect,amp|fractal audio,프랙탈 오디오,프랙털 오디오
kemper|Kemper|켐퍼|amp|kemper,켐퍼
strymon|Strymon|스트라이몬|effect|strymon,스트라이몬,스트라이먼
earthquaker|EarthQuaker Devices|어스퀘이커 디바이시스|effect|earthquaker devices,어스퀘이커 디바이시스
fulltone|Fulltone|풀톤|effect|fulltone,풀톤
zvex|ZVEX|지벡스|effect|zvex,z.vex,지벡스
keeley|Keeley|킬리|effect|keeley,킬리,키리
xotic|Xotic|엑조틱|effect|xotic,xotic effects,익조틱,엑소틱
klon|Klon|클론|effect|klon,클론
analogman|Analog Man|아날로그맨|effect|analog man,아날로그맨
way-huge|Way Huge|웨이 휴즈|effect|way huge,웨이 휴즈,way huge (dunlop),웨이 휴즈(던롭)
wampler|Wampler|왐플러|effect|wampler,왐플러,웜플러
jhs|JHS Pedals|JHS 페달스|effect|jhs,jhs 페달스
mesa|Mesa/Boogie|메사 부기|amp|mesa/boogie,메사 부기,메사부기,메사/부기,mesa
peavey|Peavey|피비|amp,guitar,bass|peavey,피비
ampeg|Ampeg|앰펙|amp,bass|ampeg,앰펙,앰페그,암펙,ampeg / dan armstrong
acoustic-control|Acoustic Control Corp.|어쿠스틱 컨트롤 코퍼레이션|amp|acoustic control corp.,어쿠스틱 컨트롤 코퍼레이션,acoustic
sunn|Sunn|선|amp|sunn,선
gallien-krueger|Gallien-Krueger|갈리엔-크루거|amp|gallien-krueger,갈리엔-크루거,갤리언크루거
hartke|Hartke|하트키|amp|hartke
magnatone|Magnatone|마그나톤|amp|magnatone,마그나톤
standel|Standel|스탠델|amp|standel,스탠델
soldano|Soldano|솔다노|amp|soldano,솔다노
bogner|Bogner|보그너|amp|bogner,보그너
dumble|Dumble|덤블|amp|dumble,덤블,덤블(알렉산더 덤블 수제작),알렉산더 덤블 수제작
matchless|Matchless|매치리스|amp|matchless,매치리스
randall|Randall|랜달|amp|randall,랜덜,랜달
engl|ENGL|엥글|amp|engl,엥글
hughes-kettner|Hughes & Kettner|휴즈 앤 케트너|amp|hughes & kettner,휴즈 앤 케트너
diezel|Diezel|디젤|amp|diezel
friedman|Friedman|프리드먼|amp|friedman,프리드먼
evh|EVH|EVH|amp,guitar|evh
rivera|Rivera|리베라|amp|rivera,리베라
markbass|Markbass|마크베이스|amp|markbass
eden|Eden|에덴|amp|eden,에덴
aguilar|Aguilar|아길라|amp,effect|aguilar
two-rock|Two-Rock|투록|amp|two-rock,투록
victoria|Victoria|빅토리아|amp|victoria,빅토리아,빅토리아(미국)
music-man|Music Man (Ernie Ball)|뮤직맨 (어니볼)|bass,guitar,amp|music man,뮤직맨,ernie ball music man,어니볼 뮤직맨
gl|G&L|G&L|guitar,bass|g&l
prs|PRS Guitars|PRS|guitar|prs
jackson|Jackson / Charvel|잭슨 / 샤벨|guitar|jackson,잭슨,잭슨 커스텀숍,charvel,샤벨
kramer|Kramer|크레이머|guitar|kramer,크레이머
bc-rich|B.C. Rich|B.C. 리치|guitar|b.c. rich,b.c. 리치
schecter|Schecter|쉑터|guitar|schecter,쉑터,셰크터,schecter guitar research,schecter japan
dean|Dean|딘|guitar|dean,딘
hamer|Hamer|헤이머|guitar|hamer,헤이머,하머
ovation|Ovation|오베이션|acoustic|ovation,오베이션
steinberger|Steinberger|스타인버거|guitar,bass|steinberger,스타인버거
washburn|Washburn|워시번|guitar|washburn,워시번
alembic|Alembic|알렘빅|bass|alembic,알렘빅,알레믹
warwick|Warwick|워윅|bass|warwick,워윅,warwick(독일)
spector|Spector|스펙터|bass|spector
sadowsky|Sadowsky|새도스키|bass|sadowsky,새도스키
fodera|Fodera|포데라|bass|fodera,fodera(뉴욕)
lakland|Lakland|레이클랜드|bass|lakland,레이클랜드
hofner|Höfner|회프너|bass,guitar|höfner,hofner,회프너,회프너(독일),höfner(독일)
travis-bean|Travis Bean|트래비스 빈|guitar|travis bean,트래비스 빈
ludwig|Ludwig|러드윅|drum|ludwig,러드윅
slingerland|Slingerland|슬링거랜드|drum|slingerland
leedy|Leedy|리디|drum|leedy
rogers|Rogers|로저스|drum|rogers,로저스
pearl|Pearl|펄|drum|pearl,펄
sonor|Sonor|소너|drum|sonor
dw|Drum Workshop (DW)|드럼 워크숍|drum|drum workshop,dw
mapex|Mapex|메이펙스|drum|mapex
zildjian|Zildjian|질젼|cymbal|zildjian,질젼,질지언,avedis zildjian
sabian|Sabian|세이비언|cymbal|sabian,세이비언
paiste|Paiste|파이스테|cymbal|paiste,파이스테,paiste 등,paiste 심벌 합금 커스텀
meinl|Meinl|마이넬|cymbal|meinl
remo|Remo|레모|drum|remo
ampex|Ampex|암펙스|studio|ampex,암펙스
echoplex|Echoplex (Market Electronics)|에코플렉스|effect|echoplex,market electronics
neumann|Neumann|노이만|studio|neumann,노이만
shure|Shure|슈어|studio|shure
akg|AKG|AKG|studio|akg
cort|Cort (Cor-Tek)|콜트 (콜텍)|guitar,bass|cort,콜트
samick|Samick|삼익악기|guitar,bass,keys|samick,삼익,삼익악기
young-chang|Young Chang|영창악기|keys|young chang,영창,영창악기
moollon|Moollon|물론|effect,guitar|물론,moollon,물론(moollon, 국내),물론(moollon)
swing|Swing Guitars|스윙 기타|guitar|스윙 기타(국내),swing
suhr|Suhr|서|guitar,amp|suhr,서,존 서 제작
carvin|Carvin|카빈|guitar,amp|carvin,카빈
tech21|Tech 21|테크 21|effect,amp|tech 21
musitronics|Musitronics (Mu-Tron)|뮤지트로닉스|effect|뮤지트로닉스,musitronics,mu-tron
dearmond|DeArmond (Rowe Industries)|디아먼드 (로 인더스트리스)|effect,guitar|dearmond
ray-butts|Ray Butts|레이 버츠|amp|ray butts
chase-bliss|Chase Bliss Audio|체이스 블리스 오디오|effect|chase bliss audio
behringer|Behringer|베링거|effect,synth|베링거,behringer
novation|Novation|노베이션|synth|노베이션,novation
native-instruments|Native Instruments|네이티브 인스트루먼츠|synth|네이티브 인스트루먼츠,native instruments
alesis|Alesis|알레시스|effect,synth,drum|alesis,알레시스
mad-professor|Mad Professor|매드 프로페서|effect|매드 프로페서,mad professor
voodoo-lab|Voodoo Lab|부두랩|effect|voodoo lab,부두랩
neural-dsp|Neural DSP|뉴럴 DSP|amp|뉴럴 dsp,neural dsp
electro-voice|Electro-Voice|일렉트로-보이스|studio|electro-voice,일렉트로-보이스
mellotron|Mellotron|멜로트론|keys|mellotron,멜로트론
`;
module.exports = C.trim().split('\n').filter(l=>l.trim()).map(l=>{const [id,name,ko,kinds,al]=l.split('|');return {id,name,ko,kinds:kinds.split(','),aliases:(al||'').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean)}}).filter(c=>c.aliases.length);
