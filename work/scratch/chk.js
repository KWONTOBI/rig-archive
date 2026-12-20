
{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https:\/\//.test(String(u||''))?String(u):'';
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const CAT={guitar:'기타',acoustic:'어쿠스틱 기타',bass:'베이스',pedal:'페달',round:'페달',rack:'이펙트 유닛',amp:'앰프',cab:'캐비닛',rotary:'로터리 스피커',mic:'마이크',keys:'건반',synth:'신디사이저',drum:'드럼',console:'콘솔',other:'기타 장비'};

/* ---------- illustrations ---------- */
function art(cat,c){
 c=/^#[0-9a-f]{3,8}$/i.test(c||'')?c:'#d8cdb7';
 const k='#efe6d2',s='#0b0a09';
 switch(cat){
 case 'guitar':case 'bass':{const L=cat==='bass'?62:50;return `<svg viewBox="0 0 ${66+L} 60" aria-hidden="true"><rect x="54" y="26" width="${L}" height="8" rx="2" fill="${'#c8955a'}" stroke="${s}"/><path d="M${52+L} 24 l12 -4 l2 20 l-14 -4z" fill="#c8955a" stroke="${s}"/><path d="M6 30C6 13 20 9 32 14C38 5 50 6 54 14L56 22C58 26 58 34 56 38L54 44C50 54 38 55 32 46C20 51 6 47 6 30Z" fill="${c}" stroke="${k}" stroke-width="1.5"/><path d="M20 22C26 18 36 20 46 24L50 34C40 40 28 42 20 38Z" fill="${k}" opacity=".85"/><rect x="26" y="25" width="3" height="11" rx="1" fill="${s}"/><rect x="34" y="26" width="3" height="11" rx="1" fill="${s}"/><rect x="42" y="27" width="3" height="11" rx="1" fill="${s}"/><circle cx="24" cy="42" r="2" fill="${s}"/></svg>`}
 case 'acoustic':return `<svg viewBox="0 0 120 60" aria-hidden="true"><rect x="58" y="26" width="46" height="8" rx="2" fill="#7a4a24" stroke="${s}"/><path d="M102 23 l14 -2 v18 l-14 -2z" fill="#3a2a1c" stroke="${s}"/><path d="M8 30C8 10 26 8 34 16C40 12 50 14 52 20C58 24 58 36 52 40C50 46 40 48 34 44C26 52 8 50 8 30Z" fill="${c}" stroke="${k}" stroke-width="1.5"/><circle cx="42" cy="30" r="6" fill="${s}"/><rect x="18" y="24" width="4" height="12" rx="1" fill="${s}"/></svg>`;
 case 'round':return `<svg viewBox="0 0 80 64" aria-hidden="true"><ellipse cx="40" cy="58" rx="28" ry="4" fill="#000" opacity=".4"/><circle cx="40" cy="32" r="28" fill="${c}" stroke="${k}" stroke-width="1.5"/><path d="M18 18A28 28 0 0 1 62 18" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/><circle cx="30" cy="22" r="5" fill="${s}"/><circle cx="50" cy="22" r="5" fill="${s}"/><circle cx="40" cy="44" r="6" fill="#bbb" stroke="${s}"/></svg>`;
 case 'pedal':return `<svg viewBox="0 0 80 64" aria-hidden="true"><rect x="22" y="6" width="36" height="54" rx="4" fill="#000" opacity=".4"/><rect x="20" y="3" width="38" height="54" rx="4" fill="${c}" stroke="${k}" stroke-width="1.5"/><rect x="20" y="3" width="38" height="6" rx="3" fill="#fff" opacity=".25"/><circle cx="29" cy="15" r="4" fill="${s}"/><circle cx="39" cy="15" r="4" fill="${s}"/><circle cx="49" cy="15" r="4" fill="${s}"/><rect x="26" y="25" width="26" height="8" rx="1" fill="${k}" opacity=".85"/><circle cx="39" cy="46" r="5" fill="#bbb" stroke="${s}"/></svg>`;
 case 'amp':return `<svg viewBox="0 0 120 64" aria-hidden="true"><rect x="8" y="12" width="104" height="44" rx="4" fill="#141210" stroke="${k}" stroke-width="1.5"/><rect x="14" y="22" width="92" height="18" rx="2" fill="${c}"/>${[0,1,2,3,4,5,6].map(i=>`<circle cx="${24+i*11}" cy="31" r="3.4" fill="${s}"/>`).join('')}<circle cx="100" cy="31" r="3.4" fill="#e8352a"/><rect x="48" y="4" width="24" height="8" rx="3" fill="none" stroke="${k}" stroke-width="2"/><rect x="14" y="46" width="92" height="3" fill="${k}" opacity=".3"/></svg>`;
 case 'cab':return `<svg viewBox="0 0 80 64" aria-hidden="true"><rect x="12" y="2" width="56" height="60" rx="4" fill="#141210" stroke="${k}" stroke-width="1.5"/><rect x="17" y="7" width="46" height="50" rx="2" fill="${c}"/><g fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2"><circle cx="30" cy="20" r="9"/><circle cx="50" cy="20" r="9"/><circle cx="30" cy="44" r="9"/><circle cx="50" cy="44" r="9"/></g></svg>`;
 case 'rotary':return `<svg viewBox="0 0 80 64" aria-hidden="true"><rect x="22" y="2" width="36" height="60" rx="3" fill="${c}" stroke="${k}" stroke-width="1.5"/>${[0,1,2,3,4,5].map(i=>`<rect x="27" y="${10+i*7}" width="26" height="3" rx="1" fill="${s}" opacity=".6"/>`).join('')}<circle cx="40" cy="55" r="3" fill="${s}"/></svg>`;
 case 'mic':return `<svg viewBox="0 0 80 64" aria-hidden="true"><rect x="31" y="4" width="18" height="30" rx="9" fill="${c}" stroke="${k}" stroke-width="1.5"/><g stroke="${s}" opacity=".5"><path d="M33 12h14M33 17h14M33 22h14"/></g><path d="M40 34v20M28 58h24" stroke="${k}" stroke-width="3"/></svg>`;
 case 'keys':case 'synth':return `<svg viewBox="0 0 120 64" aria-hidden="true"><rect x="6" y="14" width="108" height="40" rx="4" fill="${c}" stroke="${k}" stroke-width="1.5"/>${cat==='synth'?[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${18+i*12}" cy="22" r="3" fill="${s}"/>`).join(''):''}<rect x="12" y="30" width="96" height="20" fill="#f6f1e4"/>${Array.from({length:14},(_,i)=>`<path d="M${12+i*6.85} 30v20" stroke="${s}" stroke-width=".8"/>`).join('')}${[0,1,3,4,5,7,8,10,11,12].map(i=>`<rect x="${16.5+i*6.85}" y="30" width="4" height="12" fill="${s}"/>`).join('')}</svg>`;
 case 'drum':return `<svg viewBox="0 0 120 64" aria-hidden="true"><ellipse cx="60" cy="40" rx="22" ry="20" fill="${c}" stroke="${k}" stroke-width="1.5"/><ellipse cx="60" cy="40" rx="14" ry="13" fill="${k}" opacity=".8"/><rect x="20" y="22" width="20" height="14" rx="3" fill="${c}" stroke="${k}"/><rect x="80" y="22" width="20" height="14" rx="3" fill="${c}" stroke="${k}"/><path d="M8 12h26M86 8h26" stroke="#d9b44a" stroke-width="3"/></svg>`;
 default:return `<svg viewBox="0 0 120 64" aria-hidden="true"><rect x="6" y="16" width="108" height="36" rx="3" fill="${c}" stroke="${k}" stroke-width="1.5"/><rect x="6" y="16" width="108" height="6" fill="#fff" opacity=".2"/><circle cx="26" cy="36" r="7" fill="${s}"/><circle cx="26" cy="36" r="2" fill="${k}"/>${[0,1,2,3].map(i=>`<circle cx="${50+i*14}" cy="36" r="4" fill="${s}"/>`).join('')}<circle cx="104" cy="28" r="2.5" fill="#e8352a"/></svg>`;
 }
}

/* ---------- curated data (editorial summaries) ---------- */
const GEAR={
 hx_strat:{name:'Fender Stratocaster',cat:'guitar',color:'#efe9dc',maker:'Fender · 1960년대 후반',desc:'오른손잡이용 스트랫을 뒤집어 왼손으로 연주했다. 시기마다 여러 대를 바꿔 썼고, 우드스톡의 올림픽 화이트 1968년형이 특히 유명하다.'},
 fuzzface:{name:'Dallas Arbiter Fuzz Face',cat:'round',color:'#c8322b',maker:'Arbiter · 1966년 출시',desc:'원형 케이스에 담긴 게르마늄·실리콘 퍼즈다. 기타 볼륨 노브로 클린부터 퍼즈까지 다루는 방식이 헨드릭스와 길모어 톤의 바탕이다.'},
 octavia:{name:'Roger Mayer Octavia',cat:'pedal',color:'#b9bcc0',maker:'Roger Mayer · 1967',desc:'한 옥타브 위 배음을 더하는 퍼즈다. Purple Haze 솔로의 날카로운 옥타브 톤으로 알려져 있다.'},
 voxwah:{name:'Vox V846 Wah',cat:'pedal',color:'#2b2b2b',maker:'Vox / Thomas Organ · 1967',desc:'초기 와우 페달이다. 헨드릭스는 1967년 Burning of the Midnight Lamp 무렵부터 썼고, Voodoo Child (Slight Return) 인트로가 대표적이다.'},
 univibe:{name:'Shin-ei Uni-Vibe',cat:'pedal',color:'#2f3d2f',maker:'Shin-ei (Univox) · 1968',desc:'로터리 스피커를 흉내 낸 포토셀 모듈레이션이다. 1969년 이후 헨드릭스 라이브의 물결치는 톤을 만들었다.'},
 marshall:{name:'Marshall Super Lead 100W',cat:'amp',color:'#d9c58e',maker:'Marshall · 모델 1959',desc:'100와트 진공관 헤드다. 볼륨을 크게 올려 앰프 자체를 찌그러뜨리는 방식으로 썼다.'},
 m412:{name:'Marshall 4x12 캐비닛',cat:'cab',color:'#2a2622',maker:'Marshall',desc:'헤드 하나에 4x12 캐비닛 두 대를 쌓는 풀스택 구성이다.'},
 blackstrat:{name:"Fender Stratocaster 'The Black Strat'",cat:'guitar',color:'#121212',maker:'Fender · 1970년 뉴욕 매니스에서 구입',desc:'길모어의 대표 기타. 넥과 픽업이 여러 번 바뀌었고, 70년대 핑크 플로이드 작품 대부분에 쓰였다. 2019년 경매에서 약 400만 달러에 낙찰됐다.'},
 redstrat:{name:"Fender '57 Reissue Stratocaster (캔디 애플 레드)",cat:'guitar',color:'#b8202a',maker:'Fender · 1980년대 리이슈',desc:'1980년대 중반부터 2000년대 초까지 블랙 스트랫 대신 주력으로 쓴 빨간 스트랫이다. EMG 액티브 픽업을 달았다.'},
 echorec:{name:'Binson Echorec 2',cat:'rack',color:'#8f9aa3',maker:'Binson · 이탈리아',desc:'자기 드럼에 녹음해 되읽는 방식의 에코 유닛이다. 초기 핑크 플로이드 사운드의 공간감을 만들었다.'},
 hiwatt:{name:'Hiwatt DR103 Custom 100',cat:'amp',color:'#d8d2c4',maker:'Hiwatt · 영국',desc:'헤드룸이 큰 100와트 헤드다. 앰프는 깨끗하게 두고 페달로 드라이브를 만드는 길모어 방식의 중심이다.'},
 wem:{name:'WEM 4x12 캐비닛',cat:'cab',color:'#2a2622',maker:'WEM',desc:'핑크 플로이드가 70년대에 쓴 WEM 캐비닛이다.'},
 bigmuff:{name:'Electro-Harmonix Big Muff π',cat:'pedal',color:'#c9c9c4',maker:'Electro-Harmonix · 1969',desc:'서스테인이 긴 퍼즈다. Comfortably Numb 솔로 톤으로 널리 알려졌다. 시기에 따라 램스헤드, 러시아산(소브텍) 등 판이 다르다.'},
 tc2290:{name:'TC Electronic 2290',cat:'rack',color:'#2a2a2e',maker:'TC Electronic · 1985',desc:'랙 디지털 딜레이다. 80년대 후반 이후 길모어 시스템의 딜레이를 맡았다.'},
 srv1:{name:"Fender Stratocaster 'Number One'",cat:'guitar',color:'#6b3a1c',maker:'Fender · 바디 1962년경, 넥 1960년대 초',desc:'SRV의 상징인 선버스트 스트랫이다. 굵은 현(.013 이상)을 걸고 반음 내린 튜닝을 썼다.'},
 ts808:{name:'Ibanez TS808 Tube Screamer',cat:'pedal',color:'#2f8a4b',maker:'Ibanez · 1979',desc:'미드를 밀어 올려 앰프를 더 세게 때리는 오버드라이브다. 나중에 TS9, TS10도 썼다.'},
 vibroverb:{name:'Fender Vibroverb (1964)',cat:'amp',color:'#d8d2c4',maker:'Fender · 블랙페이스',desc:'15인치 스피커 하나를 단 콤보다. 텍사스 플러드 녹음에서 기본 앰프로 두 대를 썼다.'},
 dumble:{name:'Dumble Steel String Singer',cat:'amp',color:'#2b2b2b',maker:'Howard Dumble 제작',desc:'잭슨 브라운의 스튜디오에 있던 덤블 앰프다. 텍사스 플러드 녹음 때 빌려 썼다.'},
 vibratone:{name:'Fender Vibratone',cat:'rotary',color:'#2a2622',maker:'Fender · 레슬리형 로터리 스피커',desc:'회전 드럼으로 소리를 흔드는 스피커다. Cold Shot의 일렁이는 톤을 만들었다.'},
 dragontele:{name:"Fender Telecaster 1959 'Dragon'",cat:'guitar',color:'#e8e2d2',maker:'Fender · 1959',desc:'제프 벡에게 받은 텔레캐스터. 페이지가 직접 드래곤 그림을 그려 넣었다. 레드 제플린 1집의 주력 기타다.'},
 tonebender:{name:'Sola Sound Tone Bender Professional MkII',cat:'pedal',color:'#b8b9b4',maker:'Sola Sound · 영국',desc:'게르마늄 퍼즈다. 페이지가 야드버즈 시절부터 레드 제플린 초기까지 썼다.'},
 supro:{name:'Supro 1690T Coronado',cat:'amp',color:'#5a6f7a',maker:'Supro · 1959년경',desc:'작은 미국제 콤보다. 1집 녹음 앰프로 알려졌고, 2019년 페이지가 모델명을 직접 밝혔다.'},
 lp1:{name:"Gibson Les Paul Standard 1959 'Number One'",cat:'guitar',color:'#c98a2e',maker:'Gibson · 1959 (1969년 조 월시에게 구입)',desc:'2집 이후 페이지의 대표 기타다. 넥을 얇게 깎은 선버스트 레스폴이다.'},
 eds1275:{name:'Gibson EDS-1275 더블넥',cat:'guitar',color:'#7a1418',maker:'Gibson',desc:'12현과 6현이 한 몸인 더블넥이다. 공연에서 Stairway to Heaven을 연주하려고 썼다.'},
 crybaby:{name:'Vox / Cry Baby 와우',cat:'pedal',color:'#2b2b2b',maker:'Vox · Thomas Organ',desc:'70년대 제플린 공연에서 쓴 와우다.'},
 echoplex:{name:'Maestro Echoplex EP-3',cat:'rack',color:'#4a4f57',maker:'Maestro · 테이프 에코',desc:'테이프 루프 에코다. Dazed and Confused의 바이올린 활 연주 구간 등에서 공간을 만들었다.'},
 theremin:{name:'Sonic Wave 테레민',cat:'other',color:'#2e2e2e',maker:'Sonic Wave',desc:'안테나에 손을 가까이 대어 음높이를 바꾸는 악기다. Whole Lotta Love 중간부에 쓰였다.'},
 mustang:{name:'Fender Mustang',cat:'guitar',color:'#2f6db0',maker:'Fender · 1969년형 컴페티션 등',desc:'쇼트 스케일 학생용 기타다. 왼손잡이 모델이 싸고 구하기 쉬워 코베인의 주력이 됐다.'},
 jaguar:{name:'Fender Jaguar',cat:'guitar',color:'#b5652a',maker:'Fender · 1965년경',desc:'험버커로 개조한 선버스트 재규어다. 네버마인드 시기에 함께 썼다.'},
 ds1:{name:'Boss DS-1 Distortion',cat:'pedal',color:'#e86a1c',maker:'Boss · 1978',desc:'주황색 디스토션이다. 네버마인드 시기 코베인의 기본 드라이브였고, 나중에 DS-2로 바꿨다.'},
 ds2:{name:'Boss DS-2 Turbo Distortion',cat:'pedal',color:'#e8601c',maker:'Boss · 1987',desc:'모드 II가 있는 디스토션이다. 코베인의 인 유테로 시기와 프루시안테의 RHCP 시기에 핵심 드라이브였다.'},
 smallclone:{name:'Electro-Harmonix Small Clone',cat:'pedal',color:'#9aa0a6',maker:'Electro-Harmonix · 1983',desc:'아날로그 코러스다. Come As You Are의 물빛 톤을 만들었다.'},
 mesa22:{name:'Mesa/Boogie Studio .22',cat:'amp',color:'#1b1b1b',maker:'Mesa/Boogie',desc:'22와트 진공관 콤보다. 네버마인드 녹음 앰프 중 하나로 알려져 있다.'},
 bassman:{name:'Fender Bassman',cat:'amp',color:'#d8c79a',maker:'Fender',desc:'트위드 계열의 펜더 앰프다. 네버마인드 녹음에서 메사와 함께 쓰였다는 증언이 있다.'},
 d18e:{name:'Martin D-18E (1959)',cat:'acoustic',color:'#c99a5b',maker:'Martin · 1959',desc:'픽업이 달린 드레드넛이다. MTV 언플러그드에서 쓴 기타로, 2020년 경매에서 약 601만 달러에 팔렸다.'},
 twin:{name:'Fender Twin Reverb',cat:'amp',color:'#d8d2c4',maker:'Fender',desc:'2x12 콤보다. 언플러그드 무대에서 어쿠스틱 기타 소리를 이 앰프로 내보냈다.'},
 jf62:{name:'Fender Stratocaster 1962',cat:'guitar',color:'#5a3518',maker:'Fender · 1962 (선버스트)',desc:'1998년 복귀 후 프루시안테의 주력 기타다. Californication 기타 파트 대부분을 이 기타로 연주했다.'},
 mistress:{name:'Electro-Harmonix Electric Mistress',cat:'pedal',color:'#b8bcc0',maker:'Electro-Harmonix',desc:'플랜저다. Californication 시기의 몽롱한 클린 톤을 만들었다.'},
 major:{name:'Marshall Major 200W',cat:'amp',color:'#d9c58e',maker:'Marshall · 1960년대 후반',desc:'200와트 대출력 헤드다. 프루시안테의 클린과 드라이브 톤의 바탕이었다.'},
 jubilee:{name:'Marshall Silver Jubilee 2555',cat:'amp',color:'#c0c2c4',maker:'Marshall · 1987',desc:'은색 주빌리 헤드다. 2000년대 초 라이브에서 메이저와 함께 울렸다.'},
 wh10:{name:'Ibanez WH10 Wah',cat:'pedal',color:'#2c7a4a',maker:'Ibanez',desc:'초록색 와우다. 프루시안테가 Cry Baby보다 넓은 음역을 좋아해 썼다.'},
 fm4:{name:'Line 6 FM4 Filter Modeler',cat:'pedal',color:'#5a8f2a',maker:'Line 6',desc:'엔벨로프 필터와 신스 효과를 담은 모델러다.'},
 dl4:{name:'Line 6 DL4 Delay Modeler',cat:'pedal',color:'#2f7d2f',maker:'Line 6',desc:'여러 딜레이와 루퍼가 든 초록색 모델러다.'},
 jazzb:{name:"Fender Jazz Bass 1962 'Bass of Doom'",cat:'bass',color:'#6b3a1c',maker:'Fender · 1962',desc:'자코가 직접 프렛을 뽑고 지판에 에폭시를 바른 프렛리스 재즈 베이스다.'},
 ac360:{name:'Acoustic 360',cat:'amp',color:'#1b1b1b',maker:'Acoustic Control Corp.',desc:'프리앰프 헤드다. 자코는 두 대를 겹쳐 쓰는 경우가 많았다.'},
 ac361:{name:'Acoustic 361 캐비닛',cat:'cab',color:'#2a2622',maker:'Acoustic Control Corp.',desc:'18인치 스피커 하나를 접이식 혼에 넣은 대형 캐비닛이다(파워앰프 내장).'},
 mxrdd:{name:'MXR Digital Delay',cat:'rack',color:'#2a2a2e',maker:'MXR · 랙',desc:'짧은 프레이즈를 반복하는 루프로 써서, 혼자 만든 반주 위에 솔로를 올렸다.'}
};
const ARTISTS=[
 {id:'hendrix',part:'guitar',country:'intl',name:'Jimi Hendrix',ko:'지미 헨드릭스',alias:['헨드릭스','핸드릭스','지미 핸드릭스','hendrix','jimi'],role:'기타 · 보컬',blurb:'퍼즈와 와우, 마샬 풀스택으로 일렉트릭 기타 연주의 문법을 새로 쓴 기타리스트다.',gear:GEAR,eras:[
  {title:'Are You Experienced',kind:'studio',from:1966,to:1967,where:'런던 · 드 레인 리, 올림픽 스튜디오',note:'Purple Haze, Fire 등에서 옥타비아와 퍼즈 페이스를 마샬에 물렸다. 녹음 장비는 세션마다 달라 대표 구성으로 정리했다.',chain:['hx_strat','octavia','fuzzface','marshall','m412']},
  {title:'Axis: Bold as Love · Electric Ladyland',kind:'studio',from:1967,to:1968,where:'런던 올림픽 · 뉴욕 레코드 플랜트',note:'와우가 합류한 시기다. Voodoo Child (Slight Return)의 인트로가 와우의 대표 예다.',chain:['hx_strat','fuzzface','voxwah','marshall','m412']},
  {title:'Band of Gypsys · 필모어 이스트',kind:'live',from:1969,to:1970,where:'뉴욕 필모어 이스트 · 1969년 12월 31일–1970년 1월 1일',note:'Machine Gun의 물결치는 톤은 유니바이브로 냈다. 페달 순서는 증언마다 조금씩 다르다.',chain:['hx_strat','fuzzface','voxwah','univibe','marshall','m412']}
 ]},
 {id:'gilmour',part:'guitar',country:'intl',name:'David Gilmour',ko:'데이비드 길모어',alias:['길모어','gilmour','pink floyd','핑크 플로이드'],role:'기타 · 보컬 · 핑크 플로이드',blurb:'앰프는 깨끗하게 두고 드라이브와 공간감은 페달과 에코로 만들었다. 한 음을 오래 노래하게 하는 톤의 기준이 됐다.',gear:GEAR,eras:[
  {title:'The Dark Side of the Moon',kind:'studio',from:1972,to:1973,where:'런던 애비 로드 스튜디오',note:'블랙 스트랫, 퍼즈 페이스, 빈슨 에코렉, 하이와트가 70년대 초 길모어의 기본 구성이다.',chain:['blackstrat','fuzzface','echorec','hiwatt','wem']},
  {title:'The Wall',kind:'studio',from:1978,to:1979,where:'프랑스 슈퍼 베어 스튜디오 외',note:'Comfortably Numb 두 번째 솔로의 긴 서스테인은 빅 머프로 알려져 있다.',chain:['blackstrat','bigmuff','hiwatt','wem']},
  {title:'P·U·L·S·E 투어',kind:'live',from:1994,to:1994,where:'런던 얼스 코트 등 · 디비전 벨 투어',note:'실제 무대는 피트 코니시가 만든 스위칭 보드로 훨씬 복잡했다. 여기서는 솔로 톤의 뼈대만 정리했다.',chain:['redstrat','bigmuff','tc2290','hiwatt','wem']}
 ]},
 {id:'srv',part:'guitar',country:'intl',name:'Stevie Ray Vaughan',ko:'스티비 레이 본',alias:['srv','본','vaughan','스티비'],role:'기타 · 보컬 · Double Trouble',blurb:'굵은 현, 넘버 원 스트랫, 튜브 스크리머로 80년대 텍사스 블루스를 되살린 기타리스트다.',gear:GEAR,eras:[
  {title:'Texas Flood',kind:'studio',from:1982,to:1982,where:'LA · 잭슨 브라운의 다운타운 스튜디오, 사흘 녹음',note:'바이브로버브 두 대와 잭슨 브라운의 덤블을 함께 울렸다.',chain:['srv1','ts808',['vibroverb','dumble']]},
  {title:"Couldn't Stand the Weather",kind:'studio',from:1984,to:1984,where:'뉴욕 파워 스테이션',note:'Cold Shot의 일렁이는 톤은 펜더 바이브라톤(로터리 스피커)으로 냈다.',chain:['srv1','ts808',['vibroverb','vibratone']]}
 ]},
 {id:'page',part:'guitar',country:'intl',name:'Jimmy Page',ko:'지미 페이지',alias:['페이지','jimmy page','led zeppelin','레드 제플린','제플린'],role:'기타 · 프로듀서 · 레드 제플린',blurb:'세션맨 출신 프로듀서의 귀로 기타를 쌓고 공간까지 녹음한 레드 제플린의 설계자다.',gear:GEAR,eras:[
  {title:'Led Zeppelin',kind:'studio',from:1968,to:1968,where:'런던 올림픽 스튜디오 · 약 30시간 녹음',note:'텔레캐스터를 작은 수프로 앰프에 물려 크게 찌그러뜨렸다. 톤 벤더 사용은 곡마다 다르다.',chain:['dragontele','tonebender','supro']},
  {title:'매디슨 스퀘어 가든 (The Song Remains the Same)',kind:'live',from:1973,to:1973,where:'뉴욕 매디슨 스퀘어 가든 · 1973년 7월',note:'주력은 레스폴 넘버 원이고, Stairway to Heaven에는 더블넥, Whole Lotta Love 중간부에는 테레민을 썼다.',chain:['lp1','crybaby','echoplex','marshall','m412'],other:['eds1275','theremin']}
 ]},
 {id:'cobain',part:'guitar',country:'intl',name:'Kurt Cobain',ko:'커트 코베인',alias:['코베인','cobain','kurt','nirvana','너바나'],role:'기타 · 보컬 · 너바나',blurb:'싸고 흔한 기타와 페달로 90년대 기타 소리를 바꾼 너바나의 프런트맨이다.',gear:GEAR,eras:[
  {title:'Nevermind',kind:'studio',from:1991,to:1991,where:'LA 사운드 시티 · 프로듀서 부치 빅',note:'디스토션은 DS-1, Come As You Are의 코러스는 스몰 클론이다. 녹음 앰프 구성은 증언에 따라 조금씩 다르다.',chain:['mustang','ds1','smallclone',['mesa22','bassman']],other:['jaguar']},
  {title:'MTV Unplugged in New York',kind:'live',from:1993,to:1993,where:'뉴욕 소니 뮤직 스튜디오 · 1993년 11월 18일',note:'어쿠스틱 공연이었지만 D-18E의 픽업 소리를 무대 뒤 트윈 리버브로 냈다.',chain:['d18e','twin']},
  {title:'In Utero 투어',kind:'live',from:1993,to:1994,where:'북미·유럽 투어',note:'드라이브는 DS-2로 바뀌었고 스몰 클론은 계속 썼다. 앰프는 시기마다 바뀌어 생략했다.',chain:['mustang','ds2','smallclone']}
 ]},
 {id:'frusciante',part:'guitar',country:'intl',name:'John Frusciante',ko:'존 프루시안테',alias:['프루시안테','frusciante','rhcp','레드 핫 칠리 페퍼스','레드핫'],role:'기타 · 레드 핫 칠리 페퍼스',blurb:'빈티지 스트랫과 마샬, 몇 개의 단순한 페달로 멜로디 같은 리듬 기타를 만든 기타리스트다.',gear:GEAR,eras:[
  {title:'Californication',kind:'studio',from:1998,to:1999,where:'LA · 프로듀서 릭 루빈',note:'62년 스트랫과 마샬 메이저가 기본이다. 드라이브는 DS-2, 리드는 빅 머프, 공간감은 일렉트릭 미스트리스로 냈다.',chain:['jf62','ds2','bigmuff','mistress','major','m412']},
  {title:'슬레인 캐슬 공연',kind:'live',from:2003,to:2003,where:'아일랜드 슬레인 캐슬 · 2003년 8월 23일',note:'메이저와 실버 주빌리를 함께 울리고 라인 6 모델러로 필터와 딜레이를 더했다.',chain:['jf62','wh10','ds2','bigmuff','fm4','dl4',['major','jubilee']]}
 ]},
 {id:'jaco',part:'bass',country:'intl',name:'Jaco Pastorius',ko:'자코 파스토리우스',alias:['자코','jaco','pastorius','weather report','웨더 리포트'],role:'베이스 · 웨더 리포트',blurb:'프렛을 뽑은 재즈 베이스로 베이스를 노래하는 멜로디 악기로 만든 베이시스트다.',gear:GEAR,eras:[
  {title:'웨더 리포트 시절 공연',kind:'live',from:1976,to:1981,where:'월드 투어 · 8:30 등',note:'어쿠스틱 360/361 조합이 자코 톤의 바탕이다. 여러 대를 겹쳐 쓴 무대도 많았다.',chain:['jazzb','ac360','ac361']},
  {title:'Word of Mouth 빅밴드 투어',kind:'live',from:1982,to:1982,where:'미국·일본 투어',note:'디지털 딜레이로 짧은 프레이즈를 반복해 그 위에 솔로를 쌓았다.',chain:['jazzb','mxrdd','ac360','ac361']}
 ]}
];

/* ---------- state ---------- */
let PH={};
let CO=[],COM={},FIRSTS=[],GCO={},COG={},USE={},PEOPLE={},EDGES=[],FAM={},mode='artist';
let cur=null,ei=0,sample=null,canSearch=false,busy=null,fpart='all',fctry='all',ALL=ARTISTS.slice(),picks=[];
const PART={guitar:'기타',bass:'베이스',keys:'건반',drums:'드럼'};
const CTRY={kr:'국내',jp:'일본'};
const nm=a=>a.ko&&a.ko!==a.name?a.ko:a.name;
const keysOf=a=>[a.name,a.ko,...(a.alias||[])].filter(Boolean).map(x=>String(x).toLowerCase());
const vq=q=>String(q||'').replace(/마셜/g,'마샬').replace(/신시사이저/g,'신디사이저').replace(/리켄베커/g,'리켄배커').replace(/드레드노트/g,'드레드넛').replace(/비틀즈/g,'비틀스').replace(/아이바네즈/g,'아이바니즈').replace(/앰펙/g,'앰페그').replace(/세이비언/g,'사비안').replace(/질지언/g,'질젼');
function match(q){q=vq(q).trim().toLowerCase();if(!q)return[];const ex=[],pre=[],inc=[];for(const a of ALL){const k=keysOf(a);if(k.some(x=>x===q))ex.push(a);else if(k.some(x=>x.startsWith(q)||x.split(/\s+/).some(w=>w.startsWith(q))))pre.push(a);else if(q.length>1&&k.some(x=>x.includes(q)))inc.push(a)}return[...ex,...pre,...inc]}
const view=$('#view'),chips=$('#chips'),ov=$('#ov'),dr=$('#dr');
const recent=()=>store.get('rig:recent')||[];

function drawChips(){
 const nk=navKey();document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===nk)));
 if(nk==='year'){chips.innerHTML=`<button class="chip" id="yrand" style="background:var(--red,#d63a2f);color:#fff;border-color:transparent">아무 해나 ↻</button>`+[1954,1965,1969,1977,1984,1991,2003].map(y=>`<button class="chip" data-go="year/${y}">${y}</button>`).join('');return}
 if(nk==='play'){chips.innerHTML=[['quiz','누구의 rig일까'],...(MODS.length?[['quiz/mod','누구의 개조 악기일까']]:[]),['vs','두 뮤지션 rig 비교']].map(([k,t])=>`<button class="chip" data-go="${k}" aria-pressed="${k==='vs'?/^vs/.test(coCur):coCur===k}">${t}</button>`).join('');return}
 if(nk==='mod'){chips.innerHTML=`<button class="chip" data-mr="1" style="background:var(--red,#d63a2f);color:#fff;border-color:transparent">아무 개조나 ↻</button><button class="chip" data-go="mod/all" aria-pressed="${coCur==='mod/all'}">전체 목록</button>`+(TECH.length?`<button class="chip" data-go="mod/tech" aria-pressed="${/^mod\/tech/.test(coCur)}">손본 사람들</button>`:'')+(M2P.length?`<button class="chip" data-go="mod/line" aria-pressed="${coCur==='mod/line'}">개조에서 제품으로</button>`:'')+Object.entries(MGRP).filter(([k])=>MODS.some(m=>mgOf(m)===k)).map(([k,t])=>`<button class="chip" data-go="mod/cat/${k}" aria-pressed="${coCur==='mod/cat/'+k}">${t}</button>`).join('');return}
 if(mode==='co'){chips.innerHTML=`<button class="chip" id="corand" style="background:var(--red,#d63a2f);color:#fff;border-color:transparent">아무 회사나 ↻</button>`+coTabs().map(([k,t])=>`<button class="chip" data-jump2="${k}" aria-pressed="${coCur==='co'&&CS===k}">${t}</button>`).join('')+(KOREA?`<button class="chip" data-go="kr">한국 악기 산업사</button>`:'');return}
 const r=recent().filter(n=>!ALL.some(a=>a.name===n));
 chips.innerHTML=picks.map(a=>`<button class="chip" data-a="${esc(a.id)}" aria-pressed="${cur&&cur.id===a.id}">${esc(nm(a))} <small>${esc(PART[a.part]||'')}</small></button>`).join('')
  + r.slice(0,4).map(n=>`<button class="chip" data-r="${esc(n)}" aria-pressed="${cur&&cur.name===n}">${esc(n)}</button>`).join('')
  + `<button class="chip" id="rand" style="background:var(--red,#d63a2f);color:#fff;border-color:transparent">아무나 보기 ↻</button>`
  + `<a class="chip" href="#all" style="text-decoration:none;display:inline-flex;align-items:center">전체 ${ALL.length}명 보기 ↓</a>`;
}
function pickSome(){const pool=ALL.slice();picks=[];const want=[['guitar','intl'],['bass','intl'],['keys','intl'],['drums','intl'],[null,'kr'],[null,'jp'],[null,'jp']];for(const[p,c]of want){const o=pool.filter(a=>(!p||a.part===p)&&a.country===c&&!picks.includes(a));if(o.length)picks.push(o[Math.random()*o.length|0])}}
function drawBrowse(){
 const cnt=k=>ALL.filter(a=>(k==='all'||a.part===k)&&(fctry==='all'||a.country===fctry)).length;
 $('#fp').innerHTML=[['all','전체'],...Object.entries(PART)].map(([k,t])=>`<button data-fp="${k}" aria-pressed="${fpart===k}">${t} ${cnt(k)}</button>`).join('');
 const fc=$('#fc');fc.querySelectorAll('button').forEach(b=>b.remove());
 fc.insertAdjacentHTML('afterbegin',[['all','전체'],['intl','해외'],['kr','국내'],['jp','일본']].map(([k,t])=>`<button data-fc="${k}" aria-pressed="${fctry===k}">${t}</button>`).join(''));
 const q=$('#af').value.trim();
 let l=(q?match(q):ALL.slice().sort((x,y)=>nm(x).localeCompare(nm(y),'ko'))).filter(a=>(fpart==='all'||a.part===fpart)&&(fctry==='all'||a.country===fctry));
 $('#alh').textContent=`모든 뮤지션 · ${l.length}명`;PGF.al=drawBrowse;const ao=pgSlice('al',l,60,fpart+'|'+fctry+'|'+q);$('#alp').innerHTML=pgNav('al',ao,l.length,60,'명');
 $('#al').innerHTML=ao.sl.map(a=>`<button data-a="${esc(a.id)}"><b>${esc(nm(a))}</b><small>${CTRY[a.country]?`<span class="kr">${CTRY[a.country]}</span> · `:''}${esc(PART[a.part]||'')} · ${esc(a.name!==nm(a)?a.name:(a.role||''))}</small>${a.rank?`<small style="display:block">${esc(a.rank)}</small>`:''}</button>`).join('')||'<p class="small">맞는 뮤지션이 없어요. 위 검색창에 이름을 넣으면 Claude가 웹에서 찾아 정리합니다.</p>';
}
function xMatch(q){q=vq(q).trim().toLowerCase();if(q.length<2)return[];const r=[];
 for(const g of GRPS)if([g.name,g.ko].some(x=>String(x||'').toLowerCase().includes(q)))r.push({h:'grp/'+g.id,t:g.ko||g.name,s:'소유 그룹'});
 for(const f of CIRC)if([f.title,...f.nodes.map(n=>n.name)].some(x=>String(x||'').toLowerCase().includes(q)))r.push({h:'circ/'+f.id,t:f.title,s:'회로 족보'});
 if(KOREA&&/한국|국산|korea/.test(q))r.push({h:'kr',t:KOREA.title||'한국 악기 산업사',s:'특집'});
 return r.slice(0,3)}
function drawSug(){const q=$('#q').value,lq=q.trim().toLowerCase();const cs=coMatch(q),ps=pMatch(q),xs=xMatch(q);const l=match(q).slice(0,Math.max(3,8-cs.length-ps.length));
 const exact=l.some(a=>keysOf(a).includes(lq))||cs.some(c=>[c.name,c.ko].some(x=>String(x||'').toLowerCase()===lq))||ps.some(p=>[p.name,p.ko].some(x=>String(x||'').toLowerCase()===lq));
 $('#sug').innerHTML=l.map(a=>`<button type="button" data-a="${esc(a.id)}"><span>${esc(nm(a))} <small>${esc(a.name!==nm(a)?a.name:'')}</small></span><small>${esc(PART[a.part]||'')}${CTRY[a.country]?' · '+CTRY[a.country]:''}</small></button>`).join('')
 +cs.map(c=>`<button type="button" data-co="${esc(c.id)}"><span>${esc(coName(c))} <small>${esc(c.name!==coName(c)?c.name:'')}</small></span><small>제조사${c.country?' · '+esc(c.country):''}</small></button>`).join('')
 +ps.map(p=>`<button type="button" data-p="${esc(p.k)}"><span>${esc(p.ko||p.name)} <small>${esc(p.ko?p.name:'')}</small></span><small>엔지니어</small></button>`).join('')
 +xs.map(x=>`<button type="button" data-go="${esc(x.h)}"><span>${esc(x.t)}</span><small>${esc(x.s)}</small></button>`).join('')
 +(q.trim()&&!exact?`<button type="button" data-ai="1"><span>“${esc(q.trim())}” 뮤지션 장비를 웹에서 찾기</span><small>Claude</small></button>`:'')}
async function loadData(){
 try{const r=await fetch('data/rigs.json');if(!r.ok)throw 0;const d=await r.json();
  for(const[k,v]of Object.entries(d.gear||{}))if(!GEAR[k])GEAR[k]=v;
  for(const a of d.artists||[])if(!ALL.some(x=>x.id===a.id||x.name.toLowerCase()===String(a.name).toLowerCase()))ALL.push({...a,gear:GEAR});
 }catch(e){}
 try{const r=await fetch('data/photos.json');if(r.ok){PH=await r.json();if(cur&&mode==='artist')draw()}}catch(e){}
 try{const r=await fetch('data/mods.json');if(r.ok)initMods(await r.json())}catch(e){}
 try{const r=await fetch('data/companies.json');if(r.ok)initCo(await r.json())}catch(e){}
 pickSome();drawChips();drawBrowse();if(CO.length&&cur&&mode==='artist')draw();route();
}
function route(){const id=decodeURIComponent(location.hash.slice(1));
 if(/^(co|eng|year|quiz|vs|circ|grp|kr|mod)(\/|$)/.test(id)){if(CO.length)openCo(id);else if(!view.querySelector('.head'))show(cur||ARTISTS[1],true);return}
 if(!id||id==='all'){if(mode==='co'){setMode('artist');draw()}return}
 const a=ALL.find(x=>x.id===id);if(a&&(a!==cur||mode!=='artist'))show(a,true)}
const flat=ch=>ch.flatMap(x=>Array.isArray(x)?x:[x]);
const gearOf=(a,id)=>a.gear[id]||{name:id,cat:'other',desc:''};

function show(a,fromHash){if(!a)return;const was=mode;cur=a;ei=0;setMode('artist');draw();$('#sug').innerHTML='';
 if(fromHash){if(was==='co')window.scrollTo(0,0);return}
 if(!a.ai&&/^[a-z0-9-]+$/.test(a.id)){if(location.hash!=='#'+a.id)history[was==='co'?'pushState':'replaceState'](null,'','#'+a.id)}
 else if(was==='co')history.pushState(null,'',location.pathname+location.search);
 window.scrollTo({top:0,behavior:'smooth'})}
function setMode(m){if(mode==='co'&&m!=='co'&&coCur)SCR[coCur]=scrollY;mode=m;const al=$('#all');if(al)al.style.display=m==='co'?'none':'';drawChips()}
function draw(){
 const a=cur;if(!a)return;
 const ys=a.eras.flatMap(e=>[e.from,e.to]).filter(Number.isFinite);
 const y0=Math.min(...ys),y1=Math.max(...ys),span=Math.max(1,y1-y0+1);
 const e=a.eras[ei]||a.eras[0];
 const ids=[...new Set(a.eras.flatMap(x=>[...flat(x.chain||[]),...(x.other||[])]))];
 const node=id=>{const g=gearOf(a,id);return `<button class="node" data-g="${esc(id)}">${art(g.cat,g.color)}<b>${esc(g.name)}</b><small>${esc(CAT[g.cat]||'')}</small></button>`};
 const arr='<svg class="arr" viewBox="0 0 28 20" aria-hidden="true"><path d="M2 10h20m-6-6 6 6-6 6" stroke="#e9dcc0" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
 const chain=(e.chain||[]).map((n,i)=>(i?arr:'')+(Array.isArray(n)?`<div class="par"><span>동시에 연결</span>${n.map(node).join('')}</div>`:node(n))).join('');
 const others=(e.other||[]).length?`<div class="small" style="color:#a99f90;margin:-4px 0 12px">함께 쓴 장비: ${e.other.map(id=>`<button class="chip" data-g="${esc(id)}" style="min-height:36px">${esc(gearOf(a,id).name)}</button>`).join(' ')}</div>`:'';
 view.innerHTML=`
 <div class="head"><div><h2>${esc(a.ko&&a.ko!==a.name?a.ko:a.name)}</h2><div class="role">${a.ko&&a.ko!==a.name?esc(a.name)+' · ':''}${esc(a.role)}</div><p>${esc(a.blurb)}</p></div>
 <div>${a.ai?`<span class="tag ai">${a.web?'Claude 웹 검색 정리':'Claude 지식 기반'}</span>`:'<span class="tag">편집 요약</span>'}${a.rank?`<span class="tag">${esc(a.rank)}</span>`:''}${a.ai?`<button class="btn2" id="redo" style="margin-top:8px">다시 조사</button>`:`<button class="btn2" data-go="vs/${esc(a.id)}" style="margin-top:8px">다른 뮤지션과 rig 비교</button>`}</div></div>
 <div class="main">
  <section class="tl"><h3>장비 타임라인</h3><div class="yrs"><span>${y0}</span><span>${y1}</span></div>
  ${a.eras.map((x,i)=>`<button class="era ${x.kind==='live'?'live':''}" data-e="${i}" aria-pressed="${i===ei}"><span class="kind">${x.kind==='live'?'라이브':'녹음'}</span> <span class="meta">${x.from}${x.to&&x.to!==x.from?'–'+x.to:''}</span><b>${esc(x.title)}</b><div class="rail"><i style="left:${(x.from-y0)/span*100}%;width:${Math.max(3,((x.to||x.from)-x.from+1)/span*100)}%"></i></div></button>`).join('')}
  </section>
  <section class="stage" aria-label="시그널 체인"><span class="kind" style="color:${e.kind==='live'?'#ff7a6e':'#e9dcc0'}">${e.kind==='live'?'라이브':'녹음'} · ${e.from}${e.to&&e.to!==e.from?'–'+e.to:''}</span>
   <h3 style="margin-top:6px">${esc(e.title)}</h3><div class="where">${esc(e.where)}</div>
   <div class="chain">${chain}${arr}<span class="end">${e.kind==='live'?'무대 PA':'마이크 → 녹음'}</span></div>${others}
   <p class="note">${esc(e.note)}</p>${Number.isFinite(+e.from)&&CO.length?`<button class="chip" data-go="year/${+e.from}">${+e.from}년으로 타임머신 →</button>`:''}
  </section>
 </div>
 <section class="gearsec"><h3>${esc(a.ko||a.name)}의 장비 전체 · 누르면 상세와 중고 시세</h3>
  <div class="grid">${ids.map(id=>{const g=gearOf(a,id);const n=a.eras.filter(x=>[...flat(x.chain||[]),...(x.other||[])].includes(id)).length;return `<button class="gc" data-g="${esc(id)}"><span class="pic${PH[id]?' ph':''}">${PH[id]?`<img src="${esc(PH[id].f)}" alt="" loading="lazy">`:art(g.cat,g.color)}</span><span><b>${esc(g.name)}</b><small>${esc(CAT[g.cat]||'')} · ${n}개 시기</small></span></button>`}).join('')}</div>
 </section>
 ${modSec(a)}
 ${coChips(ids,a)}
 ${(a.sources||[]).length?`<div class="src"><b>출처</b><br>${a.sources.map(s=>safeUrl(s.url)?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title||s.url)}</a>`:esc(s.title)).join('<br>')}</div>`:''}`;
}

