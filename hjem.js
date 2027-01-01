// Tunet ditt og dagene i Dalen: sanke, lage mat, snekre, gi bort, pynte, brev, årstider og høytider. Ingen DOM.
// Kjeden er hele poenget: det du finner, blir til mat og møbler, og det du gir bort, gir venner og nye ting til tunet.
const VARER={mel:'Mel',melk:'Melk',brunost:'Brunost',egg:'Egg',eple:'Epler',blabar:'Blåbær',sopp:'Kantareller',urt:'Urter',gulrot:'Gulrøtter',rabarbra:'Rabarbra',fisk:'Fisk',
 kvist:'Kvister',stein:'Stein',blom:'Villblomster',kongle:'Kongler',skjell:'Skjell',ull:'Ull',krystall:'Krystaller'};
const ENTALL={eple:'eple',kvist:'kvist',blom:'villblomst',kongle:'kongle',krystall:'krystall',sopp:'kantarell',gulrot:'gulrot',urt:'urt'},mengde=(k,n)=>`${n} ${n===1&&ENTALL[k]||VARER[k].toLowerCase()}`;
const MATVARER=['mel','melk','brunost','egg','eple','blabar','sopp','urt','gulrot','rabarbra','fisk'],SPISKAMMER=['mel','melk','brunost'];
// [nøkkel, navn, ingredienser, tegnemåte, farge, farge to, hva kokken sier]
const RETTER=[
 ['lefse','Lefse',['mel'],'flat','#f3dfb8','#c98a5a','Flat med vilje.'],
 ['omelett','Omelett',['egg'],'flat','#ffd95e','#fff3a8','Den skulle bli noe annet. Det skulle vi alle.'],
 ['fiskefat','Fisk på fat',['fisk'],'fisk','#8fa9bd','#5fae5b','Den ser på deg. Se tilbake.'],
 ['eplemos','Eplemos',['eple'],'skaal','#e9c46a','#fff3b0','Epler som har gitt opp.'],
 ['rabarbrasuppe','Rabarbrasuppe',['rabarbra'],'skaal','#e58aa0','#ffd0dc','Smaker sommer og litt straff.'],
 ['urtete','Urtete',['urt'],'kopp','#8fcf7a','#d6f2c4','Beroliger alle unntatt Rakel.'],
 ['svele','Sveler',['mel','melk'],'stabel','#e9b45c','#c98a3a','Best på ferge. Vi har ingen ferge.'],
 ['blamelk','Blå melk',['blabar','melk'],'kopp','#8f8fe0','#d7d0ff','Blåbær. Vi lover at det er blåbær.'],
 ['blabarpai','Blåbærpai',['blabar','mel'],'pai','#5b4a9a','#e9b45c','Tenner i samme farge følger med.'],
 ['rabarbrapai','Rabarbrapai',['mel','rabarbra'],'pai','#d9446a','#e9b45c','Hagen din, men med lokk.'],
 ['soppsuppe','Kantarellsuppe',['melk','sopp'],'skaal','#f0c56a','#e09a12','Skogen har aldri vært så varm.'],
 ['sopptoast','Kantarelltoast',['brunost','sopp'],'flat','#c98a5a','#ffcb2e','Med brunost. Italia har ringt.'],
 ['fiskekaker','Fiskekaker',['egg','fisk'],'stabel','#d9a86c','#a8733a','En kake du får før middag.'],
 ['ostekrem','Brunostkrem',['brunost','melk'],'kopp','#b87842','#e9c49a','Dette er enten dessert eller lim.'],
 ['vaffel','Vafler',['egg','mel','melk'],'vaffel','#e9b45c','#e0483f','Fem hjerter i én vaffel. Effektivt.'],
 ['ostevaffel','Brunostvafler',['brunost','mel','melk'],'vaffel','#e9b45c','#b87842','Slik ser en grunnlov ut.'],
 ['eplekake','Eplekake',['egg','eple','mel'],'kake','#d99a5e','#e0483f','Lukter som noen bryr seg.'],
 ['gulrotkake','Gulrotkake',['egg','gulrot','mel'],'kake','#d9823a','#fff3dc','Kake med alibi.'],
 ['festkake','Festkake',['blabar','egg','mel'],'kake','#ffd0dc','#8f8fe0','Du trenger ingen grunn.'],
 ['fiskesuppe','Fiskesuppe',['fisk','gulrot','melk'],'skaal','#fff0d2','#e09a12','Havet, men med skje.'],
 ['fiskegrateng','Fiskegrateng',['fisk','mel','melk'],'pai','#f3dca6','#c98a5a','Det var mest makaroni. Uten makaroni.'],
 ['fiskevaffel','Fiskevaffel',['egg','fisk','mel'],'vaffel','#c9b08a','#8fa9bd','Ingen ba om dette. Bortsett fra én.'],
 ['gronnsuppe','Skogssuppe',['gulrot','sopp','urt'],'skaal','#8fbf5a','#e09a12','Alt i den har vokst. Det er mer enn du kan si.'],
 ['salat','Turgåersalat',['eple','gulrot','urt'],'skaal','#8fcf7a','#e0483f','Muldyret kaller det forrett.'],
 ['fruktsalat','Fruktsalat',['blabar','eple','rabarbra'],'skaal','#e58aa0','#8f8fe0','Eksplosjon i hagen. Ingen skadd.'],
 ['pizza','Dalpizza',['brunost','mel','sopp'],'pizza','#ffcb2e','#b87842','Brunost på pizza. Vi angrer ingenting.'],
 ['grums','Mystisk gryte',null,'skaal','#7d8a6a','#5b4a66','Den bobler uten varme.']];
