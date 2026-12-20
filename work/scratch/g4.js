const EB='https://equipboard.com/pros/';
const W='https://en.wikipedia.org/wiki/';
const src=(t,u)=>({title:t,url:u});
const E=(title,kind,from,to,where,note,chain,other)=>{const e={title,kind,from,to,where,note,chain};if(other&&other.length)e.other=other;return e;};
const A=(o)=>Object.assign({part:'guitar',country:'intl'},o);
const artists=[
A({id:'dickey-betts',name:'Dickey Betts',ko:'디키 베츠',rank:'RS250 #145',alias:['betts','베츠','allman brothers band','올맨 브라더스 밴드','great southern'],role:'기타 · 올맨 브라더스 밴드, 그레이트 서던',
 blurb:'올맨 브라더스 밴드의 공동 리드 기타리스트로 \'Ramblin\' Man\', \'Jessica\'를 작곡했다.',
 eras:[
  E('At Fillmore East','live',1970,1971,'미국 뉴욕 필모어 이스트','1970년 9월 필모어 이스트 \'Whipping Post\' 영상에서 사이드웨이 비브롤라가 달린 61~62년형 SG를 쓴 모습이 확인되며, 이 기타는 뒤에 듀안 올맨에게 넘어갔다. 앰프는 50W 마샬 헤드에 JBL 스피커를 단 4x12 캐비닛 조합으로 알려져 있다.',['gibson-sg-standard-61','marshall-50w','m412'],['gibson-es-335']),
  E('Brothers and Sisters','studio',1973,1973,'미국 조지아주 메이컨 캡리콘 사운드 스튜디오','\'Ramblin\' Man\'은 1957년 골드톱 레스폴 \'Goldie\'로 녹음했다. 같은 해 투어에서는 슬라이드 곡에 레스폴 디럭스를 썼다는 기록이 있다.',['betts-goldie','marshall-50w','m412'],['gibson-les-paul-deluxe']),
  E('Capitol Theatre 1981','live',1981,1981,'미국 뉴저지주 패세이익 캐피톨 시어터 (1981년 12월 16일)','\'One Way Out\', \'Jessica\' 영상에서 마샬 플렉시 헤드와 JBL D123 스피커를 단 4x12 캐비닛이 확인된다. 실내 공연은 스택 하나, 야외는 스택 둘을 썼다고 한다.',['gibson-les-paul-standard','marshall','m412'],[])
 ],sources:[src('Dickey Betts - Wikipedia',W+'Dickey_Betts'),src('Dickey Betts Gear - Equipboard',EB+'dickey-betts')]}),
A({id:'mike-bloomfield',name:'Mike Bloomfield',ko:'마이크 블룸필드',rank:'RS250 #146',alias:['michael bloomfield','bloomfield','블룸필드','paul butterfield blues band','폴 버터필드 블루스 밴드','electric flag','일렉트릭 플래그','super session'],role:'기타 · 폴 버터필드 블루스 밴드, 일렉트릭 플래그',
 blurb:'시카고 블루스 기타리스트로 버터필드 블루스 밴드와 밥 딜런의 \'Like a Rolling Stone\', 《Super Session》에 참여했다.',
 eras:[
  E('The Paul Butterfield Blues Band / Highway 61 Revisited','studio',1965,1965,'미국 뉴욕·시카고 (일렉트라·컬럼비아 세션)','버터필드 밴드 데뷔작과 딜런의 \'Like a Rolling Stone\'에서 텔레캐스터를 썼다. 컬럼비아 세션에서는 펜더 듀오소닉도 썼다는 기록이 있다.',['fender-telecaster','twin'],['fender-duo-sonic']),
  E('East-West','studio',1966,1966,'미국 시카고·로스앤젤레스','1965년 11월 무렵 텔레캐스터를 1954년 골드톱 레스폴로 바꿨고, 《East-West》 일부 세션에 이 골드톱을 썼다. 당시 사진에는 1965년형 블랙페이스 트윈 리버브 두 대가 보인다.',['gibson-les-paul-goldtop','twin'],['fender-telecaster']),
  E('Super Session / The Live Adventures of Mike Bloomfield and Al Kooper','studio',1968,1968,'미국 로스앤젤레스, 샌프란시스코 필모어 웨스트 (1968년 9월)','1967년 골드톱과 100달러를 주고 바꾼 1959년 레스폴 스탠더드로 일렉트릭 플래그, 《Super Session》과 관련 공연을 소화했다. 1965년형 트윈 리버브를 즐겨 썼다.',['gibson-les-paul-standard','twin'],[])
 ],sources:[src('Mike Bloomfield - Wikipedia',W+'Mike_Bloomfield'),src('Mike Bloomfield Gear - Equipboard',EB+'mike-bloomfield')]}),
A({id:'ike-turner',name:'Ike Turner',ko:'아이크 터너',rank:'RS250 #148',alias:['ike','아이크','kings of rhythm','킹스 오브 리듬','ike & tina turner','아이크 앤 티나 터너'],role:'기타·피아노 · 킹스 오브 리듬, 아이크 앤 티나 터너',
 blurb:'\'Rocket 88\'의 피아노 연주자이자 밴드 리더로, 1954년부터 스트라토캐스터 트레몰로 암을 적극적으로 쓴 기타리스트다.',
 eras:[
  E('Rocket 88 (Jackie Brenston and his Delta Cats)','studio',1951,1951,'미국 멤피스 샘 필립스 레코딩 서비스 (1951년 3월)','이 곡에서 터너는 피아노를 쳤고, 찢어진 소리의 기타는 윌리 키자트의 연주다.',['acoustic-grand-piano'],[]),
  E('Double Trouble (Otis Rush)','studio',1958,1958,'미국 시카고 코브라 레코드','1954년 멤피스에서 산 스트라토캐스터로 트레몰로 암을 쓴 비브라토 기타 파트를 연주했다. 앰프 기록은 확인되지 않는다.',['fender-stratocaster'],[]),
  E('Ike & Tina Turner Revue','live',1960,1975,'미국 각지','공연 사진에서 소닉 블루·화이트 스트라토캐스터가 확인된다. 대니일렉트로 기타를 든 사진도 있으나 모델은 엇갈린다.',['fender-stratocaster'],[])
 ],sources:[src('Ike Turner - Wikipedia',W+'Ike_Turner'),src('Ike Turner Gear - Equipboard',EB+'ike-turner')]}),
A({id:'ron-asheton',name:'Ron Asheton',ko:'론 애시턴',rank:'RS250 #149',alias:['asheton','애시턴','the stooges','스투지스','iggy and the stooges','이기 앤 더 스투지스','destroy all monsters'],role:'기타·베이스 · 더 스투지스',
 blurb:'스투지스의 1·2집 기타리스트이자 주 작곡가로, 《Raw Power》에서는 베이스를 맡았다.',
 eras:[
  E('The Stooges','studio',1969,1969,'미국 뉴욕 하이 프리퀀시 레코딩','데뷔작 절반의 곡은 플라잉 V로, 나머지는 스트라토캐스터로 녹음했다고 알려진다. 크림 오프닝 공연 이후 복스 슈퍼 비틀에서 마샬 스택으로 바꿨으며, 옛날에 복스 와우를 썼다고 회고했다.',['gibson-flying-v','voxwah','marshall','m412'],['fender-stratocaster','vox-super-beatle']),
  E('Fun House','studio',1970,1970,'미국 로스앤젤레스 일렉트라 스튜디오','가장 아낀 기타로 꼽히는 1957년 메이플 넥 스트라토캐스터와 마샬 슈퍼 리드 스택 조합으로 알려져 있다. 녹음별 세부 장비는 자료가 부족하다.',['fender-stratocaster','marshall','m412'],[]),
  E('Raw Power','studio',1972,1973,'영국 런던 CBS 스튜디오','제임스 윌리엄슨이 기타를 맡으면서 베이스로 옮겨 깁슨 EB-3를 썼다.',['gibson-eb-3'],[])
 ],sources:[src('Ron Asheton - Wikipedia',W+'Ron_Asheton'),src('Ron Asheton Gear - Equipboard',EB+'ron-asheton')]}),
A({id:'pete-cosey',name:'Pete Cosey',ko:'피트 코지',rank:'RS250 #151',alias:['cosey','코지','miles davis','마일스 데이비스'],role:'기타 · 마일스 데이비스 밴드',
 blurb:'1973~75년 마일스 데이비스 일렉트릭 밴드에서 이펙트를 많이 쓰는 기타로 활동한 시카고 세션 기타리스트다.',
 eras:[
  E('Miles Davis European Tour 1973','live',1973,1973,'오스트리아 빈 (1973년 11월 3일)','빈 공연 사진에서 복스 팬텀 XII 12현을 든 모습이 확인된다.',['vox-phantom-xii'],[]),
  E('Dark Magus','live',1974,1974,'미국 뉴욕 카네기 홀 (1974년 3월 30일, 1977년 발매)','1950년대 깁슨 레스폴 두 대를 썼다. 와우 페달 두 개 등 여러 이펙트를 썼다고 하나 모델은 밝혀져 있지 않다.',['gibson-les-paul'],[]),
  E('Agharta / Pangaea','live',1975,1975,'일본 오사카 페스티벌 홀 (1975년 2월 1일)','길드 S-100을 썼다. 이펙트 체인 세부는 자료가 없다.',['guild-s-100'],[])
 ],sources:[src('Pete Cosey - Wikipedia',W+'Pete_Cosey'),src('Pete Cosey Gear - Equipboard',EB+'pete-cosey')]}),
A({id:'ani-difranco',name:'Ani DiFranco',ko:'애니 디프랑코',rank:'RS250 #152',alias:['difranco','디프랑코','righteous babe'],role:'어쿠스틱 기타·보컬 · 솔로',
 blurb:'라이처스 베이브 레코드를 세운 싱어송라이터로, 빠른 핑거피킹과 약 50가지 오픈 튜닝을 쓰는 어쿠스틱 기타리스트다.',
 eras:[
  E('Binary','studio',2017,2017,'미국 (마이크 나폴리타노 녹음, 채드 블레이크 믹스)','기타를 DI로 받은 뒤 둘로 나눠 하나는 바로 녹음하고, 다른 하나를 다시 매그나톤과 펜더 챔프 같은 저출력 앰프로 보냈다. DI 채널은 자주 끄고 마이크와 앰프 소리만 쓴다고 했다.',['alvarez-yairi-wy1','direct-box',['magnatone-twilighter','fender-champ']],['gibson-lg']),
  E('Binary Tour','live',2017,2017,'미국 각지','알바레즈 야이리 WY1 두 대와 MSD1 숏스케일, 커스텀 바리톤 등 여섯 대를 돌려 쓰며, 기타마다 클라크 테크닉 DN360 그래픽 EQ를 따로 걸었다. 라이브 앰프는 리베라 세도나다.',['alvarez-yairi-wy1','klark-teknik-dn360','rivera-sedona'],[])
 ],sources:[src('Ani DiFranco: The Job Is Total Honesty - Premier Guitar','https://www.premierguitar.com/artists/ani-difranco-the-job-is-total-honesty'),src('Ani DiFranco Gear - Equipboard',EB+'ani-difranco'),src('Ani DiFranco - Wikipedia',W+'Ani_DiFranco')]}),
A({id:'otis-rush',name:'Otis Rush',ko:'오티스 러시',rank:'RS250 #153',alias:['rush','오티스','cobra records','코브라 레코드'],role:'기타·보컬 · 솔로',
 blurb:'웨스트사이드 시카고 블루스 기타리스트로, 왼손잡이지만 오른손잡이용 줄 배열을 뒤집은 채 연주했다.',
 eras:[
  E('Cobra Recordings','studio',1956,1958,'미국 시카고 코브라 레코드','\'I Can\'t Quit You Baby\', \'Double Trouble\' 시기다. 《1956-1958 Cobra Recordings》 표지에 스트라토캐스터를 든 사진이 실렸으나 녹음 기타로 확정된 것은 아니다.',['fender-stratocaster'],[]),
  E('후기 라이브 리그 (인터뷰 기준)','live',1994,2003,'미국 각지','인터뷰에서 깁슨 ES-345·355 세미할로와 스트랫을 번갈아 쓰고, 옛 4x10 베이스맨이나 비슷한 소리의 빅토리아 더블 디럭스, 힘이 필요할 때 메사 듀얼 렉티파이어를 쓴다고 했다. 인터뷰 시점은 확인하지 못했다.',['gibson-es-345',['bassman','victoria-double-deluxe']],['gibson-es-355','mesa-dual-rectifier'])
 ],sources:[src('Otis Rush - Wikipedia',W+'Otis_Rush'),src('Otis Rush Gear - Equipboard',EB+'otis-rush')]}),
A({id:'bill-frisell',name:'Bill Frisell',ko:'빌 프리셀',rank:'RS250 #154',alias:['frisell','프리셀'],role:'기타 · 솔로, 폴 모션 트리오',
 blurb:'재즈·아메리카나를 오가는 기타리스트로, 딜레이 루핑과 볼륨 스웰을 쓰는 소리로 알려졌다.',
 eras:[
  E('ECM 시기 (In Line / Rambler)','studio',1983,1987,'독일 ECM 레코드','초기에는 깁슨 SG를 많이 썼고 1990년대에는 클라인 기타를 썼다는 증언이 있으나 출처가 포럼 위주라 엇갈린다. 루핑에는 일렉트로하모닉스 16초 디지털 딜레이를 썼다.',['gibson-sg-standard','ehx-16-second-delay'],[]),
  E('Guitar in the Space Age!','studio',2014,2014,'미국 (토니 셰어, 케니 월레슨, 그렉 리스와 함께)','J.W. 블랙 T 스타일 기타를 1961~62년 깁슨 GA-18 익스플로러(10인치 1발) 한 대로 앨범 전체를 녹음했다. 와우는 디스토션 뒤, 딜레이 앞에 두었다고 했고 리버브는 홀 오브 페임과 플린트 중 하나를 썼다.',['jw-black-t-style','ibanez-ts9','ehx-nano-pocket-metal-muff','crybaby','ehx-freeze','line6-dl4','tc-hall-of-fame','gibson-ga-18-explorer'],['strymon-flint'])
 ],sources:[src('Bill Frisell: To the Great Beyond - Premier Guitar','https://www.premierguitar.com/articles/21564-bill-frisell-to-the-great-beyond'),src('Bill Frisell Talks Looping & Loopers - Line 6','https://blog.line6.com/?p=3028'),src('Bill Frisell Gear - Equipboard',EB+'bill-frisell')]}),
A({id:'yvette-young',name:'Yvette Young',ko:'이베트 영',rank:'RS250 #155',alias:['yvette','이베트','covet','코벳'],role:'기타 · 코벳',
 blurb:'매스록 밴드 코벳의 기타리스트로, 오픈 튜닝 태핑 연주로 알려졌다.',
 eras:[
  E('Effloresce Tour','live',2018,2018,'미국 각지','2018년 She Shreds 인터뷰에서 꼽은 장비다. 컴프레서 워든을 필수라고 했고, 가장 좋아하는 페달로 인스턴트 로파이 정키를 꼽았다. 페달 연결 순서는 확인하지 못했다.',['ibanez-talman','eqd-warden','zvex-instant-lofi-junky','gca-amaterasu','way-huge-supa-puss','mxr-10-band-eq','vox-ac30'],['strandberg-boden-os7']),
  E('Catharsis','studio',2023,2023,'미국','시그니처 YY 시리즈 탤먼을 쓰고, 이 앨범에서 롤랜드 JC-40을 리그에 더했다.',['ibanez-yy20','roland-jc-40'],['vox-ac30'])
 ],sources:[src('Yvette Young - Wikipedia',W+'Yvette_Young'),src('Yvette Young Gear - Equipboard',EB+'yvette-young')]}),
A({id:'carl-perkins',name:'Carl Perkins',ko:'칼 퍼킨스',rank:'RS250 #156',alias:['perkins','퍼킨스','sun records','선 레코드','blue suede shoes'],role:'기타·보컬 · 솔로',
 blurb:'선 레코드의 로커빌리 기타리스트로 \'Blue Suede Shoes\'를 쓰고 불렀다.',
 eras:[
  E('Blue Suede Shoes (Sun sessions)','studio',1955,1955,'미국 멤피스 선 스튜디오 (1955년 12월)','초기에는 깁슨 ES-125를 썼고 그 뒤 골드톱 레스폴을 썼다는 기록이 있다. 이 녹음에 어느 기타를 썼는지는 자료마다 엇갈린다.',['gibson-les-paul-goldtop'],['gibson-es-125']),
  E('Sun Records 투어','live',1956,1957,'미국 각지','\'Blue Suede Shoes\' 성공 뒤 1956년 초 800달러에 P-90 세 개짜리 깁슨 ES-5를 샀다. 같은 해 레이 버츠가 일리노이주 카이로에서 손으로 만든 에코소닉 앰프를 들였다.',['gibson-es-5','ray-butts-echosonic'],[]),
  E('The Johnny Cash Show','live',1971,1971,'미국 내슈빌 라이먼 오디토리엄 (1971년 1월 방송)','데릭 앤 더 도미노스와 함께한 \'Matchbox\'에서 마이크로프렛츠 스페이스톤을 썼다.',['microfrets-spacetone'],['epiphone-emperor'])
 ],sources:[src('Carl Perkins Gear - Equipboard',EB+'carl-perkins'),src('Carl Perkins - Wikipedia',W+'Carl_Perkins')]}),
A({id:'johnny-thunders',name:'Johnny Thunders',ko:'조니 선더스',rank:'RS250 #158',alias:['thunders','선더스','new york dolls','뉴욕 돌스','the heartbreakers','하트브레이커스'],role:'기타 · 뉴욕 돌스, 하트브레이커스',
 blurb:'뉴욕 돌스와 하트브레이커스의 기타리스트로, 레스폴 주니어로 대표되는 펑크 기타 소리를 남겼다.',
 eras:[
  E('New York Dolls','studio',1973,1974,'미국 뉴욕','돌스 시절 영상에서 레스폴 주니어와 파이어버드 등이 보인다. 영상 뒤편 앰프는 오렌지/매탬프 헤드나 실버페이스 베이스맨으로 추정될 뿐 확정되지 않았다.',['gibson-les-paul-junior'],['gibson-firebird-v']),
  E('L.A.M.F. (The Heartbreakers)','studio',1977,1977,'영국 런던','하트브레이커스 시절 더블컷 레스폴 주니어가 대표 기타다. 펜더 트윈 리버브를 썼다는 이야기는 빈티지 앰프 포럼 증언에 근거한다.',['gibson-les-paul-junior-dc','twin'],[])
 ],sources:[src('Johnny Thunders Gear - Equipboard',EB+'johnny-thunders'),src('Johnny Thunders - Wikipedia',W+'Johnny_Thunders')]}),
A({id:'john-lennon',name:'John Lennon',ko:'존 레논',rank:'RS250 #159',alias:['lennon','레논','the beatles','비틀스','비틀즈','plastic ono band','플라스틱 오노 밴드'],role:'리듬 기타·보컬 · 비틀스, 솔로',
 blurb:'비틀스의 리듬 기타리스트이자 보컬·작곡가로, 1970년부터 솔로 활동을 했다.',
 eras:[
  E('Please Please Me / With the Beatles','studio',1962,1964,'영국 런던 EMI 애비 로드 스튜디오','1958년형 리켄배커 325를 주력으로 썼고, 첫 에드 설리번 쇼 출연에도 이 기타를 들었다. 캐번 클럽 시절에는 1962년형 복스 AC15, 이후 AC30을 썼다.',['rickenbacker-325','vox-ac30'],['gibson-j-160e','vox-ac15']),
  E('Revolver ~ The Beatles (White Album)','studio',1966,1968,'영국 런던 EMI 애비 로드 스튜디오','《Revolver》부터 1965년형 선버스트 에피폰 카지노가 주력이 됐고, 1966년 일본 공연에서도 썼다. 《화이트 앨범》 세션 중 도장을 벗기고 픽가드를 뗐다. 이 시기 앰프 기록은 여기서 다루지 않았다.',['epiphone-casino'],['martin-d28']),
  E('Rooftop Concert (Let It Be)','live',1969,1969,'영국 런던 애플 코어 옥상 (1969년 1월 30일)','도장을 벗긴 카지노를 실버페이스 펜더 트윈 리버브에 연결했다.',['epiphone-casino','twin'],[]),
  E('John Lennon/Plastic Ono Band','studio',1970,1970,'영국 런던 애비 로드 스튜디오','\'My Mummy\'s Dead\' 등에서 P-90 픽업을 단 도브로 하운드 독 리조네이터를 썼다는 기록이 있다.',['dobro-hound-dog'],['epiphone-casino'])
 ],sources:[src('John Lennon Gear - Equipboard',EB+'john-lennon')]}),
A({id:'kelley-deal',name:'Kelley Deal',ko:'켈리 딜',rank:'RS250 #160',alias:['deal','딜','the breeders','브리더스','r. ring'],role:'기타·보컬 · 더 브리더스',
 blurb:'더 브리더스에서 쌍둥이 킴 딜과 함께 기타와 보컬을 맡고 있다.',
 eras:[
  E('All Nerve Tour','live',2018,2018,'미국 (2018년 5월 Premier Guitar 촬영)','1992년 펜더 스트랫 울트라가 주력으로, 도난당했다가 몇 년 뒤 되찾았다. 보드에는 튜브 킹, DD-3, 애프터니스, 홀 오브 페임이 있고 GE-7은 앰프 위에 올려 썼다. 연결 순서는 기사에 나오지 않는다.',['fender-strat-ultra','ibanez-tube-king','boss-dd-3','eqd-afterneath','tc-hall-of-fame','marshall-jcm900'],['gibson-les-paul-standard','gibson-les-paul-goldtop','boss-ge-7'])
 ],sources:[src('Rig Rundown: The Breeders - Premier Guitar','https://www.premierguitar.com/gear/rig-rundown-the-breeders'),src('Kelley Deal Gear - Equipboard',EB+'kelley-deal')]}),
A({id:'wah-wah-watson',name:'Wah Wah Watson',ko:'와와 왓슨',rank:'RS250 #163',alias:['melvin ragin','멜빈 래긴','funk brothers','펑크 브라더스','motown','모타운','herbie hancock','허비 행콕'],role:'기타 · 모타운 세션, 허비 행콕',
 blurb:'모타운 세션 기타리스트로, 와우 페달 연주 때문에 \'와와\'라는 별명을 얻었다.',
 eras:[
  E('Papa Was a Rollin\' Stone (The Temptations)','studio',1972,1972,'미국 디트로이트 모타운','크라이베이비 와우로 리듬 코드와 크레센도, 단음 악센트를 만들었다. 기타 모델은 확인되지 않는다.',['crybaby'],[]),
  E('Man-Child (Herbie Hancock)','studio',1975,1975,'미국 로스앤젤레스','마에스트로 USS-1 유니버설 신시사이저, FSH-1 샘플 앤 홀드 필터, 커스텀 \'더 백\' 토크박스 등 특이한 이펙트를 썼다.',['maestro-uss-1','maestro-fsh-1','kustom-the-bag'],[]),
  E('Elementary / Herbie Hancock Group 1976','studio',1976,1976,'미국 (컬럼비아 레코드)','유일한 솔로작 크레디트에 부메랑 와우, 에코플렉스, USS-1, 샘플 앤 홀드, 보이스 백 토크박스가 적혀 있다. 같은 해 네덜란드 TV 공연에서는 깁슨 L-5 CES를 썼다.',['gibson-l5-ces','maestro-boomerang','maestro-uss-1','echoplex'],['maestro-fsh-1','kustom-the-bag'])
 ],sources:[src('Wah Wah Watson - Wikipedia',W+'Wah_Wah_Watson'),src('Melvin "Wah Wah" Watson Gear - Equipboard',EB+'melvin-wah-wah-watson'),src('Melvin "Wah Wah Watson" Ragin 1950-2018 - Premier Guitar','https://www.premierguitar.com/artists/melvin-wah-wah-watson-ragin-1950-2018')]}),
A({id:'dave-davies',name:'Dave Davies',ko:'데이브 데이비스',rank:'RS250 #164',alias:['davies','데이비스','the kinks','킹크스','더 킹크스'],role:'리드 기타·보컬 · 더 킹크스',
 blurb:'킹크스의 리드 기타리스트로, \'You Really Got Me\'의 찢어진 기타 소리를 만들었다.',
 eras:[
  E('You Really Got Me','studio',1964,1964,'영국 런던 IBC 스튜디오','첫 기타 하모니 메테오를 \'작은 초록색 앰프\' 엘피코 AC55에 꽂고, 그 스피커 출력을 복스 AC30 입력에 넣어 프리앰프처럼 썼다고 자서전에서 밝혔다.',['harmony-meteor','elpico-ac55','vox-ac30'],[]),
  E('Kinda Kinks','studio',1965,1965,'영국 런던 파이 스튜디오','두 번째 일렉트릭 기타인 1964년 선버스트 에피폰 카지노를 많이 썼다. \'I\'m Not Like Everybody Else\'에는 펜더 일렉트릭 XII를 썼다.',['epiphone-casino'],['fender-electric-xii']),
  E('1965 American Tour 이후 무대','live',1965,1969,'미국·영국 각지','첫 미국 투어에서 길드 듀안 에디 기타를 잃어버린 뒤 LA 중고 가게에서 1959년 플라잉 V를 샀고, 1993년 무렵까지 갖고 있었다.',['gibson-flying-v'],['guild-starfire']),
  E('Preservation Tour','live',1972,1974,'영국·미국 각지','1972~74년 《Everybody\'s in Show-Biz》·《Preservation》 공연에서 1954년 스트라토캐스터를 많이 썼다.',['fender-stratocaster'],['fender-telecaster'])
 ],sources:[src('Dave Davies Gear - Equipboard',EB+'dave-davies')]}),
A({id:'johnny-winter',name:'Johnny Winter',ko:'조니 윈터',rank:'RS250 #166',alias:['winter','윈터'],role:'기타·보컬 · 솔로',
 blurb:'텍사스 출신 블루스 록 기타리스트로, 머디 워터스의 후기 앨범을 제작했다.',
 eras:[
  E('The Progressive Blues Experiment / Johnny Winter','studio',1968,1969,'미국 텍사스 오스틴, 내슈빌','크게 개조한 펜더 머스탱을 이 시기 녹음에 썼다는 이야기가 있다. 1969년 멤피스 컨트리 블루스 페스티벌에서도 머스탱을 들었다.',['fender-mustang'],[]),
  E('1970s Live','live',1970,1978,'미국·유럽 각지','1970년 무렵 1963년형 파이어버드를 들였고, 파이어버드는 주로 오픈 D 슬라이드에 썼다. 뮤직맨 이전에는 실버페이스 트윈 리버브를 볼륨·트레블 10으로 놓고 듀얼 쇼맨 2x15 캐비닛과 썼다고 했다.',['gibson-firebird-v','twin'],['epiphone-crestwood-custom','fender-electric-xii']),
  E('후기 라이브 리그','live',2010,2014,'미국 각지 (2014년 Premier Guitar 촬영)','주력 기타는 얼와인 레이저였다. 1970년대 말부터 쓴 뮤직맨 410 콤보는 베이스·미드를 끄고 썼으며, 보스 CE-2를 공연 내내 켜 두었다.',['erlewine-lazer','boss-ce-2','musicman-410-combo'],['gibson-firebird-v'])
 ],sources:[src('Johnny Winter Gear - Equipboard',EB+'johnny-winter')]}),
A({id:'james-williamson',name:'James Williamson',ko:'제임스 윌리엄슨',rank:'RS250 #167',alias:['williamson','윌리엄슨','iggy and the stooges','이기 앤 더 스투지스','스투지스','raw power'],role:'기타 · 이기 앤 더 스투지스',
 blurb:'《Raw Power》의 기타리스트이자 공동 작곡가로, 2009년 스투지스 재결성에 합류했다.',
 eras:[
  E('Raw Power','studio',1972,1973,'영국 런던 CBS 스튜디오','1962년 재규어와 SG를 주고 바꾼 1969년 레스폴 커스텀 \'Leopard Lady\'를 스튜디오에서 빌린 복스 AC30에 연결했다. 어쿠스틱은 깁슨 B-25와 스튜디오에서 빌린 마틴 D-28을 썼다.',['williamson-leopard-lady','vox-ac30'],['gibson-b-25','martin-d28']),
  E('Kill City','studio',1975,1977,'미국 로스앤젤레스','\'Leopard Lady\'는 \'Sickkk\' 세션 전까지 모든 녹음에 썼다고 한다. 이 앨범에도 깁슨 B-25를 썼다.',['williamson-leopard-lady'],['gibson-b-25']),
  E('Iggy and the Stooges Reunion','live',2011,2011,'세계 각지','GuitarGeek 다이어그램에 따르면 버드 와우, 보두랩 앰프 셀렉터를 거쳐 블랙스타 아티산 30 콤보 두 대와 HTV-412 캐비닛 두 대를 썼다. 피시맨 오라로 어쿠스틱 소리를 냈다.',['williamson-leopard-lady','budda-budwah','voodoo-lab-amp-selector','blackstar-artisan-30','blackstar-htv-412'],['fishman-aura-sixteen'])
 ],sources:[src('James Williamson Gear - Equipboard',EB+'james-williamson')]}),
A({id:'john-cipollina',name:'John Cipollina',ko:'존 치폴리나',rank:'RS250 #168',alias:['john cipolina','cipollina','치폴리나','quicksilver messenger service','퀵실버 메신저 서비스'],role:'기타 · 퀵실버 메신저 서비스',
 blurb:'샌프란시스코 사이키델릭 밴드 퀵실버 메신저 서비스의 기타리스트로, 대형 혼합 앰프 스택으로 유명했다.',
 eras:[
  E('Quicksilver Messenger Service / Happy Trails','live',1968,1969,'미국 샌프란시스코 필모어 웨스트, 뉴욕 필모어 이스트','픽업 두 개짜리 깁슨 SG의 한 픽업은 베이스 쪽, 다른 하나는 고음 쪽 앰프로 보냈다. 아래에는 15인치 2발 스탠델 베이스 앰프 두 대, 고음 쪽은 트윈 리버브와 듀얼 쇼맨으로 위르리처 혼 여섯 개를 울렸다.',['gibson-sg-standard',['standel-bass-amp','twin','fender-dual-showman'],'wurlitzer-horns'],[])
 ],sources:[src('John Cipollina - Wikipedia',W+'John_Cipollina')]}),
A({id:'phil-manzanera',name:'Phil Manzanera',ko:'필 만자네라',rank:'RS250 #170',alias:['manzanera','만자네라','roxy music','록시 뮤직','801'],role:'기타 · 록시 뮤직',
 blurb:'록시 뮤직의 기타리스트로, 브라이언 이노와 함께 테이프·신시사이저 처리를 실험했다.',
 eras:[
  E('Roxy Music / For Your Pleasure','studio',1972,1973,'영국 런던','디아몬드 602 볼륨 페달로 리복스 테이프 레코더의 속도와 셀싱크를 조절해 에코를 만들고, 이를 이노의 EMS VCS3와 연결했다. 많은 록시 곡에 깁슨 파이어버드를 썼다고 했다.',['gibson-firebird-v','dearmond-602','revox-tape-recorder','ems-vcs3'],[]),
  E('Country Life Tour','live',1974,1975,'영국·유럽·미국','투어에서 리켄배커 12현을 썼고, 1974년 Musikladen 방송에서는 금발 텔레캐스터를 들었다.',['fender-telecaster'],['rickenbacker-330-12']),
  E('Flesh and Blood 시기','studio',1980,1980,'영국','1980년 Musician 인터뷰에서 뮤트론 볼륨 와우, 이븐타이드 하모나이저, 롤랜드 코러스 에코, 트윈 리버브와 메사 부기를 꼽았다. 대부분의 솔로를 마샬 헤드에서 스피커 없이 바로 콘솔로 녹음했다고도 했으나 시기는 특정되지 않는다.',['gibson-firebird-v','mutron-volume-wah','twin'],['gibson-les-paul-custom'])
 ],sources:[src('Phil Manzanera Gear - Equipboard',EB+'phil-manzanera')]}),
A({id:'d-boon',name:'D. Boon',ko:'디 분',rank:'RS250 #171',alias:['d boon','dennes boon','boon','디분','minutemen','미닛멘'],role:'기타·보컬 · 미닛멘',
 blurb:'캘리포니아 하드코어 밴드 미닛멘의 기타리스트이자 보컬로, 트레블이 강한 소리로 알려졌다.',
 eras:[
  E('The Punch Line 시기','live',1980,1981,'미국 캘리포니아 샌페드로','1980년부터 1981년 초 사진에서 1970년대 CBS 시기 스트라토캐스터가 보인다.',['fender-stratocaster'],[]),
  E('Double Nickels on the Dime','studio',1983,1984,'미국 캘리포니아 (SST 레코드)','디스토션 오버더빙은 선버스트 깁슨 ES-125에 TS9를 걸어 녹음했다. 이 외에는 이펙트를 거의 쓰지 않았다.',['gibson-es-125','ibanez-ts9'],['fender-telecaster']),
  E('Double Nickels / Project: Mersh Tour','live',1984,1985,'미국 각지','EMG 픽업을 단 1970년대 텔레캐스터 커스텀 등을 썼다. 블랙페이스 밴드마스터 헤드와 트윈 리버브를 쓴 기록이 있으나 시기별 구분은 분명치 않다.',['fender-telecaster-custom','fender-bandmaster-blackface'],['twin'])
 ],sources:[src('D. Boon Gear - Equipboard',EB+'d-boon')]}),
A({id:'marty-stuart',name:'Marty Stuart',ko:'마티 스튜어트',rank:'RS250 #174',alias:['stuart','스튜어트','fabulous superlatives','페뷸러스 슈퍼러티브스'],role:'기타·만돌린 · 마티 스튜어트 앤 히즈 페뷸러스 슈퍼러티브스',
 blurb:'컨트리 기타·만돌린 연주자로, 클래런스 화이트의 B-벤더 텔레캐스터를 소유하고 있다.',
 eras:[
  E('Fabulous Superlatives Tour','live',2022,2022,'미국 (Premier Guitar Rig Rundown)','클래런스 화이트의 미망인에게서 산 B-벤더 텔레캐스터를 실버페이스 디럭스 리버브에 연결했다. 보드에 래디얼 빅샷 부스터, 킬리 슈퍼 팻 모드, MXR 6밴드 EQ, MXR 리버브가 있으나 연결 순서는 확인하지 못했다.',['white-bbender-telecaster','radial-bigshot-pb1','keeley-super-phat-mod','mxr-6-band-eq','mxr-reverb','fender-deluxe-reverb'],['fender-esquire','martin-hd40-marty-stuart'])
 ],sources:[src('Marty Stuart Gear - Equipboard',EB+'marty-stuart')]}),
A({id:'sadie-dupuis',name:'Sadie Dupuis',ko:'세이디 듀푸이',rank:'RS250 #176',alias:['dupuis','듀푸이','speedy ortiz','스피디 오티즈','sad13'],role:'기타·보컬 · 스피디 오티즈, Sad13',
 blurb:'인디 록 밴드 스피디 오티즈의 기타리스트·보컬이자 솔로 프로젝트 Sad13으로 활동한다.',
 eras:[
  E('Speedy Ortiz Tour (Twerp Verse 시기)','live',2017,2022,'미국 각지','2017~2022년 커스텀 모니커 아나스타샤로 투어했고, 이 기타는 로큰롤 명예의 전당 전시에 포함됐다. 주 투어 앰프 핫로드 디빌 410과 OCD 등 페달은 시점이 다른 인터뷰에서 나온 것이다.',['moniker-anastasia','fulltone-ocd','fender-hot-rod-deville'],['fender-jazzmaster','prs-s2-mira','eqd-pitch-bay','catalinbread-callisto'])
 ],sources:[src('Sadie Dupuis Gear - Equipboard',EB+'sadie-dupuis')]}),
A({id:'rodrigo-sanchez',name:'Rodrigo Sánchez',ko:'로드리고 산체스',rank:'RS250 #177',alias:['rodrigo sanchez','rodrigo y gabriela','로드리고 이 가브리엘라','rodrigo','로드리고','tierra ácida'],role:'기타 · 로드리고 이 가브리엘라',
 blurb:'멕시코 듀오 로드리고 이 가브리엘라의 리드 기타리스트로, 메탈 밴드 출신답게 나일론 기타를 피크로 친다.',
 eras:[
  E('9 Dead Alive','studio',2014,2014,'멕시코·미국','기타 두 대와 마이크 두 개로 프로듀서·이펙트 없이 녹음했다. 피에조 픽업 여러 개를 넣은 야마하 시그니처 NTX1200R을 썼다.',['yamaha-ntx1200r'],[]),
  E('In Between Thoughts...A New World Tour','live',2023,2023,'미국 내슈빌 라이먼 오디토리엄','야마하 NX 기반 커스텀 기타의 언더새들 신호는 레흘레 3at1, 볼륨 페달, 스플리터를 거쳐 프랙탈 Axe-Fx로, 바디 피에조는 따로 DI로 보냈다. 한쪽 분기는 보스 OC-3를 거쳐 별도 채널로 간다. 일렉트릭은 2008년 산 레스폴 커스텀 실버버스트다.',['yamaha-nx-custom','lehle-3at1','fractal-axe-fx-xl-plus'],['boss-oc-3','gibson-les-paul-custom-silverburst','fender-jaguar'])
 ],sources:[src('Rig Rundown: Rodrigo y Gabriela - Premier Guitar','https://www.premierguitar.com/videos/rig-rundowns/rodrigo-y-gabriela'),src('Shredding Nylon: Rodrigo y Gabriela - Premier Guitar','https://www.premierguitar.com/shredding-nylon-rodrigo-y-gabriela'),src('Rodrigo y Gabriela - Wikipedia',W+'Rodrigo_y_Gabriela')]}),
A({id:'gabriela-quintero',name:'Gabriela Quintero',ko:'가브리엘라 킨테로',rank:'RS250 #177',alias:['gabriela','가브리엘라','rodrigo y gabriela','로드리고 이 가브리엘라','tierra ácida'],role:'기타 · 로드리고 이 가브리엘라',
 blurb:'로드리고 이 가브리엘라의 리듬 기타리스트로, 손가락만으로 기타 바디를 두드리는 타악기식 주법을 쓴다.',
 eras:[
  E('9 Dead Alive','studio',2014,2014,'멕시코·미국','피에조 픽업 여러 개를 넣은 야마하 시그니처 NCX2000R을 썼고, 앨범은 이펙트 없이 녹음했다.',['yamaha-ncx2000r'],[]),
  E('In Between Thoughts...A New World Tour','live',2023,2023,'미국 내슈빌 라이먼 오디토리엄','야마하 NTX 기반 프로토타입에 LR 백스 엘리먼트, 피에조 여섯 개, 내부 DPA 4099 마이크를 달았다. 스테레오 볼륨 페달과 크라이베이비를 거친 뒤 한쪽은 DI로, 한쪽은 볼륨 페달과 보스 OC-3로 한 옥타브 아래 소리를 더한다.',['yamaha-ntx-prototype','crybaby',['direct-box','boss-oc-3']],['dpa-4099'])
 ],sources:[src('Rig Rundown: Rodrigo y Gabriela - Premier Guitar','https://www.premierguitar.com/videos/rig-rundowns/rodrigo-y-gabriela'),src('Shredding Nylon: Rodrigo y Gabriela - Premier Guitar','https://www.premierguitar.com/shredding-nylon-rodrigo-y-gabriela')]})
];
const G=(name,cat,color,maker,desc)=>({name,cat,color,maker,desc});
const gear={
'betts-goldie':G('Gibson Les Paul Goldtop 1957 "Goldie"','guitar','#b8862f','깁슨 · 1957','디키 베츠의 골드톱 레스폴로, 마감이 산화되자 뒤에 빨간색으로 다시 칠했다.'),
'gibson-les-paul-deluxe':G('Gibson Les Paul Deluxe','guitar','#7a2a1e','깁슨 · 1969~','미니 험버커를 단 레스폴 모델이다.'),
'fender-duo-sonic':G('Fender Duo-Sonic','guitar','#e8dcc0','펜더 · 1956~','숏스케일 싱글코일 두 개짜리 학생용 모델이다.'),
'vox-super-beatle':G('Vox Super Beatle','amp','#1a1a1a','복스(미국 톰스 사) · 1966~','트랜지스터 프리앰프를 쓴 대출력 앰프로 미국 시장용이다.'),
'vox-phantom-xii':G('Vox Phantom XII','guitar','#f2f0ea','복스 · 1965~','오각형 바디의 12현 일렉트릭 기타다.'),
'guild-s-100':G('Guild S-100','guitar','#6b1f1a','길드 · 1970~','SG와 비슷한 더블컷 솔리드바디 기타다.'),
'alvarez-yairi-wy1':G('Alvarez-Yairi WY1 (Bob Weir model)','acoustic','#c99a5b','알바레즈 야이리 · 일본','밥 위어 시그니처 얇은 바디 어쿠스틱-일렉트릭으로 System 500 프리앰프를 달았다.'),
'gibson-lg':G('Gibson LG (1960s)','acoustic','#d9b77a','깁슨 · 1960년대','소형 플랫톱 어쿠스틱이다.'),
'klark-teknik-dn360':G('Klark Teknik DN360','rack','#2a2a2a','클라크 테크닉 · 영국','랙 마운트 2채널 30밴드 아날로그 그래픽 EQ다.'),
'rivera-sedona':G('Rivera Sedona','amp','#5a3a22','리베라 · 미국','어쿠스틱·일렉트릭 겸용 튜브 콤보 앰프다.'),
'victoria-double-deluxe':G('Victoria Double Deluxe','amp','#c9b27a','빅토리아 · 미국','트위드 펜더 회로를 바탕으로 한 핸드와이어드 콤보다.'),
'ehx-16-second-delay':G('Electro-Harmonix 16 Second Digital Delay','pedal','#c8c8c8','일렉트로하모닉스 · 1980년대','최대 16초 샘플을 반복할 수 있는 초기 루퍼 겸 딜레이다.'),
'jw-black-t-style':G('J.W. Black T-Style','guitar','#d8c49a','J.W. 블랙 · 미국','텔레캐스터 형태 커스텀 기타로, 매스터리 브리지와 캘러헌 픽업을 달았다.'),
'ehx-nano-pocket-metal-muff':G('Electro-Harmonix Nano Pocket Metal Muff','pedal','#1a1a1a','일렉트로하모닉스','소형 하이게인 퍼즈·디스토션 페달이다.'),
'gibson-ga-18-explorer':G('Gibson GA-18 Explorer','amp','#6a4a30','깁슨 · 1959~62','10인치 스피커 하나와 트레몰로가 달린 소형 튜브 콤보다.'),
'ibanez-talman':G('Ibanez Talman (Prestige)','guitar','#7ab8c8','아이바네즈 · 일본','오프셋 바디 기타로, 이베트 영은 세이모어 던컨 싱글코일을 달아 썼다.'),
'ibanez-yy20':G('Ibanez YY20 Talman (Yvette Young)','guitar','#9fd0c8','아이바네즈 · 2021~','이베트 영 시그니처 탤먼 모델이다.'),
'strandberg-boden-os7':G('.strandberg* Boden OS 7','guitar','#e6e0d6','스트랜드버그 · 스웨덴','헤드리스 팬드프렛 7현 기타다.'),
'eqd-warden':G('EarthQuaker Devices The Warden','pedal','#d9d9d9','어스퀘이커 디바이시스 · 미국','옵티컬 컴프레서 페달이다.'),
'zvex-instant-lofi-junky':G('ZVEX Instant Lo-Fi Junky','pedal','#d8c050','지벡스 · 미국','코러스·비브라토와 로파이 압축을 섞는 페달이다.'),
'gca-amaterasu':G('Ground Control Audio Amaterasu','pedal','#e0e0e0','그라운드 컨트롤 오디오 · 미국','부스트 페달이다.'),
'way-huge-supa-puss':G('Way Huge Supa-Puss','pedal','#5a2a6a','웨이 휴즈 · 미국','아날로그 딜레이 페달이다.'),
'mxr-10-band-eq':G('MXR 10 Band EQ','pedal','#1a1a1a','MXR · 미국','10밴드 그래픽 EQ 페달이다.'),
'gibson-es-125':G('Gibson ES-125','guitar','#7a4a22','깁슨 · 1941~1970','P-90 픽업 하나를 단 풀할로 아치톱이다.'),
'gibson-es-5':G('Gibson ES-5','guitar','#e3c88f','깁슨 · 1949~','P-90 세 개를 단 대형 할로바디 아치톱이다.'),
'ray-butts-echosonic':G('Ray Butts EchoSonic','amp','#3a2a1e','레이 버츠 · 미국 일리노이주 카이로','테이프 에코를 내장한 핸드메이드 콤보로, 70대 미만이 제작됐다.'),
'microfrets-spacetone':G('Micro-Frets Spacetone','guitar','#8a3a1e','마이크로프렛츠 · 미국 메릴랜드','세미할로 바디의 1970년대 미국 기타다.'),
'epiphone-emperor':G('Epiphone Emperor E112T','guitar','#c08a4a','에피폰 · 1950~60년대','에피폰 최상급 대형 일렉트릭 아치톱이다.'),
'gibson-les-paul-junior':G('Gibson Les Paul Junior','guitar','#5a2a1a','깁슨 · 1954~','P-90 픽업 하나를 단 저가형 레스폴이다.'),
'gibson-les-paul-junior-dc':G('Gibson Les Paul Junior Double Cutaway','guitar','#9a1a1a','깁슨 · 1958~','더블컷 바디에 P-90 하나를 단 레스폴 주니어다.'),
'gibson-firebird-v':G('Gibson Firebird','guitar','#a02a1e','깁슨 · 1963~','리버스 바디와 미니 험버커가 특징인 솔리드바디 기타다.'),
'rickenbacker-325':G('Rickenbacker 325','guitar','#1a1a1a','리켄배커 · 1958~','숏스케일 3픽업 기타로, 존 레논의 기타로 유명하다.'),
'gibson-j-160e':G('Gibson J-160E','acoustic','#8a4a1e','깁슨 · 1954~','P-90 픽업을 단 어쿠스틱-일렉트릭 기타다.'),
'vox-ac15':G('Vox AC15','amp','#2a2a2a','복스 · 1958~','EL84 출력관을 쓴 15W 튜브 콤보다.'),
'dobro-hound-dog':G('Dobro Hound Dog','acoustic','#8a5a2a','도브로','라운드넥 리조네이터 기타다.'),
'fender-strat-ultra':G('Fender Strat Ultra (1992)','guitar','#3a3a3a','펜더 · 1990~','레이스 센서 픽업을 단 미국산 고급 스트랫이다.'),
'ibanez-tube-king':G('Ibanez Tube King TK999US','pedal','#c0c0c0','아이바네즈 · 1994~','12AX7 진공관을 넣은 오버드라이브 페달이다.'),
'eqd-afterneath':G('EarthQuaker Devices Afterneath','pedal','#2a4a6a','어스퀘이커 디바이시스 · 미국','리버브와 딜레이를 섞은 앰비언트 페달이다.'),
'maestro-uss-1':G('Maestro USS-1 Universal Synthesizer System','pedal','#3a3a3a','마에스트로 · 1970년대','기타용 필터·옥타브·퍼즈를 묶은 이펙트 유닛이다.'),
'maestro-fsh-1':G('Maestro FSH-1 Filter Sample/Hold','pedal','#3a3a3a','마에스트로 · 1970년대','샘플 앤 홀드 필터 이펙트다.'),
'maestro-boomerang':G('Maestro Boomerang','pedal','#2a2a2a','마에스트로 · 1970년대','와우·볼륨 페달이다.'),
'harmony-meteor':G('Harmony Meteor','guitar','#c09060','하모니 · 미국','싱글컷 세미할로 기타다.'),
'elpico-ac55':G('Elpico AC55','amp','#3a6a3a','엘피코 · 영국','데이브 데이비스가 \'작은 초록색 앰프\'라 부른 소형 앰프로, 스피커를 찢어 쓴 일화로 유명하다.'),
'fender-electric-xii':G('Fender Electric XII','guitar','#a03a2a','펜더 · 1965~69','하키스틱 헤드의 12현 일렉트릭 기타다.'),
'guild-starfire':G('Guild Starfire','guitar','#7a2a1e','길드 · 1960년대','세미할로 바디 기타다.'),
'epiphone-crestwood-custom':G('Epiphone Crestwood Custom','guitar','#e8e0d0','에피폰 · 1958~','미니 험버커를 단 솔리드바디 기타다.'),
'erlewine-lazer':G('Erlewine Lazer','guitar','#e8e0d8','얼와인 기타스 · 미국 텍사스','작은 바디의 헤드리스 기타로, 조니 윈터의 후기 주력 기타다.'),
'boss-ce-2':G('Boss CE-2 Chorus','pedal','#5a9ad0','보스 · 1979~','아날로그 BBD 코러스 페달이다.'),
'musicman-410-combo':G('Music Man 410 combo','amp','#2a2a2a','뮤직맨 · 1970년대','10인치 스피커 네 개를 단 120W 콤보로, 튜브 출력단에 솔리드스테이트 프리앰프를 썼다.'),
'williamson-leopard-lady':G('Gibson Les Paul Custom 1969 "Leopard Lady"','guitar','#1a1a1a','깁슨 · 1969','제임스 윌리엄슨이 재규어와 SG를 주고 바꾼 레스폴 커스텀이다.'),
'gibson-b-25':G('Gibson B-25','acoustic','#b07a40','깁슨 · 1962~','소형 플랫톱 어쿠스틱이다.'),
'budda-budwah':G('Budda Bud-Wah','pedal','#3a3a3a','버다 · 미국','와우 페달이다.'),
'voodoo-lab-amp-selector':G('Voodoo Lab Amp Selector','pedal','#2a2a2a','부두랩 · 미국','여러 앰프를 고르거나 함께 쓰게 하는 스위처다.'),
'blackstar-artisan-30':G('Blackstar Artisan 30','amp','#1a1a1a','블랙스타 · 영국','핸드와이어드 30W 튜브 앰프다.'),
'blackstar-htv-412':G('Blackstar HTV-412','cab','#1a1a1a','블랙스타 · 영국','4x12 캐비닛이다.'),
'fishman-aura-sixteen':G('Fishman Aura Sixteen','pedal','#c0c0c0','피시맨 · 미국','어쿠스틱 이미징 프로세서다.'),
'standel-bass-amp':G('Standel bass amp (2x15)','amp','#2a2a2a','스탠델 · 미국','15인치 스피커 두 개를 단 솔리드스테이트 베이스 앰프다.'),
'wurlitzer-horns':G('Wurlitzer horns','cab','#8a6a4a','위르리처','치폴리나가 트윈 리버브와 듀얼 쇼맨으로 울린 혼 스피커 여섯 개다.'),
'dearmond-602':G('DeArmond 602 volume pedal','pedal','#2a2a2a','디아몬드 · 미국','볼륨 페달로, 만자네라는 리복스 테이프 속도 조절에 썼다.'),
'revox-tape-recorder':G('Revox tape recorder','other','#9a9a9a','리복스 · 스위스','셀싱크·가변 속도 기능을 갖춘 릴투릴 테이프 레코더다.'),
'rickenbacker-330-12':G('Rickenbacker 330/12','guitar','#c0402a','리켄배커','12현 세미할로 기타다.'),
'mutron-volume-wah':G('Mu-Tron C-200 Volume-Wah','pedal','#c0c0c0','뮤지트로닉스 · 1970년대','볼륨과 와우를 하나로 묶은 페달이다.'),
'fender-telecaster-custom':G('Fender Telecaster Custom (1970s)','guitar','#5a3a22','펜더 · 1972~','넥 쪽에 험버커를 단 텔레캐스터다.'),
'fender-bandmaster-blackface':G('Fender Bandmaster (blackface head)','amp','#1a1a1a','펜더 · 1963~67','2x12 캐비닛과 쓰는 블랙페이스 튜브 헤드다.'),
'white-bbender-telecaster':G('Clarence White B-Bender Telecaster','guitar','#d8c49a','펜더 · 1954 바디, 파슨스/화이트 B-벤더','클래런스 화이트가 쓰던 B-벤더 텔레캐스터로, 현재 마티 스튜어트가 소유하고 있다.'),
'radial-bigshot-pb1':G('Radial BigShot PB1','pedal','#3a3a3a','래디얼 · 캐나다','클래스 A 부스터 페달이다.'),
'keeley-super-phat-mod':G('Keeley Super Phat Mod','pedal','#2a5a8a','킬리 · 미국','오버드라이브 페달이다.'),
'martin-hd40-marty-stuart':G('Martin HD-40 Marty Stuart','acoustic','#c08a4a','마틴 · 1996','마티 스튜어트 시그니처 드레드넛이다.'),
'moniker-anastasia':G('Moniker Anastasia (custom)','guitar','#c04a6a','모니커 기타스 · 미국 텍사스','세이디 듀푸이가 2017~2022년 투어에 쓴 커스텀 기타다.'),
'fulltone-ocd':G('Fulltone OCD','pedal','#e8e8e8','풀톤 · 미국','오버드라이브·디스토션 페달이다.'),
'prs-s2-mira':G('PRS S2 Mira Semi-Hollow','guitar','#7a2a2a','PRS · 미국','세미할로 S2 미라 모델이다.'),
'eqd-pitch-bay':G('EarthQuaker Devices Pitch Bay','pedal','#d0d0d0','어스퀘이커 디바이시스 · 미국','폴리포닉 하모나이저·옥타브 페달이다.'),
'catalinbread-callisto':G('Catalinbread Callisto','pedal','#4a6a9a','캐털린브레드 · 미국','코러스·비브라토 페달이다.'),
'yamaha-ntx1200r':G('Yamaha NTX1200R','acoustic','#c8a070','야마하','얇은 바디의 나일론 현 일렉트릭-어쿠스틱이다.'),
'yamaha-ncx2000r':G('Yamaha NCX2000R','acoustic','#c8a070','야마하','나일론 현 일렉트릭-어쿠스틱이다.'),
'yamaha-nx-custom':G('Yamaha NX-series custom (Rodrigo Sánchez)','acoustic','#b89060','야마하 커스텀','스프루스 탑, 나토 백·사이드에 LR 백스 엘리먼트와 피에조를 단 로드리고 전용 기타다.'),
'yamaha-ntx-prototype':G('Yamaha NTX-based prototype (Gabriela Quintero)','acoustic','#b89060','야마하 커스텀','피에조 여섯 개와 3채널 프리앰프, 내부 마이크를 단 가브리엘라 전용 기타다.'),
'fractal-axe-fx-xl-plus':G('Fractal Audio Axe-Fx II XL+','rack','#1a1a1a','프랙탈 오디오 · 미국','랙 마운트 앰프 모델러·멀티이펙트다.'),
'fender-jaguar':G('Fender Jaguar','guitar','#2a3a6a','펜더 · 1962~','24인치 숏스케일 오프셋 기타다.')
};
require('fs').writeFileSync('/home/user/rig-archive/data/batch-g4.json',JSON.stringify({artists,gear},null,1));