/* ---------- gear drawer ---------- */
function links(name){const q=encodeURIComponent(name);return [
 ['Reverb',`https://reverb.com/marketplace?query=${q}`],
 ['번개장터',`https://m.bunjang.co.kr/search/products?q=${q}`],
 ['뮬',`https://www.google.com/search?q=${encodeURIComponent('site:mule.co.kr '+name)}`],
 ['실물 사진',`https://www.google.com/search?tbm=isch&q=${q}`]
].map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join('')}

function openGear(id){
 const ctx=mode==='artist'&&cur&&cur.eras?cur:null;
 const used=ctx?ctx.eras.map((x,i)=>[x,i]).filter(([x])=>[...flat(x.chain||[]),...(x.other||[])].includes(id)):[];
 const a=used.length?ctx:null,g=a?gearOf(a,id):(GEAR[id]||{name:id,cat:'other',desc:''});
 const others=ALL.filter(o=>o!==a&&o.eras&&o.eras.some(x=>[...flat(x.chain||[]),...(x.other||[])].includes(id)));
 const cid=GCO[id],co=cid&&COM[cid];
 dr.innerHTML=`<button class="x" id="close" aria-label="닫기">×</button>
 <div class="small">${esc(CAT[g.cat]||'')}</div><h2>${esc(g.name)}</h2><div class="mk">${esc(g.maker||'')}</div>
 ${PH[id]?`<figure class="hero ph"><img src="${esc(PH[id].f)}" alt="${esc(PH[id].t)} 사진"><figcaption>모델 예시 사진 · ${esc(PH[id].t)} — ${a?'이 뮤지션이 쓴 실물은 아닙니다.':'같은 모델의 예시입니다.'}<br>사진: ${esc(PH[id].a)} · ${esc(PH[id].l)} · ${/^https:\/\//.test(PH[id].u)?`<a href="${esc(PH[id].u)}" target="_blank" rel="noopener">위키미디어 커먼즈</a>`:'위키미디어 커먼즈'}</figcaption></figure>`:`<div class="hero">${art(g.cat,g.color)}</div>`}
 <p>${esc(g.desc)}</p>
 ${co?`<div class="cps" style="margin:0 0 12px">${coChip(co,' 연표 보기 →')}</div>`:''}
 ${(MODG[id]||[]).length?`<div class="small">개조 기록</div><div class="used">${MODG[id].map(m=>`<button class="chip" style="color:var(--ink);border-color:var(--red)" data-go="mod/${esc(m.id)}">${esc(modTitle(m))} · 바꾼 점 ${m.mods.length}가지 →</button>`).join('')}</div>`:''}
 ${a?`<div class="small">${esc(a.ko||a.name)}${jo(a.ko||a.name,'이','가')} 쓴 시기</div>
 <div class="used">${used.map(([x,i])=>`<button class="chip" style="color:var(--ink);border-color:var(--line)" data-e="${i}" data-close="1">${x.from} ${esc(x.title)}</button>`).join('')}</div>`:''}
 ${others.length?`<div class="small">이 장비를 쓴 ${a?'다른 ':''}뮤지션 · ${others.length}명</div><div class="used">${others.slice(0,24).map(o=>`<button class="chip" style="color:var(--ink);border-color:var(--line)" data-a="${esc(o.id)}">${esc(nm(o))} <small>${esc(PART[o.part]||'')}</small></button>`).join('')}${others.length>24?`<span class="small">외 ${others.length-24}명</span>`:''}</div>`:''}
 <div class="links">${links(g.name)}</div>
 <div class="price" id="price"></div>`;
 ov.classList.add('on');drawPrice(g);$('#close').focus();
}
function closeGear(){ov.classList.remove('on');if(busy){busy.abort();busy=null}}
const won=n=>Number.isFinite(+n)&&+n>0?Math.round(+n).toLocaleString('ko-KR')+'원':'–';
const usd=n=>Number.isFinite(+n)&&+n>0?'$'+Math.round(+n).toLocaleString('en-US'):'–';
function drawPrice(g){
 const box=$('#price'),p=store.get('rigp:'+g.name);
 let h='<h3>현재 중고 시세</h3>';
 if(p){
  const k=p.krw||{},lo=+k.low,hi=+k.high,ty=+k.typical;
  h+=`<div class="big">${ty?won(ty):(lo?won(lo)+' ~':'시세 정보 부족')}</div><div class="small">${lo&&hi?`국내 ${won(lo)} – ${won(hi)}`:''}${p.usd&&+p.usd.low?` · 해외 ${usd(p.usd.low)} – ${usd(p.usd.high)}`:''}</div>`;
  if(lo&&hi&&ty&&hi>lo)h+=`<div class="range"><i style="left:calc(${Math.min(100,Math.max(0,(ty-lo)/(hi-lo)*100))}% - 8px)"></i></div><div class="rl"><span>${won(lo)}</span><span>${won(hi)}</span></div>`;
  h+=`<p style="font-size:15px">${esc(p.summary)}</p>`;
  if((p.listings||[]).length)h+=`<ul class="lst">${p.listings.slice(0,8).map(l=>`<li><span>${esc(l.site)} · ${safeUrl(l.url)?`<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)}</a>`:esc(l.title)}</span><span>${esc(l.price)}</span></li>`).join('')}</ul>`;
  if(p.caveats)h+=`<p class="small">${esc(p.caveats)}</p>`;
  h+=`<p class="small">조회: ${esc(new Date(p.at).toLocaleString('ko-KR'))} · 실제 매물 가격은 상태와 연식에 따라 크게 다릅니다.</p>`;
 }else h+=`<p class="small" style="margin-top:6px">뮬, 번개장터, 중고나라, Reverb의 현재 매물과 최근 거래를 웹에서 찾아 가격대로 정리합니다.</p>`;
 if(sample&&canSearch)h+=`<button class="go2" id="pq">${p?'다시 조회':'시세 찾기'}</button>`;
 else if(sample)h+=`<p class="small">이 화면에서는 웹 검색을 쓸 수 없어 실시간 시세를 찾지 못합니다. 위 링크에서 직접 확인하세요.</p>`;
 else h+=`<p class="small">Claude 연결이 없는 화면이라 위 거래소 링크로 바로 확인할 수 있어요.</p>`;
 box.innerHTML=h;
 const b=$('#pq');if(b)b.onclick=()=>findPrice(g,b);
}
async function findPrice(g,b){
 b.disabled=true;b.innerHTML='<span class="spin">◌</span> 거래소를 검색하는 중…';
 busy=new AbortController();
 const prompt=`악기 장비 "${g.name}" (${g.maker||''})의 현재 중고 시세를 웹 검색으로 조사하라. 한국 거래소(뮬 mule.co.kr, 번개장터, 중고나라)의 현재 매물·최근 거래와 해외(Reverb, eBay 판매완료)를 확인하라. 빈티지 원본과 리이슈/현행품이 섞이면 summary에서 구분하라. 원화 가격은 국내 매물 기준, 없으면 해외 가격을 환산하고 그렇다고 밝혀라. 찾지 못한 값은 null. 지어내지 말 것.