const retten=k=>RETTER.find(r=>r[0]===k),antRett=d=>RETTER.filter(r=>r[2]&&d.kokt[r[0]]).length;
const sekk=(d,k)=>d.sekk[k]||0;
function faa(d,k,n=1){d.sekk[k]=Math.min(99,sekk(d,k)+n);d.v++}
function bruk(d,l){const m={};for(const k of l)m[k]=(m[k]||0)+1;for(const k in m)if(sekk(d,k)<m[k])return false;for(const k in m)d.sekk[k]-=m[k];return true}
function kok(d,l){if(!l.length||l.length>3||l.some(k=>!MATVARER.includes(k))||!bruk(d,l))return null;const s=[...l].sort().join(),r=RETTER.find(r=>r[2]&&r[2].join()===s)||retten('grums'),ny=!d.kokt[r[0]];d.kokt[r[0]]=(d.kokt[r[0]]||0)+1;d.mat[r[0]]=Math.min(99,(d.mat[r[0]]||0)+1);if(ny)d.knapp+=3;hend(d,'kok');d.v++;return{r,ny}}
function kjopVare(d,k){if(!SPISKAMMER.includes(k)||d.knapp<1)return false;d.knapp--;faa(d,k,3);return true}

// --- Sanking: ting ligger langs veiene, og trær og steiner kan ristes ---
const SANK=30,SANKTID=200e3;
const sankPlass=(d,i)=>{const n=(i*131+((d.sank[i]||0)/1000|0)*37+11)%PKT.length,p=PKT[n],s=i%2?1:-1,x=Math.max(26,Math.min(KW-26,p[0]+s*14)),y=p[1]+(i%3-1)*8;return{x,y,k:sankType(x,y,i)}};
const sankType=(x,y,i)=>y>1300&&x<940?'skjell':y<500?['stein','stein','urt','krystall'][i%4]:x>950?['sopp','blabar','kongle','kvist','sopp'][i%5]:['blom','urt','blabar','kvist'][i%4];
function sank(d,x,y,now,r=Math.random){for(let i=0;i<SANK;i++){if((d.sank[i]||0)>now)continue;const p=sankPlass(d,i);if(Math.hypot(p.x-x,p.y-y)>25)continue;const n=1+(r()<.25);faa(d,p.k,n);hend(d,'sank',n);d.sank[i]=now+SANKTID*(1+r());return{...p,n}}return null}
// slag: 0 løvtre, 1 gran, 2 stein
function ristTre(d,slag,frukt,r=Math.random){const q=r(),k=slag===2?q<.12?'krystall':'stein':slag===1?q<.6?'kongle':'kvist':frukt&&q<.7?'eple':'kvist',n=1+(r()<.5);if(slag!==2&&r()<.06)return{bier:1};faa(d,k,n);hend(d,'sank',n);const knapp=r()<.1;if(knapp)d.knapp++;return{k,n,knapp}}

