const fs=require("fs");const OUT="/tmp/claude-0/s/355711483429/scratchpad/mod/out-C-bass.json";let a=JSON.parse(fs.readFileSync(OUT));
const f=a.find(x=>x.id==="entwistle-frankenstein");
f.mods[0].what="투어 중 부서진 베이스 다섯 대의 잔해를 모아 한 대로 조립했다. Whotabs가 옮긴 본인 말로는 넥·픽업·회로를 슬래브 바디 베이스에서, 테일피스를 재즈 베이스에서, 픽가드를 검은 프레시전에서, 줄감개를 흰 프레시전 두 대에서 가져왔다.";
f.fate="1970년대 중반 무대에서 물린 뒤 핑크로 다시 칠했다. 베이스 센터에 따르면 2003년 5월 런던 소더비 경매에서 62,400파운드(약 10만 달러)에 익명의 미국인 구매자에게 팔렸다.";
f.result="영국 베이스 센터가 'British Bass Masters' 라인으로 연어색 핑크 도장의 Frankenstein 복각 베이스를 냈다.";
f.note="rigs.json은 \"1970년 무렵까지 주력 무대 악기\"라고 적지만, Whotabs가 옮긴 엔트위슬 본인 말로는 Quadrophenia(1973) 이전 투어까지 썼고, 베이스 센터는 1967~1971년 주력이었다고 적는다. 부품 출처도 엇갈린다: 베이스 센터는 픽업·픽가드를 슬래브 프레시전 한 대에서, 넥을 다른 한 대에서, 줄감개를 재즈 베이스에서 가져왔다고 적는다(1966년 영국 한정 슬래브 바디 두 대 포함). 베이스 센터 설명은 복각 모델을 파는 제조사 설명이다.";
f.sources[1].title="BBM Frankenstein - The Bass Centre (제조사 설명)";
fs.writeFileSync(OUT,JSON.stringify(a,null,2));console.log("ok");