JSON만 반환: {"krw":{"low":number|null,"high":number|null,"typical":number|null},"usd":{"low":number|null,"high":number|null},"summary":"한국어 2~3문장","listings":[{"site":"사이트명","title":"매물 제목","price":"표시 가격 문자열","url":"https://..."}],"caveats":"한국어 한 문장"}`;
 try{
  const r=await sample.json(prompt,{webSearch:true,signal:busy.signal});
  store.set('rigp:'+g.name,{...r,at:Date.now()});
 }catch(e){if(e&&e.name==='AbortError')return;$('#price').insertAdjacentHTML('beforeend',`<p class="small" style="color:var(--red)">${e&&e.code==='rate_limited'?'요청이 많아 잠시 후 다시 시도하세요.':'시세를 가져오지 못했어요.'}</p>`);b.disabled=false;b.textContent='다시 시도';return}
 busy=null;if(ov.classList.contains('on'))drawPrice(g);
}

/* ---------- AI artist lookup ---------- */
function norm(r,name,web){
 const gear={};for(const[k,v]of Object.entries(r.gear||{}))gear[k]={name:String(v.name||k),cat:CAT[v.cat]?v.cat:'other',color:v.color,maker:v.maker||'',desc:v.desc||''};
 const eras=(r.eras||[]).map(e=>({title:String(e.title||''),kind:e.kind==='live'?'live':'studio',from:+e.from||+e.to||0,to:+e.to||+e.from||0,where:e.where||'',note:e.note||'',chain:(e.chain||[]).map(x=>Array.isArray(x)?x.map(String):String(x)),other:(e.other||[]).map(String)})).filter(e=>e.from).sort((x,y)=>x.from-y.from);
 return {id:'ai:'+name,ai:true,web,name:String(r.name||name),ko:String(r.ko||r.name||name),role:String(r.role||''),blurb:String(r.blurb||''),gear,eras,sources:(r.sources||[]).slice(0,10)};
}
async function lookup(name,force){
 const key='rig:a:'+name.toLowerCase();
 const c=!force&&store.get(key);if(c){show(c);return}
 if(!sample){view.innerHTML=`<div class="msg"><b>“${esc(name)}”${jo(name,'은','는')} 아직 기본 수록 목록에 없어요</b>Claude와 연결된 화면에서 열면 어떤 뮤지션이든 웹을 검색해 장비 이력을 정리합니다.</div>`;return}
 cur=null;drawChips();
 view.innerHTML=`<div class="msg"><b><span class="spin">◌</span> ${esc(name)}의 장비 기록을 찾는 중</b>인터뷰, 장비 문헌, 공연 사진 해설을 모아 시기별로 정리하고 있어요. 30초에서 1분쯤 걸립니다.</div>`;
 const prompt=`너는 대중음악 장비(기어) 리서처다. 뮤지션 "${name}"이(가) 녹음과 라이브에서 시기별로 어떤 장비를 어떤 시그널 순서로 썼는지 ${canSearch?'웹 검색으로 ':''}조사하라. 인터뷰, 장비 기술자 증언, 신뢰할 만한 장비 매체를 우선한다. 불확실한 내용은 note에 "증언이 엇갈림"처럼 밝히고 지어내지 마라.
- eras는 3~7개, 녹음(studio)과 라이브(live)를 섞되 실제 앨범명·투어명·공연명과 연도를 쓴다.
- chain은 악기에서 출력까지 시그널 순서의 gear id 배열. 동시에 두 앰프 등으로 갈라지면 그 자리에 id 배열을 넣는다. 마이크·콘솔은 특별히 알려진 경우만.
- 시그널 체인이 의미 없는 파트(보컬, 드럼)면 chain에 주요 장비를 나열하고 other에 나머지를 넣는다.
- gear의 cat은 guitar,acoustic,bass,pedal,round(원형 페달),rack,amp,cab,rotary,mic,keys,synth,drum,console,other 중 하나. color는 실물 외관의 대표 색 hex.
- 설명은 한국어 평서문('~했다', '~이다'), 장비 이름은 원어.
JSON만 반환: {"name":"원어 이름","ko":"한국어 표기","role":"파트 · 소속","blurb":"한 문장","eras":[{"title":"","kind":"studio|live","from":연도,"to":연도,"where":"장소","note":"1~2문장","chain":["id",["id","id"]],"other":["id"]}],"gear":{"id":{"name":"","cat":"","color":"#hex","maker":"제조사 · 연식","desc":"1~2문장"}},"sources":[{"title":"","url":"https://..."}]}`;
 busy=new AbortController();
 try{
  const r=await sample.json(prompt,{webSearch:canSearch,signal:busy.signal,modelTier:'complex'});
  const a=norm(r||{},name,canSearch);
  if(!a.eras.length)throw {code:'empty'};
  store.set(key,a);store.set('rig:recent',[a.name,...recent().filter(n=>n!==a.name)].slice(0,8));store.set('rig:a:'+a.name.toLowerCase(),a);
  show(a);
 }catch(e){if(e&&e.name==='AbortError')return;view.innerHTML=`<div class="msg"><b>장비 기록을 정리하지 못했어요</b>${e&&e.code==='rate_limited'?'요청이 많습니다. 잠시 후 다시 시도하세요.':e&&e.code==='empty'?'공개된 장비 정보가 충분하지 않은 것 같아요. 다른 표기(영문/한글)로 찾아보세요.':'다시 시도해 주세요.'}</div>`}
 busy=null;
}
function search(q){
 q=q.trim();if(!q)return;const l=q.toLowerCase();
 const ex=ALL.find(a=>keysOf(a).includes(l));
 if(!ex&&CO.length){const c=CO.find(c=>[c.name,c.ko,c.id].some(x=>String(x||'').toLowerCase()===l));if(c){go('co/'+c.id);return}
  const p=Object.values(PEOPLE).find(p=>[p.name,p.ko].some(x=>String(x||'').toLowerCase()===l));if(p){go('eng/'+p.k);return}
  const g=GRPS.find(g=>[g.name,g.ko,g.id].some(x=>String(x||'').toLowerCase()===l));if(g){go('grp/'+g.id);return}}
 const a=ex||ALL.find(a=>keysOf(a).some(x=>x.length>2&&(l.includes(x)||x.includes(l))));
 $('#sug').innerHTML='';
 if(a)show(a);else lookup(q);
}

/* ---------- companies ---------- */
let CS='s-first',coCur='',fgp='all',mk='all',mcn='all',ms='line',mq='',minf=false,AMAP={};const SCR={};
try{history.scrollRestoration='manual'}catch(e){}
const slug=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9가-힣]+/g,'-').replace(/^-+|-+$/g,'');
const coName=c=>c?(c.ko&&c.ko!==c.name?c.ko:c.name):'';
const splitBy=s=>String(s||'').split(/\s*(?:,|&|·|\/|\s+and\s+)\s*/).map(x=>x.trim()).filter(x=>x.length>1&&x.length<60);
const MK={gb:['기타·베이스',['guitar','bass','acoustic']],amp:['앰프',['amp']],fx:['이펙터',['effect']],keys:['건반·신스',['keys','synth']],drum:['드럼·심벌',['drum','cymbal']],studio:['스튜디오',['studio']]};
const GRP={guitar:'기타',bass:'베이스',amp:'앰프',effect:'이펙터',effects:'이펙터',fx:'이펙터',studio:'스튜디오',recording:'스튜디오',keys:'건반',keyboard:'건반',synth:'신디사이저',drums:'드럼',drum:'드럼',cymbal:'심벌',percussion:'타악기',electronic:'전자악기'};
const jo=(w,a,b)=>{const t=String(w||'').replace(/[\s)\]”"'’]+$/,'');const c=t.charCodeAt(t.length-1);let f;if(c>=0xAC00&&c<=0xD7A3)f=(c-0xAC00)%28>0;else f=/[lmn0136781]$/i.test(t)||/ng$/i.test(t);return f?a:b};
const STATUS={active:'운영 중',defunct:'문 닫음',revived:'브랜드 부활',unknown:'현황 미확인'};
const REL_UP={own:'모회사·인수자',people:'창업자·인물이 나온 회사',influence:'설계에 영향을 줌',oem:'제품을 대신 생산함'};
const REL_DN={own:'자회사·브랜드·인수',people:'이곳 출신이 세우거나 합류함',influence:'영향을 받음',oem:'이 회사가 대신 생산함'};
const gsets=a=>a.eras.flatMap(x=>[...flat(x.chain||[]),...(x.other||[])]);
function buildUse(){USE={};AMAP={};for(const a of ALL){AMAP[a.id]=a;if(a.ai||!a.eras)continue;for(const g of gsets(a))(USE[g]||(USE[g]=new Set())).add(a.id)}}
function initCo(d){
 const cs=(d&&d.companies||[]).filter(c=>c&&c.id&&c.name);if(!cs.length)return;
 CO=cs;COM={};for(const c of CO){for(const k of ['founders','owners','people','timeline','links','firsts','sources'])c[k]=c[k]||[];COM[c.id]=c}
 FIRSTS=(d.firsts||[]).filter(f=>f&&f.title&&f.y).sort((a,b)=>a.y-b.y);
 GCO=d.gearco||{};COG={};for(const[g,c]of Object.entries(GCO))if(COM[c]&&GEAR[g])(COG[c]||(COG[c]=[])).push(g);
 buildUse();
 EDGES=[];const ek=new Map();
 for(const c of CO)for(const l of c.links){if(!COM[l.to]||l.to===c.id)continue;let a=c.id,b=l.to,r=l.rel;
  if(r==='parent'){a=l.to;b=c.id;r='own'}else if(r==='child')r='own';if(!REL_UP[r])continue;
  const k=r+'|'+a+'|'+b,o=ek.get(k);
  if(o){if(l.y&&(!o.y||l.y<o.y))o.y=l.y;if(l.note&&!o.notes.includes(l.note))o.notes.push(l.note)}
  else{const e={a,b,r,y:l.y||null,notes:l.note?[l.note]:[]};ek.set(k,e);EDGES.push(e)}}
 const P={};const find=x=>{while(P[x]!==x){P[x]=P[P[x]];x=P[x]}return x};
 for(const c of CO)P[c.id]=c.id;
 for(const e of EDGES)if(e.r!=='influence'){const x=find(e.a),y=find(e.b);if(x!==y)P[y]=x}
 FAM={};for(const c of CO)FAM[c.id]=find(c.id);
 PEOPLE={};
 const addP=(name,ko)=>{name=String(name||'').trim();const k=slug(name);if(!k||name.length>60)return null;const p=PEOPLE[k]||(PEOPLE[k]={k,name,ko:'',roles:[],items:[],firsts:[]});if(ko&&!p.ko)p.ko=ko;return p};
 for(const c of CO){for(const p of c.people){const q=addP(p.name,p.ko);if(q)q.roles.push({co:c.id,role:p.role,note:p.note})}
  for(const t of c.timeline)if(t.by)for(const n of splitBy(t.by)){const q=addP(n);if(q&&!q.items.some(x=>x.t===t))q.items.push({co:c.id,t})}}
 for(const f of FIRSTS)for(const p of f.people||[]){const q=addP(p.name,p.ko);if(q&&!q.firsts.includes(f))q.firsts.push(f)}
 for(const p of Object.values(PEOPLE)){const gs=new Set();for(const it of p.items)for(const g of mg(it.t.match,it.co))gs.add(g);for(const f of p.firsts)for(const g of fGear(f))gs.add(g);p.g=[...gs];p.as=artistsOf(p.g)}
 initX(d);const n=$('#coN');if(n)n.textContent=CO.length;
}
const uniqN=gs=>{const s=new Set();return gs.filter(g=>{const n=String(GEAR[g].name).toLowerCase();if(s.has(n))return false;s.add(n);return true})};
function tHit(n,t){let i=n.indexOf(t);const e=t[t.length-1];while(i>=0){const c=n[i+t.length]||'';if(!((/\d/.test(e)&&/\d/.test(c))||(/[a-z]/.test(e)&&/[a-z]/.test(c))))return true;i=n.indexOf(t,i+1)}return false}
function mg(terms,cid){if(!terms||!terms.length)return[];const ts=terms.map(x=>String(x).toLowerCase()).filter(x=>x.length>1);if(!ts.length)return[];
 const pool=cid?(COG[cid]||[]):Object.keys(GEAR);
 return pool.filter(g=>{const n=String(GEAR[g]&&GEAR[g].name||'').toLowerCase();return ts.some(t=>tHit(n,t))}).sort((x,y)=>(USE[y]?USE[y].size:0)-(USE[x]?USE[x].size:0))}
const gChips=(gs,n)=>{const u=uniqN(gs);return u.slice(0,n).map(gChip).join('')+(u.length>n?`<small class="small" style="align-self:center">외 ${u.length-n}종</small>`:'')};
function fGear(f){if(f._g)return f._g;let g=f.company?mg(f.match,f.company):[];if(!g.length)g=mg(f.match,null);return f._g=g}
function artistsOf(gids){const m=new Map();for(const g of gids)for(const id of USE[g]||[])m.set(id,(m.get(id)||0)+1);return[...m].sort((x,y)=>y[1]-x[1]).map(([id])=>AMAP[id]).filter(Boolean)}
const aChip=a=>`<button class="chip2" data-a="${esc(a.id)}">${esc(nm(a))}</button>`;
function aChips(l,max=12){if(!l.length)return'';return `<div class="cps">${l.slice(0,max).map(aChip).join('')}</div>${l.length>max?`<details class="more"><summary>외 ${l.length-max}명 더 보기</summary><div class="cps">${l.slice(max).map(aChip).join('')}</div></details>`:''}`}
const coChip=(c,extra='')=>c?`<button class="chip2 co" data-co="${esc(c.id)}">${esc(coName(c))}${extra}</button>`:'';
function pChip(name,ko){const k=slug(name),p=PEOPLE[k];return p?`<button class="chip2" data-p="${esc(k)}">${esc(p.ko||ko||p.name)}</button>`:`<span class="tag">${esc(ko||name)}</span>`}
const gChip=g=>`<button class="chip2" data-g="${esc(g)}">${esc(GEAR[g].name)}${USE[g]?` <small>${USE[g].size}명</small>`:''}</button>`;
const srcs=l=>(l||[]).length?`<div class="srcs"><b>출처</b> ${l.map(s=>safeUrl(s.url)?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title||s.url)}</a>`:'').join(' ')}</div>`:'';
const yrs=c=>`${c.founded||'?'}–${c.ended&&c.status!=='active'?c.ended:(c.status==='defunct'?'':'현재')}`;
function coMatch(q){q=vq(q).trim().toLowerCase();if(!q||!CO.length)return[];const ex=[],pre=[],inc=[];
 for(const c of CO){const k=[c.name,c.ko,c.id].filter(Boolean).map(x=>String(x).toLowerCase());if(k.includes(q))ex.push(c);else if(k.some(x=>x.startsWith(q)))pre.push(c);else if(q.length>1&&k.some(x=>x.includes(q)))inc.push(c)}
 return[...ex,...pre,...inc].slice(0,4)}
