import json,re
d=json.load(open('/home/user/rig-archive/data/rigs.json'))
norm=lambda s:re.sub(r'[^a-z]','',s.lower())
have={norm(a['name']) for a in d['artists']}|{norm(x) for a in d['artists'] for x in a.get('alias',[])}|{'jimihendrix','davidgilmour','stevierayvaughan','jimmypage','kurtcobain','johnfrusciante','jacopastorius'}
rs=[l.split('|',1) for l in open('/tmp/claude-0/s/355711483429/scratchpad/rs250.txt').read().strip().split('\n') if '|' in l]
r0=[{'name':n.strip(),'rank':'RS250 #'+k.strip()} for k,n in rs if 212<=int(k)<=250]
L={
'r0':('guitar','intl',r0),
'r1':('guitar','intl',"Paul Gilbert;Marty Friedman;Jason Becker;Synyster Gates;Misha Mansoor;Plini;Mateus Asato;Tom Misch;Jeff Loomis;Alexi Laiho;Michael Amott;Herman Li;Chris Broderick;Kiko Loureiro;Jim Root;Mick Thomson;Matt Heafy;Joe Duplantier;Mikael Åkerfeldt;Devin Townsend;Steven Wilson;Buckethead;Alex Skolnick;Jeff Hanneman;Chuck Schuldiner;Daron Malakian;Wes Borland;Stephen Carpenter;Mark Morton;John 5".split(';')),
'r2':('guitar','intl',"Gary Moore;Michael Schenker;Uli Jon Roth;George Lynch;Vivian Campbell;Steve Stevens;Richie Sambora;Reb Beach;Jake E. Lee;Vinnie Moore;Andy Timmons;Tony MacAlpine;Greg Howe;Richie Kotzen;Phil Collen;Mick Mars;Ace Frehley;Brian Setzer;Steve Morse;Steve Lukather Jr;Dave Navarro;Mike Einziger;Phil X;Brad Whitford;Neal Schon;Ted Nugent;Rick Nielsen;Tom Scholz;Alvin Lee;Paul Kossoff".split(';')),
'r3':('guitar','intl',"Graham Coxon;Bernard Butler;Jonny Buckland;Albert Hammond Jr.;Nick Valensi;Alex Turner;Jamie Cook;Kevin Parker;Nick McCabe;Robin Guthrie;Billie Joe Armstrong;Tom DeLonge;Rivers Cuomo;Omar Rodríguez-López;Jim James;Will Sergeant;John Squire;Bernard Sumner;Pat Smear;Chris Shiflett;Josh Klinghoffer;Robert Smith;Mick Jones;Joe Strummer;Paul Weller;Andy Gill;Wilko Johnson;Marc Bolan;Hank Marvin;Jeff Tweedy".split(';')),
'r4':('guitar','intl',"Joe Pass;Jim Hall;Kenny Burrell;Pat Martino;John Abercrombie;Kurt Rosenwinkel;Julian Lage;Lionel Loueke;Emily Remler;Barney Kessel;Jimmy Herring;Scott Henderson;Frank Gambale;Tommy Emmanuel;Andy McKee;Paco de Lucía;Doc Watson;Tony Rice;Albert Lee;Danny Gatton;Glen Campbell;Kenny Wayne Shepherd;Eric Gales;Jimmie Vaughan;Sonny Landreth;Keb' Mo';Taj Mahal;Jeff Buckley;Elliott Smith;Tom Petty".split(';')),
'r5':('bass','intl',"Jack Casady;Robert DeLeo;Mike Mills;Fieldy;Shavo Odadjian;Nikki Sixx;Gene Simmons;Roger Waters;John Myung;Ryan Martinie;Charles Berthoud;Jeff Berlin;Stu Hamm;Michael Manring;John Patitucci;Christian McBride;Dave Holland;Scott LaFaro;Ray Brown;Paul Chambers;Ida Nielsen;Mohini Dey;Gail Ann Dorsey;Paz Lenchantin;Simon Gallup;Andy Rourke;Nate Mendel;Alex Webster;Doug Wimbish;Chuck Rainey".split(';')),
'r6':('drums','intl',"Joey Jordison;Tomas Haake;Gavin Harrison;Benny Greb;Anika Nilles;JoJo Mayer;Chris Dave;Dave Weckl;Simon Phillips;Thomas Lang;Marco Minnemann;Matt Garstka;Eloy Casagrande;Gene Hoglan;Vinnie Paul;Igor Cavalera;Chris Adler;Brann Dailor;Abe Cunningham;Tré Cool;Josh Freese;Matt Helders;Larry Mullen Jr.;Phil Selway;Dominic Howard;Jay Weinberg;Ilan Rubin;Stephen Morris;Topper Headon;Glenn Kotche".split(';')),
'r7':('drums','intl',"Art Blakey;Max Roach;Philly Joe Jones;Roy Haynes;Brian Blade;Antonio Sánchez;Eric Harland;Jeff \"Tain\" Watts;Steve Jordan;Omar Hakim;Harvey Mason;John \"JR\" Robinson;Aaron Spears;Tony Royster Jr.;Larnell Lewis;Robert \"Sput\" Searight;Abe Laboriel Jr.;Kenny Aronoff;Steve Ferrone;Stanton Moore;Carter McLean;Jimmy Chamberlin Jr;Rick Allen;Tommy Lee;Nicko McBrain;Scott Travis;Dave Lombardo Jr;Roger Taylor;Nick Mason;Carl Palmer".split(';')),
'r8':('keys','intl',"Aphex Twin;Giorgio Moroder;Edgar Froese;Klaus Schulze;Florian Schneider;Wendy Carlos;Suzanne Ciani;Trent Reznor;Deadmau5;Skrillex;Richie Hawtin;Jeff Mills;Four Tet;Jon Hopkins;Nils Frahm;Moby;Liam Howlett;Tom Rowlands;Kaitlyn Aurelia Smith;Hans Zimmer;Jimmy Smith;Lyle Mays;Bob James;Roy Bittan;Ian McLagan;Rod Argent;Matthew Fisher;Steve Porcaro;Bruce Hornsby;J Dilla".split(';')),
'r9':('guitar','kr',"신대철 (시나위);김태원 (부활);하현우 (국카스텐);전규호 (국카스텐);오혁 (혁오);임현제 (혁오);이병우;함춘호;정원영;유희열;정재일;성진 (DAY6);도운 (DAY6);김한주 (실리카겔);김춘추 (실리카겔);윤성현 (쏜애플);김도형 (잔나비);허준 (YB);박태희 (YB);이상면 (크라잉넛);정성하;최우준;이현석;강수호;신석철".split(';')),
'r10':('guitar','jp',"桑田佳祐;チバユウスケ;今井寿 (BUCK-TICK);星野英彦 (BUCK-TICK);樋口豊 (BUCK-TICK);ヤガミトール (BUCK-TICK);Toshiya (DIR EN GREY);麗 (the GazettE);葵 (the GazettE);斎藤宏介 (UNISON SQUARE GARDEN);田淵智也 (UNISON SQUARE GARDEN);鈴木貴雄 (UNISON SQUARE GARDEN);山口一郎 (サカナクション);Nakajin (SEKAI NO OWARI);Y.K.C (coldrain);Sugi (coldrain);後藤孝顕 (MONO);山嵜廣和 (toe);美濃隆章 (toe);キダモティフォ (tricot);滝善充 (9mm Parabellum Bullet);山中さわお (the pillows);斉藤和義;奥田民生;野村義男;小曽根真;久石譲;菅野よう子;Vaundy;米津玄師".split(';')),
}
for k,(part,c,names) in L.items():
    arts=[]
    for x in names:
        e=x if isinstance(x,dict) else {'name':x}
        if norm(e['name']) and norm(e['name']) in have: print('skip',k,e['name']); continue
        if c!='intl': e['note']='native-script name given; romanize for name, Korean for ko'
        arts.append(e)
    json.dump({'part':part,'country':c,'artists':arts},open('/home/user/rig-archive/data/todo-%s.json'%k,'w'),ensure_ascii=False,indent=1)
    print(k,part,c,len(arts))