// --- Møbler til tunet: [nøkkel, navn, materialer, knapper, kos, tunnivå som trengs, replikk] ---
const TUNTING=[
 ['gjerde','Gjerde',{kvist:2},0,1,0,'Holder ingenting ute. Men høflig.'],['sti','Steinhelle',{stein:2},0,1,0,'Den er til å tråkke på.'],['bed','Blomsterbed',{blom:3},0,2,0,'Det vokser! Ikke rør!'],
 ['krakk','Krakk',{kvist:3},0,2,0,'Knirker på godt norsk.'],['lykt','Lykt',{stein:2,kvist:1},1,3,0,'Lyser best når det er mørkt.'],['gnom','Hagenisse',{stein:3,ull:1},2,4,0,'Han stirrer. Han stirret i går også.'],
 ['balplass','Bål',{kvist:4,stein:3},1,5,1,'Knitre, knatre. Hvem har pølser?'],['fuglehus','Fuglehus',{kvist:4,urt:1},1,4,1,'Leietakeren betaler i sang.'],['flagg','Flaggstang',{kvist:5},2,4,1,'Flagget viser vinden. Vinden viser flagget.'],
 ['hundehus','Hundehus',{kvist:6,ull:2},3,6,1,'Tre hunder. Ett hus. Ingen plan.'],['skjellsti','Skjellmosaikk',{skjell:4},0,3,1,'Havet, men flatt.'],['kattetre','Klatretre for katter',{kvist:4,ull:3},3,6,1,'Bygd for katt. Godkjent av ingen katt.'],
 ['bord','Langbord',{kvist:8},3,6,2,'Plass til alle, også de rare.'],['huske','Huske',{kvist:7,ull:1},4,8,2,'Huiii! Eller iiih. Det var Gunnar.'],['hengekoye','Hengekøye',{ull:5,kvist:3},4,8,2,'Lett å komme opp i. Umulig å komme ut av.'],
 ['bikube','Bikuber',{kvist:6,blom:5},4,7,2,'Bzz betyr velkommen. Tror vi.'],['bronn','Ønskebrønn',{stein:10},5,9,2,'Kast en knapp og ønsk deg to.'],['andedam','Liten dam',{stein:8,skjell:3},6,10,3,'Fisken er på besøk.'],
 ['trampoline','Trampoline',{ull:6,kvist:6},8,12,3,'Boing! Naboen vet når du hopper.'],['gyngehest','Gyngemuldyr',{kvist:9,ull:4},7,11,3,'Raskere enn det ekte.'],['stamp','Badestamp',{kvist:10,stein:8},10,14,3,'Badeanda var her først.'],
 ['krystalltre','Krystalltre',{krystall:8,kvist:5},10,16,4,'Det klirrer når ingen ser på.'],['tarn','Trehytte',{kvist:20,ull:4},14,20,4,'Hemmelig klubb. Passordet er «lefse».'],['fontene','Fontene',{stein:20,krystall:5},16,22,4,'Den spruter av glede.'],
 // årstidens egne
 ['snomann','Snømann',{stein:3,gulrot:1,kvist:2},0,6,0,'Jeg er snill, men jeg har en deadline.','vinter'],['gresskar','Lykt av gresskar',{gulrot:4,blom:2},1,6,0,'Bø. Unnskyld. Hei.','host'],['solseng','Solseng',{kvist:4,ull:2},2,6,0,'Snu deg om ti minutter.','sommer'],['maitre','Blomsterbue',{kvist:4,blom:6},2,7,0,'Gå gjennom, så blir du litt finere.','vaar']];