function pMatch(q){q=vq(q).trim().toLowerCase();if(!q||q.length<2)return[];const ex=[],pre=[],inc=[];
 for(const p of Object.values(PEOPLE)){const k=[p.name,p.ko].filter(Boolean).map(x=>String(x).toLowerCase());if(k.includes(q))ex.push(p);else if(k.some(x=>x.startsWith(q)||x.split(/\s+/).some(w=>w.startsWith(q))))pre.push(p);else if(q.length>2&&k.some(x=>x.includes(q)))inc.push(p)}
 return[...ex,...pre,...inc].slice(0,3)}
function go(h){$('#sug').innerHTML='';if(ov.classList.contains('on'))closeGear();if(location.hash!=='#'+h)history.pushState(null,'','#'+h);openCo(h,true)}
function openCo(h,click){if(!CO.length)return;if(mode==='co'&&coCur===h){if(click)window.scrollTo({top:0});return}
 if(mode==='co'&&coCur)SCR[coCur]=scrollY;coCur=h;setMode('co');delete view.dataset.cs;
 if(h.startsWith('co/')&&COM[h.slice(3)])coPage(COM[h.slice(3)]);
 else if(h.startsWith('eng/')&&PEOPLE[h.slice(4)])personPage(PEOPLE[h.slice(4)]);
 else if(h.startsWith('circ/')&&CIRM[h.slice(5)])circPage(CIRM[h.slice(5)]);
 else if(h.startsWith('grp/')&&GRPM[h.slice(4)])grpPage(GRPM[h.slice(4)]);
 else if(h==='kr'&&KOREA)krPage();
 else if(h.startsWith('year'))yearPage(+h.split('/')[1]||TY);
 else if(h==='quiz'||h==='quiz/mod'){QK=h==='quiz/mod'?'mod':'rig';quizPage()}
 else if(h==='mod/tech')techHome();
 else if(h.startsWith('mod/tech/')&&TECHM[h.slice(9)])techPage(TECHM[h.slice(9)]);
 else if(h==='mod/line')lineHome();
 else if(h==='mod'||h.startsWith('mod/')){const r=h.slice(4);if(MODM[r])modPage(MODM[r]);else if(r==='all')modListPage('all');else if(r.startsWith('cat/')&&MGRP[r.slice(4)])modListPage('cat',r.slice(4));else if(r.startsWith('r/')&&MREG[r.slice(2)])modListPage('r',r.slice(2));else modHome()}
 else if(h==='vs'||h.startsWith('vs/'))vsPage(h);
 else coHome();
 window.scrollTo({top:click?0:(SCR[h]||0)})}
function gridG(gs){const card=g=>{const x=GEAR[g];return `<button class="gc" data-g="${esc(g)}"><span class="pic${PH[g]?' ph':''}">${PH[g]?`<img src="${esc(PH[g].f)}" alt="" loading="lazy">`:art(x.cat,x.color)}</span><span><b>${esc(x.name)}</b><small>${esc(CAT[x.cat]||'')}${USE[g]?` · ${USE[g].size}명`:''}</small></span></button>`};
 return `<div class="grid">${gs.slice(0,36).map(card).join('')}</div>${gs.length>36?`<details class="more"><summary>나머지 ${gs.length-36}종 더 보기</summary><div class="grid">${gs.slice(36).map(card).join('')}</div></details>`:''}`}

/* home */
function coTabs(){return [['s-first','최초의 장비'],...(CIRC.length?[['s-circ','회로 족보']]:[]),...(GRPS.length?[['s-grp','소유 그룹']]:[]),['s-map','계보 지도'],['s-eng','만든 사람들']]}
function coSetTab(k){CS=k;view.dataset.cs=k;view.querySelectorAll('.cst [data-jump2]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.jump2===k));b.setAttribute('aria-selected',String(b.dataset.jump2===k))});drawChips()}
function coHome(){
 const np=Object.keys(PEOPLE).length,nl=Object.keys(GCO).filter(g=>COM[GCO[g]]).length;
 view.innerHTML=`<div class="head"><div><h2>제조사 계보</h2><div class="role">회사 ${CO.length}곳 · 최초의 장비 ${FIRSTS.length}가지 · 만든 사람 ${np}명</div>
 <p>전기기타, 앰프, 이펙터, 신디사이저, 드럼을 처음 만든 회사와 사람에서 출발해 회사가 생기고, 합쳐지고, 문을 닫는 흐름을 따라 내려옵니다. 장비를 누르면 그 장비로 음악을 만든 뮤지션으로 이어집니다.</p></div>
 <div><span class="tag">아카이브 장비 ${nl}종과 연결</span></div></div>
 <section class="sec" id="s-first"><h3>뿌리 · 최초의 장비</h3><p class="lead">“최초”는 대개 한 회사의 공이 아닙니다. 널리 인정되는 첫 상용 제품을 적고, 앞선 시도와 다른 주장은 접어 두었습니다.</p><div class="fl" id="fg" data-pga="fi"></div><div id="fl"></div></section>
 <div class="fl cst" role="tablist" aria-label="제조사 계보 섹션" data-pga="cs">${coTabs().map(([k,t])=>`<button role="tab" data-jump2="${k}" aria-selected="${CS===k}" aria-pressed="${CS===k}">${t}</button>`).join('')}</div>
 ${circSection()}${grpSection()}
 <section class="sec" id="s-map"><h3>줄기와 가지 · 회사 계보 지도</h3><p class="lead">막대 하나가 회사 하나의 수명입니다. 세로선은 인수, 사람의 이동, 위탁 생산이 일어난 해에 두 회사를 잇습니다. 이름을 누르면 회사 연표가 열립니다.</p>
  <div class="fl" id="mkf"></div><div class="fl" id="mcf"></div><div class="fl" id="msf"><input id="mq" type="search" placeholder="회사 이름으로 찾기 (예: 롤랜드)" aria-label="계보 지도에서 회사 찾기" autocomplete="off" value="${esc(mq)}"></div>
  <div class="legend"><span><i style="border-color:var(--ink)"></i>인수·자회사</span><span><i style="border-color:var(--red);border-top-style:dashed"></i>사람이 옮겨 감</span><span><i style="border-color:#7d8a96;border-top-style:dotted"></i>위탁 생산</span><span><i style="border-color:var(--wood);border-top-style:dotted"></i>설계 영향</span><span><i style="border-color:var(--mute);border-top-width:4px"></i>문 닫은 회사</span><span><i style="border-top:4px dashed var(--mute)"></i>브랜드만 다시 쓰임</span></div>
  <div class="map" id="mp"></div></section>
 <section class="sec" id="s-eng"><h3>만든 사람들</h3><p class="lead">제품을 설계한 엔지니어와 창업자입니다. 이 사람이 설계한 장비를 쓴 뮤지션이 많은 순서로 놓았습니다.</p><div id="el"></div></section>${krBanner()}`;
 if(!coTabs().some(x=>x[0]===CS))CS='s-first';view.dataset.cs=CS;
 drawFirsts();drawMap();drawEng();
}
function drawFirsts(){const fg=$('#fg'),fl=$('#fl');if(!fg||!fl)return;
 const gs=[...new Set(FIRSTS.map(f=>f.group).filter(Boolean))];if(fgp!=='all'&&!gs.includes(fgp))fgp='all';
 fg.innerHTML=[['all','전체 '+FIRSTS.length],...gs.map(g=>[g,(GRP[g]||g)+' '+FIRSTS.filter(f=>f.group===g).length])].map(([k,t])=>`<button data-fgp="${esc(k)}" aria-pressed="${fgp===k}">${esc(t)}</button>`).join('');
 const l0=FIRSTS.filter(f=>fgp==='all'||f.group===fgp);PGF.fi=drawFirsts;const fo=pgSlice('fi',l0,10,fgp),l=fo.sl;
 fl.innerHTML=l.map(f=>{const c=f.company&&COM[f.company],gs=fGear(f),as=artistsOf(gs),ph=gs.find(g=>PH[g]);
  return `<article class="fi" id="f-${esc(f.id)}"><div class="yr">${f.approx?'<small style="margin:0 0 2px">무렵</small>':''}${f.y}<small>${esc(GRP[f.group]||f.group||'')}</small></div><div>
  ${ph?`<button class="thumb" data-g="${esc(ph)}" aria-label="${esc(GEAR[ph].name)} 보기"><img src="${esc(PH[ph].f)}" alt="" loading="lazy"></button>`:''}
  <h4>${esc(f.title)}</h4>${f.product?`<div class="prod">${esc(f.product)}</div>`:''}
  <div class="cps">${c?coChip(c):f.companyName?`<span class="tag">${esc(f.companyName)}</span>`:''}${(f.people||[]).map(p=>pChip(p.name,p.ko)).join('')}</div>
  <p>${esc(f.t)}</p>
  ${(f.rivals||[]).length?`<details class="more"><summary>앞선 시도·다른 주장 ${f.rivals.length}가지</summary><ul>${f.rivals.map(r=>`<li>${r.y?r.y+' · ':''}<b>${esc(r.what)}</b>${r.note?' — '+esc(r.note):''}</li>`).join('')}</ul></details>`:''}
  ${gs.length?`<div class="small">아카이브에서 이어지는 장비</div><div class="cps">${gChips(gs,6)}</div>`:''}
  ${as.length?`<div class="small">이 장비들을 쓴 뮤지션 · ${as.length}명</div>${aChips(as,10)}`:''}
  ${srcs(f.sources)}</div></article>`}).join('')+pgNav('fi',fo,l0.length,10,'가지')||'<p class="small">아직 정리된 항목이 없어요.</p>'}
const mapX=y=>{y=Math.min(Math.max(y||1600,1600),2026);return y<1900?0.08*(y-1600)/300:0.08+0.92*(y-1900)/126};
const xcss=x=>`calc(var(--lw) + (100% - var(--lw) - 8px)*${x.toFixed(4)})`;
const wcss=w=>`calc((100% - var(--lw) - 8px)*${Math.max(w,0).toFixed(4)})`;
const cArt=c=>c._as||(c._as=artistsOf(COG[c.id]||[]));
const lastY=c=>c.ended||Math.max(c.founded||0,...c.timeline.map(t=>t.y||0))||c.founded;
function drawMap(){const mp=$('#mp');if(!mp)return;
 const cn={};for(const c of CO)if(c.country)cn[c.country]=(cn[c.country]||0)+1;
 const top=Object.entries(cn).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]);
 const inK=c=>mk==='all'||(c.kinds||[]).some(k=>MK[mk][1].includes(k));
 const inC=c=>mcn==='all'||(mcn==='etc'?!top.includes(c.country):c.country===mcn);
 $('#mkf').innerHTML=[['all','전부'],...Object.entries(MK).map(([k,v])=>[k,v[0]])].map(([k,t])=>`<button data-mk="${k}" aria-pressed="${mk===k}">${t} ${CO.filter(c=>(k==='all'||(c.kinds||[]).some(x=>MK[k][1].includes(x)))&&inC(c)).length}</button>`).join('');
 $('#mcf').innerHTML=[['all','모든 나라'],...top.map(c=>[c,c]),['etc','그 밖']].map(([k,t])=>`<button data-mcn="${esc(k)}" aria-pressed="${mcn===k}">${esc(t)}</button>`).join('');
 const sf=$('#msf');sf.querySelectorAll('button').forEach(b=>b.remove());
 sf.insertAdjacentHTML('afterbegin',[['line','계보순'],['year','창업순'],['art','뮤지션 많은 순']].map(([k,t])=>`<button data-ms="${k}" aria-pressed="${ms===k}">${t}</button>`).join('')+`<button data-minf="1" aria-pressed="${minf}">설계 영향 선</button>`);
 const q=mq.trim().toLowerCase();
 const nof=CO.filter(c=>!c.founded&&inK(c)&&inC(c));
 let L=CO.filter(c=>c.founded&&inK(c)&&inC(c));
 let hot=new Set();
 if(q){const hit=L.filter(c=>[c.name,c.ko,c.id].some(x=>String(x||'').toLowerCase().includes(q)));hot=new Set(hit.map(c=>c.id));
  const nb=new Set(hot);for(const e of EDGES)if(e.r!=='influence'||minf){if(hot.has(e.a))nb.add(e.b);if(hot.has(e.b))nb.add(e.a)}
  const fams=new Set([...hot].map(id=>FAM[id]));L=CO.filter(c=>c.founded&&(nb.has(c.id)||(fams.has(FAM[c.id])&&inK(c)&&inC(c))))}
 const fy=c=>c.founded||9999;
 let rows=[],nf=0;
 if(ms==='line'){const by={};for(const c of L)(by[FAM[c.id]]||(by[FAM[c.id]]=[])).push(c);
  const fs=Object.values(by).sort((a,b)=>Math.min(...a.map(fy))-Math.min(...b.map(fy))||b.length-a.length);
  const ids=new Set(L.map(c=>c.id));
  fs.forEach((m,fi)=>{const ms_=new Set(m.map(c=>c.id)),kid={},inc={};
   for(const e of EDGES)if(e.r!=='influence'&&ms_.has(e.a)&&ms_.has(e.b)){(kid[e.a]||(kid[e.a]=[])).push(e.b);inc[e.b]=1}
   const seen=new Set(),out=[];const dfs=id=>{if(seen.has(id))return;seen.add(id);out.push(COM[id]);for(const k of (kid[id]||[]).sort((a,b)=>fy(COM[a])-fy(COM[b])))dfs(k)};
   m.filter(c=>!inc[c.id]).sort((a,b)=>fy(a)-fy(b)).forEach(c=>dfs(c.id));m.sort((a,b)=>fy(a)-fy(b)).forEach(c=>dfs(c.id));
   for(const c of out)rows.push({c,fi})});nf=fs.length-1}
 else rows=L.slice().sort(ms==='year'?(a,b)=>fy(a)-fy(b):(a,b)=>cArt(b).length-cArt(a).length||fy(a)-fy(b)).map(c=>({c,fi:0}));
 if(!rows.length){mp.innerHTML='<p class="small">조건에 맞는 회사가 없어요.</p>';return}
 const pos={};rows.forEach((r,i)=>pos[r.c.id]=[i,r.fi]);
 const T=(i,fi)=>`calc(${i}*var(--rh) + ${fi}*var(--fg))`;
 const ticks=[[1760,'이전','old'],...[1900,1920,1940,1960,1980,2000,2020].map(y=>[y,String(y),''])];
 const grid=[1800,...Array.from({length:13},(_,i)=>1900+i*10)].map(y=>`<div class="gl" style="left:${xcss(mapX(y))}${y===1900?';border-left-style:solid':''}"></div>`).join('');
 const bars=rows.map(({c,fi},i)=>{const f=c.founded||lastY(c)||1950,end=c.status==='active'?2026:(lastY(c)||f),n=cArt(c).length;
  let b=`<span class="bar${c.status==='defunct'?' s-defunct':''}${hot.has(c.id)?' hot':''}" style="left:${xcss(mapX(f))};width:${wcss(mapX(end)-mapX(f))}"></span>`;
  if(c.status==='revived'&&c.ended&&c.ended<2026)b+=`<span class="bar rv" style="left:${xcss(mapX(c.ended))};width:${wcss(mapX(2026)-mapX(c.ended))}"></span>`;
  return `<button class="mrow" data-co="${esc(c.id)}" style="top:${T(i,fi)}" aria-label="${esc(coName(c))} ${esc(yrs(c))}${n?' · 뮤지션 '+n+'명':''}"><span class="lb"><b>${esc(coName(c).replace(/\s*\(.*\)\s*$/,''))}</b><small>${esc(yrs(c))}${n?' · '+n+'명':''}</small></span>${b}</button>`}).join('');
 const lines=EDGES.filter(e=>pos[e.a]&&pos[e.b]&&(e.r!=='influence'||minf)).map(e=>{const[ia,fa]=pos[e.a],[ib,fb]=pos[e.b];if(ia===ib)return'';
  const y=e.y||Math.max(COM[e.a].founded||0,COM[e.b].founded||0)||1950;const lo=ia<ib?[ia,fa]:[ib,fb],hi=ia<ib?[ib,fb]:[ia,fa];
  return `<span class="ln ${e.r}" style="left:${xcss(mapX(y))};top:calc(${lo[0]}*var(--rh) + ${lo[1]}*var(--fg) + var(--by));height:calc(${hi[0]-lo[0]}*var(--rh) + ${hi[1]-lo[1]}*var(--fg))"></span>`}).join('');
 mp.innerHTML=`<div class="axis">${ticks.map(([y,t,k])=>`<span class="${k}" style="left:${xcss(mapX(y))}">${t}</span>`).join('')}</div>
 <div class="rows" style="height:calc(${rows.length}*var(--rh) + ${nf}*var(--fg) + 8px)">${grid}${bars}${lines}</div>
 <p class="small">${rows.length}곳${q?` · “${esc(mq.trim())}”${jo(mq.trim(),'과','와')} 같은 줄기에 있는 회사까지 함께 보여 줍니다`:''}. 1900년 이전은 좁게 줄여 그렸습니다.</p>${nof.length&&!q?`<div class="small">창업 연도를 확인하지 못해 지도에서 뺀 회사</div><div class="cps">${nof.map(c=>coChip(c)).join('')}</div>`:''}`}
function drawEng(){const el=$('#el');if(!el)return;
 const ps=Object.values(PEOPLE).filter(p=>p.roles.length||p.items.length||p.firsts.length).sort((a,b)=>b.as.length-a.as.length||(b.items.length+b.firsts.length)-(a.items.length+a.firsts.length)||a.name.localeCompare(b.name));
 const card=p=>{const cs=[...new Set([...p.roles.map(r=>r.co),...p.items.map(i=>i.co)])].map(id=>COM[id]).filter(Boolean);const role=(p.roles[0]||{}).role||'';
  return `<button class="gc" data-p="${esc(p.k)}" style="display:block"><b>${esc(p.ko||p.name)}</b>${p.ko?`<small style="display:block">${esc(p.name)}</small>`:''}<small style="display:block">${esc(cs.slice(0,3).map(coName).join(' · '))}${role?' · '+esc(role):''}</small><small style="display:block;color:var(--red)">${p.items.length+p.firsts.length?`설계 ${p.items.length+p.firsts.length}건`:''}${p.as.length?` · 뮤지션 ${p.as.length}명`:''}</small></button>`};
 el.innerHTML=`<div class="grid">${ps.slice(0,48).map(card).join('')}</div>${ps.length>48?`<details class="more"><summary>나머지 ${ps.length-48}명 더 보기</summary><div class="grid">${ps.slice(48).map(card).join('')}</div></details>`:''}`}

/* company page */
function relBox(t,es,dir){const R=dir==='up'?REL_UP:REL_DN;es=es.slice().sort((a,b)=>(a.y||9999)-(b.y||9999));
 return `<div class="box"><h4>${t}</h4>${es.length?`<ul>${es.map(e=>{const o=COM[dir==='up'?e.a:e.b];return `<li><span>${e.y||''}</span><div>${coChip(o)} <small class="small">${R[e.r]}</small>${e.notes.length?`<div class="small">${esc(e.notes[0])}</div>`:''}</div></li>`}).join('')}</ul>`:'<p class="small" style="margin:0">기록된 관계가 없어요.</p>'}</div>`}
function tiHTML(t,c,showCo){const gs=t.match?mg(t.match,c.id):[],as=artistsOf(gs),ph=gs.find(g=>PH[g]);
 return `<li class="ti k-${esc(t.kind||'corp')}"><div class="ty">${t.y}${t.approx?'<small>무렵</small>':''}</div><div class="tb">
 ${ph?`<button class="tth" data-g="${esc(ph)}" aria-label="${esc(GEAR[ph].name)} 보기"><img src="${esc(PH[ph].f)}" alt="" loading="lazy"></button>`:''}
 ${showCo?`<div>${coChip(c)}</div>`:''}<p>${t.kind==='first'?'<span class="fst">최초</span>':''}${esc(t.t)}</p>
 ${t.by&&!showCo?`<div class="small">설계 ${splitBy(t.by).map(n=>pChip(n)).join(' ')}</div>`:''}
 ${gs.length?`<div class="cps">${gChips(gs,5)}</div>`:''}
 ${as.length?`<div class="small">이 장비를 쓴 뮤지션 · ${as.length}명</div>${aChips(as,8)}`:''}</div></li>`}
