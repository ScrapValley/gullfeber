// Historien i Dalen: Skrapfesten. Femten kapitler, ett for hvert hus, og en fest til slutt. Ingen DOM.
// Taler: tallet er huset, -1 er deg, -2 er direktør Gråsten, 11 er skjæra.
const SAGA=[
 {h:0,t:'Brevet',k:6,maal:[['hogst',3,'Høst i hagen'],['hakk',50,'Hakk i fjellet']],
  inn:[[0,'Der er du! Det har kommet et brev. Et stivt et.'],[0,'«Selskapet for Unødvendig Fremgang vil jevne Skrapdalen med jorden.»'],[0,'«Her skal det bli parkeringsplass. For en parkeringsplass.»'],[-1,'Kan de gjøre det?'],[0,'Bare hvis ingen bryr seg om dalen. Det står i paragraf fire.'],[0,'Hjelp meg med hagen først. Jeg tenker best når noen andre arbeider.']],
  ut:[[0,'Jeg har tenkt. Vi skal ha fest. En så stor fest at paragraf fire begynner å gråte.'],[0,'Skrapfesten! Alle må bidra med noe. Begynn med Dunkel. Han vet ting.'],[0,'Og ta med gulrøtter. Til moralen.']]},
 {h:2,t:'Hvem er Selskapet?',k:7,maal:[['sak',2,'Løs saker'],['tele',1,'Svar på telegram']],
  inn:[[2,'Jeg har ventet på deg. I mørket. Lampa er gått.'],[2,'Et selskap som ingen har sett. En direktør uten fornavn.'],[2,'Løs et par saker mens jeg blar i arkivet. Det gir stemning.']],
  ut:[[2,'Jeg fant ham. Direktør Gråsten. Han eier fire hundre parkeringsplasser.'],[-1,'Har han bil?'],[2,'Nei. Det er det som er så uhyggelig.']]},
 {h:3,t:'Papirene',k:8,maal:[['flukt',2,'Kom deg unna på kveldsjobb']],
  inn:[[3,'Gråsten har tegningene i en koffert. Kofferten står i en vogn. Vogna er ulåst.'],[-1,'Hvordan vet du det?'],[3,'Jeg har ikke sagt noe. Kjør!']],
  ut:[[3,'Se her. Parkeringsplassen er tegnet med linjal. Hele dalen er borte.'],[3,'Men se nederst i hjørnet. Han har tegnet en bitte liten benk.'],[-1,'Hvorfor trenger en parkeringsplass en benk?'],[3,'Kanskje noen skal sitte og vente. På hva da?']]},
 {h:1,t:'Bevis på fremgang',k:8,maal:[['vei',1,'Vei gullet i vaskeverket'],['stein',4,'Knus steiner']],
  inn:[[1,'FORTELLEREN: «Kan én mann redde dalen med et ødelagt vaskeverk?»'],[1,'Vi må vise at det skjer noe her. Vei gullet, så lager jeg et diagram.']],
  ut:[[1,'Diagrammet er ferdig. Det går opp, så ned, så av papiret.'],[1,'Jeg bygger scenen til festen. Det mangler én skrue. Jeg gråter litt nå.']]},
 {h:12,t:'Suppe til alle',k:9,maal:[['fisk',6,'Fang fisk i tjernet']],
  inn:[[12,'Fest uten suppe er bare et møte ute.'],[12,'Jeg trenger seks fisker. Støvler teller. De gir smak.']],
  ut:[[12,'Dette holder! Fisken har sagt ja til å være til stede, men ikke i suppa.'],[12,'Så det blir støvelsuppe. Den er vegetar. Tror jeg.']]},
 {h:4,t:'Pynt',k:8,maal:[['pynt',5,'Sett ut ting i hytta']],
  inn:[[4,'Jeg har laget vimpler av gardiner, og gardiner av vimpler. Nå har jeg ingen av delene.'],[4,'Pynt litt i hytta, så får jeg ideer!']],
  ut:[[4,'JA! Lys i alle trær! Vimpler over hele torget! Muldyret i sløyfe!'],[-1,'Hva sier Gunnar til sløyfa?'],[4,'Han har spist den. Det er et kompliment.']]},
 {h:13,t:'Prøvesmaking',k:9,maal:[['kafe',2,'Ta vakter på kafeen']],
  inn:[[13,'Hele dalen skal ha mat, og jeg har én vaffelplate og ett håndkle.'],[13,'Ta et par vakter. Se det som øving. Jeg ser på det som ferie.']],
  ut:[[13,'Vet du, det satt en grå mann ved hjørnebordet i dag.'],[13,'Han bestilte én kaffe med to skjeer. Så så han på den andre skjea.'],[-1,'Gråsten?'],[13,'Han la igjen for mye tips. Og en skisse av en benk.']]},
 {h:8,t:'Tre bånd, én beskjed',k:8,maal:[['tur',2,'Gå hundetur'],['kos',12,'Klø bak øret på tur']],
  inn:[[8,'Voff.'],[8,'Voff voff. Voff!'],[-1,'De vil dele ut invitasjonene. Eller spise dem.']],
  ut:[[8,'Voff!'],[-1,'Alle husene har fått invitasjon. Én mangler et hjørne.'],[8,'… voff.'],[-1,'To mangler et hjørne.']]},
 {h:5,t:'Hinderet',k:9,maal:[['lop',2,'Fullfør hinderløyper']],
  inn:[[5,'Selskapet har satt opp gjerder! Overalt! Jeg er rasende. Og veldig glad.'],[5,'Gjerder er jo bare hinderløyper uten selvtillit. Vis dem!']],
  ut:[[5,'Vi har hoppet over alle. Nå bruker vi dem som gjerder rundt grønnsakene.'],[5,'Den grå mannen så på. Han klappet. Så stakk han hendene i lomma.']]},
 {h:15,t:'Kartet over alt vi er glad i',k:10,maal:[['skatt',2,'Finn skatter']],
  inn:[[15,'Selskapets kart viser ingenting. Bare «tomt areal». TOMT!'],[15,'Vi lager et ekte kart. Med alt som betyr noe. Finn et par skatter, så vet jeg hvor jeg skal tegne.']],
  ut:[[15,'Se. Her er benken der Frida og Kalle krangler. Her sovnet Steinar i gresset.'],[15,'Her er stedet der du kom gående første gang.'],[15,'Målestokken er feil. Alt vi er glad i, ble litt for stort.']]},
 {h:14,t:'Ting med lapp',k:9,maal:[['side',2,'Hjelp folk med sideoppdrag'],['fugl',1,'Fang skjæra']],
  inn:[[14,'Et museum må samle det som ellers blir glemt. Også små tjenester.'],[14,'Hjelp noen. Skriv ned hva det var. Jeg har kjøpt nye lapper.']],
  ut:[[14,'«Bar en brunost til naboen.» «Lyttet i fire minutter.» Dette er samlingens beste ting.'],[14,'Jeg fant også noe gammelt. Et bilde fra den første Skrapfesten, for førti år siden.'],[14,'Det står en liten gutt på bildet. I grå genser. Ved siden av en benk.']]},
 {h:7,t:'Reklamefilmen',k:10,maal:[['video',2,'Slipp videoer']],
  inn:[[7,'FØRST! Unnskyld. Vane. Vi er de 254 abonnentene, og vi vil hjelpe.'],[7,'Lag film om festen! Gjerne opp ned. Det er merkevaren.']],
  ut:[[7,'Filmen har tre visninger! To av dem er muldyret.'],[7,'Den tredje så den elleve ganger på rad. Midt på natta. Brukernavn: grå_stein_72.']]},
 {h:6,t:'Åpningsdansen',k:10,maal:[['dans',2,'Dans hele sanger']],
  inn:[[6,'Hele dalen skal danse samtidig. Det har aldri gått bra før!'],[6,'Du leder. Hvis du bommer, bommer du med hele armen.']],
  ut:[[6,'PERFEKT! Helmer datt i fontenen, men i takt.'],[6,'Vi mangler bare at noen spør han grå om å bli med. Han står der borte og later som han er en stolpe.']]},
 {h:9,t:'En innringer uten navn',k:11,maal:[['radio',2,'Svar innringere']],
  inn:[[9,'Nå e me på lufta! Inviter heile dalen, og svar dei som ringer.'],[9,'Ein av dei ringer kvar kveld. Seier aldri noko. Berre pustar litt.']],
  ut:[[-2,'… Hallo? Er dette radioen?'],[9,'Ja, vennen. Du er på lufta.'],[-2,'Jeg var på en fest der en gang. Jeg satt på en benk og ventet på at noen skulle spørre om jeg ville være med.'],[-2,'Så ble det mørkt. Og alle gikk hjem.'],[9,'Og så bygde du parkeringsplassar.'],[-2,'Der er det alltid plass til alle. Men det kommer aldri noen.'],[-1,'Det er fest i kveld. Vi har holdt av en plass på benken.']]},
 {h:10,t:'Lys til festen',k:12,maal:[['pumpe',1,'Spark liv i pumpa'],['feber',1,'Få gullfeber i fjellet']],
  inn:[[10,'Iiih …'],[-1,'Alle lysene går på pumpa. Og pumpa har stoppet. Selvfølgelig har den det.'],[10,'Iiih!'],[-1,'Gunnar sier at vi har gjort dette før. Mange ganger. Kom igjen.']],
  ut:[[10,'IIIIH!'],[-1,'Den går. Lysene tennes, ett etter ett, helt opp til gruva.'],[-1,'Nå er alt klart. Nå må vi bare tørre å begynne.']]},
 {h:10,t:'Skrapfesten',k:60,fest:1,maal:[],
  inn:[[0,'Kjære alle. Jeg har skrevet en tale på elleve sider.'],[0,'Gunnar har spist den. Så jeg sier det kort: Så fint at dere er her.'],[-2,'Unnskyld. Er det … er det ledig her?'],[-1,'Det har vært ledig i førti år. Sett deg.'],[-2,'Jeg må visst avlyse en parkeringsplass.'],[8,'VOFF!'],[0,'Da er festen åpen!']],ut:[]}];