// Kremmeren har tre av disse hver dag. De kan ikke snekres.
const KREMMER=[['disko','Diskokule',12,12,'Tunet har fått rytme.'],['flamingo','Plastflamingo',8,8,'Den er rosa, og det er alt.'],['ostestatue','Statue av brunost',14,14,'Må ikke stå i sola. Den står i sola.'],['tallerken','Flygende tallerken',22,20,'De ba oss ta dem med til lederen. Vi viste dem Gunnar.'],['dino','Dinosaur',18,16,'Den er vegetarianer. Den så på gjerdet.'],['orgel','Pipeorgel',20,18,'Spiller bare når du ikke ber om det.'],['kanon','Konfettikanon',15,14,'BANG! Fest!'],['palme','Palme',10,9,'Den har også frosset.'],['gulltoalett','Trone i gull',25,20,'Ikke spør. Den spyler.']];
const tunTing=k=>{const a=TUNTING.find(q=>q[0]===k);if(a)return{k,n:a[1],mat:a[2],knapp:a[3],kos:a[4],niv:a[5],sier:a[6],tid:a[7]};const b=KREMMER.find(q=>q[0]===k);return b?{k,n:b[1],knapp:b[2],kos:b[3],niv:0,sier:b[4],kremmer:1}:null};
const TUNX=8,TUNRAD=[4,5,6,6,7,7],KOSTRINN=[[0,'Et jorde'],[15,'Nesten et hjem'],[40,'Koselig tun'],[80,'Folk stopper og ser'],[140,'Drømmetun'],[220,'Naboene er sjalue']],KOSGAVE=[0,8,14,22,35,60];
// To av hver teller fullt. Etter det teller de lite, så variasjon lønner seg.
function kos(d){const n={};let s=0;for(const q of d.tun){const k=n[q.k]=(n[q.k]||0)+1;s+=k<3?tunTing(q.k).kos:Math.min(1,tunTing(q.k).kos*.2)}return Math.floor(s)}
const kosNiv=d=>{const k=kos(d);let n=0;while(n<KOSTRINN.length-1&&k>=KOSTRINN[n+1][0])n++;return n};
// Nivået du har nådd, mister du aldri, selv om du rydder.
function kosSjekk(d){const n=kosNiv(d);if(n<=d.tunN)return null;let g=0;while(d.tunN<n)g+=KOSGAVE[++d.tunN];d.knapp+=g;d.v++;return{n,g}}
const kanSnekre=(d,k,as)=>{const q=tunTing(k);return!!q&&!q.kremmer&&q.niv<=d.tunN&&(!q.tid||q.tid===as)};
function snekre(d,k,as){const q=tunTing(k);if(!kanSnekre(d,k,as)||d.knapp<q.knapp||Object.entries(q.mat).some(([m,n])=>sekk(d,m)<n))return false;for(const m in q.mat)d.sekk[m]-=q.mat[m];d.knapp-=q.knapp;d.lager[k]=(d.lager[k]||0)+1;hend(d,'snekre');d.v++;return true}
const tunPaa=(d,x,y)=>d.tun.find(q=>q.x===x&&q.y===y);
function settUt(d,k,x,y){if(!(d.lager[k]>0)||x<0||x>=TUNX||y<0||y>=TUNRAD[d.tunN]||tunPaa(d,x,y))return false;if(!--d.lager[k])delete d.lager[k];d.tun.push({k,x,y});d.v++;return true}
function taInn(d,q){const i=d.tun.indexOf(q);if(i<0)return false;d.tun.splice(i,1);d.lager[q.k]=(d.lager[q.k]||0)+1;d.v++;return true}