function coPage(c){
 const gs=(COG[c.id]||[]).slice().sort((a,b)=>(USE[b]?USE[b].size:0)-(USE[a]?USE[a].size:0)),as=cArt(c);
 const up=EDGES.filter(e=>e.b===c.id),dn=EDGES.filter(e=>e.a===c.id),fs=FIRSTS.filter(f=>f.company===c.id);
 const where=[c.country,c.city].filter(Boolean).join(' ');
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="co">← 제조사 계보</button></div>
 <div class="head"><div><h2>${esc(coName(c))}</h2><div class="role">${c.ko&&c.ko!==c.name?esc(c.name)+' · ':''}${esc(where)}${where?' · ':''}${esc(yrs(c))}</div>${c.founders.length?`<div class="cps">창업 ${c.founders.map(n=>pChip(n)).join('')}</div>`:''}<p>${esc(c.blurb)}</p></div>
 <div><span class="tag">${STATUS[c.status]||''}</span>${gs.length?`<span class="tag">아카이브 장비 ${gs.length}종</span>`:''}${as.length?`<span class="tag">뮤지션 ${as.length}명</span>`:''}</div></div>
 ${c.owners.length?`<div class="own">주인이 바뀐 내력: ${c.owners.map(o=>`${o.from||''}${o.from||o.to?'–':''}${o.to||''} ${esc(o.name)}`).join(' → ')}</div>`:''}
 <div class="rel">${relBox('뿌리 · 이 회사로 이어진 줄기',up,'up')}${relBox('가지 · 이 회사에서 뻗은 줄기',dn,'dn')}</div>
 <div class="main cm"><section><h3 style="margin-bottom:10px">연표</h3>${c.timeline.length?`<ol class="ctl">${c.timeline.map(t=>tiHTML(t,c)).join('')}</ol>`:'<p class="small">정리된 연표가 아직 없어요.</p>'}</section>
 <aside>${(()=>{const gp=grpsOf(c.id),cf=CIRC.filter(f=>f.nodes.some(n=>n.co===c.id));return (gp.length?`<div class="box"><h4>소유 그룹</h4><div class="cps">${gp.map(g=>`<button class="chip2 co" data-go="grp/${esc(g.id)}">${esc(g.ko||g.name)}${g.co===c.id?' <small>이 회사가 거느린 브랜드</small>':''}</button>`).join('')}</div></div>`:'')+(cf.length?`<div class="box"><h4>이 회사가 나오는 회로 족보</h4><div class="cps">${cf.map(f=>`<button class="chip2" data-go="circ/${esc(f.id)}">${esc(f.title)}</button>`).join('')}</div></div>`:'')})()}${c.people.length?`<div class="box"><h4>만든 사람들</h4><ul>${c.people.map(p=>`<li>${pChip(p.name,p.ko)} <small class="small">${esc(p.role||'')}</small>${p.note?`<div class="small">${esc(p.note)}</div>`:''}</li>`).join('')}</ul></div>`:''}
 ${fs.length||c.firsts.length?`<div class="box"><h4>이 회사의 “최초”</h4><ul>${fs.map(f=>`<li><button class="lk" data-fj="${esc(f.id)}">${f.y} · ${esc(f.title)}</button></li>`).join('')}${c.firsts.filter(x=>!fs.some(f=>x.includes(f.title))).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 ${as.length?`<div class="box"><h4>이 회사 장비를 쓴 뮤지션 · ${as.length}명</h4>${aChips(as,24)}</div>`:''}</aside></div>
 ${gs.length?`<section class="gearsec"><h3>아카이브에 있는 ${esc(coName(c))} 장비 ${gs.length}종 · 많이 쓰인 순</h3>${gridG(gs)}</section>`:''}
 ${(()=>{const l=MODS.filter(m=>m.co===c.id);return l.length?`<section class="sec"><h3>뮤지션이 개조한 ${esc(coName(c))} 제품 · ${l.length}건</h3><p class="lead">이 회사 제품을 사서 손본 기록입니다.</p>${pgBlock('cm',l,12,sl=>`<div class="mgrid">${sl.map(modCard).join('')}</div>`,'건',c.id)}</section>`:''})()}
 ${srcs(c.sources)}`}
function personPage(p){
 const cs=[...new Set([...p.roles.map(r=>r.co),...p.items.map(i=>i.co)])].map(id=>COM[id]).filter(Boolean);
 const items=p.items.slice().sort((a,b)=>a.t.y-b.t.y),notes=[...new Set(p.roles.map(r=>r.note).filter(Boolean))];
 const ment=[];for(const c of CO)for(const t of c.timeline){if(p.items.some(i=>i.t===t))continue;if((p.ko&&p.ko.length>2&&t.t.includes(p.ko))||(p.name.length>5&&t.t.includes(p.name)))ment.push({co:c.id,t})}
 ment.sort((a,b)=>a.t.y-b.t.y);
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="co">← 제조사 계보</button></div>
 <div class="head"><div><h2>${esc(p.ko||p.name)}</h2><div class="role">${p.ko?esc(p.name)+' · ':''}${esc([...new Set(p.roles.map(r=>r.role).filter(Boolean))].join(', ')||'엔지니어')}</div>${notes.map(n=>`<p>${esc(n)}</p>`).join('')}</div>
 <div>${items.length+p.firsts.length?`<span class="tag">설계 ${items.length+p.firsts.length}건</span>`:''}${p.as.length?`<span class="tag">뮤지션 ${p.as.length}명</span>`:''}</div></div>
 <div class="cps" style="margin-top:12px">${cs.map(c=>coChip(c,` <small>${esc((p.roles.find(r=>r.co===c.id)||{}).role||'')}</small>`)).join('')}</div>
 <div class="main cm"><section><h3 style="margin-bottom:10px">만든 것</h3>
 ${p.firsts.map(f=>`<div class="box"><span class="fst">최초</span> <b>${f.y} · ${esc(f.title)}</b>${f.product?`<div class="small">${esc(f.product)}</div>`:''}<p style="margin:6px 0 0">${esc(f.t)}</p><button class="lk small" data-fj="${esc(f.id)}">최초의 장비 목록에서 보기</button></div>`).join('')}
 ${items.length?`<ol class="ctl">${items.map(it=>tiHTML(it.t,COM[it.co],true)).join('')}</ol>`:p.firsts.length?'':'<p class="small">이 사람이 직접 설계했다고 기록된 개별 제품은 아직 없어요.</p>'}
 ${ment.length?`<h3 style="margin:24px 0 10px">연표에 이름이 나오는 대목</h3><ol class="ctl">${ment.map(it=>tiHTML(it.t,COM[it.co],true)).join('')}</ol>`:''}</section>
 <aside>${p.as.length?`<div class="box"><h4>이 사람이 만든 장비로 연주한 뮤지션 · ${p.as.length}명</h4>${aChips(p.as,30)}</div>`:''}
 ${p.g.length?`<div class="box"><h4>아카이브의 장비 ${p.g.length}종</h4><div class="cps">${p.g.slice(0,16).map(gChip).join('')}</div></div>`:''}</aside></div>`}
function coChips(ids,a){if(!CO.length||a.ai)return'';const m=new Map();for(const id of ids){const c=GCO[id];if(c&&COM[c])m.set(c,(m.get(c)||0)+1)}if(!m.size)return'';
 return `<section class="gearsec"><h3>이 장비들을 만든 회사 · 누르면 회사의 뿌리와 연표</h3><div class="cps">${[...m].sort((x,y)=>y[1]-x[1]).map(([c,n])=>coChip(COM[c],` <small>${n}</small>`)).join('')}</div></section>`}
function handleCo(m){const d=m.dataset;
 if(d.mode){if(d.mode==='co'){if(CO.length)go('co')}else if(d.mode==='year'){if(CO.length)go('year/'+TY)}else if(d.mode==='play'){if(CO.length)go(/^vs/.test(coCur)?coCur:'quiz')}else if(d.mode==='mod'){if(CO.length)go('mod')}else if(mode==='co')show(cur||ARTISTS[1]);return}
 if(m.id==='yrand'){setYear(1925+Math.random()*100|0);return}
 if(handleLab(m))return;
 if(m.id==='corand'){const l=CO.filter(c=>c.timeline.length>=3&&'co/'+c.id!==coCur);const c=l[Math.random()*l.length|0];if(c)go('co/'+c.id);return}
 if(d.co){go('co/'+d.co);return}
 if(d.p){go('eng/'+d.p);return}
 if(d.go){go(d.go);return}
 if(d.jump){const s=document.getElementById(d.jump);if(s)s.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(d.jump2){if(coCur!=='co'){CS=d.jump2;go('co')}else{coSetTab(d.jump2);const a=view.querySelector('.cst');if(a){const y=a.getBoundingClientRect().top+scrollY-12;if(y<scrollY)window.scrollTo({top:y})}}return}
 if(d.cj){const s=document.getElementById('cn-'+d.cj);if(s){s.scrollIntoView({behavior:'smooth',block:'start'});s.classList.add('hl');setTimeout(()=>s.classList.remove('hl'),1600)}return}
 if(d.fj){CS='s-first';go('co');coSetTab('s-first');fgp='all';PGS.fi='all';{const i=FIRSTS.findIndex(f=>f.id===d.fj);PG.fi=i<0?0:Math.floor(i/10)}drawFirsts();const s=document.getElementById('f-'+d.fj);if(s)s.scrollIntoView({block:'start'});return}
 if(d.fgp){fgp=d.fgp;drawFirsts();return}
 if(d.mk){mk=d.mk;drawMap();return}
 if(d.mcn){mcn=d.mcn;drawMap();return}
 if(d.ms){ms=d.ms;drawMap();return}
 if(d.minf){minf=!minf;drawMap();return}}

/* ---------- circuits, groups, korea ---------- */
let CIRC=[],CIRM={},GRPS=[],GRPM={},KOREA=null;
const CREL={derived:'회로를 바탕으로',variant:'개정·변형',reissue:'재발매',clone:'복제·“스타일”',inspired:'영향을 받음'};
const CGRP={amp:'앰프',drive:'드라이브',fuzz:'퍼즈',mod:'모듈레이션',echo:'에코·딜레이',synth:'신스'};
const GKIND={conglomerate:'대기업',['instrument-group']:'악기 그룹',investor:'투자사',distributor:'유통사'};
function initX(d){
 CIRC=(d.circuits||[]).filter(f=>f&&f.id&&(f.nodes||[]).length);CIRM={};
 for(const f of CIRC){f.edges=(f.edges||[]).filter(e=>f.nodes.some(n=>n.id===e.from)&&f.nodes.some(n=>n.id===e.to));CIRM[f.id]=f;
  for(const n of f.nodes){n.by=n.by||[];n._g=null}}
 GRPS=(d.groups||[]).filter(g=>g&&g.id&&(g.holdings||[]).length);GRPM={};for(const g of GRPS)GRPM[g.id]=g;
 KOREA=d.korea&&(d.korea.chapters||[]).length?d.korea:null}
const nGear=n=>n._g||(n._g=(()=>{let g=n.co&&COM[n.co]?mg(n.match,n.co):[];if(!g.length)g=mg(n.match,null);return g})());
const xCo=(id,name)=>id&&COM[id]?coChip(COM[id]):name?`<span class="tag">${esc(name)}</span>`:'';
function circLayout(f){const ns=f.nodes.slice(),kids={},par={};for(const e of f.edges){(kids[e.from]=kids[e.from]||[]).push(e.to);if(!par[e.to])par[e.to]=e.from}
 const yOf=n=>n.y||9999;const order=[],seen=new Set();
 const visit=id=>{if(seen.has(id))return;seen.add(id);order.push(id);for(const k of (kids[id]||[]).slice().sort((a,b)=>yOf(f.nodes.find(n=>n.id===a))-yOf(f.nodes.find(n=>n.id===b))))visit(k)};
 for(const n of ns.slice().sort((a,b)=>yOf(a)-yOf(b)))if(!par[n.id])visit(n.id);for(const n of ns)visit(n.id);
 const ys=ns.map(n=>n.y).filter(Boolean),y0=Math.min(...ys),y1=Math.max(...ys,y0+1);return {order,par,y0,y1}}
function circDiagram(f){const {order,y0,y1}=circLayout(f),R=38,H=order.length*R+8;const row={};order.forEach((id,i)=>row[id]=i);
 const X=y=>4+92*((y||y0)-y0)/(y1-y0),Y=i=>i*R+R/2+4,N=id=>f.nodes.find(n=>n.id===id);
 const lines=f.edges.map(e=>{const a=N(e.from),b=N(e.to);return `<path class="cl r-${esc(e.rel)}" d="M${X(a.y).toFixed(2)} ${Y(row[a.id])} V${Y(row[b.id])} H${X(b.y).toFixed(2)}"/>`}).join('');
 const ticks=[];const st=(y1-y0)>40?20:(y1-y0)>15?10:5;for(let y=Math.ceil(y0/st)*st;y<=y1;y+=st)ticks.push(y);
 return `<div class="cd" style="height:${H+26}px"><div class="cax">${ticks.map(y=>`<span style="left:${X(y)}%">${y}</span>`).join('')}</div>
 <svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" style="height:${H}px" aria-hidden="true">${lines}</svg>
 ${order.map((id,i)=>{const n=N(id),x=X(n.y),rt=x>58;return `<button class="cn${rt?' rt':''}" data-cj="${esc(n.id)}" style="top:${Y(i)+26}px;${rt?`right:calc(${(100-x).toFixed(2)}% - 6px)`:`left:calc(${x.toFixed(2)}% - 6px)`}"><i></i><span>${esc(n.name)} <small>${n.y||''}${n.approx?'무렵':''}</small></span></button>`}).join('')}</div>`}
function circPage(f){const {order}=circLayout(f),N=id=>f.nodes.find(n=>n.id===id);
 const inE=id=>f.edges.filter(e=>e.to===id),outE=id=>f.edges.filter(e=>e.from===id);
 const allG=[...new Set(f.nodes.flatMap(nGear))],as=artistsOf(allG);
 view.innerHTML=`<div class="head"><div><div class="small"><button class="lk" data-go="co">제조사 계보</button> › <button class="lk" data-jump2="s-circ">회로 족보</button></div><h2>${esc(f.title)}</h2><div class="role">${esc(CGRP[f.group]||'')} · 회로 ${f.nodes.length}개 · 연결 ${f.edges.length}개</div><p>${esc(f.blurb||'')}</p></div>
 <div>${allG.length?`<span class="tag">아카이브 장비 ${uniqN(allG).length}종</span>`:''}${as.length?`<span class="tag">뮤지션 ${as.length}명</span>`:''}</div></div>
 <section class="sec"><h3>족보 한눈에</h3><p class="lead">가로는 연도, 선은 회로가 이어진 길입니다. 이름을 누르면 아래 설명으로 내려갑니다.</p>
 <div class="legend">${Object.entries(CREL).filter(([k])=>f.edges.some(e=>e.rel===k)).map(([k,t])=>`<span><i class="lg r-${k}"></i>${t}</span>`).join('')}</div>${circDiagram(f)}</section>
 <section class="sec"><h3>한 단계씩</h3><ul class="ctl">${order.map(id=>{const n=N(id),gs=nGear(n),a2=artistsOf(gs),ph=gs.find(g=>PH[g]);
  return `<li class="ti k-product" id="cn-${esc(n.id)}"><div class="ty">${n.y||'?'}${n.approx?'<small>무렵</small>':''}</div><div class="tb">
  ${ph?`<button class="tth" data-g="${esc(ph)}" aria-label="${esc(GEAR[ph].name)} 보기"><img src="${esc(PH[ph].f)}" alt="" loading="lazy"></button>`:''}
  <h4 style="margin:0 0 4px">${esc(n.name)}</h4><div class="cps">${xCo(n.co,n.coName)}${(n.by||[]).map(b=>pChip(b)).join('')}</div>
  ${inE(n.id).map(e=>`<p class="ce"><span class="cr r-${esc(e.rel)}">${esc(CREL[e.rel]||e.rel)}</span> ← <button class="lk" data-cj="${esc(e.from)}">${esc(N(e.from).name)}</button>${e.y&&e.y!==n.y?` (${e.y})`:''}${e.t?' · '+esc(e.t):''}</p>`).join('')}
  <p>${esc(n.t||'')}</p>
  ${outE(n.id).length?`<p class="small">이어지는 회로: ${outE(n.id).map(e=>`<button class="lk" data-cj="${esc(e.to)}">${esc(N(e.to).name)}</button>`).join(', ')}</p>`:''}
  ${gs.length?`<div class="cps">${gChips(gs,6)}</div>`:''}${a2.length?`<div class="small">이 회로의 장비를 쓴 뮤지션 · ${a2.length}명</div>${aChips(a2,10)}`:''}
  ${srcs([...(n.sources||[]),...inE(n.id).flatMap(e=>e.sources||[])].filter((s,i,l)=>l.findIndex(x=>x.url===s.url)===i))}</div></li>`}).join('')}</ul></section>
 ${srcs(f.sources)}`}
function circSection(){if(!CIRC.length)return'';const gs=[...new Set(CIRC.map(f=>f.group))];
 return `<section class="sec" id="s-circ"><h3>회로 족보</h3><p class="lead">한 회로가 개정되고, 복제되고, 다른 회사의 설계에 스며든 길입니다. 관계는 설계자 인터뷰·회사 설명·회로 분석 기사에 적힌 것만 선으로 이었습니다.</p>
 <div class="cfam">${CIRC.map(f=>{const g=[...new Set(f.nodes.flatMap(nGear))],ys=f.nodes.map(n=>n.y).filter(Boolean);return `<button class="cf" data-go="circ/${esc(f.id)}"><small>${esc(CGRP[f.group]||'')} · ${Math.min(...ys)}–${Math.max(...ys)}</small><b>${esc(f.title)}</b><span>${f.nodes.slice().sort((a,b)=>(a.y||0)-(b.y||0)).slice(0,4).map(n=>esc(n.name)).join(' → ')}${f.nodes.length>4?' …':''}</span><small>회로 ${f.nodes.length}개${g.length?` · 장비 ${uniqN(g).length}종 · 뮤지션 ${artistsOf(g).length}명`:''}</small></button>`}).join('')}</div></section>`}

/* groups */
const hY=h=>[h.from||null,h.to||null];
function grpRows(g){const hs=g.holdings.slice().sort((a,b)=>(a.from||9999)-(b.from||9999));const ys=hs.flatMap(h=>[h.from,h.to]).filter(Boolean),y0=Math.min(...ys),y1=2026;
 const X=y=>(100*((y||y0)-y0)/Math.max(1,y1-y0));
 return `<div class="gx"><div class="cax">${[y0,...[1900,1920,1940,1960,1980,2000,2020].filter(y=>y>y0+4&&y<y1-2)].map(y=>`<span style="left:${X(y)}%">${y}</span>`).join('')}</div>
 ${hs.map(h=>{const c=h.co&&COM[h.co],a=h.from||y0,b=h.to||y1;return `<div class="gr"><div class="glb">${c?`<button class="lk" data-co="${esc(c.id)}">${esc(coName(c))}</button>`:esc(h.coName||'')}</div><div class="gtr">${h.from?`<i class="${h.to?'':'on'}" style="left:${X(a)}%;width:max(4px,${(X(b)-X(a)).toFixed(2)}%)"></i>`:`<span class="gunk">기간 미확인</span>`}</div></div>`}).join('')}</div>`}
function grpPage(g){const own=g.co&&COM[g.co];const hs=g.holdings.slice().sort((a,b)=>(a.from||9999)-(b.from||9999));
 const allG=[...new Set(hs.flatMap(h=>h.co&&COG[h.co]?COG[h.co]:[]))];
 view.innerHTML=`<div class="head"><div><div class="small"><button class="lk" data-go="co">제조사 계보</button> › <button class="lk" data-jump2="s-grp">소유 그룹</button></div><h2>${esc(g.ko||g.name)}</h2><div class="role">${esc(g.name!==g.ko?g.name+' · ':'')}${esc(GKIND[g.kind]||'')}${g.country?' · '+esc(g.country):''}</div><p>${esc(g.blurb||'')}</p></div>
 <div>${own?coChip(own,' 회사 연표 →'):''}<span class="tag">거쳐 간 브랜드 ${hs.length}곳</span>${allG.length?`<span class="tag">아카이브 장비 ${allG.length}종</span>`:''}</div></div>
 <section class="sec"><h3>언제부터 언제까지</h3><p class="lead">막대 하나가 이 그룹이 한 브랜드를 거느린 기간입니다. 빨간 막대는 지금도 거느리고 있는 브랜드이고, 시작 연도를 확인하지 못한 관계는 막대 없이 적었습니다.</p>${grpRows(g)}</section>
 <section class="sec"><h3>사고, 팔고, 세운 기록</h3><ul class="ctl">${hs.map(h=>{const c=h.co&&COM[h.co];return `<li class="ti k-${h.to?'corp':'product'}"><div class="ty">${h.from||'?'}${h.from&&h.approx?'<small>무렵</small>':''}</div><div class="tb"><div class="cps">${xCo(h.co,h.coName)}${h.how?`<span class="tag">${esc(h.how)}</span>`:/^OEM/.test(h.t||'')?'<span class="tag">OEM</span>':''}<span class="small">${h.from?`${h.from}–${h.to||'현재'}`:h.to?`?–${h.to}`:'기간 미확인'}</span></div><p>${esc(h.t||'')}</p>${c&&COG[c.id]?`<div class="cps">${gChips(COG[c.id].slice().sort((x,y)=>(USE[y]?USE[y].size:0)-(USE[x]?USE[x].size:0)),5)}</div>`:''}${srcs(h.sources)}</div></li>`}).join('')}</ul></section>
 ${srcs(g.sources)}`}
function grpSection(){if(!GRPS.length)return'';
 return `<section class="sec" id="s-grp"><h3>소유 그룹 · 누가 누구를 샀나</h3><p class="lead">CBS의 Fender, Norlin의 Gibson처럼 회사의 주인이 바뀌면 소리와 품질도 바뀌곤 했습니다. 브랜드를 사고판 그룹을 모았습니다.</p>
 <div class="cfam">${GRPS.slice().sort((a,b)=>b.holdings.length-a.holdings.length).map(g=>{const now=g.holdings.filter(h=>!h.to).length,ys=g.holdings.map(h=>h.from).filter(Boolean);return `<button class="cf" data-go="grp/${esc(g.id)}"><small>${esc(GKIND[g.kind]||'')}${g.country?' · '+esc(g.country):''}${ys.length?' · '+Math.min(...ys)+'~':''}</small><b>${esc(g.ko||g.name)}</b><span>${g.holdings.slice(0,5).map(h=>esc(h.co&&COM[h.co]?coName(COM[h.co]):h.coName||'')).join(', ')}${g.holdings.length>5?' …':''}</span><small>브랜드 ${g.holdings.length}곳${now?` · 지금 ${now}곳`:''}</small></button>`}).join('')}</div></section>`}
function grpsOf(cid){return GRPS.filter(g=>g.holdings.some(h=>h.co===cid)||g.co===cid)}

/* korea */
function krPage(){const k=KOREA;if(!k){coHome();return}
 const tl=(k.timeline||[]).slice().sort((a,b)=>(a.y||0)-(b.y||0));
 view.innerHTML=`<div class="head" style="grid-template-columns:minmax(0,1fr)"><div><div class="small"><button class="lk" data-go="co">제조사 계보</button> › 특집</div><h2>${esc(k.title||'한국 악기 산업사')}</h2><p>${esc(k.intro||'')}</p>
 <div class="cps" style="margin-top:12px">${[...new Set((k.chapters||[]).flatMap(c=>c.co||[]))].filter(id=>COM[id]).map(id=>coChip(COM[id],' 연표 →')).join('')}</div></div><div></div></div>
 ${(k.chapters||[]).map((c,i)=>`<section class="sec kch"><div class="kyr">${c.from||''}${c.to&&c.to!==c.from?'–'+c.to:''}</div><h3>${i+1}. ${esc(c.title)}</h3><p class="kt">${esc(c.t)}</p>${(c.co||[]).filter(id=>COM[id]).length?`<div class="cps">${c.co.filter(id=>COM[id]).map(id=>coChip(COM[id],' 연표 →')).join('')}</div>`:''}${srcs(c.sources)}</section>`).join('')}
 ${(k.oem||[]).length?`<section class="sec"><h3>한국 공장이 만든 해외 브랜드</h3><p class="lead">OEM은 다른 회사의 이름을 달고 나가는 제품을 대신 만드는 일입니다. 확인된 관계만 적었습니다.</p><div class="ko">${k.oem.map(o=>`<div class="kor"><div class="cps">${xCo(o.maker,o.makerName)}<span aria-hidden="true">→</span>${xCo(o.brand,o.brandName)}<span class="small">${o.from?o.from+(o.approx?'무렵':''):''}${o.to?'–'+o.to:o.from?'–':''}</span></div><p>${esc(o.t||'')}</p>${srcs(o.sources)}</div>`).join('')}</div></section>`:''}
 ${tl.length?`<section class="sec"><h3>연표</h3><ul class="ctl">${tl.map(t=>`<li class="ti k-corp"><div class="ty">${t.y}${t.approx?'<small>무렵</small>':''}</div><div class="tb"><div>${xCo(t.co,t.coName)}</div><p>${esc(t.t)}</p>${srcs(t.sources)}</div></li>`).join('')}</ul></section>`:''}
 ${(k.companies||[]).length?`<section class="sec"><h3>그 밖의 한국 회사</h3><div class="ko">${k.companies.map(c=>`<div class="kor"><b>${esc(c.ko||c.name)}</b> <small class="small">${esc(c.ko&&c.ko!==c.name?c.name:'')} · ${c.founded||'?'}–${c.ended||''}${c.city?' · '+esc(c.city):''}</small><p>${esc(c.t||'')}</p>${srcs(c.sources)}</div>`).join('')}</div></section>`:''}
 ${(k.people||[]).length?`<section class="sec"><h3>사람들</h3><div class="ko">${k.people.map(p=>`<div class="kor"><b>${esc(p.ko||p.name)}</b> <small class="small">${esc(p.ko&&p.ko!==p.name?p.name+' · ':'')}${esc(p.role||'')}</small><p>${esc(p.note||'')}</p>${srcs(p.sources)}</div>`).join('')}</div></section>`:''}
 ${srcs(k.sources)}`}
function krBanner(){if(!KOREA)return'';return `<section class="sec" id="s-kr"><button class="kb" data-go="kr"><small>특집</small><b>${esc(KOREA.title||'한국 악기 산업사')}</b><span>${esc(String(KOREA.intro||'').slice(0,120))}${String(KOREA.intro||'').length>120?'…':''}</span><em>읽으러 가기 →</em></button></section>`}

/* ---------- mods ---------- */
let MODS=[],MODM={},MODA={},MODG={},MF={cat:'all',t:'all',r:'all',q:''},TECH=[],TECHM={},TECHOF={},M2P=[],M2PM={},M2K='all';
const TKIND={amp:'앰프',guitar:'기타',bass:'베이스',fx:'이펙터',keys:'건반',drum:'드럼',mixed:'여러 분야'};
const PKIND={brand:'회사가 됨',model:'정식 모델',signature:'시그니처',replica:'복각',feature:'부품·기능'};
const myear=m=>{const r=String(m.when||'').match(/(?:18|19|20)\d\d(?!\d|년대|s)/);return r?+r[0]:null};
const MGRP={gtr:'기타',bass:'베이스',amp:'앰프',fx:'이펙터',keys:'건반·신스',drum:'드럼·심벌',etc:'그 밖'};
const mgOf=m=>({guitar:'gtr',acoustic:'gtr',bass:'bass',amp:'amp',pedal:'fx',keys:'keys',synth:'keys',drum:'drum',cymbal:'drum'})[m.cat]||'etc';
const MT={pickup:'픽업',finish:'도장',neck:'넥',frets:'프렛',bridge:'브리지·트레몰로',wiring:'배선·스위치',body:'바디 가공',assembly:'부품 조립',circuit:'회로',power:'출력·진공관',speaker:'스피커',hardware:'하드웨어',other:'그 밖'};
const MREG={intl:'해외',jp:'일본',kr:'국내'};
function initMods(d){MODS=(d.mods||[]).filter(m=>m&&m.id&&(m.mods||[]).length);MODM={};MODA={};MODG={};for(const m of MODS){MODM[m.id]=m;if(m.artist)(MODA[m.artist]=MODA[m.artist]||[]).push(m);for(const g of m.gear||[])(MODG[g]=MODG[g]||[]).push(m)}
 TECH=(d.techs||[]).filter(t=>t&&t.id&&t.name);TECHM={};TECHOF={};for(const t of TECH){TECHM[t.id]=t;t.mods=(t.mods||[]).filter(id=>MODM[id]);for(const id of t.mods)(TECHOF[id]=TECHOF[id]||[]).push(t)}
 M2P=(d.m2p||[]).filter(x=>x&&x.id&&x.to).sort((p,q)=>(p.y_prod||p.y_mod||9999)-(q.y_prod||q.y_mod||9999));M2PM={};for(const x of M2P)if(x.mod&&MODM[x.mod])(M2PM[x.mod]=M2PM[x.mod]||[]).push(x);
 const n=$('#modN');if(n)n.textContent=MODS.length||''}
const modBase=m=>[m.base&&m.base.maker,m.base&&m.base.model].filter(Boolean).join(' ');
const modTitle=m=>m.nick?`“${m.nick}”`:modBase(m);
const modWho=m=>{const a=m.artist&&ALL.find(x=>x.id===m.artist);return a?nm(a):(m.artistKo||m.artistName||'')};
const mTags=(m,hl)=>{const t=[...new Set(m.mods.map(x=>x.type||'other'))];return `<span class="mts">${t.map(k=>`<span class="mt${hl===k?' hl':''}">${esc(MT[k]||k)}</span>`).join('')}</span>`};
const mphCap=(p,ex)=>`${ex?'이 악기 사진':p.kind==='owner'?'같은 뮤지션이 쓴 같은 기종 장비의 사진입니다. 이 기록의 바로 그 장비인지는 확인되지 않습니다.':'개조 전 원래 모델과 같은 기종의 사진입니다. 이 악기 자체는 아닙니다.'}${p.t?' · '+esc(p.t):''}<br>사진: ${esc(p.a)} · ${esc(p.l)} · <a href="${esc(p.u)}" target="_blank" rel="noopener">위키미디어 커먼즈</a>`;
function modCard(m){const ex=m.photo&&m.photo.kind==='exact';return `<button class="mc${ex?' wph':''}" data-go="mod/${esc(m.id)}">${ex?`<span class="mci"><img src="${esc(m.photo.f)}" alt="" loading="lazy"></span>`:''}<span class="mcb">${esc(CAT[m.cat]||MGRP[mgOf(m)])} · ${esc(modBase(m))}${m.base&&m.base.year?' · '+esc(m.base.year):''}</span><b>${esc(modTitle(m))}</b><span class="mca">${esc(modWho(m))}${m.when?` · ${esc(m.when)}${m.approx?' 무렵':''} 개조`:''}</span>${mTags(m,MF.t)}<p>${esc(m.mods[0].what||'')}</p></button>`}
const PG={},PGS={},PGF={};
function pgSlice(key,items,size,sig){if(sig!==undefined&&PGS[key]!==sig){PGS[key]=sig;PG[key]=0}const n=Math.max(1,Math.ceil(items.length/size));const p=Math.min(Math.max(PG[key]|0,0),n-1);PG[key]=p;return{sl:items.slice(p*size,p*size+size),p,n,off:p*size}}
function pgNav(key,o,total,size,unit){const{p,n}=o;if(n<2)return'';const show=new Set([0,n-1,p-1,p,p+1]);let h='',last=-1;
 for(let i=0;i<n;i++){if(!show.has(i))continue;if(last>=0&&i-last>1)h+='<span class="gap">…</span>';h+=`<button data-pg="${key}:${i}"${i===p?' aria-current="page"':''} aria-label="${i+1}쪽">${i+1}</button>`;last=i}
 return `<nav class="pgn" aria-label="쪽 넘기기"><button data-pg="${key}:${p-1}"${p?'':' disabled'}>← 이전</button>${h}<button data-pg="${key}:${p+1}"${p<n-1?'':' disabled'}>다음 →</button><small>${p*size+1}–${Math.min(total,(p+1)*size)} / ${total}${unit||'건'}</small></nav>`}
function pgBlock(key,items,size,render,unit,sig){const inner=()=>{const o=pgSlice(key,items,size,sig);return render(o.sl,o)+pgNav(key,o,items.length,size,unit)};PGF[key]=()=>{const el=document.getElementById('pg-'+key);if(el)el.innerHTML=inner()};return `<div id="pg-${key}" data-pga="${key}">${inner()}</div>`}
function pgGo(key,v){PG[key]=v;if(PGF[key])PGF[key]();const a=document.querySelector(`[data-pga="${key}"]`);if(a){const y=a.getBoundingClientRect().top+scrollY-12;if(y<scrollY||y>scrollY+innerHeight*0.6)window.scrollTo({top:Math.max(0,y)})}}
function modMatch(m,F,q){return (F.cat==='all'||mgOf(m)===F.cat)&&(F.t==='all'||m.mods.some(x=>(x.type||'other')===F.t))&&(F.r==='all'||(m.region||'intl')===F.r)&&(!q||[m.nick,m.artistName,m.artistKo,modWho(m),modBase(m),m.by,...m.mods.map(x=>x.what)].filter(Boolean).join(' ').toLowerCase().includes(q))}
function modFilter(){const q=vq(MF.q).trim().toLowerCase();return MODS.filter(m=>(MF.cat==='all'||mgOf(m)===MF.cat)&&(MF.t==='all'||m.mods.some(x=>(x.type||'other')===MF.t))&&(MF.r==='all'||(m.region||'intl')===MF.r)&&(!q||[m.nick,m.artistName,m.artistKo,modWho(m),modBase(m),m.by,...m.mods.map(x=>x.what)].filter(Boolean).join(' ').toLowerCase().includes(q)))}
function modList(){const l=modFilter();const q=vq(MF.q).trim().toLowerCase();
 const own=MLK==='r'?'r':'cat';
 const cnt=(k,v)=>MODS.filter(m=>modMatch(m,{...MF,[k]:v},q)).length;
 const row=(k,opts)=>`<div class="fl">${[['all','전체'],...opts].filter(([v])=>v==='all'||v===MF[k]||cnt(k,v)).map(([v,t])=>{const nav=k===own;const tgt=v==='all'?'mod/all':(k==='cat'?'mod/cat/':'mod/r/')+v;return `<button ${nav?`data-go="${tgt}"`:`data-mf="${k}:${v}"`} aria-pressed="${MF[k]===v}">${esc(t)}${v!=='all'?' '+cnt(k,v):''}</button>`}).join('')}</div>`;
 const fw=$('#mfw');if(fw)fw.innerHTML=(MLK==='cat'?'':row('cat',Object.entries(MGRP)))+row('t',Object.entries(MT))+(MLK==='r'?'':row('r',Object.entries(MREG)));
 const ml=$('#ml');if(!ml)return;
 PGF.ml=modList;
 const SZ=innerWidth<700?12:24;const o=pgSlice('ml',l,SZ,MLR+'|'+MF.cat+'|'+MF.t+'|'+MF.r+'|'+q+'|'+SZ);
 ml.innerHTML=`<p class="small" style="margin:12px 0 0">조건에 맞는 기록 ${l.length}건</p>${l.length?`<div class="mgrid">${o.sl.map(modCard).join('')}</div>`:'<p class="lead">조건에 맞는 기록이 없어요.</p>'}${pgNav('ml',o,l.length,SZ)}`}
let MLK='all',MLR='';
function modListPage(kind,val){const h=coCur;if(MLR!==h){MLR=h;MF={cat:kind==='cat'?val:'all',t:'all',r:kind==='r'?val:'all',q:''}}MLK=kind;
 const tot=MODS.filter(m=>kind==='cat'?mgOf(m)===val:kind==='r'?(m.region||'intl')===val:true).length;
 const title=kind==='cat'?`${MGRP[val]} 개조`:kind==='r'?`${MREG[val]} 뮤지션의 개조`:'전체 개조 기록';
 const role=kind==='cat'?`${MGRP[val]} 개조 기록 ${tot}건입니다. 바꾼 부분이나 지역으로 더 좁혀 볼 수 있습니다.`:kind==='r'?`${MREG[val]} 뮤지션이 손본 악기 ${tot}건입니다. 분야나 바꾼 부분으로 더 좁혀 볼 수 있습니다.`:`개조 기록 ${MODS.length}건 전체입니다. 분야를 누르면 그 분야 페이지로 갑니다.`;
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="mod">← 개조 악기</button></div><div class="head"><div><h2>${esc(title)}</h2><div class="role">${esc(role)}</div></div></div>
 <div class="mfs" data-pga="ml"><input id="modq" type="search" placeholder="뮤지션, 모델, 별명, 기술자로 찾기 (예: 블래키, 마샬, 픽업)" value="${esc(MF.q)}" autocomplete="off" aria-label="개조 기록 찾기"><div id="mfw" class="mfs" style="margin:0"></div></div>
 <div id="ml"></div>`;
 modList();const qi=$('#modq');qi.addEventListener('input',()=>{MF.q=qi.value;modList()})}
function modPicks(){const by={};for(const m of MODS)(by[mgOf(m)]=by[mgOf(m)]||[]).push(m);const ks=Object.keys(by).sort(()=>Math.random()-.5);const out=[];
 for(let r=0;out.length<6&&r<6;r++)for(const k of ks){if(out.length>=6)break;const l=by[k].filter(m=>!out.includes(m));if(l.length)out.push(l[Math.random()*l.length|0])}return out}
function modHome(){const ta={};MODS.forEach(m=>new Set(m.mods.map(x=>x.type||'other')).forEach(k=>ta[k]=(ta[k]||0)+1));const top=Object.entries(ta).sort((a,b)=>b[1]-a[1])[0];
 const who=new Set(MODS.map(m=>m.artist||m.artistName)).size;
 const ex=l=>l.slice().sort((a,b)=>(b.sources||[]).length-(a.sources||[]).length||(b.gear?1:0)-(a.gear?1:0)).slice(0,3).map(m=>modTitle(m)).join(', ');
 const cats=Object.entries(MGRP).map(([k,t])=>[k,t,MODS.filter(m=>mgOf(m)===k)]).filter(x=>x[2].length);
 const regs=Object.entries(MREG).map(([k,t])=>[k,t,MODS.filter(m=>(m.region||'intl')===k)]).filter(x=>x[2].length);
 view.innerHTML=`<div class="head"><div><h2>개조 악기</h2><div class="role">매장에서 산 기타·베이스·앰프·페달·건반을 뮤지션이 뜯고 바꿔 자기 소리로 만든 기록입니다. 원래 제품이 무엇이었고 무엇을 바꿨는지 나란히 적었습니다. 출처로 확인되는 것만 실었습니다.</div></div></div>
 <div class="tmn"><span><b>${MODS.length}</b>건의 개조 기록</span><span><b>${who}</b>명의 뮤지션</span>${top?`<span>가장 많이 바꾼 곳 <b>${esc(MT[top[0]]||top[0])}</b>${top[1]}건</span>`:''}</div>
 <div class="mbn">${TECH.length?`<button class="kb" data-go="mod/tech"><small>인물</small><b>개조를 맡은 사람들 · ${TECH.length}명</b><span>앰프 기술자, 기타 테크니션, 루시어. 누가 어떤 뮤지션의 소리를 만졌는지 모았습니다.</span><em>보러 가기 →</em></button>`:''}${M2P.length?`<button class="kb" data-go="mod/line"><small>계보</small><b>개조에서 제품으로 · ${M2P.length}건</b><span>뮤지션의 개조가 정식 모델, 시그니처, 새 회사로 이어진 과정을 연도순으로 봅니다.</span><em>보러 가기 →</em></button>`:''}<button class="kb" data-go="quiz/mod"><small>퀴즈</small><b>누구의 개조 악기일까</b><span>원래 제품과 바꾼 점만 보고 주인을 맞혀 보세요.</span><em>풀러 가기 →</em></button></div>
 <section class="sec"><h3>분야별로 보기</h3><div class="mcg">${cats.map(([k,t,l])=>`<button data-go="mod/cat/${k}"><b>${esc(t)}<small>${l.length}건</small></b><span>${esc(ex(l))}</span></button>`).join('')}<button data-go="mod/all"><b>전체 목록<small>${MODS.length}건</small></b><span>모든 기록을 한곳에서 걸러 봅니다.</span></button></div></section>
 <section class="sec"><h3>어디 뮤지션의 개조인가</h3><div class="mcg">${regs.map(([k,t,l])=>`<button data-go="mod/r/${k}"><b>${esc(t)}<small>${l.length}건</small></b><span>${esc(ex(l))}</span></button>`).join('')}</div></section>
 <section class="sec"><h3>찾아보기</h3><div class="mfs" data-pga="mh"><input id="modq" type="search" placeholder="뮤지션, 모델, 별명, 기술자로 찾기 (예: 블래키, 마샬, 픽업)" value="${esc(MF.q&&MLR==='mod'?MF.q:'')}" autocomplete="off" aria-label="개조 기록 찾기"></div><div id="mhr"></div></section>
 <section class="sec"><h3>골라 본 개조 6건</h3><div class="fl" style="margin:0 0 4px"><button data-mpk="1">다른 6건 보기 ↻</button></div><div class="mgrid" id="mpk">${modPicks().map(modCard).join('')}</div></section>`;
 const qi=$('#modq'),hr=$('#mhr');const run=()=>{const q=vq(qi.value).trim().toLowerCase();MF.q=qi.value;MLR='mod';if(!q){hr.innerHTML='';return}const l=MODS.filter(m=>modMatch(m,{cat:'all',t:'all',r:'all'},q));
  PGF.mh=run;const o=pgSlice('mh',l,12,q);hr.innerHTML=`<p class="small" style="margin:12px 0 0">“${esc(qi.value.trim())}” 기록 ${l.length}건</p>${l.length?`<div class="mgrid">${o.sl.map(modCard).join('')}</div>`:'<p class="lead">맞는 기록이 없어요.</p>'}${pgNav('mh',o,l.length,12)}`};
 qi.addEventListener('input',run);if(qi.value)run()}
function modPage(m){const a=m.artist&&ALL.find(x=>x.id===m.artist),co=m.co&&COM[m.co];
 const same=(m.artist?MODA[m.artist]:MODS.filter(x=>x.artistName===m.artistName)).filter(x=>x!==m);
 const byL=m.by&&!/본인|직접|스스로/.test(m.by)?MODS.filter(x=>x!==m&&x.by===m.by):[];
 const bm=m.base&&m.base.model?String(m.base.model).split(/[\s(]/)[0].toLowerCase():'';
 const sib=bm?MODS.filter(x=>x!==m&&!same.includes(x)&&!byL.includes(x)&&x.base&&x.base.maker===m.base.maker&&String(x.base.model||'').toLowerCase().startsWith(bm)).slice(0,8):[];
 const dl=[['개조한 사람',m.by],['개조 시기',m.when?m.when+(m.approx?' 무렵':''):null],['이유',m.why]].filter(x=>x[1]);
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="mod">← 개조 악기</button></div>
 <div class="head" style="grid-template-columns:minmax(0,1fr)"><div><div class="small">${esc(CAT[m.cat]||MGRP[mgOf(m)])} 개조</div><h2>${esc(modTitle(m))}</h2><div class="role">${a?`<button class="lk" data-a="${esc(a.id)}">${esc(nm(a))}</button>`:esc(modWho(m))}${m.nick?' · '+esc(modBase(m)):''}</div></div></div>
 ${m.photo&&m.photo.kind==='exact'?`<figure class="mph"><img src="${esc(m.photo.f)}" alt="${esc(modTitle(m))} 사진"><figcaption>${mphCap(m.photo,1)}</figcaption></figure>`:''}
 <div class="mcmp"><div class="mbx"><h4>원래 제품</h4>${m.photo&&(m.photo.kind==='model'||m.photo.kind==='owner')?`<figure class="mph sm"><img src="${esc(m.photo.f)}" alt="${esc(modBase(m))} 사진" loading="lazy"><figcaption>${mphCap(m.photo,0)}</figcaption></figure>`:''}<div class="mbm">${esc(modBase(m))}</div>${m.base&&m.base.year?`<div class="small">${esc(m.base.year)}</div>`:''}${m.base&&m.base.note?`<p style="margin:8px 0 0">${esc(m.base.note)}</p>`:''}${co?`<div class="cps" style="margin-top:10px">${coChip(co,' 연표 →')}</div>`:''}</div>
 <div class="marr" aria-hidden="true">→</div>
 <div class="mbx to"><h4>바꾼 점 ${m.mods.length}가지</h4><ul class="mml">${m.mods.map(x=>`<li><span class="mt">${esc(MT[x.type]||x.type||'그 밖')}</span><p>${esc(x.what)}</p></li>`).join('')}</ul></div></div>
 ${dl.length?`<dl class="mdl">${dl.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:''}
 ${(TECHOF[m.id]||[]).length?`<div class="cps" style="margin-top:12px">${TECHOF[m.id].map(t=>`<button class="chip2" data-go="mod/tech/${esc(t.id)}">${esc(t.ko||t.name)} 인물 페이지 →</button>`).join('')}${myear(m)&&myear(m)>=Y0&&myear(m)<=Y1?`<button class="chip2" data-go="year/${myear(m)}">${myear(m)}년으로 타임머신 →</button>`:''}</div>`:myear(m)&&myear(m)>=Y0&&myear(m)<=Y1?`<div class="cps" style="margin-top:12px"><button class="chip2" data-go="year/${myear(m)}">${myear(m)}년으로 타임머신 →</button></div>`:''}
 ${m.used?`<section class="sec"><h3>어디에 썼나</h3><p>${esc(m.used)}</p></section>`:''}
 ${m.fate||m.result?`<section class="sec"><h3>그 뒤</h3>${m.fate?`<p>${esc(m.fate)}</p>`:''}${m.result?`<p>${esc(m.result)}</p>`:''}</section>`:''}
 ${m.caveat?`<section class="sec mcv"><h3>자료 메모</h3><p>${esc(m.caveat)}</p></section>`:''}
 ${(M2PM[m.id]||[]).length?`<section class="sec"><h3>이 개조가 제품이 되기까지</h3><ul class="ltl">${M2PM[m.id].map(x=>lineItem(x,true)).join('')}</ul></section>`:''}
 <section class="sec"><h3>지금 중고로 구하려면</h3><p class="lead">개조 전 원래 모델${(M2PM[m.id]||[]).length?'과 이 개조를 옮긴 제품':''}의 매물을 찾아봅니다. 링크는 검색 결과로 이어집니다.</p>
  <div class="mpl"><div><b>원래 모델</b> <span class="small">${esc(mqry(m))}</span><div class="links">${links(mqry(m))}</div></div>${(M2PM[m.id]||[]).map(x=>`<div><b>${esc(PKIND[x.kind]||'제품')}</b> <span class="small">${esc(x.to)}</span><div class="links">${links(x.to)}</div></div>`).join('')}</div></section>
 ${(m.gear||[]).filter(g=>GEAR[g]).length?`<section class="sec"><h3>아카이브 장비 카드</h3>${gridG(m.gear.filter(g=>GEAR[g]))}</section>`:''}
 ${same.length?`<section class="sec"><h3>${esc(modWho(m))}의 다른 개조 악기</h3><div class="mgrid">${same.map(modCard).join('')}</div></section>`:''}
 ${byL.length?`<section class="sec"><h3>${esc(m.by)}${jo(m.by,'이','가')} 손본 다른 장비</h3><div class="mgrid">${byL.map(modCard).join('')}</div></section>`:''}
 ${sib.length?`<section class="sec"><h3>같은 모델을 바탕으로 한 개조</h3><div class="mgrid">${sib.map(modCard).join('')}</div></section>`:''}
 ${srcs(m.sources)}`}
const mqry=m=>[m.base&&m.base.maker,m.base&&m.base.model].filter(Boolean).join(' ').replace(/\([^)]*\)/g,'').replace(/[가-힣·]+/g,' ').replace(/\s+/g,' ').trim()||modBase(m);
function techCard(t){const n=t.mods.length;return `<button class="mc" data-go="mod/tech/${esc(t.id)}"><span class="mcb">${esc(TKIND[t.kind]||'기술자')}${t.life?' · '+esc(t.life):''}${t.base?' · '+esc(t.base):''}</span><b>${esc(t.ko||t.name)}</b><span class="mca">${t.ko&&t.ko!==t.name?esc(t.name)+' · ':''}${esc(t.role||'')}</span>${n?`<span class="mts"><span class="mt">개조 기록 ${n}건</span>${(t.clients||[]).length?`<span class="mt">뮤지션 ${t.clients.length}명</span>`:''}</span>`:''}</button>`}
let TK='all';
function techHome(){const kinds=Object.keys(TKIND).filter(k=>TECH.some(t=>t.kind===k));if(TK!=='all'&&!kinds.includes(TK))TK='all';
 const ord=t=>kinds.indexOf(t.kind);
 const l=TECH.filter(t=>TK==='all'||t.kind===TK).slice().sort((p,q)=>ord(p)-ord(q)||q.mods.length-p.mods.length||(p.ko||p.name).localeCompare(q.ko||q.name,'ko'));
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="mod">← 개조 악기</button></div><div class="head"><div><h2>개조를 맡은 사람들</h2><div class="role">뮤지션의 앰프를 뜯고, 픽업을 다시 감고, 넥을 깎아 준 기술자와 루시어 ${TECH.length}명입니다. 출처로 확인되는 이력만 적었습니다.</div></div></div>
 <div class="fl" style="margin-top:16px">${[['all','전체 '+TECH.length],...kinds.map(k=>[k,TKIND[k]+' '+TECH.filter(t=>t.kind===k).length])].map(([k,t])=>`<button data-tk="${k}" aria-pressed="${TK===k}">${esc(t)}</button>`).join('')}</div>
 ${pgBlock('th',l,18,sl=>{let h='',cur=null;for(const t of sl){if(t.kind!==cur){if(cur!==null)h+='</div></section>';h+=`<section class="sec"><h3>${esc(TKIND[t.kind]||'')}</h3><div class="mgrid">`;cur=t.kind}h+=techCard(t)}return h+(cur!==null?'</div></section>':'')},'명',TK)}`}
function techPage(t){const ml=t.mods.map(id=>MODM[id]).filter(Boolean);
 const cl=(t.clients||[]).map(id=>ALL.find(a=>a.id===id)).filter(Boolean);
 const lp=M2P.filter(x=>x.mod&&t.mods.includes(x.mod));
 const p=typeof PEOPLE!=='undefined'&&PEOPLE[slug(t.name)];
 const others=TECH.filter(o=>o!==t&&o.kind===t.kind).slice(0,8);
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="mod/tech">← 개조를 맡은 사람들</button></div>
 <div class="head"><div><div class="small">${esc(TKIND[t.kind]||'기술자')}${t.life?' · '+esc(t.life):''}${t.base?' · '+esc(t.base):''}</div><h2>${esc(t.ko||t.name)}</h2><div class="role">${t.ko&&t.ko!==t.name?esc(t.name)+' · ':''}${esc(t.role||'')}</div>${(t.bio||[]).length?`<div class="tbio">${t.bio.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:''}</div>
 <div>${ml.length?`<span class="tag">개조 기록 ${ml.length}건</span>`:''}${p?`<button class="btn2" data-go="eng/${esc(p.k)}" style="margin-top:8px">제조사 계보의 인물 페이지 →</button>`:''}</div></div>
 ${ml.length?`<section class="sec"><h3>손본 악기</h3><div class="mgrid">${ml.map(modCard).join('')}</div></section>`:''}
 ${cl.length||(t.clientNames||[]).length?`<section class="sec"><h3>함께 일한 뮤지션</h3>${aChips(cl,40)}${(t.clientNames||[]).length?`<div class="cps" style="margin-top:8px">${t.clientNames.map(n=>`<span class="tag">${esc(n)}</span>`).join('')}</div>`:''}</section>`:''}
 ${(t.products||[]).length?`<section class="sec"><h3>만든 제품</h3><ul class="tpl">${t.products.map(x=>`<li><b>${esc(x.name)}</b>${x.year?` <span class="small">${esc(x.year)}</span>`:''}${x.note?`<p>${esc(x.note)}</p>`:''}</li>`).join('')}</ul></section>`:''}
 ${lp.length?`<section class="sec"><h3>제품으로 이어진 개조</h3><ul class="ltl">${lp.map(x=>lineItem(x)).join('')}</ul></section>`:''}
 ${others.length?`<section class="sec"><h3>같은 분야의 다른 사람들</h3><div class="mgrid">${others.map(techCard).join('')}</div></section>`:''}
 ${srcs(t.sources)}`}
function lineItem(x,here){const a=x.artist&&ALL.find(o=>o.id===x.artist),co=x.co&&COM[x.co],m=x.mod&&MODM[x.mod];
 return `<li class="lti"><div class="lty">${x.y_mod?`<span>${x.y_mod}</span><i>개조</i>`:''}${x.y_prod?`<span class="p">${x.y_prod}</span><i>제품</i>`:''}</div><div class="ltb"><span class="mt">${esc(PKIND[x.kind]||'제품')}</span><b>${esc(x.to)}</b>${x.maker?` <span class="small">${esc(x.maker)}</span>`:''}<div class="ltf">${esc(x.from||'')}</div>${x.text?`<p>${esc(x.text)}</p>`:''}
 <div class="cps">${m&&!here?`<button class="chip2" data-go="mod/${esc(m.id)}">개조 기록 ${esc(modTitle(m))} →</button>`:''}${a?`<button class="chip2" data-a="${esc(a.id)}">${esc(nm(a))}</button>`:x.artistName?`<span class="tag">${esc(x.artistName)}</span>`:''}${co?coChip(co,' 연표 →'):''}</div>${srcs(x.sources)}</div></li>`}
function lineHome(){const yy=x=>x.y_prod||x.y_mod||0;const l=M2P.filter(x=>M2K==='all'||x.kind===M2K).slice().sort((p,q)=>(yy(p)||9999)-(yy(q)||9999));const dk=x=>yy(x)?Math.floor(yy(x)/10)*10:0;const SZ=12;
 const decs=[];l.forEach((x,i)=>{const d=dk(x);if(!decs.some(e=>e[0]===d))decs.push([d,i])});
 view.innerHTML=`<div class="crumb"><button class="lk" data-go="mod">← 개조 악기</button></div><div class="head"><div><h2>개조에서 제품으로</h2><div class="role">한 뮤지션이 자기 소리를 찾으려고 손본 악기가 정식 모델, 시그니처, 복각품, 새 회사로 이어진 기록 ${M2P.length}건입니다. 제품이 나온 해를 기준으로 늘어놓았습니다.</div></div></div>
 <div class="fl" style="margin-top:16px">${[['all','전체'],...Object.entries(PKIND)].filter(([k])=>k==='all'||M2P.some(x=>x.kind===k)).map(([k,t])=>`<button data-m2k="${k}" aria-pressed="${M2K===k}">${t}${k!=='all'?' '+M2P.filter(x=>x.kind===k).length:''}</button>`).join('')}</div>
 ${decs.length>1?`<div class="dcj" aria-label="연대로 건너뛰기">${decs.map(([d,i])=>`<button data-pg="ln:${Math.floor(i/SZ)}">${d?d+'년대':'연도 미상'}</button>`).join('')}</div>`:''}
 ${pgBlock('ln',l,SZ,sl=>{let h='',cur=null;for(const x of sl){const d=dk(x);if(d!==cur){if(cur!==null)h+='</ul></section>';h+=`<section class="sec"><h3>${d?d+'년대':'연도 미상'}</h3><ul class="ltl">`;cur=d}h+=lineItem(x)}return h+(cur!==null?'</ul></section>':'')},'건',M2K)}`}
function modSec(a){const l=(MODA[a.id]||[]);return l.length?`<section class="sec"><h3>개조해서 쓴 악기 · ${l.length}</h3><p class="lead">매장에서 산 제품을 손봐서 쓴 기록입니다. 누르면 원래 제품과 바꾼 점을 나란히 봅니다.</p><div class="mgrid">${l.map(modCard).join('')}</div></section>`:''}

/* ---------- lab: time machine, quiz, compare ---------- */
let ERAS=null,COEV=null,TY=1969,tyRaf=0,QZ=null,VSA='',VSB='';
const Y0=1920,Y1=2026;
const navKey=()=>mode!=='co'?'artist':/^year/.test(coCur)?'year':/^(quiz|vs)/.test(coCur)?'play':/^mod/.test(coCur)?'mod':'co';
function labIdx(){if(ERAS)return;ERAS=[];for(const a of ALL){if(a.ai||!a.eras)continue;for(const e of a.eras){const f=+e.from;if(!Number.isFinite(f))continue;const t=Number.isFinite(+e.to)&&+e.to>=f?+e.to:f;ERAS.push({a,e,f,t,gs:[...new Set([...flat(e.chain||[]),...(e.other||[])])]})}}
 COEV=[];for(const c of CO)for(const t of c.timeline)if(t.y)COEV.push({c,t})}
const aliveIn=(c,y)=>c.founded&&c.founded<=y&&(c.status==='active'||!c.ended||c.ended>=y);
function yearPage(y){labIdx();TY=Math.min(Y1,Math.max(Y0,y|0||1969));
 view.innerHTML=`<div class="head"><div><h2>연도 타임머신</h2><div class="role">한 해를 고르면 그해 나온 장비, 회사 소식, 녹음실과 무대에서 쓰인 장비가 모입니다.</div></div></div>
 <div class="tm"><div class="tmy"><button class="btn2" data-ty="-1" aria-label="한 해 전">◀</button><b id="tyl">${TY}</b><button class="btn2" data-ty="1" aria-label="한 해 뒤">▶</button></div>
 <input id="ty" type="range" min="${Y0}" max="${Y1}" step="1" value="${TY}" aria-label="연도 고르기">
 <div class="fl" id="tyd">${[1930,1940,1950,1960,1970,1980,1990,2000,2010,2020].map(d=>`<button data-tyd="${d}" aria-pressed="${TY>=d&&TY<d+10}">${d}년대</button>`).join('')}</div></div>
 <div id="tyb"></div>`;
 yearBody()}
function yearBody(){const y=TY,b=$('#tyb');if(!b)return;
 $('#tyl').textContent=y;const r=$('#ty');if(r&&+r.value!==y)r.value=y;
 document.querySelectorAll('[data-tyd]').forEach(x=>x.setAttribute('aria-pressed',String(y>=+x.dataset.tyd&&y<+x.dataset.tyd+10)));
 const prod=COEV.filter(x=>x.t.y===y&&(x.t.kind==='product'||x.t.kind==='first')),corp=COEV.filter(x=>x.t.y===y&&!(x.t.kind==='product'||x.t.kind==='first'));
 const fs=FIRSTS.filter(f=>f.y===y);
 const live=ERAS.filter(x=>x.f<=y&&x.t>=y),born=ERAS.filter(x=>x.f===y);
 const arts=[...new Set(live.map(x=>x.a))];
 const cnt=new Map();for(const x of live)for(const g of x.gs){if(!GEAR[g])continue;if(!cnt.has(g))cnt.set(g,new Set());cnt.get(g).add(x.a.id)}
 const top=[...cnt].sort((p,q)=>q[1].size-p[1].size).map(([g])=>g);
 const first=new Map();for(const x of ERAS)for(const g of x.gs)if(!first.has(g)||x.f<first.get(g))first.set(g,x.f);
 const debut=[...first].filter(([g,f])=>f===y&&GEAR[g]).map(([g])=>g);
 const alive=CO.filter(c=>aliveIn(c,y)).length;
 const card=g=>{const x=GEAR[g];return `<button class="gc" data-g="${esc(g)}"><span class="pic${PH[g]?' ph':''}">${PH[g]?`<img src="${esc(PH[g].f)}" alt="" loading="lazy">`:art(x.cat,x.color)}</span><span><b>${esc(x.name)}</b><small>${esc(CAT[x.cat]||'')} · 그해 ${cnt.get(g).size}명</small></span></button>`};
 b.innerHTML=`<div class="tmn"><span><b>${arts.length}</b>명이 녹음·공연 중</span><span><b>${prod.length+fs.length}</b>가지 장비가 나옴</span><span><b>${alive}</b>곳의 회사가 운영 중</span>${MODS.some(m=>myear(m)===y)?`<span><b>${MODS.filter(m=>myear(m)===y).length}</b>건의 개조</span>`:''}</div>
 ${fs.length?`<section class="sec"><h3>${y}년의 “최초”</h3>${fs.map(f=>`<div class="box"><b>${esc(f.title)}</b>${f.product?` · ${esc(f.product)}`:''}<p class="small" style="margin:6px 0">${esc(f.t)}</p><button class="chip2" data-fj="${esc(f.id)}">최초의 장비에서 보기 →</button></div>`).join('')}</section>`:''}
 ${(()=>{const ml=MODS.filter(m=>myear(m)===y),lp=M2P.filter(x=>x.y_prod===y||x.y_mod===y);return ml.length||lp.length?`<section class="sec"><h3>${y}년의 개조</h3>${ml.length?`<p class="lead">이 해에 뮤지션의 손을 거친 악기 ${ml.length}건입니다.</p>${pgBlock('ym',ml,12,sl=>`<div class="mgrid">${sl.map(modCard).join('')}</div>`,'건',y)}`:''}${lp.length?`<h3 style="margin-top:20px;font-size:17px">개조에서 제품으로</h3><ul class="ltl">${lp.map(x=>lineItem(x)).join('')}</ul>`:''}</section>`:''})()}
 <section class="sec"><h3>${y}년에 나온 장비</h3>${prod.length?`<ul class="ctl">${prod.map(x=>tiHTML(x.t,x.c,true)).join('')}</ul>`:`<p class="lead">회사 연표에 ${y}년 출시로 적힌 장비가 없어요. 옆 해로 넘겨 보세요.</p>`}</section>
 ${corp.length?`<section class="sec"><h3>${y}년 회사 소식</h3><ul class="ctl">${corp.map(x=>tiHTML(x.t,x.c,true)).join('')}</ul></section>`:''}
 <section class="sec"><h3>${y}년, 녹음실과 무대에서 가장 많이 쓰인 장비</h3><p class="lead">${y}년에 걸친 녹음·공연 시기 ${live.length}개를 셌습니다. 숫자는 그해 이 장비를 쓴 뮤지션 수입니다.</p>
  ${top.length?`<div class="grid">${top.slice(0,24).map(card).join('')}</div>${top.length>24?`<details class="more"><summary>나머지 ${top.length-24}종 더 보기</summary><div class="grid">${top.slice(24,120).map(card).join('')}</div></details>`:''}`:'<p class="small">이 해에 기록된 녹음·공연이 없어요.</p>'}</section>
 ${born.length?`<section class="sec"><h3>${y}년에 시작된 녹음과 공연</h3><div class="yl">${born.slice().sort((p,q)=>(USE_N(q.a)-USE_N(p.a))).slice(0,60).map(x=>`<button class="ye" data-a="${esc(x.a.id)}"><b>${esc(nm(x.a))}</b><span>${esc(x.e.title)}</span><small>${x.e.kind==='live'?'라이브':'녹음'} · ${x.f}${x.t!==x.f?'–'+x.t:''}</small></button>`).join('')}</div>${born.length>60?`<p class="small">외 ${born.length-60}개</p>`:''}</section>`:''}
 ${debut.length?`<section class="sec"><h3>${y}년 아카이브에 처음 등장한 장비</h3><p class="lead">이 아카이브의 기록에서 이 해에 처음 쓰인 장비입니다. 실제 출시 연도와는 다를 수 있어요.</p><div class="cps">${gChips(debut,40)}</div></section>`:''}
 ${arts.length?`<section class="sec"><h3>${y}년에 활동 중인 뮤지션 · ${arts.length}명</h3>${aChips(arts.sort((p,q)=>nm(p).localeCompare(nm(q),'ko')),40)}</section>`:''}`}
const USE_N=a=>a.eras?a.eras.length:0;
function setYear(y,push){TY=Math.min(Y1,Math.max(Y0,y));coCur='year/'+TY;history.replaceState(null,'','#'+coCur);cancelAnimationFrame(tyRaf);tyRaf=requestAnimationFrame(yearBody)}

/* quiz */
function maskFor(a){const ts=new Set();for(const s of [a.name,a.ko,...(a.alias||[])].filter(Boolean))for(const w of String(s).split(/[\s.,'’()\-]+/)){if(/[가-힣]/.test(w)?w.length>=2:w.length>=3)ts.add(w)}
 const re=ts.size?new RegExp('('+[...ts].sort((p,q)=>q.length-p.length).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi'):null;return s=>re?String(s).replace(re,'○○'):String(s)}
function newQ(){labIdx();const pool=ERAS.filter(x=>flat(x.e.chain||[]).filter(g=>GEAR[g]||x.a.gear&&x.a.gear[g]).length>=3);if(!pool.length)return null;
 const x=pool[Math.random()*pool.length|0],a=x.a;
 const same=ALL.filter(o=>o!==a&&!o.ai&&o.eras&&o.part===a.part),any=ALL.filter(o=>o!==a&&!o.ai&&o.eras);
 const opts=[a];const take=l=>{let n=0;while(opts.length<4&&n++<50){const o=l[Math.random()*l.length|0];if(o&&!opts.includes(o))opts.push(o)}};take(same);take(any);
 opts.sort(()=>Math.random()-.5);return {x,opts,pick:null,hint:false}}
let QK='rig',QM=null;
function newMQ(){const pool=MODS.filter(m=>m.artist&&ALL.some(a=>a.id===m.artist&&!a.ai&&a.eras));if(!pool.length)return null;
 const m=pool[Math.random()*pool.length|0],a=ALL.find(x=>x.id===m.artist);
 const ok=o=>o!==a&&!o.ai&&o.eras;const wm=ALL.filter(o=>ok(o)&&MODA[o.id]&&o.part===a.part),same=ALL.filter(o=>ok(o)&&o.part===a.part),any=ALL.filter(ok);
 const opts=[a];const take=(l,k)=>{let n=0;while(opts.length<k&&n++<60){const o=l[Math.random()*l.length|0];if(o&&!opts.includes(o))opts.push(o)}};take(wm,3);take(same,4);take(any,4);
 opts.sort(()=>Math.random()-.5);return {m,a,opts,pick:null,hint:false}}
function mquizPage(){if(!QM)QM=newMQ();const s=store.get('rig:quizm')||{n:0,ok:0,run:0,best:0};
 if(!QM){view.innerHTML='<p class="msg">문제를 만들 데이터가 아직 없어요.</p>';return}
 const {m,a,opts,pick}=QM,done=!!pick,mk0=maskFor(a);
 const nk=[m.nick,...String(m.nick||'').split(/[\s/·,]+/).filter(w=>w.length>=3)].filter(Boolean).sort((p,q)=>q.length-p.length);
 const mk=x=>{let t=mk0(x);for(const w of nk)t=t.split(w).join('○○');return t},T=x=>done?String(x||''):mk(x);
 view.innerHTML=`<div class="head"><div><h2>누구의 개조 악기일까</h2><div class="role">원래 제품과 바꾼 점만 보고 주인을 맞혀 보세요. 이름과 별명은 ○○로 가렸습니다.</div></div>
 <div><span class="tag">${s.ok}/${s.n} 정답</span><span class="tag">연속 ${s.run} · 최고 ${s.best}</span></div></div>
 ${done?`<h3 style="margin:20px 0 0">${esc(modTitle(m))}</h3>`:''}
 <div class="mcmp"><div class="mbx"><h4>원래 제품</h4><div class="mbm">${esc(T(modBase(m)))}</div>${m.base&&m.base.year?`<div class="small">${esc(m.base.year)}</div>`:''}${m.base&&m.base.note?`<p style="margin:8px 0 0">${esc(T(m.base.note))}</p>`:''}</div>
 <div class="marr" aria-hidden="true">→</div>
 <div class="mbx to"><h4>바꾼 점 ${m.mods.length}가지</h4><ul class="mml">${m.mods.map(x=>`<li><span class="mt">${esc(MT[x.type]||x.type||'그 밖')}</span><p>${esc(T(x.what))}</p></li>`).join('')}</ul></div></div>
 ${!done&&QM.hint?`<p class="note" style="margin-top:12px">힌트: ${esc(PART[a.part]||'')} · ${a.country==='kr'?'국내':a.country==='jp'?'일본':'해외'} 뮤지션${m.when?' · 개조 시기 '+esc(mk(m.when))+(m.approx?' 무렵':''):''}</p>`:''}
 ${done&&m.why?`<p class="note" style="margin-top:12px">${esc(m.why)}</p>`:''}
 <div class="qo">${opts.map(o=>`<button class="qb${done?(o===a?' ok':o===pick?' no':''):''}" data-qa="${esc(o.id)}"${done?' disabled':''}><b>${esc(nm(o))}</b><small>${esc(PART[o.part]||'')}${o.name!==nm(o)?' · '+esc(o.name):''}</small></button>`).join('')}</div>
 <div class="fl">${done?`<p class="qr ${QM.shown?'':pick===a?'ok':'no'}">${QM.shown?'정답은 '+esc(nm(a))+'입니다.':pick===a?'정답!':'아쉬워요. 정답은 '+esc(nm(a))+'입니다.'}</p><button class="btn2" data-go="mod/${esc(m.id)}">개조 기록 자세히 →</button><button class="btn2" data-a="${esc(a.id)}">${esc(nm(a))}의 장비 →</button><button class="go" data-qn="1">다음 문제</button>`:`<button class="btn2" data-qh="1"${QM.hint?' disabled':''}>힌트 보기</button><button class="btn2" data-qs="1">정답 보기</button><button class="btn2" data-qn="1">건너뛰기</button>`}</div>
 <p class="small" style="margin-top:20px"><button class="lk" data-go="quiz">시그널 체인 퀴즈로 →</button></p>`}
function quizPage(){if(QK==='mod')return mquizPage();if(!QZ)QZ=newQ();const s=store.get('rig:quiz')||{n:0,ok:0,run:0,best:0};
 if(!QZ){view.innerHTML='<p class="msg">문제를 만들 데이터가 아직 없어요.</p>';return}
 const {x,opts,pick}=QZ,a=x.a,m=maskFor(a),done=!!pick;
 const node=id=>{const g=gearOf(a,id),ph=PH[id];return `<${done?'button':'div'} class="node qn"${done?` data-g="${esc(id)}"`:''}>${ph?`<span class="qp"><img src="${esc(ph.f)}" alt="" loading="lazy"></span>`:art(g.cat,g.color)}<b>${esc(done?g.name:m(g.name))}</b><small>${esc(CAT[g.cat]||'')}</small></${done?'button':'div'}>`};
 const arr='<svg class="arr" viewBox="0 0 28 20" aria-hidden="true"><path d="M2 10h20m-6-6 6 6-6 6" stroke="#e9dcc0" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
 const chain=(x.e.chain||[]).map((n,i)=>(i?arr:'')+(Array.isArray(n)?`<div class="par"><span>동시에 연결</span>${n.map(node).join('')}</div>`:node(n))).join('');
 view.innerHTML=`<div class="head"><div><h2>누구의 rig일까</h2><div class="role">시그널 체인만 보고 뮤지션을 맞혀 보세요. 시그니처 모델의 이름은 ○○로 가렸습니다.</div></div>
 <div><span class="tag">${s.ok}/${s.n} 정답</span><span class="tag">연속 ${s.run} · 최고 ${s.best}</span></div></div>
 <section class="stage" style="margin-top:20px"><span class="kind" style="color:${x.e.kind==='live'?'#ff7a6e':'#e9dcc0'}">${x.e.kind==='live'?'라이브':'녹음'} · ${x.f}${x.t!==x.f?'–'+x.t:''}</span>
  <h3 style="margin-top:6px">${done?esc(x.e.title):'이 시그널체인을 사용한 사람은?'}</h3>${done&&x.e.where?`<div class="where">${esc(x.e.where)}</div>`:''}
  <div class="chain">${chain}${arr}<span class="end">${x.e.kind==='live'?'무대 PA':'마이크 → 녹음'}</span></div>
  ${(x.e.other||[]).length?`<div class="small" style="color:#a99f90">함께 쓴 장비: ${x.e.other.map(id=>esc(done?gearOf(a,id).name:m(gearOf(a,id).name))).join(', ')}</div>`:''}
  ${!done&&QZ.hint?`<p class="note">힌트: ${esc(PART[a.part]||'')} · ${a.country==='kr'?'국내':a.country==='jp'?'일본':'해외'} 뮤지션${a.eras.length>1?` · 이 아카이브에 시기 ${a.eras.length}개`:''}</p>`:''}
  ${done?`<p class="note">${esc(x.e.note||'')}</p>`:''}</section>
 <div class="qo">${opts.map(o=>`<button class="qb${done?(o===a?' ok':o===pick?' no':''):''}" data-qa="${esc(o.id)}"${done?' disabled':''}><b>${esc(nm(o))}</b><small>${esc(PART[o.part]||'')}${o.name!==nm(o)?' · '+esc(o.name):''}</small></button>`).join('')}</div>
 <div class="fl">${done?`<p class="qr ${QZ.shown?'':pick===a?'ok':'no'}">${QZ.shown?'정답은 '+esc(nm(a))+'입니다.':pick===a?'정답!':'아쉬워요. 정답은 '+esc(nm(a))+'입니다.'}</p><button class="btn2" data-a="${esc(a.id)}">${esc(nm(a))}의 장비 보기 →</button><button class="go" data-qn="1">다음 문제</button>`:`<button class="btn2" data-qh="1"${QZ.hint?' disabled':''}>힌트 보기</button><button class="btn2" data-qs="1">정답 보기</button><button class="btn2" data-qn="1">건너뛰기</button>`}</div>${MODS.length?'<p class="small" style="margin-top:20px"><button class="lk" data-go="quiz/mod">개조 악기 퀴즈로 →</button></p>':''}`}
function quizShow(){if(QK==='mod'){if(!QM||QM.pick)return;QM.pick=QM.a;QM.shown=true;const s=store.get('rig:quizm')||{n:0,ok:0,run:0,best:0};s.run=0;store.set('rig:quizm',s);quizPage();return}if(!QZ||QZ.pick)return;QZ.pick=QZ.x.a;QZ.shown=true;const s=store.get('rig:quiz')||{n:0,ok:0,run:0,best:0};s.run=0;store.set('rig:quiz',s);quizPage()}
function quizAnswer(id){if(QK==='mod'){if(!QM||QM.pick)return;const o=QM.opts.find(p=>p.id===id);if(!o)return;QM.pick=o;const s=store.get('rig:quizm')||{n:0,ok:0,run:0,best:0};s.n++;if(o===QM.a){s.ok++;s.run++;s.best=Math.max(s.best,s.run)}else s.run=0;store.set('rig:quizm',s);quizPage();return}if(!QZ||QZ.pick)return;const o=QZ.opts.find(p=>p.id===id);if(!o)return;QZ.pick=o;const s=store.get('rig:quiz')||{n:0,ok:0,run:0,best:0};s.n++;if(o===QZ.x.a){s.ok++;s.run++;s.best=Math.max(s.best,s.run)}else s.run=0;store.set('rig:quiz',s);quizPage()}

/* compare */
const gsetOf=a=>new Set(a&&a.eras?gsets(a).filter(g=>GEAR[g]):[]);
const csetOf=gs=>{const m=new Map();for(const g of gs){const c=GCO[g];if(c&&COM[c]){if(!m.has(c))m.set(c,[]);m.get(c).push(g)}}return m};
const jac=(p,q)=>{let i=0;for(const x of p)if(q.has(x))i++;const u=p.size+q.size-i;return u?i/u:0};
function similar(a,n=8){const A=gsetOf(a),AC=new Set(csetOf(A).keys());if(!A.size)return[];
 return ALL.filter(o=>o!==a&&!o.ai&&o.eras).map(o=>{const B=gsetOf(o);return [o,jac(A,B)*2+jac(AC,new Set(csetOf(B).keys()))]}).filter(x=>x[1]>0).sort((p,q)=>q[1]-p[1]).slice(0,n).map(x=>x[0])}
const findA=v=>{v=String(v||'').trim().toLowerCase();if(!v)return null;return ALL.find(a=>!a.ai&&a.eras&&keysOf(a).includes(v))||match(v).find(a=>!a.ai&&a.eras)||null};
function vsPage(h){const p=h.split('/');VSA=p[1]||VSA;VSB=p[2]||'';const a=AMAP[VSA],b=AMAP[VSB];
 const pick=(id,o,ph)=>`<div class="vsp"><label class="small" for="${id}">${id==='va'?'왼쪽':'오른쪽'} 뮤지션</label><div class="cbx"><input id="${id}" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}-l" value="${o?esc(nm(o)):''}" placeholder="${ph}" autocomplete="off"><button type="button" class="cbt" data-cbt="${id}" aria-label="${id==='va'?'왼쪽':'오른쪽'} 뮤지션 목록 열기" tabindex="-1">▾</button><ul class="cbl" id="${id}-l" role="listbox" hidden></ul></div></div>`;
 let body='';
 if(a&&b){const A=gsetOf(a),B=gsetOf(b),both=[...A].filter(g=>B.has(g)),oa=[...A].filter(g=>!B.has(g)),ob=[...B].filter(g=>!A.has(g));
  const CA=csetOf(A),CB=csetOf(B),cs=[...CA.keys()].filter(c=>CB.has(c)).sort((p,q)=>(CA.get(q).length+CB.get(q).length)-(CA.get(p).length+CB.get(p).length));
  const span=o=>{const ys=o.eras.flatMap(e=>[+e.from,+e.to]).filter(Number.isFinite);return [Math.min(...ys),Math.max(...ys)]};
  const [a0,a1]=span(a),[b0,b1]=span(b),o0=Math.max(a0,b0),o1=Math.min(a1,b1);
  const cl=g=>CAT[GEAR[g].cat]||'기타 장비',cats=[...new Set([...A,...B].map(cl))].sort((p,q)=>Object.values(CAT).indexOf(p)-Object.values(CAT).indexOf(q));
  const cc=(S,c)=>[...S].filter(g=>cl(g)===c).length,mx=Math.max(1,...cats.map(c=>Math.max(cc(A,c),cc(B,c))));
  body=`<div class="vsh"><button class="vsn" data-a="${esc(a.id)}"><b>${esc(nm(a))}</b><small>${esc(PART[a.part]||'')} · ${a0}–${a1} · 장비 ${A.size}종</small></button><span class="vsx">vs</span><button class="vsn" data-a="${esc(b.id)}"><b>${esc(nm(b))}</b><small>${esc(PART[b.part]||'')} · ${b0}–${b1} · 장비 ${B.size}종</small></button></div>
  <div class="tmn"><span><b>${both.length}</b>종을 둘 다 씀</span><span><b>${cs.length}</b>곳의 회사 장비를 둘 다 씀</span><span>${o0<=o1?`<b>${o0}–${o1}</b> 같은 시기에 활동`:'활동 시기가 겹치지 않음'}</span></div>
  <section class="sec"><h3>둘 다 쓴 장비</h3>${both.length?gridG(both):'<p class="lead">같은 모델을 쓴 기록은 없어요. 아래에서 같은 회사의 다른 모델을 보세요.</p>'}</section>
  ${cs.length?`<section class="sec"><h3>같은 회사, 각자의 모델</h3><p class="lead">가운데 줄은 ${esc(nm(a))}, 오른쪽 줄은 ${esc(nm(b))}의 장비입니다.</p><div class="vsc">${cs.map(c=>`<div class="vsr">${coChip(COM[c])}<div class="cps">${gChips(CA.get(c),4)}</div><div class="cps">${gChips(CB.get(c),4)}</div></div>`).join('')}</div></section>`:''}
  <section class="sec"><h3>장비 구성 비교</h3><div class="vsb">${cats.map(c=>`<div class="vbr"><span class="vl"><i style="width:${(cc(A,c)/mx*100).toFixed(1)}%"></i><b>${cc(A,c)}</b></span><span class="vc">${esc(c)}</span><span class="vr"><i style="width:${(cc(B,c)/mx*100).toFixed(1)}%"></i><b>${cc(B,c)}</b></span></div>`).join('')}</div></section>
  <section class="sec"><h3>${esc(nm(a))}만 쓴 장비 · ${oa.length}종</h3>${oa.length?gridG(oa):''}</section>
  <section class="sec"><h3>${esc(nm(b))}만 쓴 장비 · ${ob.length}종</h3>${ob.length?gridG(ob):''}</section>`}
 const base=a||b,sim=base?similar(base):[];
 view.innerHTML=`<div class="head"><div><h2>두 뮤지션 rig 비교</h2><div class="role">두 사람이 같은 장비를 썼는지, 같은 회사의 다른 모델을 골랐는지 나란히 봅니다.</div></div></div>
 <form class="vsf" id="vsf">${pick('va',a,'예: 지미 헨드릭스')}${pick('vb',b,'예: 스티비 레이 본')}<button class="go" type="submit">비교</button><button class="btn2" type="button" data-vr="1">아무나 둘 ↻</button></form>
 ${body}
 ${sim.length?`<section class="sec"><h3>${esc(nm(base))}${jo(nm(base),'과','와')} rig이 가장 비슷한 뮤지션</h3><p class="lead">같은 장비와 같은 회사를 많이 쓴 순서입니다. 누르면 나란히 비교합니다.</p><div class="cps">${sim.map(o=>`<button class="chip2" data-go="vs/${esc(base.id)}/${esc(o.id)}">${esc(nm(o))} <small>${esc(PART[o.part]||'')}</small></button>`).join('')}</div></section>`:''}`;cbWire('va');cbWire('vb')}
function cbWire(id){const inp=$('#'+id),ul=$('#'+id+'-l'),bt=view.querySelector(`[data-cbt="${id}"]`);if(!inp)return;let on=-1,items=[];
 const pool=()=>ALL.filter(o=>!o.ai&&o.eras);
 const close=()=>{ul.hidden=true;inp.setAttribute('aria-expanded','false');on=-1};
 const fill=q=>{const qq=String(q||'').trim();items=(qq?match(qq).filter(o=>!o.ai&&o.eras):pool().slice().sort((a,b)=>nm(a).localeCompare(nm(b),'ko'))).slice(0,qq?40:1000);on=-1;
  ul.innerHTML=items.length?items.map((o,i)=>`<li role="option" id="${id}-o${i}" data-i="${i}"><span>${esc(nm(o))}${o.name!==nm(o)?` <small>${esc(o.name)}</small>`:''}</span><small>${esc(PART[o.part]||'')}</small></li>`).join(''):'<li class="cbn">찾는 뮤지션이 없어요</li>';ul.hidden=false;inp.setAttribute('aria-expanded','true')};
 const pickI=i=>{const o=items[i];if(!o)return;inp.value=nm(o);close();const other=$(id==='va'?'#vb':'#va');if(other&&!other.value)other.focus()};
 const hi=i=>{const l=ul.querySelectorAll('li[data-i]');if(!l.length)return;on=(i+l.length)%l.length;l.forEach((x,k)=>x.classList.toggle('on',k===on));l[on].scrollIntoView({block:'nearest'});inp.setAttribute('aria-activedescendant',l[on].id)};
 inp.addEventListener('input',()=>fill(inp.value));
 inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();if(ul.hidden)fill(inp.value);hi(on+1)}else if(e.key==='ArrowUp'){e.preventDefault();hi(on-1)}else if(e.key==='Enter'&&!ul.hidden&&on>=0){e.preventDefault();pickI(on)}else if(e.key==='Escape')close()});
 inp.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==inp)close()},150));
 bt.addEventListener('mousedown',e=>e.preventDefault());
 bt.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(ul.hidden){fill('');inp.focus()}else close()});
 ul.addEventListener('mousedown',e=>e.preventDefault());
 ul.addEventListener('click',e=>{const li=e.target.closest('li[data-i]');if(li){e.stopPropagation();pickI(+li.dataset.i)}})}
