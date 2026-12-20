import sys
p='b13build.py'; s=open(p,encoding='utf-8').read()
R=[
# PRS
(', "approx": True}', '}'),
('Vintage Yellow 색상의 Custom 시제품 완성. 스미스는 이 기타로 주문과 투자를 받으러 다님. 연말까지 바디 형태와 로터리 5단 픽업 스위치 등 기본 설계를 확정.', 'Vintage Yellow 색상의 Custom 시제품 완성. 스미스는 이 기타로 주문과 투자를 받으러 다님.'),
("올 마호가니 모델 'PRS Guitar'의 이름을 Standard로 바꿈.", "'PRS Guitar'로 부르던 모델의 이름을 Standard로 바꿈."),
('볼트온 넥의 CE(Classic Electric) 라인 출시.', 'CE 라인 출시.'),
('보급형 SE(Student Edition) 라인 시작.', '보급형 SE 라인 시작.'),
('"product", match=["PRS SE"])', '"product", match=["SE 277", "PRS SE"])'),
('Gibson이 Singlecut이 Les Paul과 비슷하다며 낸 소송에서 1심이 생산 중지 명령. 2005년 연방 제6순회항소법원이 이를 뒤집고 소송 기각을 명해 생산 재개.', 'Gibson이 Singlecut을 두고 낸 소송에서 1심이 판매 금지 명령. 2005년 연방 제6순회항소법원이 이를 뒤집어 생산 재개.'),
('match=["Dave Navarro"], approx=True)', 'match=["Dave Navarro"])'),
('NAMM에서 대형 할로바디 SC-J Thinline 공개.', 'NAMM에서 SC-J Thinline 공개.'),
('2채널 하이게인 앰프 Archon 발표.', '하이게인 앰프 Archon 발표.'),
('폴 리드 스미스, 메이어, 더그 슈얼이 1년간 개발.', '더그 슈얼이 개발에 참여.'),
('존 메이어와 함께 만든 Silver Sky 발표. 1963~64년 Stratocaster 사양을 바탕으로 함.', '존 메이어와 함께 만든 Silver Sky 발표.'),
('마크 트레몬티 시그니처 앰프 MT 100 출시. 2025년 MT 15 개정판이 이 설계를 바탕으로 함.', '마크 트레몬티 시그니처 앰프 MT 100 출시.'),
# Jackson
('Charvel\'s Guitar Repair를 엶. 보증 기간이 끝난 Fender 수리에서 시작해 커스텀 제작과 개조로 넓힘.', "Charvel's Guitar Repair를 엶. 수리와 함께 교체용 부품·개조 작업을 함. (가게 위치를 코비나로 적은 자료도 있음)"),
("랜디 로즈의 요청으로 Flying V를 변형한 'Concorde' 시제품 제작. 디자인이 Charvel의 Strat형과 너무 달라 Jackson이라는 새 이름을 붙임.\", \"product\", match=[\"Concorde\", \"Rhoads\"])", "랜디 로즈와 12월 만남 뒤 그로버 잭슨, 팀 윌슨, 마이크 섀넌이 'Concorde' 시제품 제작. 이 기타에서 Jackson 브랜드가 시작됨.\", \"product\", match=[\"Concorde\"], by=\"Grover Jackson\")"),
('랜디 로즈가 3월 비행기 사고로 사망. 마무리되지 못한 시제품 두 대가 처음 일반에 판매된 Jackson 기타가 됨.', '랜디 로즈가 3월 사망. 남은 시제품들이 처음 판매된 Jackson 기타가 됨.'),
('Soloist를 작게 만든 Dinky 출시. 필 콜런의 PC1도 Dinky 계열.", "product", match=["Dinky", "PC1"]', 'Soloist보다 작은 Dinky 출시.", "product", match=["Dinky"]'),
('Musikmesse에서 아이언 메이든 에이드리언 스미스의 X Series 시그니처 SDX 공개. 2019년 USA San Dimas SDQM과 X Series SDXM으로 이어짐.", "product", match=["Adrian Smith San Dimas"])', 'Musikmesse에서 아이언 메이든 에이드리언 스미스의 시그니처 SDX 공개.", "product", match=["SDX"])'),
('T(2012, "Periphery 미샤 맨수어의 시그니처 Juggernaut가 이 무렵 이미 라인업에 있었고 이후 여러 버전으로 늘어남.", "product", match=["Juggernaut", "Misha Mansoor"], approx=True),', 'T(2019, "7월 USA Adrian Smith San Dimas SDQM, X Series SDXM, Pro Misha Mansoor Juggernaut HT7P 발표. Periphery 미샤 맨수어의 Juggernaut 계열은 2012년 무렵 이미 판매 중이었음.", "product", match=["Adrian Smith San Dimas", "Juggernaut"]),'),
('2017년 HSH 애시·플레임 메이플 버전 추가.', '2017년 미국산 애시·플레임 메이플 버전 추가.'),
('1980년대 후반 일본 생산 시기를 기리는 일본산 Charvel', '일본산 Charvel'),
# Kramer
('트래비스 빈과 게리 크레이머가 로스앤젤레스 선밸리에서 Travis Bean 설립. 크레이머는 뒤에 독립해 알루미늄 넥에 나무 인서트를 더한 기타를 구상.', '트래비스 빈과 게리 크레이머가 알루미늄 넥 기타 회사 Travis Bean을 시작.'),
('"Travis Bean을 함께 세웠다가 나와 알루미늄 넥에 나무 인서트를 더한 기타를 만들었다."', '"Travis Bean을 함께 시작했다가 나와 알루미늄 보강 넥 기타 회사를 세웠다."'),
('비행기에서 밴 헤일런의 매니저를 만난 일이', '밴 헤일런의 매니저를 우연히 만난 일이'),
('Pacer 라인 출시(Imperial, Special, Standard, Custom). 같은 해 말 나무 넥 기타를 내놓고 헬무트 로킹어와 트레몰로를 개발.', 'Pacer 라인 출시(Imperial, Special, Standard, Custom). Rockinger 트레몰로를 쓰고 연말 나무 넥으로 전환.'),
('Floyd Rose 트레몰로를 전 모델에 표준 장착하고 한동안 독점 공급받음. 같은 해 Baretta 출시, 연말 \'하키스틱\' 헤드스톡으로 변경.', "Floyd Rose 트레몰로를 전 모델에 표준 장착하고 독점 공급받음. 연말 '하키스틱' 헤드스톡으로 변경."),
('대니 페링턴이 설계한 어쿠스틱-일렉트릭 Ferrington 라인 출시(1985년설도 있음). 베이스 모델은 1987~1990년경 판매.", "product", match=["Ferrington"], by="Danny Ferrington", approx=True)', '어쿠스틱-일렉트릭 Ferrington 라인 출시(1985년설도 있음). 베이스 모델은 1987~1990년경 판매.", "product", match=["Ferrington"], approx=True)'),
('  {"name": "Danny Ferrington", "ko": "대니 페링턴", "role": "설계자", "note": "1980년대 중반 Kramer Ferrington 어쿠스틱-일렉트릭 라인을 설계했다."}\n', ''),
('"note": "1975년 초기 시제품을 만들었다."},', '"note": "1975년 초기 시제품을 만들었다."}'),
("NAMM 2020에서 1980년대 모델을 되살린 Original, 새 디자인의 Modern, Artist 컬렉션 공개.", "NAMM 2020에서 Original, Modern, Artist, Graphic 라인 공개(인도네시아 생산)."),
# BC Rich
('"founders": ["Bernardo Chavez Rico"]', '"founders": ["Bernie Rico"]'),
('{"name": "Bernardo Chavez Rico", "ko": "버나도 차베스 리코 (버니 리코)"', '{"name": "Bernie Rico", "ko": "버니 리코"'),
('멕시코 파라초 출신 장인을 고용해 클래식 기타·밴조 등을 만듦.', '멕시코 파라초 출신 장인을 고용.'),
('첫 양산 일렉트릭 기타 Seagull 출시. 같은 해 닐 모저가 합류해 회로를 설계. (Seagull을 1971년작으로 보는 자료도 있음)", "product", match=["Seagull"], by="Neal Moser")', '첫 양산 일렉트릭 기타 Seagull 출시. 같은 해 닐 모저 합류. (Seagull을 1971년작으로 보는 자료도 있음)", "product", match=["Seagull"])'),
('"1974~1985년 외부 계약자로 일하며 Seagull 회로와 10현 Bich를 설계했다."', '"1974~1985년 B.C. Rich에서 일했고 1977년 10현 Bich를 만들었다."'),
('랜디 월턱의 Class Axe와 마케팅 계약.', 'Class Axe와 마케팅 계약.'),
('{"from": 1989, "to": 1993, "name": "Class Axe (라이선스·유통)"}', '{"from": 1988, "to": 1993, "name": "Class Axe (수입·유통, 라이선스)"}'),
('{"from": 2001, "to": 2019, "name": "Hanser Music Group"}', '{"from": 2001, "to": None, "name": "Hanser Music Group"}'),
# Schecter
('"note": "1987년 회사를 인수한 일본 사업가. ESP와 Musicians Institute도 소유했으나 Schecter와 ESP는 별개 회사로 운영된다."', '"note": "1987년 회사를 인수한 사업가. ESP와 Musicians Institute도 소유했다."'),
('"note": "1996년 사장을 맡아 한국 인천 공장 생산의 Diamond Series를 이끌었다."', '"note": "1996년 사장을 맡았다. 2년 뒤 양산형 Diamond Series가 나왔다."'),
('한국 인천의 공장에서 생산.", "product", match=["Diamond Series"], by="Michael Ciravolo")', '뒤에 한국 인천에서 생산.", "product", match=["Diamond Series"])'),
("C-1 출시. Papa Roach 제리 호턴이 'Last Resort' 뮤직비디오에서 처음 선보임.", "C-1 출시. Papa Roach의 'Last Resort' 뮤직비디오에 등장."),
('match=["Synyster Gates"], approx=True)', 'match=["Synyster Gates"])'),
('커스텀숍을 14,000제곱피트 늘리고 CNC 장비와 도장 부스 추가.', '커스텀숍을 14,000제곱피트 늘림.'),
(' USA 모델은 미국, Stage 모델은 해외 생산.', ''),
# Dean
('"city": "일리노이주 시카고",\n "founded": 1977', '"city": "일리노이주 시카고 일대",\n "founded": 1977'),
("15~16세의 다임백 대럴이 댈러스 기타 콘테스트에서 적갈색 Dean ML을 받음. 버디 블레이즈가 Floyd Rose와 Bill Lawrence 픽업을 달고 파란색 번개 무늬로 다시 칠해 1987년 돌려주었고,", "다임백 대럴이 댈러스 기타 콘테스트에서 적갈색 Dean ML을 받음. 버디 블레이즈가 개조하고 파란색에 번개 무늬로 다시 칠해 1987년 돌려주었고,"),
('2월 딘 젤린스키가 마케팅·미국 생산·아티스트 담당 컨설턴트로 복귀.', '2월 딘 젤린스키가 컨설턴트로 복귀.'),
("Washburn 계약이 끝난 다임백 대럴이 다시 문을 연 Dean의 대표 엔도서가 됐으나 계약 시작 직전 12월 8일 공연 중 피살.", "1994년부터 Washburn을 쓰던 다임백 대럴이 Dean과 다시 계약했으나 12월 8일 공연 중 총격으로 사망."),
('5월 딘 젤린스키가 계약 분쟁으로 Dean을 떠남.', '5월 딘 젤린스키가 Dean을 떠나고 8월 DBZ Guitars를 세움.'),
('2월 엘리엇 루비슨 별세. 같은 해 40주년 모델 공개.', '2월 엘리엇 루비슨 별세. 같은 해 창립 40주년.'),
('손해배상액은 4,000달러.', '손해배상액은 Gibson이 요구한 700만 달러가 아닌 4,000달러.'),
# Hamer
('"product", match=["익스플로러형", "Flying V"])', '"product", match=["익스플로러형", "Flying V", "Mini V"])'),
('존 몽고메리, 졸 댄치그, 폴 헤이머, 제임스 워커가 일리노이주에서 법인 설립.', 'Montgomery, Dantzig, Hamer, Walker 네 사람이 법인 설립.'),
('"product", match=["Phantom"], approx=True)', '"product", match=["Phantom"])'),
("주다스 프리스트 글렌 팁턴의 GT Custom 공개(양산되지 않음).", "주다스 프리스트 글렌 팁턴의 GT Custom 공개."),
('"note": "1978년 합류해 2012년까지 일했다."', '"note": "1978년 파트너로 합류했다."'),
('  {"title": "Wikipedia: Tom Petersson", "url": "https://en.wikipedia.org/wiki/Tom_Petersson"}\n', ''),
('"url": "https://en.wikipedia.org/wiki/Kaman_Music_Corporation"},', '"url": "https://en.wikipedia.org/wiki/Kaman_Music_Corporation"}'),
# Washburn
('{"from": 1928, "to": 1940, "name": "Tonk Brothers (Regal 생산)"}', '{"from": 1928, "to": None, "name": "Tonk Brothers (Regal 생산, 1940년대 초까지)"}'),
('일본 생산 Wing 시리즈 출시(1985년까지).', 'Wing 시리즈 출시(1985년까지). 초기 일부는 일본 Yamaki가 생산. 1980~1986년에는 Stage 시리즈.'),
('어쿠스틱 베이스 AB 계열을 포함한 Festival 라인 판매.', 'AB 어쿠스틱 베이스 출시(현재까지 생산).'),
(' 1991년부터 바디는 라호야, 넥은 시카고에서 만들어 조립.', ''),
("다임백 대럴과 10년 계약. ML을 바탕으로 한 Dime 333, Culprit 등 Dime 시리즈 생산(2004년까지).", "다임백 대럴 시그니처 Dime 시리즈 시작(2004년까지). 다임백은 1994~2004년 Washburn을 씀."),
# Cort
('"4월 9일 대전 콜텍 공장이 사전 예고 없이 폐쇄되고 4월 12일 인천 콜트 공장에서 대규모 정리해고. 해고 노동자들의 장기 농성이 시작됨."', '"4월 9일 대전 콜텍 공장이 예고 없이 폐쇄되고 4월 12일 인천 콜트 공장에서 대규모 정리해고. 해고 노동자들의 복직 요구 활동이 시작됨."'),
('2007년부터 이어진 소송에서 대법원이 공장 폐쇄와 해고가 정당하다고 판단해 회사 측 손을 들어줌.', '2007년부터 이어진 해고 소송에서 대법원이 회사 측 손을 들어줌.'),
# Samick
('2013년 Steinway 비상장화 때 존 폴슨에게 인수 경쟁에서 밀림.', '2013년 Steinway 인수전에서 존 폴슨에게 밀림.'),
# Moollon
(' 한국 전통 문양을 새긴 금속 케이스 페달로 알려져 있다. 회사명은 한국어 \'물론\'에서 왔다.', ' 한국 전통 문양을 새긴 금속 케이스 페달로 알려져 있다.'),
('"note": "페달 회로와 픽업, Classic 시리즈 기타 제작을 맡은 것으로 소개된다."', '"note": "1980년대 CG Ji와 같은 미술대학에서 조각을 공부했다."'),
('"note": "커스텀숍 기타와 페달·기타의 에칭 디자인을 맡은 것으로 소개된다."', '"note": "1980년대 Young Joon Park과 같은 미술대학에서 조각을 공부했다."'),
('"ko": None, "role": "공동 창업자"', '"ko": "", "role": "공동 창업자"'),
('S·T형 기타(S-Classic, T-Classic)와 P형 베이스로 이어짐.", "corp", approx=True)', 'S형 기타(S-Classic)와 P형 베이스(Classic P) 등으로 이어짐.", "product", match=["S-Classic", "T-Classic"], approx=True)'),
("1월 보도에 따르면 기타 제조사 길모어와 함께 경기도 파주에서 국산 악기 생산 라인('파주 라인')을 꾸리고 있음.", "1월 보도에 따르면 길모어(대표 최종규)와 함께 국산 '파주 라인'을 꾸리고 있음."),
('"title": "헤럴드경제: 거장 최희선의 K-사운드 \'독립 선언\' (2026-01-17)"', '"title": "헤럴드경제 기사 (2026-01-17)"'),
# Swing
('"city": "경기도 파주",', '"city": None,'),
('경기도 파주와 인도네시아 공장에서 일렉트릭·어쿠스틱 기타, 베이스, 앰프, 페달을 만들며, 커스텀숍에서 국내 연주자들의 시그니처 모델을 제작한다.', '경기도 파주와 인도네시아에 공장을 두고 해마다 NAMM 쇼에 나가며, 커스텀숍에서 국내 연주자들의 시그니처 모델을 만든다.'),
('김태영이 스윙악기를 창업하고 첫 공장을 세움. 국내 공장은 경기도 파주 부곡리.', '스윙악기 설립(대표 김태영). 국내 공장은 경기도 파주 부곡리.'),
('"role": "창업자·대표", "note": "2001년 스윙악기를 창업했다."', '"role": "대표", "note": "2016년 보도 기준 스윙악기 대표."'),
# Suhr
('밥 브래드쇼와 CAA 3+·3+SE 프리앰프와 CAA OD-100 앰프 설계.', '밥 브래드쇼와 CAA 3+ 프리앰프와 OD-100 앰프 설계. 1994년까지 기타 약 50대 제작.'),
('NAMM에서 아시아 생산 후 레이크엘시노어에서 마무리하는 Rasmus 기타 공개. 2012년 단종되고 미국산 Modern Satin 시리즈로 대체.', '아시아 생산 Rasmus 기타 출시. 2012년 단종되고 Modern Satin으로 대체.'),
('"corp", match=["Guthrie Govan"])', '"corp")'),
# Carvin
('1950년대 초 자체 통신판매 카탈로그를 내고 프로 오디오와 액세서리로 영역 확장.', '1950년대 초 자체 통신판매 카탈로그 시작. 1970년까지 Fender·Martin 공식 판매점도 겸함.'),
('1970년대 말 부품 자체 생산과 프로 오디오·조명으로 확장.', '1970년대 말 부품 자체 생산과 프로 오디오로 확장.'),
('Legacy 출시(바이의 1999년 앨범 The Ultra Zone에 사용).", "product", match=["Legacy"])', 'Legacy 출시.", "product", match=["VL100"])'),
('10월 Carvin Audio가 70년 넘게 운영한 캘리포니아 공장을 닫는다고 발표. 2018년 웹사이트를 새로 열고 창고를 미국 중부로 옮김.', '10월 Carvin Audio가 캘리포니아 공장을 닫는다고 발표. 2018년 웹사이트를 새로 열고 창고를 옮김.'),
('"role": "기타 부문 책임자", "note": "1970년대 기타 부문을 맡아 주문 제작 악기를 시작했고 Kiesel Guitars 사장이 됐다."', '"role": "사장", "note": "1970년대 기타 부문을 맡아 주문 제작 악기를 시작했다."'),
]
bad=[]
for a,b in R:
    n=s.count(a)
    if n==0: bad.append(a[:70])
    s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s)
print('missing:',bad)