// --- Gaver: alle har én rett de elsker, og ett hint ---
const YNDLING={n0:['rabarbrapai','Rabarbra under lokk, sa bestemor alltid.','Rabarbrapai! Nå må jeg sette meg. Og så må jeg ha en til.'],n1:['ostevaffel','Noe med ruter. Og noe brunt.','Brunostvaffel! Den er bedre enn vaskeverket. Ikke si det til vaskeverket.'],n2:['urtete','Jeg drikker det bare i mørket. Det dufter eng.','Urtete. Du har etterforsket meg. Godt arbeid.'],n3:['eplekake','Den lukter best når den står i andres vindu.','Eplekake! Og jeg trengte ikke å ta den engang!'],n4:['festkake','Den må ha farge. Og være til fest.','FESTKAKE! Jeg skal ikke spise den. Jeg skal innrede rundt den.'],n5:['blamelk','Noe jeg kan drikke i fart. Blå tenner er kult.','Blå melk! Nå hopper jeg dobbelt så høyt. Au.'],n6:['fruktsalat','Tre farger som danser i en skål.','Fruktsalat! Den har rytme! Kjenner du det?'],n7:['pizza','Alle som ser på video, spiser det samme.','PIZZA! Først! Jeg var først på pizzaen!'],n9:['svele','Sånt du får på ferge. Ein bunke.','Svele! No høyrer eg fergemåker. Tusen takk.'],n10:['gulrotkake','(Han ser på gulroten. Så på kaka.)','IIIIIH! (Det er det høyeste han noen gang har sagt.)'],n12:['fiskevaffel','Folk ler av det. Fisk og ruter hører sammen.','FISKEVAFFEL! Endelig en som skjønner det!'],n13:['grums','Jeg liker det kokken ikke forstår selv.','Hva ER dette? Jeg setter det på menyen!'],n14:['lefse','Flatt og gammeldags. Kan arkiveres.','En lefse! Den er perfekt. Jeg skriver en lapp.'],n15:['soppsuppe','Skog, men i en skål.','Kantarellsuppe! Den smaker nordøst.']};
const TAKK=['Til meg? Så snilt. Jeg har ingenting til deg. Jo, jeg har en klem.','Dette var godt! Du kan jo lage mat med vilje.','Nam. Jeg skulle dele, men så skjedde det noe.','Takk! Jeg gjemmer det i hatten til senere.'],IGJENGAVE=['blom','kvist','stein','urt','eple','ull','skjell','kongle'];
const dagNr=ms=>{const t=new Date(ms);return Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5)};
const kanGi=(d,id,now)=>!!YNDLING[id]&&d.gitt[id]!==dagNr(now);
function gi(d,id,k,now,r=Math.random){if(!kanGi(d,id,now)||!(d.mat[k]>0))return null;if(!--d.mat[k])delete d.mat[k];d.gitt[id]=dagNr(now);const y=YNDLING[id],elsk=y[0]===k,bd=bursdag(now)===id,o=dagens(now),onske=o.id===id&&o.k===k&&d.dagT!==dagNr(now);let p=elsk?9:3;if(bd)p*=2;d.venn[+id.slice(1)]+=p;let knapp=0;if(elsk&&!d.fav[id]){d.fav[id]=1;knapp+=5}if(onske){d.dagT=dagNr(now);knapp+=8}d.knapp+=knapp;const igjen=velg(IGJENGAVE,r),n=elsk||bd?3:1;faa(d,igjen,n);hend(d,'gi');d.v++;return{elsk,bd,onske,knapp,igjen,n,t:elsk?y[2]:k==='grums'?'Takk. Den … beveger seg. Jeg setter den her borte.':velg(TAKK,r)}}