function vsSubmit(){const a=findA($('#va').value),b=findA($('#vb').value);if(!a&&!b)return;go('vs/'+(a?a.id:b.id)+(a&&b?'/'+b.id:''))}
function vsRand(){const l=ALL.filter(o=>!o.ai&&o.eras&&gsetOf(o).size>=4);const a=l[Math.random()*l.length|0];const s=similar(a,12);const b=s.length&&Math.random()<.7?s[Math.random()*s.length|0]:l[Math.random()*l.length|0];if(a&&b&&a!==b)go('vs/'+a.id+'/'+b.id)}
function handleLab(m){const d=m.dataset;
 if(d.ty){setYear(TY+(+d.ty));return true}
 if(d.tyd){setYear(+d.tyd);return true}
 if(d.m2k){M2K=d.m2k;lineHome();return true}
 if(d.qa){quizAnswer(d.qa);return true}
 if(d.qh){if(QK==='mod'){if(QM){QM.hint=true;quizPage()}}else if(QZ){QZ.hint=true;quizPage()}return true}
 if(d.qs){quizShow();return true}
 if(d.mf){const [k,v]=d.mf.split(':');MF[k]=MF[k]===v&&v!=='all'?'all':v;if(/^mod\/(all$|cat\/|r\/)/.test(coCur))modList();else go('mod/all');return true}
 if(d.pg){const [k,v]=d.pg.split(':');pgGo(k,+v);return true}
 if(d.mpk){const g=$('#mpk');if(g)g.innerHTML=modPicks().map(modCard).join('');return true}
 if(d.tk){TK=d.tk;techHome();return true}
 if(d.mcat){go('mod/cat/'+d.mcat);return true}
 if(d.mr){const l=MODS.filter(m=>'mod/'+m.id!==coCur);const m=l[Math.random()*l.length|0];if(m)go('mod/'+m.id);return true}
 if(d.qn){if(QK==='mod')QM=newMQ();else QZ=newQ();quizPage();window.scrollTo({top:0});return true}
 if(d.vr){vsRand();return true}
 return false}