const GRASTEN={shirt:'#8791a8',hat:'bowler',hc:'#5a6078',stache:'#c9ccd6',braces:false};
const GRASTALE=[['Jeg har bygd en ny benk.','Med plass til to.'],['Jeg har solgt parkeringsplassene.','Jeg fikk en vaffel for dem.'],['Kalle ga meg to skjeer i dag.','Begge var i bruk.'],['Dansen går ikke så bra.','Det er fint.'],['Paragraf fire er borte.','En hund spiste den.']];
const sagaNaa=d=>SAGA[d.saga.n]||null;
const sagaTall=d=>{const q=sagaNaa(d);return q?q.maal.map(([k,n,t])=>[t,Math.min(n,Math.max(0,(d.tell[k]||0)-(d.saga.fra[k]||0))),n]):[]};
const sagaKlar=d=>!!sagaNaa(d)&&d.saga.s===1&&sagaTall(d).every(q=>q[1]>=q[2]);
const sagaVil=d=>!!sagaNaa(d)&&(d.saga.s===0||sagaKlar(d));
function sagaStart(d){const q=sagaNaa(d);if(!q||d.saga.s)return false;d.saga.s=1;d.saga.fra={};for(const [k] of q.maal)d.saga.fra[k]=d.tell[k]||0;d.v++;return true}
function sagaFerdig(d){if(!sagaKlar(d))return null;const q=sagaNaa(d);d.saga={n:d.saga.n+1,s:0,fra:{}};d.knapp+=q.k;d.venn[q.h]+=5;hend(d,'saga');d.v++;return q}
const sagaTekst=d=>{const q=sagaNaa(d);if(!q)return d.dyp.best<DBUNN?`Grav til bunns i Dypet (${d.dyp.best*10} av ${DBUNN*10} m)`:'Skrapfesten er i gang hver natt';const h=folkNavn(d,q.h);if(q.fest)return'Alt er klart: Start Skrapfesten!';if(!d.saga.s)return`Snakk med ${h}`;if(sagaKlar(d))return`Tilbake til ${h}`;const m=sagaTall(d).find(m=>m[1]<m[2]);return`${m[0]} (${m[1]} av ${m[2]})`};
function reviveSaga(d,o){const n=heltall(o?.n,SAGA.length+1);d.saga={n,s:n<SAGA.length&&o?.s?1:0,fra:{}};if(d.saga.s)for(const [k] of SAGA[n].maal)d.saga.fra[k]=Math.min(tall(o.fra?.[k]),d.tell[k]||0)}