// --- Hver dag: et ønske, tre ting hos kremmeren og et brev ---
const HASH=n=>{let h=(n^0x9e37)>>>0;for(let i=0;i<3;i++)h=(Math.imul(h^(h>>>13),1597334677)+n)>>>0;return h};
const dagens=now=>{const n=dagNr(now),ids=Object.keys(YNDLING).filter(i=>i!=='n10');const l=RETTER.filter(r=>r[2]);return{id:ids[HASH(n)%ids.length],k:l[HASH(n+7000)%l.length][0]}};
const kremmerVarer=now=>{const n=dagNr(now);return[0,1,2].map(i=>KREMMER[(n*4+i*3+(n%7))%KREMMER.length][0])};
function kjopKremmer(d,k,now){const q=tunTing(k);if(!q?.kremmer||!kremmerVarer(now).includes(k)||d.knapp<q.knapp)return false;d.knapp-=q.knapp;d.lager[k]=(d.lager[k]||0)+1;d.v++;return true}
// [avsender, tekst, gave, antall]
const BREV=[['Tante Borghild','Velkommen til tunet! Det er lite nå, men det er ditt. Rist trærne, så faller det ned noe. Eller noen.','kvist',6],['Kafé-Kalle','Jeg sender litt mel. Mel, melk og egg blir til vafler. Mel, melk og fisk blir til en samtale.','mel',4],['Pynte-Pia','To like ting er fint. Tre like ting er et lager. Varier, vennen!','blom',5],['Skrue-Steinar','Hakk på steinene oppe ved fjellet. Si at det er for museet.','stein',6],['Fiske-Frida','Sender deg en fisk. Den ble litt glad av turen.','fisk',2],['Arkivar Dunkel','Noen har spist lunsjen min. Vedlagt: bevis. Bevisene er spiselige.','brunost',3],['Radio-Randi','Eg spelte ein song for deg i går. Ingen veit kven du er, men alle nynna.','urt',4],['Kartograf Krøll','Skogen i øst er full av sopp. Kartet sier at den er full av hav. Stol på nesa.','sopp',4],['Hoppe-Helmer','Jeg landet i ulla til sauene. Mykt! Ta litt.','ull',3],['Takt-Tine','Sett opp noe på tunet det går an å danse rundt. Alt går an å danse rundt.','blom',5],['Rampete Rakel','Disse eplene er helt lovlige. Ikke spør treet.','eple',4],['Konservator Klister','Krystallene er for nye til museet. De er bare ti millioner år.','krystall',2],['Abonnent 254','FØRST til å sende deg brev! Vent. Var jeg først?','kongle',4],['Gunnar','(Brevet er tygget på. Det lukter gulrot.)','gulrot',3],['Hønene','Klukk. Klukk klukk. PS: Klapp oss, så legger vi egg.','egg',3],['Skjæra','Jeg fant dette på tunet ditt. Nå kan du få det tilbake. Vær så god.','skjell',4],['Tante Borghild','Jeg så lys på tunet ditt i går kveld. Det var fint å se at noen er hjemme.','rabarbra',3],['Kafé-Kalle','Folk spør etter deg på kafeen. De spør også etter toalettet. Mest deg.','melk',4],['Sauene','Bæ. (Vedlagt: en genser som ikke er ferdig.)','ull',4],['Pynte-Pia','Jeg gikk forbi tunet ditt. Tre ganger. Med vilje.','kvist',8]];
const HOYTID=[['nyttar',[[12,31],[1,1]],'Nyttår','Godt nytt år! I kveld blir det raketter over hele dalen. Gunnar har på seg ørevarmere.',['blabar',3]],['jul',[[12,1],[12,30]],'Jul i dalen','Det er jul i dalen! Noen har pyntet trærne. Noen har spist pynten.',['mel',4]],['mai',[[5,17],[5,17]],'17. mai','Hipp hurra! Toget går rundt torget til noen blir svimle. Is til alle!',['melk',4]],['hans',[[6,23],[6,24]],'Sankthans','I kveld er den lyseste. Sju blomster under puta, så drømmer du om lefse.',['blom',7]],['skummelt',[[10,25],[10,31]],'Den skumle uka','Det spøker i vaskeverket. Det er bare Steinar. Men likevel.',['gulrot',4]],['april',[[4,1],[4,1]],'1. april','Du har vunnet en million! Aprilsnarr. Du fikk en stein.',['stein',1]]];
const mdDag=now=>{const t=new Date(now);return[t.getMonth()+1,t.getDate()]};
const hoytid=now=>{const [m,g]=mdDag(now),v=m*100+g;return HOYTID.find(([,[a,b]])=>{const x=a[0]*100+a[1],y=b[0]*100+b[1];return x<=y?v>=x&&v<=y:v>=x||v<=y})||null};
// Årstiden følger kalenderen, skifter hver dag, eller er den du velger selv.
const ARVALG=['kalender','daglig','vaar','sommer','host','vinter'];let arValg='kalender';
const arstid=now=>arValg==='daglig'?['vinter','vaar','sommer','host'][dagNr(now)%4]:arValg!=='kalender'?arValg:['vinter','vinter','vaar','vaar','vaar','sommer','sommer','sommer','host','host','host','vinter'][new Date(now).getMonth()];
const BDAG={n0:[3,14],n1:[9,2],n2:[11,13],n3:[4,27],n4:[5,8],n5:[7,19],n6:[2,6],n7:[8,21],n9:[1,22],n10:[6,12],n12:[10,4],n13:[1,8],n14:[12,3],n15:[7,1]};
const bursdag=now=>{const [m,g]=mdDag(now);return Object.keys(BDAG).find(i=>BDAG[i][0]===m&&BDAG[i][1]===g)||null};
const harBrev=(d,now)=>d.brev!==dagNr(now);
function aapneBrev(d,now){if(!harBrev(d,now))return null;const h=hoytid(now),b=bursdag(now);d.brev=dagNr(now);let q;if(h&&d.brevH!==h[0]){d.brevH=h[0];q=['Hele dalen',h[3],...h[4]]}else q=BREV[d.brevN++%BREV.length];faa(d,q[2],q[3]);return{fra:q[0],t:q[1]+(b?` PS: ${navnTil(b)} har bursdag i dag!`:''),k:q[2],n:q[3]}}
// Vinden kommer i kast. 0 er stille, 1 er løse hatter.
function vindNaa(ms){const p=ms/1000/150,n=Math.floor(p),q=p-n;return(n*6007+2)%3===0?Math.max(0,Math.min(1,q/.12,(1-q)/.12))*(.72+.28*Math.sin(ms/900)):0}
const TUNBESOK=['Så fint du har fått det!','Jeg skulle bare låne en kopp sukker. Og bo her.','Er det ledig ved siden av nissen?','Her kunne jeg satt meg ned. Nå gjør jeg det.','Tunet ditt ligner deg. Litt skjevt og veldig koselig.','Hvem har laget dette? Du? Med hendene?','Jeg teller kos. Jeg kom til mange.'];
const freshTun=()=>({sekk:{mel:3,melk:2,egg:1,kvist:5,blom:3},mat:{},kokt:{},lager:{gjerde:3,lykt:1},tun:[],tunN:0,sank:Array(SANK).fill(0),fav:{},gitt:{},brev:0,brevN:0,brevH:'',dagT:0,sett:0,aar:'kalender',takk:[],besT:0});
function reviveTun(d,o,now=Date.now()){if(o.sekk&&typeof o.sekk==='object'){d.sekk={};for(const k in VARER)if(o.sekk[k]>=1)d.sekk[k]=Math.floor(tall(o.sekk[k],99))}
 if(o.lager&&typeof o.lager==='object'){d.lager={};for(const [k] of [...TUNTING,...KREMMER])if(o.lager[k]>=1)d.lager[k]=Math.floor(tall(o.lager[k],99))}
 for(const [k] of RETTER){if(o.mat?.[k]>=1)d.mat[k]=Math.floor(tall(o.mat[k],99));if(o.kokt?.[k]>=1)d.kokt[k]=Math.floor(tall(o.kokt[k]))}
 d.tunN=heltall(o.tunN,KOSTRINN.length);if(Array.isArray(o.tun))for(const q of o.tun)if(q&&tunTing(q.k)&&Number.isInteger(q.x)&&Number.isInteger(q.y)&&q.x>=0&&q.x<TUNX&&q.y>=0&&q.y<TUNRAD[d.tunN]&&!tunPaa(d,q.x,q.y))d.tun.push({k:q.k,x:q.x,y:q.y});
 if(Array.isArray(o.sank))d.sank=d.sank.map((_,i)=>Math.min(tall(o.sank[i],1e15),now+3*SANKTID));for(const id in YNDLING){if(o.fav?.[id])d.fav[id]=1;if(o.gitt?.[id])d.gitt[id]=Math.floor(tall(o.gitt[id]))}
 if(Array.isArray(o.takk))d.takk=o.takk.filter(q=>Array.isArray(q)&&/^[a-z0-9]{4,16}$/.test(q[0])).slice(-60).map(q=>[q[0],Math.floor(tall(q[1]))]);for(const k of ['brev','brevN','dagT','sett','besT'])d[k]=Math.floor(tall(o[k]));d.aar=ARVALG.includes(o.aar)?o.aar:'kalender';if(HOYTID.some(h=>h[0]===o.brevH))d.brevH=o.brevH}

