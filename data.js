// Alt innhold i Gullfeber & Gjeld: lag i fjellet, formenn, oppgraderinger, telegrammer, bragder.
const LAYERS = [
  { name:'Vaskepanna', one:'panne', cost:5, g:1.08, rev:2, t:1, rock:'#f39a4d', desc:'Du rister grus. Grusen rister tilbake.' },
  { name:'Lekk vaskerenne', one:'renne', cost:80, g:1.14, rev:60, t:3, rock:'#ea7350', desc:'Elva gjør jobben. Du sender regningen.' },
  { name:'Spadeutleie', one:'spade', cost:1200, g:1.13, rev:800, t:6, rock:'#db565c', desc:'Den eneste som blir rik i et gullrush.' },
  { name:'Saloon Siste Slant', one:'krakk', cost:16000, g:1.125, rev:11000, t:12, rock:'#c14468', desc:'Alt gullet i dalen, bare med en omvei om baren.' },
  { name:'Muldyrtaxi', one:'muldyr', cost:220000, g:1.12, rev:160000, t:24, rock:'#a33a70', desc:'Fast pris. Uviss destinasjon.' },
  { name:'Dynamitt på avbetaling', one:'kasse', cost:3e6, g:1.115, rev:2.4e6, t:45, rock:'#843474', desc:'Smell nå, betal senere.' },
  { name:'Ekte falske skattekart', one:'kart', cost:4.5e7, g:1.11, rev:3.8e7, t:90, rock:'#682f72', desc:'X markerer stedet du kjøpte kartet.' },
  { name:'Toget til ingensteds', one:'vogn', cost:7e8, g:1.105, rev:6.5e8, t:180, rock:'#4f2b69', desc:'Alltid i rute, siden ingen vet hvor det skal.' },
  { name:'Gullfeberklinikken', one:'seng', cost:1.2e10, g:1.1, rev:1.2e10, t:420, rock:'#3b275d', desc:'Kuren er mer gull. Resepten kan fornyes.' },
  { name:'Fjellet på børs', one:'aksje', cost:2.5e11, g:1.095, rev:3e11, t:1200, rock:'#2b2350', desc:'Det finnes ikke noe gull her. Kursen er rekordhøy.' },
];
const FOREMEN = [
  { name:'Skjelvende Sverre', say:'Rister uansett. Nå får han betalt for det.' },
  { name:'Våte Valborg', say:'Har ikke vært tørr siden 1887. Trives.' },
  { name:'Spade-Ada', say:'Har aldri gravd selv, men kjenner noen som har.' },
  { name:'Tørre Tollef', say:'Avholdsmann. Teller flaskene to ganger.' },
  { name:'Gunnar', say:'Muldyr. Den eneste i dalen med fagbrev.' },
  { name:'Trefinger-Torkel', say:'Ansatt for sin erfaring. Hadde ti da han begynte.' },
  { name:'Kartograf Krøll', say:'«Nord er der det er plass på arket.»' },
  { name:'Konduktør Endestad', say:'Klipper billetter, skjegg og innsigelser.' },
  { name:'Doktor Plomb', say:'Doktorgrad i å skrive ut faktura.' },
  { name:'Grev von Gråstein', say:'Verken greve eller stein. Mye grått, da.' },
];
const FOREMAN_COST = LAYERS.map((l,i)=> i ? l.cost*14 : 300);
const UP_FACTORS = [45, 5e3, 3e6, 1e10, 1e15, 1e21, 1e27, 1e34, 1e41, 1e49, 1e57, 1e66];
// Etter de fem egne forbedringene får den siste stadig finere titler.
const UP_MER = ['Gullbelagt','Arvelig','Kongelig','Ulovlig fin','Statsstøttet','Fredet','Helt ufornuftig'];
// Formannskurs: hvert kurs dobler inntekten i laget hans.
const KURS = ['Kurs i å peke','Kurs i å rope','Leder for en dag','Møte om møter','Egen kaffekopp','Kontor uten dør','Visesjef for vinden','Medalje av blikk','Direktør på papiret','Legende (betalt)'];
const UP_NAMES = [
  ['Panne med bunn','Dypere panne','Panne med slippbelegg','Pannekakesidegesjeft','Selvristende panne'],
  ['Tett den verste lekkasjen','Skru på elva','Leie elva av naboen','Leie naboen av elva','Renne på skinner'],
  ['Spader med blad','Depositum uten retur','Forsinkelsesgebyr','Spadeabonnement','Spade som tjeneste'],
  ['Vann i whiskyen','Whisky i vannet','Svingdør med inngangspenger','Pianist som kan to låter','Happy hour på åtte minutter'],
  ['Hestesko til muldyr','Taksameter','Rushtidstillegg','Sete nummer to','Muldyr på førsteklasse'],
  ['Lengre lunte','Rente på lunta','Forsikring (kjøpes etterpå)','Dynamitt med duft','Smell på forskudd'],
  ['Kaffeflekker for ekthet','Brente kanter','Større X','To X-er per kart','Kart over andre kart'],
  ['Kull i stedet for møbler','Perrong på begge sider','Ventetid mot tillegg','Sovevogn med innsovningsgebyr','En ekstra ingensteds'],
  ['Termometer av gull','Smitte på venterommet','Aldri helt frisk','Familierabatt på feber','Feber på resept'],
  ['Årsrapport med bilder','Årsrapport uten tall','Gråstein omdøpt til vekstmineral','Utbytte i form av håp','Fjellet kjøper seg selv'],
];
const GLOBAL_UPS = [
  { name:'Lønn i form av erfaring', cost:2e6 }, { name:'Ti timers halvtime', cost:3e9 },
  { name:'Gravetillatelse, delvis lest', cost:1e13 }, { name:'Hovedkontor i en annen dal', cost:1e18 },
  { name:'Gull regnes nå i dusin', cost:1e24 }, { name:'Myntverk på bakrommet', cost:1e31 },
];
const PERKS = [
  { id:'krone', name:'Gullkrone', cost:5, d:'50 % mer inntekt fra alt.' },
  { id:'natt', name:'Nattskinne', cost:12, d:'Gruva går i 24 timer uten deg, ikke bare 8.' },
  { id:'feber', name:'Følsomme tannhalser', cost:30, d:'Gullfeberen varer dobbelt så lenge.' },
  { id:'fe', name:'Tannfe på lønningslista', cost:80, d:'Formenn koster 90 % mindre.' },
  { id:'impl', name:'Implantert ledelse', cost:300, d:'De fire første formennene blir med gjennom konkursen.' },
  { id:'bro', name:'Rabattbro', cost:2000, d:'Alt nytt utstyr koster 15 % mindre.' },
  { id:'gebiss', name:'Komplett gebiss', cost:25000, d:'Fem ganger inntekt fra alt.' },
  { id:'diplom', name:'Innrammet diplom', cost:800, d:'Formennene husker halvparten av kursene etter konkursen.' },
  { id:'smil', name:'Smil som blender', cost:2e6, d:'Ti ganger inntekt fra alt.' },
  { id:'gane', name:'Gull i ganen', cost:5e7, d:'Femti ganger inntekt fra alt. Alt smaker mynt.' },
  { id:'kjeve', name:'Kjeve på børs', cost:5e9, d:'Tusen ganger inntekt fra alt.' },
];
// Utfall: s = sekunder med inntekt, buff = [ganger, sekunder], lose = andel av kassa
const TELEGRAMS = [
  { from:'Fetter Birger', text:'Fant gull stopp Kan ha vært smør stopp Trenger penger stopp', a:['Send penger',.5,{s:400,msg:'Det var gull! Litt smør også.'},{lose:.08,msg:'Det var smør.'}], b:['Be om en smørprøve',{s:40,msg:'Smøret var godt. Du solgte det.'}] },
  { from:'Skatteetaten', text:'Vi lurer på noe stopp', a:['Svar «hva da?»',.5,{s:300,msg:'De hadde glemt det. Du fikk penger igjen.'},{lose:.1,msg:'De husket det.'}], b:['Lat som du er et muldyr',{s:60,msg:'Overbevisende. Du fikk høytilskudd.'}] },
  { from:'En fremmed med bart', text:'Selger bru stopp Nesten ny stopp Elv følger ikke med stopp', a:['Kjøp brua',.45,{buff:[4,45],msg:'Brua tar bompenger! 4× inntekt i 45 sekunder.'},{lose:.07,msg:'Det var et bilde av en bru.'}], b:['Kjøp barten',{buff:[2,30],msg:'Bart inngir tillit. 2× inntekt i 30 sekunder.'}] },
  { from:'Gruvearbeidernes forening', text:'Krever pause stopp Eller en forklaring på ordet stopp', a:['Gi dem pause',.7,{buff:[3,60],msg:'Uthvilte folk! 3× inntekt i 60 sekunder.'},{s:10,msg:'De sovnet. Koselig, da.'}], b:['Send en ordbok',{s:80,msg:'De slo opp «overtid» og ble sittende.'}] },
  { from:'Professor Løsmasse', text:'Fjellet er hult stopp Dette er enten svært bra eller svært kort', a:['Grav dypere',.55,{s:500,msg:'Hulrommet var fullt av gull.'},{lose:.09,msg:'Hulrommet var fullt av hulrom.'}], b:['Lei ut hulrommet',{s:90,msg:'Et ekko flyttet inn. Betaler dobbelt.'}] },
  { from:'Banken', text:'Gratulerer stopp De er forhåndsgodkjent for enda en gjeld', a:['Ta lånet',.6,{s:350,msg:'Banken mistet papirene.'},{lose:.1,msg:'Banken fant papirene.'}], b:['Lån bort penger til banken',{s:70,msg:'De ble så forfjamset at de betalte renter.'}] },
  { from:'Skrapdalen Tidende', text:'Skriver sak om Dem stopp Er De helt eller skurk stopp', a:['«Helt»',.5,{buff:[3,60],msg:'Forsiden! 3× inntekt i 60 sekunder.'},{s:5,msg:'Det ble en notis. På side ni.'}], b:['«Annonsør»',{s:75,msg:'Saken ble svært positiv.'}] },
  { from:'Fortelleren', text:'Dette telegrammet kan forandre alt stopp Resten kommer etter pausen stopp', a:['Vent på resten',.6,{buff:[3,60],msg:'Det forandret alt! 3× inntekt i 60 sekunder.'},{s:15,msg:'Etter pausen kom en oppsummering av det før pausen.'}], b:['Selg pausen',{s:90,msg:'Reklameplassen ble kjøpt av Spade-Ada.'}] },
  { from:'Rampete Rakel', text:'Har lånt en vogn stopp Eieren vet det ikke stopp Eieren er lensmannen stopp', a:['Hopp på',.5,{s:420,msg:'Han trodde det var en parade. Dere fikk premie.'},{lose:.07,msg:'Han gjenkjente vogna. Og hesten. Og Rakel.'}], b:['Late som du er en busk',{s:70,msg:'Noen vannet deg og la igjen drikkepenger.'}] },
  { from:'Tante Borghild', text:'Har strikket en hjelm stopp Den stopper ingenting stopp Glad i deg', a:['Ta på hjelmen',.8,{buff:[2,90],msg:'Varm om hodet. 2× inntekt i 90 sekunder.'},{s:30,msg:'Den klødde, men du fant en mynt i den.'}], b:['Selg som designerhjelm',{s:120,msg:'Utsolgt. Ikke si det til tante.'}] },
];
const FEATS = [
  ['Grus er også noe','Tjen 1 000 kr', s=>s.all>=1e3], ['Millionær på papiret','Tjen 1 million kr', s=>s.all>=1e6],
  ['Milliardær i gummistøvler','Tjen 1 milliard kr', s=>s.all>=1e9], ['Rikere enn dalen','Tjen 1 billion kr', s=>s.all>=1e12],
  ['Tallet er feil, men fint','Tjen 1 trillion kr', s=>s.all>=1e18], ['Regnskapet har gitt opp','Tjen 1 kvadrillion kr', s=>s.all>=1e24],
  ['Første sjef','Ansett en formann', s=>s.mgr.some(Boolean)], ['Ren ledelse','Ansett alle ti formenn', s=>s.mgr.every(Boolean)],
  ['Panneteppe','Ha 100 panner', s=>s.n[0]>=100], ['Bunnen er nådd','Grav deg ned til børsen', s=>s.n[9]>0],
  ['Hele fjellet','Ha 100 av alt', s=>s.n.every(n=>n>=100)], ['38,9 i feber','Få gullfeber', s=>s.fevers>=1],
  ['Kronisk','Få gullfeber 25 ganger', s=>s.fevers>=25], ['Fuglevokter','Ta 10 skjærer på fersken', s=>s.birds>=10],
  ['Svar utbes','Svar på 10 telegrammer', s=>s.teles>=10], ['Personlig konkurs','Gå konkurs', s=>s.resets>=1],
  ['Seriegründer','Gå konkurs 5 ganger', s=>s.resets>=5], ['Fullt gebiss','Få 32 gulltenner', s=>s.earned>=32],
  ['Tilbakevendende gjest','Gå konkurs 15 ganger', s=>s.resets>=15], ['Full opplæring','Gi en formann alle kursene', s=>s.kurs.some(k=>k>=KURS.length)],
  ['Hele butikken','Kjøp 60 stykker utstyr i én runde', s=>Object.keys(s.up).length>=60], ['Rik på ordentlig','Tjen 1 kvintilliard kr', s=>s.all>=1e33],
  ['Fjellet er ditt','Ha 500 av alt', s=>s.n.every(n=>n>=500)], ['Reiselederen','Få hjem 10 ekspedisjoner', s=>(s.dal.tell.eksp||0)>=10],
  ['Knappenålsprøven','Fang 50 fisker', s=>(s.dal.tell.fisk||0)>=50], ['Kurator','Still ut 20 ting på museet', s=>Object.keys(s.dal.mus2).length>=20],
  ['Tennisalbue','Hakk 1 000 ganger', s=>s.taps>=1000], ['Tannlegens favoritt','Kjøp fire behandlinger', s=>Object.keys(s.perks).length>=4],
];
const NEWS = [
  [0,'Klikk på vaskepanna for å vaske grus. Kjøp flere panner når du har råd.'],
  [0,'Mann fant gull. Mistet det igjen. Kaller helgen «balansert».'],
  [0,'Været i dag: støv. I morgen: mer støv, men dyrere.'],
  [0,'Mann skulle grave i fem minutter. Kona har leid ut plassen hans ved bordet.'],
  [1e3,'TV-lag følger gruvelag. Gruvelaget følger TV-laget. Ingen graver.'],
  [1e3,'Legendarisk kanal funnet under åtte meter grus. WhatMofo varsler comeback.'],
  [3e5,'Svart katt overtar styret. Ingen stemte imot.','Larve med fartsstriper målt til to meter. I timen.','Drage søker jobb i gruva. Medbrakt varme.','Hakke nekter straffskyld etter tre sting i en finger.','Radio Hjerterom søker lyttere. Helst noen som kan lytte.','Katt sitter fast på heistårnet. Katten mener det er tårnet som sitter fast.','Muldyr ansatt som reservebatteri. Lønnen er gulrøtter.','Gammel pumpe erklært ferdig igjen. Pumpa var ikke til stede på møtet.','Tre små hunder gikk tur med en mann. Mannen er sliten.','Måke anmelder hund for stirring. Hunden angrer ingenting.','WhatMofo fikk abonnent nummer 254. Muldyret nekter for å ha enda en konto.'],
  [1e3,'Lokal gruveeier kaller lekkasje «en funksjon».'],
  [2e4,'Podkast om kald sak måtte avlyses. Grøten var fortsatt varm.'],
  [3e5,'Ungdom danset samme dans 400 ganger. Gulvet søker avløsning.'],
  [4e6,'Kvinne har kjørt vogn i 250 timer uten å gjøre oppdraget. «Jeg ser meg litt rundt.»'],
  [2e4,'Spader utsolgt. Gull fortsatt ikke funnet. Ekspertene ser ingen sammenheng.'],
  [3e5,'Saloonen åpner kl. ni. Den stengte aldri, men nå åpner den også.'],
  [4e6,'Muldyr kåret til årets sjåfør for fjerde år på rad.'],
  [6e7,'«Trygt», sier dynamittselger. Svært høyt, siden han ikke hører noe.'],
  [1e9,'Skattejegere møttes på samme X. Grunnlegger sameie.'],
  [1.5e10,'Toget til ingensteds kom frem. Passasjerene skuffet.'],
  [3e11,'Frisk mann skrevet inn med akutt mangel på gull.'],
  [5e12,'Fjellet stiger 400 prosent på børsen. Geologer måler samme høyde som før.'],
  [1e15,'Dalen er nå så rik at ingen har vekslepenger.'],
  [1e20,'Analytiker: «Boblen er av gull, så den kan ikke sprekke.»'],
];
