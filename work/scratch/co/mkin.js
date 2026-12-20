const CO=require('./companies.js');const R=require('/home/user/rig-archive/data/rigs.json');const GC=require('./gearco.json');
const use={};for(const a of R.artists)for(const e of a.eras||[])for(const id of [...(e.chain||[]).flat(),...(e.other||[])]){(use[id]=use[id]||new Set()).add(a.id)}
const B={
b01:'fender squier music-man gl rhodes bigsby danelectro silvertone kay harmony',
b02:'gibson epiphone maestro rickenbacker gretsch valco dobro mosrite guild martin ovation',
b03:'ibanez tama maxon esp fernandes guyatone teisco shin-ei univox aria tokai greco fujigen free-the-tone vemuram',
b04:'yamaha roland boss korg ace-tone kawai casio akai',
b05:'marshall vox orange hiwatt laney wem selmer sola-sound dallas-arbiter burns trace-elliot blackstar pete-cornish roger-mayer',
b06:'mesa peavey ampeg acoustic-control sunn gallien-krueger hartke magnatone standel soldano bogner dumble matchless randall rivera evh friedman two-rock victoria ray-butts',
b07:'engl hughes-kettner diezel markbass eden aguilar alembic warwick spector sadowsky fodera lakland hofner travis-bean steinberger hohner farfisa binson meazzi emt',
b08:'mxr dunlop electro-harmonix morley dod digitech eventide lexicon tc-electronic rocktron scholz echoplex dearmond musitronics alesis',
b09:'line6 fractal kemper neural-dsp strymon earthquaker fulltone zvex keeley xotic klon analogman way-huge wampler jhs tech21 chase-bliss voodoo-lab mad-professor',
b10:'moog buchla arp ems sequential oberheim emu fairlight ppg mellotron behringer novation native-instruments',
b11:'kurzweil young-chang ensoniq clavia linn simmons hammond leslie wurlitzer ampex neumann shure akg electro-voice',
b12:'ludwig slingerland leedy rogers pearl sonor dw mapex premier zildjian sabian paiste meinl remo',
b13:'prs jackson kramer bc-rich schecter dean hamer washburn cort samick moollon swing suhr carvin'};
const seen=new Set();
for(const [b,ids] of Object.entries(B)){const arr=[];for(const id of ids.split(' ')){const c=CO.find(x=>x.id===id);if(!c)throw id;if(seen.has(id))throw 'dup '+id;seen.add(id);
 const gs=Object.keys(GC).filter(k=>GC[k]===id);const names=[...new Set(gs.map(k=>R.gear[k].name))];
 const arts=new Set();gs.forEach(k=>(use[k]||[]).forEach(x=>arts.add(x)));
 arr.push({id,name:c.name,ko:c.ko,kinds:c.kinds,archiveArtists:arts.size,archiveGear:names.slice(0,45)})}
 require('fs').writeFileSync(`in-${b}.json`,JSON.stringify(arr,null,1));console.log(b,arr.length,arr.map(x=>x.id+'('+x.archiveArtists+')').join(' '))}
const miss=CO.filter(c=>!seen.has(c.id)).map(c=>c.id);console.log('not batched',miss);