// --- Besøk: tunet ditt som en lenke. Bare ting og klær er med, aldri navn. ---
const FIGFELT=['f','h','s','k','g','m','b','r','l','v','w'];
const tunKode=d=>`${d.tunN}-${helt(d)<0?'':FIGFELT.map(k=>d.fam[helt(d)][k]+1).join('.')}-${d.tun.map(q=>q.k+q.x+q.y).join('_')}`;
function lesTun(kode){const m=/^(\d)-([\d.]{0,60})-([a-z0-9_]{3,1500})$/.exec(String(kode));if(!m)return null;const f=m[2].split('.').map(Number),fig=Object.fromEntries(FIGFELT.map((k,i)=>[k,(f[i]||1)-1]));
 const d=reviveDal({tunN:+m[1],fam:m[2]?[{n:'',...fig}]:[],hvem:m[2]?0:-1,tun:m[3].split('_').map(q=>/^([a-z]+)(\d)(\d)$/.exec(q)).filter(Boolean).map(q=>({k:q[1],x:+q[2],y:+q[3]}))});for(const q of d.fam)q.n='';return d.tun.length?d:null}
const HILSNER=['Så fint tun! Jeg flytter inn på tirsdag.','Jeg rørte ingenting. Nesten ingenting.','Nissen din blunket til meg. Vi må snakke om nissen.','Ti av ti. Jeg trakk ett poeng, men la det tilbake.'];
const takkKode=(vare,nr,id)=>`${vare}-${nr}-${id}`;
// Hver takk kan åpnes én gang, og postkassa tar fem om dagen.
function taTakk(d,kode,now){const m=/^([a-z]+)-(\d)-([a-z0-9]{4,16})$/.exec(String(kode));if(!m||!IGJENGAVE.includes(m[1])||!HILSNER[m[2]])return{feil:'Lenken er ikke hel. Be om å få den en gang til.'};if(d.takk.some(q=>q[0]===m[3]))return{feil:'Denne takken har du alt åpnet.'};const g=dagNr(now);if(d.takk.filter(q=>q[1]===g).length>=5)return{feil:'Postkassa er full i dag. Prøv i morgen.'};d.takk=[...d.takk,[m[3],g]].slice(-60);faa(d,m[1],3);d.knapp+=3;d.v++;return{k:m[1],n:3,t:HILSNER[m[2]]}}
// Det første besøket hver dag gir tre knapper.
function paaBesok(d,now){const g=dagNr(now);if(d.besT===g)return 0;d.besT=g;d.knapp+=3;d.v++;return 3}