/* ---------- events ---------- */
$('#f').addEventListener('submit',e=>{e.preventDefault();search($('#q').value)});
$('#q').addEventListener('input',drawSug);
$('#af').addEventListener('input',drawBrowse);
addEventListener('hashchange',route);addEventListener('popstate',route);
document.addEventListener('input',e=>{if(e.target.id==='mq'){mq=e.target.value;drawMap()}else if(e.target.id==='ty')setYear(+e.target.value)});
document.addEventListener('submit',e=>{if(e.target.id==='vsf'){e.preventDefault();vsSubmit()}});
document.addEventListener('click',e=>{
 if(!e.target.closest('form'))$('#sug').innerHTML='';
 const f=e.target.closest('[data-fp],[data-fc],[data-ai]');
 if(f){if(f.dataset.ai){search($('#q').value);return}if(f.dataset.fp)fpart=f.dataset.fp;if(f.dataset.fc)fctry=f.dataset.fc;drawBrowse();return}
 const m=e.target.closest('[data-mode],[data-co],[data-p],[data-go],[data-jump],[data-jump2],[data-cj],[data-fj],[data-fgp],[data-mk],[data-mcn],[data-ms],[data-minf],#corand,#yrand,[data-ty],[data-tyd],[data-qa],[data-qh],[data-qs],[data-qn],[data-vr],[data-mf],[data-mr],[data-mcat],[data-m2k],[data-pg],[data-mpk],[data-tk]');
 if(m){handleCo(m);return}
 const t=e.target.closest('[data-a],[data-r],[data-e],[data-g],#close,#redo,#rand');
 if(e.target===ov){closeGear();return}
 if(!t)return;
 if(t.id==='close')closeGear();
 else if(t.id==='redo')lookup(cur.name,true);
 else if(t.id==='rand'){let n;do{n=ALL[Math.random()*ALL.length|0]}while(ALL.length>1&&n===cur);pickSome();show(n)}
 else if(t.dataset.a){if(ov.classList.contains('on'))closeGear();show(ALL.find(a=>a.id===t.dataset.a))}
 else if(t.dataset.r){const c=store.get('rig:a:'+t.dataset.r.toLowerCase());c?show(c):lookup(t.dataset.r)}
 else if(t.dataset.e){ei=+t.dataset.e;if(t.dataset.close)closeGear();draw();if(t.dataset.close)$('.stage').scrollIntoView({behavior:'smooth',block:'start'})}
 else if(t.dataset.g)openGear(t.dataset.g);
});
addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('on'))closeGear()});
addEventListener('claude:export',e=>{if(mode==='co'){const c=COM[coCur.slice(3)];if(c&&coCur.startsWith('co/'))e.detail.setRows('#view',c.timeline.map(t=>({'연도':t.y,'구분':t.kind==='first'?'최초':t.kind==='product'?'제품':'회사','내용':t.t,'설계':t.by||''})));return}if(!cur)return;e.detail.setRows('#view',cur.eras.flatMap(x=>flat(x.chain).map((id,i)=>({'시기':`${x.from}–${x.to}`,'작품/공연':x.title,'구분':x.kind==='live'?'라이브':'녹음','순서':i+1,'장비':gearOf(cur,id).name}))))});

pickSome();if(/^#(co|eng|year|quiz|vs|circ|grp|kr|mod)(\/|$)/.test(location.hash)){cur=ARTISTS[1];view.innerHTML='<p class="small" style="padding:48px 0">불러오는 중…</p>'}else show(ARTISTS.find(a=>'#'+a.id===location.hash)||ARTISTS[1],true);drawBrowse();loadData();
(async()=>{try{sample=await window.claude?.use?.('sample')||null;if(sample){const lim=await sample.limits();canSearch=!!lim.webSearch}}catch(e){sample=null}})();
}
