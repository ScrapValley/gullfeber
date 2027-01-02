// Dalen: innhold og regler for folk, oppdrag, hage, samling, saker, vaskeverk og minispill. Ingen DOM.
const DALFOLK=[
 {id:'borghild',name:'Tante Borghild',hva:'Hagen',say:'Bare ett bed til før leggetid. Det sa jeg i går også.',look:{shirt:'#d7a6e0',hat:'bun',hc:'#cfc7d2',glass:1,braces:false}},
 {id:'steinar',name:'Skrue-Steinar',hva:'Vaskeverket',say:'Hvis det lekker, er det i hvert fall noe i det.',look:{shirt:'#5f7f9c',hat:'hard',hc:Y0(),beard:'#5b4a44'}},
 {id:'dunkel',name:'Arkivar Dunkel',hva:'Saken',say:'Noen løy. Noen lyver alltid. Velkommen tilbake.',look:{shirt:'#3a2f52',hat:'top',hc:'#2a1226',stache:'#5b5366',braces:false}},
 {id:'rakel',name:'Rampete Rakel',hva:'Kveldsjobben',say:'Jeg skulle bare parkere. Så ble det en biljakt. Med muldyr.',look:{shirt:'#c93f4f',hat:'slouch',hc:'#2a1226',hair:'#33202b',skin:'#b97650'}},
 {id:'pia',name:'Pynte-Pia',hva:'Hytta',say:'Muldyret bor i badekaret nå. Ikke spør. Det er en hel historie.',look:{shirt:'#5fbcc4',hat:'blomst',hc:'#e58aa0',hair:'#c96a2e',braces:false}},
 {id:'hopp',name:'Hoppe-Helmer',hva:'Hinderløypa',say:'Gulvet er lava. Kommunen er varslet.',look:{shirt:'#8fcf7a',hat:'cap',hc:'#e0483f',skin:'#8d5638'}},
 {id:'tine',name:'Takt-Tine',hva:'Dansegulvet',say:'Bare én dans til. Forrige gang jeg sa det, var det høst.',look:{shirt:'#ffcb2e',hat:'bun',hc:'#7a3b8f',hair:'#7a3b8f',braces:false}},
 {id:'kanal',name:'Abonnentene',hva:'WhatMofo: comebacket',say:'253 abonnenter har ventet i ti år. Muldyret er to av dem.',look:{shirt:'#e0483f',hat:'slouch',beard:'#d8763a'}},
 {id:'hund',name:'Flekk, Dott og Karamell',hva:'Hundeturen',say:'Voff. Tre bånd, tre retninger, ett menneske.',look:{hund:0}},
 {id:'radio',name:'Radio-Randi',hva:'Radio Hjerterom',say:'Nå e me på lufta! Hvem satte kaffekoppen på sendeknappen?',look:{shirt:'#c93f4f',hat:'hale',hc:'#8a4a2e',glass:1,braces:false}},
 {id:'pumpe',name:'Gunnar',hva:'Den gamle pumpa',say:'',look:{mule:1}},
 {id:'skjaera',name:'Skjæra',hva:'Brukthandel',say:'',look:{},butikk:1},
 {id:'fiske',name:'Fiske-Frida',hva:'Tjernet',say:'Hysj. Fisken hører alt. Særlig skryt.',look:{shirt:'#2f9c95',hat:'rain',hc:'#ffcb2e',hair:'#d2642f',stovler:'#ffcb2e'}},
 {id:'kafe',name:'Kafé-Kalle',hva:'Kafé Kaos',say:'Vi er tomme for alt. Hva vil du ha?',look:{shirt:'#fff',hat:'doc',hc:'#fff',stache:'#33202b',apron:1,skin:'#8d5638',braces:false}},
 {id:'museum',name:'Konservator Klister',hva:'Museet',say:'Ikke rør. Ikke pust. Velkommen!',look:{shirt:'#7d5ba6',hat:'bun',hc:'#d8d2cb',glass:1,braces:false}},
 {id:'kart',name:'Kartograf Krøll',hva:'Skattekart',say:'Nord er der det er plass på arket.',look:{shirt:'#e09a12',hat:'cap',hc:'#2f9c95',beard:'#c96a2e'}},
 {id:'tun',name:'Ditt eget sted',hva:'Tunet ditt',say:'Her bestemmer du. Resten av dalen har sagt at det er greit.',look:{},butikk:1},
];
function Y0(){return '#ffcb2e'}
// Oppdrag: [hvem, hva som telles, mål, tekst]
// Radio Hjerterom: [innringer, hatt og farge, hva de sier, tre svar]. Første svar er det som lytter.
const RADIO=[
 ['Skrue-Steinar',1,'Alle spør hvordan det går med pumpa. Ingen spør hvordan det går med meg.',['Hvordan går det med deg, Steinar?','Har du prøvd å slå på den?','Hvilken pumpe er det?'],'Det ble stille lenge. «Takk. Litt sliten. Men nå ble det bedre.»'],
 ['Kusken',2,'Gunnar må ta det med ro for tida. Så jeg bærer alt, og sier at det går fint.',['Og hvem bærer for deg?','Hvor mye kan du bære?','Så sprek du er blitt!'],'«Ingen har spurt om det før.» Tre naboer ringte inn og tok hver sin sekk.'],
 ['Tante Borghild',0,'Jeg orket bare ett bed i dag. Naboen orket ti.',['Ett bed er et helt bed.','Da må du stå opp tidligere.','Hvem er denne naboen?'],'«Det har du rett i.» Hun satte seg i sola og lot spaden stå.'],
 ['Hoppe-Helmer',5,'Jeg har sagt ja til alt denne uka. Nå holder jeg på å ramle, og det er ikke engang lava her.',['Det er lov å si nei. Vi øver sammen.','Kan du si ja til en ting til?','Lava er undervurdert.'],'«Nei», sa Helmer. Hele studio klappet. «Nei!» sa han en gang til, bare for gøy.'],
 ['Rampete Rakel',3,'En venn har det tungt. Jeg vet ikke hva jeg skal si, så jeg har gjemt meg i en busk.',['Gå dit med kake. Du trenger ikke si noe smart.','Bli i busken til det går over.','Send et telegram med tips.'],'Rakel gikk. De spiste kake og sa nesten ingenting. Det var helt riktig.'],
 ['Muldyret Gunnar',-1,'…',['Vi kan være stille sammen.','Hallo? Er det noen der?','Reklame!'],'Fire minutter stillhet på direkten. Det ble årets mest hørte sending.'],
];
const OPPDRAG=[
 [0,'hogst',4,n=>`Høst ${n} ganger i hagen`],[0,'fugl',1,()=>'Fang skjæra. Den har tatt syltetøyet mitt'],
 [1,'hakk',60,n=>`Hakk ${n} ganger i fjellet`],[1,'vei',1,()=>'Vei gullet fra vaskeverket'],[1,'stein',3,n=>`Knus ${n} steiner`],
 [2,'sak',1,()=>'Løs en sak'],[2,'tele',2,n=>`Svar på ${n} telegrammer`],
 [3,'flukt',1,()=>'Kom deg unna på en kveldsjobb'],[3,'kjop',50,n=>`Kjøp ${n} ting til gruva`],
 [4,'pynt',3,n=>`Sett ut ${n} ting i hytta`],[4,'kjop',30,n=>`Kjøp ${n} ting til gruva. Gjerne fine`],
 [5,'lop',1,()=>'Fullfør en hinderløype'],[5,'hakk',40,n=>`Varm opp med ${n} hakk`],
 [7,'video',1,()=>'Slipp en video. Vi har ventet i årevis'],
 [6,'dans',1,()=>'Dans en hel sang'],[6,'feber',1,()=>'Få gullfeber på dansegulvet, altså i fjellet'],
 [8,'tur',1,()=>'Ut på tur. NÅ. Vi har ventet i fire minutter'],[8,'kos',6,n=>`Klø oss bak øret ${n} ganger på tur`],
 [9,'radio',1,()=>'Svar en innringer. Kaffen er kald, men linja er varm'],
 [10,'pumpe',1,()=>'Spark liv i pumpa. Ekspertene har gitt opp igjen'],
 [12,'fisk',3,n=>`Fang ${n} fisker. Eller støvler`],[13,'kafe',1,()=>'Ta en vakt på kafeen'],[14,'gave',2,n=>`Gi museet ${n} nye ting`],[15,'skatt',1,()=>'Finn en skatt. Kartet stemmer nesten'],
 [13,'kok',2,n=>`Kok ${n} retter på tunet ditt. Jeg trenger nye ideer`],[0,'sank',8,n=>`Sank ${n} ting ute i dalen`],[4,'snekre',2,n=>`Snekre ${n} ting til tunet ditt`],[9,'gi',1,()=>'Gi noen i dalen noe godt å spise'],
];
// WhatMofo-kanalen: tittel = start + midt + slutt
const VIDEO=[['Baklengs salto','Bare altfor mange looper','Stort juletre av ramper','Første møte med den rosa gjengen','Jeg er så våt akkurat nå','Det banket på fjelldøra','Jeg åpner kassa fra januar','Himmelsirkus'],['med gruvevogn','med muldyr på tilskuerplass','uten bremser','og ansiktet mitt opp ned','(vaskeverket lekker)','med tante Borghild som dommer'],['(Egenlaget bane)','| WhatMofo','(IKKE KLIKKBAIT, men litt)','del 1 av 1','(filmet med potet)','(muldyret gråt)']];
const KOMM=['«Først!» Skrevet av muldyret.','«Hvor har du vært i ti år?» I et hull.','«Hvorfor er du opp ned?» Kunstnerisk valg.','«Savnet dette.» Tante Borghild, fra fire kontoer.','«Kan du lage en om noe annet?» Nei.','«Så hele.» Den varte i elleve sekunder.','«Pek på rampen en gang til.» Han pekte.','«Abonnent nummer 254 her!» Velkommen, vi har kake.'];
const klarVideo=(d,now)=>now-d.kanal.t>=60e3;
function slippVideo(d,now,r=Math.random,salto=0){if(!klarVideo(d,now))return null;const v=n=>Math.floor(r()*n),k=d.kanal,viral=r()<.12;k.sist=[...VIDEO.map(q=>v(q.length)),v(KOMM.length)];k.sett=Math.round((k.abo*(1+r()*4)+v(40))*(1+salto*.25)*(viral?25:1));k.abo+=Math.round((1+Math.sqrt(k.abo)*r()*1.5)*(viral?8:1));k.t=now;d.venn[7]+=2;d.knapp+=viral?4:1;hend(d,'video');d.v++;return{sett:k.sett,viral}}
const VEKSTER=[{name:'Gullrøtter',tid:120,sek:20,knapp:1},{name:'Rikbarbra',tid:600,sek:90,knapp:3},{name:'Pengetre',tid:3600,sek:450,knapp:9}];
const FUNN=['Ammonitt','Forstenet lefse','Blåvinge','Gullbille','Trollkrystall','Muldyrsko fra steinalderen','Lykkestein','Nattsvermer','Urtidsfisk','WhatMofo-kassett','Larve med fartsstriper'];
const DELER=['Beltet','Pumpa','Silen'];
const VERKTALE=[
 'FORTELLEREN: «Alt han eier, står på spill.» Han eier en bøtte.','FORTELLEREN: «Kan de grave en meter til før vinteren?» Det er mai.','FORTELLEREN: «En skrue mangler. ÉN SKRUE.» Lang pause. Trommer.',
 'FORTELLEREN: «Etter pausen: den samme skruen, fra en annen vinkel.»','FORTELLEREN: «Målet er tusen unser.» De har elleve. Og en skje.','FORTELLEREN: «Steinar og sjefen snakker ikke sammen.» De spiser lunsj.','FORTELLEREN: «Dette hullet kan forandre alt.» Det er et hull.'];
const VEITALE=['Alle stirrer på vekta. Vekta stirrer tilbake.','Noen kaster hatten. Det var ikke deres hatt.','Steinar gråter. Han har støv i øyet. Gullstøv.','Fortelleren må sette seg litt.'];
// Falske annonser i podkasten
const REKLAME=['Episoden er sponset av Spade-Ada: «Har du et hull? Vil du ha et større?»','Bruk koden MØRKT og få null prosent rabatt på lykter.','Sponset av Muldyrtaxi. Du kommer frem. Et sted.','Støtt podkasten, så hvisker Arkivaren navnet ditt i et tomt rom.','Denne saken inneholder sterke scener med kake.'];
const HAGETALE=['Du skulle bare vanne i fem minutter. Det er nå tirsdag.','Borghild har skrevet brev til gulrøttene. De har ikke svart.','Huset koster 98 000 knapper. Borghild sier du kan ta det helt med ro. Hun smiler ikke.','En nabo flyttet inn, ba om en stol og ble din beste venn.'];
const SAKER=[
 {t:'Kaka som forsvant',i:'God kveld. I natt skal vi til en jubileumsfest, et tomt fat og en by som aldri ble mett igjen.',bevis:['Kaka ble sist sett klokka ni. Klokka ti var fatet tomt.','Lampeoljen tok slutt klokka ni. Huset var bekmørkt til elleve.','Det lå krem på en lenestol.'],
  m:[['Kokken','Jeg sov på kjøkkenbenken til noen snublet i meg.'],['Skredderen','Jeg satt i lenestolen og leste avisa fra ni til ti.'],['Postmannen','Jeg satt på trappa og hørte på mørket.']],s:1,f:'Ingen leser avis i bekmørke. Skredderen satt der og spiste.'},
 {t:'Sporene i snøen',i:'En gullpanne. En stille natt. Og et par støvler som burde ha holdt munn.',bevis:['Snøen sluttet klokka ni. Panna ble tatt klokka ti.','Det gikk bare ett spor til boden. Det startet ved døra til pensjonatet.','Innenfor døra sto et par våte støvler i størrelse 45.'],
  m:[['Fru Flink','Jeg bor på pensjonatet, men jeg bruker størrelse 37.'],['Smeden','Jeg bruker 45, men jeg bor i smia på andre siden av elva.'],['Herr Stor','Jeg bor på pensjonatet og bruker 45. Støvlene mine har stått tørre hele uka.']],s:2,f:'Støvlene var våte. Bare herr Stor både bodde der og brukte 45.'},
 {t:'Klokka som slo tretten',i:'Ved midnatt slo kirkeklokka tretten slag. Tolv var planlagt.',bevis:['Tauet i tårnet var klissete av sirup.','Fergeboka viser at organisten var i nabodalen hele natta.','Bakeren hadde bare mel og smør i huset.'],
  m:[['Sirupskokeren','Jeg har aldri vært i tårnet. Men utsikten derfra er nydelig.'],['Bakeren','Jeg bakte lefser hele natta.'],['Organisten','Jeg var i nabodalen. Der slår klokka som den skal.']],s:0,f:'Den som aldri har vært i tårnet, vet ikke hvordan utsikten er. Og så var det sirupen.'},
 {t:'Det blå muldyret',i:'Muldyret Gunnar våknet blå. Ikke trist. Bare blå.',bevis:['Klokka sju var malingen fortsatt våt.','Denne malingen tørker på én time.','Gunnar var malt med ett eneste strøk.'],
  m:[['Læreren','I går hadde vi fargelære. Vi rakk bare til rødt.'],['Kusken','Han var blå allerede klokka fem. Da gikk jeg til frokost.'],['Maleren','Jeg malte et gjerde blått i går. Siden har jeg ikke rørt en pensel.']],s:1,f:'Var Gunnar blå klokka fem, hadde malingen vært tørr klokka seks. Kusken løy om tiden.'},
 {t:'Brevet fra 1850',i:'Et gammelt brev gir bort hele dalen. Blekket er mørkt. Hensikten er mørkere.',bevis:['Brevet er datert 1850.','Dalen het Grusdalen helt til 1871.','I brevet står navnet Skrapdalen fire ganger.'],
  m:[['Husholdersken','Jeg har aldri sett brevet. Onkelen skrev som en kråke.'],['Antikvitetshandleren','Jeg kjøpte kista det lå i forrige uke. Den var låst.'],['Nevøen','Onkel skrev det i 1850. Jeg sto ved siden av og så på.']],s:2,f:'I 1850 fantes ikke navnet Skrapdalen. Ingen kan ha sett onkelen skrive det.'},
];
// Ting til hytta: folk er gratis, resten koster knapper.
const TING=[{k:'folk0',name:'Borghild',p:0},{k:'folk4',name:'Pia',p:0},{k:'folk5',name:'Helmer',p:0},{k:'folk6',name:'Tine',p:0},{k:'mule',name:'Gunnar',p:0},{k:'hund0',name:'Flekk',p:0},{k:'hund1',name:'Dott',p:0},{k:'hund2',name:'Karamell',p:0},
 {k:'seng',name:'Seng',p:3},{k:'bord',name:'Bord',p:2},{k:'ovn',name:'Ovn',p:4},{k:'plante',name:'Plante',p:1},{k:'lampe',name:'Lampe',p:2},{k:'teppe',name:'Teppe',p:2},{k:'bilde',name:'Bilde',p:2},{k:'kake',name:'Kake',p:1},{k:'badekar',name:'Badekar',p:6},{k:'gitar',name:'Gitar',p:3},{k:'katt',name:'Katt',p:5},{k:'svart',name:'Svart katt',p:4},{k:'graa',name:'Grå katt',p:4},{k:'lykt',name:'Lykt og fugler',p:0},{k:'kiste',name:'Gullkiste',p:8}];
const HATTER=['slouch','cap','bowler','rain','top','bun','hard','blomst','krone','kanin','gevir','drage','hjelm'],SKJORTER=['#e0483f','#5fbcc4','#ffcb2e','#8fcf7a','#d7a6e0','#2f3a63'],SKJEGG=['#d8763a','#33202b','#d8d2cb','#e58aa0','#5fbcc4','#7a3b8f',''],MOTIV=['','eple','stjerne','knapp','kanin','snurr'],TAPET=['#e58aa0','#7fd0d4','#8fcf7a','#f7b267'];

// Figurbyggeren. Navn og utseende ligger bare i spillerens egen lagring.
const FRIS=[['kort','Kort hår'],['langt','Langt hår'],['bob','Halvlangt'],['hale','Hestehale'],['kroll','Krøller'],['hjelm','Sykkelhjelm'],['drage','Dragedrakt'],['kanin','Kaninører'],['slouch','Gullgraverhatt']];
const HAAR=['#2a2028','#6b4530','#a5714a','#d2642f','#e9c46a','#b4b0b5','#e58aa0'],HUD=['#ffd9bf','#f2bd98','#d99a6c','#a86a43','#6f4530'],KLAER=['#e0483f','#5fbcc4','#ffcb2e','#8fcf7a','#d7a6e0','#2f3a63','#2a2430','#f3eaf0'];
const DYR=['Flekk','Dott','Karamell','Sjefen','Klatreren'],MAKSFAM=6;
const nyFigur=()=>({n:'',f:0,h:1,s:0,k:0,g:-1,m:0,b:0,r:0,l:0,v:0,w:0});
// Hva figuren liker best. Styrer hvor den helst går i dalen, og hva den snakker om.
const LIKER=[['Litt av alt'],['Dans','dans'],['Lava og hopp','lop'],['Mysterier','krim'],['Gull og stunt','gull'],['Dyr','dyr'],['Kveldsjobber','kveld']];
const heltall=(x,n,min=0)=>Number.isInteger(x)&&x>=min&&x<n?x:min;
const rensNavn=x=>typeof x==='string'?[...x.replace(/[\u0000-\u001f\u2028\u2029]/g,'')].slice(0,14).join(''):'';
const vaskFigur=o=>({n:rensNavn(o.n),f:heltall(o.f,FRIS.length),h:heltall(o.h,HAAR.length),s:heltall(o.s,HUD.length),k:heltall(o.k,KLAER.length),g:heltall(o.g,HAAR.length,-1),m:heltall(o.m,MOTIV.length),b:o.b?1:0,r:o.r?1:0,l:o.l?1:0,v:heltall(o.v,LIKER.length),w:o.w?1:0});
const famLook=q=>{const s=FRIS[q.f][0],h=HAAR[q.h];return{shirt:KLAER[q.k],skin:HUD[q.s],hat:s,hc:s==='hjelm'?'#cdb7e6':s==='slouch'?'#8a5236':h,hair:s==='kort'||s==='hale'?null:h,langt:s==='langt'||s==='hjelm',bryn:h,beard:q.g>=0?HAAR[q.g]:null,kort:1,motiv:MOTIV[q.m],braces:false,glass:q.b?'#2a1226':0,fregner:q.r,stovler:q.w?'#ffcb2e':0}};
const famStr=q=>q.l?.8:1;
const finnTing=(d,k)=>TING.find(t=>t.k===k)||(/^fam\d$/.test(k)&&d.fam[+k[3]]?{k,name:d.fam[+k[3]].n||'Uten navn',p:0}:null);
const tingNavn=(d,t)=>t.k.startsWith('hund')?d.dyr[+t.k[4]]:t.k==='svart'?d.dyr[3]:t.k==='graa'?d.dyr[4]:t.name;
const folkNavn=(d,i)=>i===8?`${d.dyr[0]}, ${d.dyr[1]} og ${d.dyr[2]}`:DALFOLK[i].name;
// Familiekode: figurer og dyrenavn som kan limes inn på en annen telefon.
const famKode=d=>btoa(JSON.stringify({fam:d.fam,dyr:d.dyr}).replace(/[\u007f-\uffff]/g,q=>'\\u'+q.charCodeAt(0).toString(16).padStart(4,'0')));
function hentFam(d,kode){let o;try{o=JSON.parse(atob(kode.replace(/\s/g,'')))}catch{return false}if(!o||!Array.isArray(o.fam))return false;const n=reviveDal({fam:o.fam,dyr:o.dyr});if(!n.fam.length)return false;d.fam=n.fam;d.dyr=n.dyr;d.hytte=d.hytte.filter(q=>finnTing(d,q.k));d.v++;return true}
function slettFam(d,i){if(d.hvem===i)d.hvem=-1;else if(d.hvem>i)d.hvem--;d.fam.splice(i,1);d.hytte=d.hytte.filter(q=>q.k!=='fam'+i);for(const q of d.hytte)if(q.k.startsWith('fam')&&+q.k[3]>i)q.k='fam'+(+q.k[3]-1);d.v++}

function freshDal(){return{fam:[],dyr:[...DYR],venn:DALFOLK.map(()=>0),knapp:6,tell:{},opp:[],hage:Array(6).fill(null),funn:{},sak:0,sakT:0,rad:0,radT:0,pumpe:29,pos:[500,800],vogn:0,hvem:-1,rel:{},bygg:{},dyrt:{},plukk:Array(GLIMT).fill(0),fisk:{},mus2:{},rom:{},skatt:0,eksp:[],ost:1,saga:{n:0,s:0,fra:{}},mus:1,dans:0,men:{},side:[],sideN:0,egg:{},...freshTun(),dyp:freshDyp(),hav:freshHav(),verk:{p:0,feil:-1,fikset:0,neste:50,uke:1,rekord:0},hytte:[],eier:{},tapet:0,ant:{hat:'slouch',shirt:SKJORTER[0],beard:SKJEGG[0],motiv:''},kanal:{abo:253,t:0,sett:0,sist:null},best:{dans:0,flukt:0,lop:0,kafe:0},v:1}}
const tall=(x,max=1e9)=>Number.isFinite(x)&&x>=0?Math.min(x,max):0;
function reviveDal(o){const d=freshDal();if(!o||typeof o!=='object')return d;d.dyp=reviveDyp(o.dyp);d.hav=reviveHav(o.hav);
 d.venn=d.venn.map((_,i)=>tall(o.venn?.[i]));if(Number.isFinite(o.knapp))d.knapp=Math.floor(tall(o.knapp));
 for(const [,k] of OPPDRAG)if(o.tell?.[k])d.tell[k]=tall(o.tell[k]);
 if(Array.isArray(o.opp))d.opp=o.opp.filter(q=>q&&OPPDRAG[q.i]&&Number.isFinite(q.fra)).slice(0,3).map(q=>({i:q.i,fra:q.fra}));
 d.hage=d.hage.map((_,i)=>{const h=o.hage?.[i];return h&&VEKSTER[h.k]&&Number.isFinite(h.t)?{k:h.k,t:h.t}:null});
 FUNN.forEach((_,i)=>{if(o.funn?.[i])d.funn[i]=tall(o.funn[i])});d.sak=Math.floor(tall(o.sak));d.sakT=tall(o.sakT,1e15);d.rad=Math.floor(tall(o.rad));d.radT=tall(o.radT,1e15);d.pumpe=Math.max(29,Math.floor(tall(o.pumpe)));if(Array.isArray(o.pos)&&o.pos.length===2&&o.pos.every(Number.isFinite))d.pos=[tall(o.pos[0],KW),tall(o.pos[1],KH)];d.vogn=Math.min(tall(o.vogn,1e15),Date.now());for(const [k] of BYGG)if(o.bygg?.[k])d.bygg[k]=1;for(const [k] of ARTER)if(o.dyrt?.[k])d.dyrt[k]={t:Math.min(10,Math.floor(tall(o.dyrt[k].t))),n:rensNavn(o.dyrt[k].n).trim()};if(Array.isArray(o.plukk))d.plukk=Array.from({length:GLIMT},(_,i)=>Math.min(tall(o.plukk[i],1e15),Date.now()+3*GLIMTTID));d.mus=o.mus===0?0:1;d.dans=heltall(o.dans,3);for(const k in o.men||{})if(/^[fn]\d+$/.test(k)&&Array.isArray(o.men[k])&&o.men[k].length===TEMA.length&&Object.keys(d.men).length<40)d.men[k]=o.men[k].map(v=>Math.max(-3,Math.min(3,Math.round(v)||0)));if(Array.isArray(o.side))d.side=o.side.filter(vaskSide).slice(0,3).map(q=>({t:q.t,fra:q.fra,til:q.til,ting:q.ting,sted:q.sted,dyr:q.dyr,ok:q.ok?1:0,...(q.t==='gjor'?{k:q.k,n:Math.min(99,q.n),ved:q.ved}:{})}));d.sideN=Math.floor(tall(o.sideN));for(const [k] of EGG)if(o.egg?.[k])d.egg[k]=1;for(const k in o.rel||{})if(/^[fn]\d+-[fn]\d+$/.test(k)&&Number.isFinite(o.rel[k])&&Object.keys(d.rel).length<200)d.rel[k]=Math.max(-9,Math.min(9,Math.round(o.rel[k])));if(Number.isInteger(o.hvem)&&o.hvem>=0&&o.hvem<MAKSFAM)d.hvem=o.hvem;
 if(o.verk){for(const k of ['p','fikset','neste','uke','rekord'])if(Number.isFinite(o.verk[k]))d.verk[k]=tall(o.verk[k]);d.verk.feil=[0,1,2].includes(o.verk.feil)?o.verk.feil:-1}
 if(Array.isArray(o.fam))d.fam=o.fam.filter(q=>q&&typeof q==='object').slice(0,MAKSFAM).map(vaskFigur);d.dyr=DYR.map((n,i)=>rensNavn(o.dyr?.[i]).trim()||n);
 if(Array.isArray(o.hytte))d.hytte=o.hytte.filter(q=>q&&typeof q.k==='string'&&finnTing(d,q.k)&&Number.isFinite(q.x)&&Number.isFinite(q.y)).slice(0,40).map(q=>({k:q.k,x:q.x,y:q.y,f:!!q.f,...([1,2,3].includes(q.r)?{r:q.r}:{})}));for(const k of [2,4,9,11,13,14,15,'bok'])if(o.rom?.[k])d.rom[k]=Math.floor(tall(o.rom[k]));
 for(const t of TING)if(o.eier?.[t.k])d.eier[t.k]=1;d.tapet=TAPET[o.tapet]?o.tapet:0;
 if(HATTER.includes(o.ant?.hat))d.ant.hat=o.ant.hat;if(SKJORTER.includes(o.ant?.shirt))d.ant.shirt=o.ant.shirt;if(SKJEGG.includes(o.ant?.beard))d.ant.beard=o.ant.beard;if(MOTIV.includes(o.ant?.motiv))d.ant.motiv=o.ant.motiv;
 for(const k of ['abo','t','sett'])if(Number.isFinite(o.kanal?.[k]))d.kanal[k]=tall(o.kanal[k],1e15);const q=o.kanal?.sist;if(Array.isArray(q)&&[...VIDEO.map(v=>v.length),KOMM.length].every((n,i)=>Number.isInteger(q[i])&&q[i]>=0&&q[i]<n))d.kanal.sist=q.slice(0,4);
 for(const k in d.best)d.best[k]=tall(o.best?.[k]);reviveOst(d,o);reviveTun(d,o);reviveSaga(d,o.saga);return d}
// Sett en ting i hytta. Første gang koster den knapper.
function kjopTing(d,k,x,y){const q=finnTing(d,k);if(q.p&&!d.eier[k]){if(d.knapp<q.p)return'dyrt'}if(d.hytte.length>=40)return'full';if(q.p&&!d.eier[k]){d.knapp-=q.p;d.eier[k]=1}const m={k,x,y,f:false};d.hytte.push(m);d.venn[4]+=.4;hend(d,'pynt');d.v++;return m}
const hjerter=x=>Math.min(10,Math.floor(Math.sqrt(x/3)));
const vennebonus=d=>d.venn.reduce((a,x)=>a+hjerter(x),0);
const hend=(d,k,n=1)=>{d.tell[k]=(d.tell[k]||0)+n};
const teller=(d,q)=>Math.min(OPPDRAG[q.i][2],Math.max(0,(d.tell[OPPDRAG[q.i][1]]||0)-q.fra));
function fyllOppdrag(d,r=Math.random){while(d.opp.length<3){const fri=OPPDRAG.map((_,i)=>i).filter(i=>!d.opp.some(q=>OPPDRAG[q.i][0]===OPPDRAG[i][0]||q.i===i)&&i!==d.sist);const i=fri[Math.floor(r()*fri.length)];d.opp.push({i,fra:d.tell[OPPDRAG[i][1]]||0});d.v++}}
function lever(d,n){const q=d.opp[n];if(!q||teller(d,q)<OPPDRAG[q.i][2])return null;const o=OPPDRAG[q.i];d.venn[o[0]]+=4;d.knapp+=3;d.sist=q.i;d.opp.splice(n,1);fyllOppdrag(d);return o[0]}
const moden=(h,now)=>clamp01((now-h.t)/1000/VEKSTER[h.k].tid);
const clamp01=x=>Math.max(0,Math.min(1,x));
function host(d,i,now){const h=d.hage[i];if(!h||moden(h,now)<1)return null;d.hage[i]=null;const v=VEKSTER[h.k];d.knapp+=v.knapp;d.venn[0]+=1;faa(d,['gulrot','rabarbra','krystall'][h.k],2);hend(d,'hogst');d.v++;return v}
function finn(d,sjanse,r=Math.random){if(r()>sjanse)return -1;const i=Math.floor(r()*FUNN.length);if(d.funn[i])d.knapp++;d.funn[i]=(d.funn[i]||0)+1;d.v++;return i}
function verkTick(d,dt,r=Math.random){const v=d.verk;if(v.feil>=0||v.p>=1)return false;v.p=Math.min(1,v.p+dt/240);if((v.neste=Math.max(0,v.neste-dt))<=0&&v.p<.97){v.feil=Math.floor(r()*3);v.fikset=0;v.neste=50+r()*60;d.v++;return true}if(v.p>=1)d.v++;return false}
function fiks(d){const v=d.verk;if(v.feil<0)return false;v.fikset++;if(v.fikset>=6){v.feil=-1;d.venn[1]+=.5}d.v++;return v.feil<0}
function vei(d,r=Math.random){const v=d.verk;if(v.p<1)return null;const u=Math.round(20+r()*180+v.uke*2),rek=u>v.rekord;v.rekord=Math.max(u,v.rekord);v.p=0;v.uke++;d.knapp+=2;d.venn[1]+=2;hend(d,'vei');d.v++;return{u,rek}}

// --- Hinderløypa: ren fysikk, så en robot kan bevise at alle løypene går å klare ---
const rng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
function lagLop(niva){const r=rng(niva*7919+3),pl=[{x:-40,w:330,y:360}];let x=290,y=360;const n=13+Math.min(12,niva*2);
 for(let i=0;i<n;i++){const gap=52+r()*(36+Math.min(40,niva*4)),w=Math.max(82,175-niva*7)*(.8+r()*.5);y=Math.max(250,Math.min(420,y+(r()-.5)*64));x+=gap;pl.push({x,w,y,sjekk:i%4===3,bev:niva>2&&r()<.3?16:0,q:r()*6});x+=w}
 pl.push({x:x+60,w:420,y:360,slutt:true});const mynt=pl.slice(1,-1).filter((_,i)=>i%2===0).map(p=>({x:p.x+p.w/2,y:p.y-52}));
 return{pl,mynt,mal:x+200,x:40,y:360,vy:0,hopp:0,t:0,fall:0,sjekk:{x:40,y:360},fart:168+Math.min(60,niva*6),tatt:0,ferdig:false}}
const platY=(p,t)=>p.y+(p.bev?Math.sin(t*1.6+p.q)*p.bev:0);
function lopHopp(s){if(s.hopp>=2)return false;s.vy=s.hopp?-390:-450;s.hopp++;s.luft=true;return true}
function lopSteg(s,dt){if(s.ferdig)return;s.t+=dt;const fy=s.y;s.x+=s.fart*dt;s.vy+=1250*dt;s.y+=s.vy*dt;s.luft=true;
 for(const p of s.pl){const y=platY(p,s.t),y0=platY(p,s.t-dt);if(s.x+9>p.x&&s.x-9<p.x+p.w&&s.vy>=0&&fy<=y0+7&&s.y>=y-1){s.y=y;s.vy=0;s.hopp=0;s.luft=false;if(p.sjekk&&s.sjekk.x<p.x)s.sjekk={x:p.x+16,y:p.y,p}}}
 if(s.luft&&s.hopp===0)s.hopp=1;
 for(const m of s.mynt)if(!m.tatt&&Math.hypot(m.x-s.x,m.y-s.y+22)<32){m.tatt=true;s.tatt++;s.pling=true}
 if(s.y>560){s.fall++;s.x=s.sjekk.x;s.y=(s.sjekk.p?platY(s.sjekk.p,s.t):s.sjekk.y)-30;s.vy=0;s.hopp=0;s.plask=true}
 if(s.x>s.mal)s.ferdig=true}
// Dansenivåer: tempo, antall felt, treffvindu og «perfekt» i sekunder, fart på pilene, lengde i slag, andel halvslag, doble
const DANSNIV=[{n:'Rolig',h:'Tre brede felt og god tid',bpm:84,f:3,v:.3,pf:.14,y:115,len:48,halv:0,dob:0},{n:'Vanlig',h:'Fire felt, litt raskere',bpm:98,f:4,v:.23,pf:.1,y:140,len:64,halv:.12,dob:0},{n:'Vill',h:'Tines eget tempo',bpm:112,f:4,v:.17,pf:.075,y:165,len:64,halv:.35,dob:1}];
// Dansekart: [slag, felt]
function lagDans(nr,niv=2){const N=DANSNIV[niv];const r=rng(nr*131+17),k=[];let l=0;for(let b=4;b<N.len;b+=(b>=24&&r()<N.halv?.5:1)){if(b%16===15)continue;let n;do n=Math.floor(r()*N.f);while(n===l&&r()<.8);l=n;k.push([b,n]);if(N.dob&&b>40&&b%8===0)k.push([b,(n+2)%4])}return k}

// --- Stuntbanen: hopp, salto og altfor mange looper ---
function lagStunt(nr){const r=rng(nr*977+5),e=[];let x=420;for(let i=0;i<9;i++){if(i%3===2){const n=1+Math.floor(r()*2)+(i===8?1:0);for(let k=0;k<n;k++){e.push({k:'loop',x});x+=70}x+=260}else{const v=470+i*28+r()*60;e.push({k:'rampe',x,v,h:50+(v-470)*.2});x+=280*(2*v/900)+390}}
 return{e,x:0,y:0,vy:0,ang:0,w:0,luft:false,loop:0,i:0,salto:0,beste:0,krasj:0,ned:0,looper:0,mal:x+120,ferdig:false,hold:false}}
function stuntSteg(s,dt){if(s.ferdig)return;const V=280;
 if(s.ned>0){s.ned-=dt;s.x+=V*.45*dt;s.ang=s.ned>0?s.ang+dt*9:0;return}
 const n=s.e[s.i];
 if(s.loop){s.loop+=dt*6.6;if(s.loop>=Math.PI*2){s.loop=0;s.looper++;s.i++}return}
 s.x+=V*dt;
 if(s.luft){s.w+=((s.hold?8:0)-s.w)*Math.min(1,dt*(s.hold?16:12));s.ang+=s.w*dt;s.vy+=900*dt;s.y+=s.vy*dt;
  if(s.y>=0&&s.vy>0){s.y=0;s.luft=false;const f=Math.round(s.ang/(Math.PI*2)),d=Math.abs(s.ang-f*Math.PI*2);if(d<.85){s.salto+=f;s.beste=Math.max(s.beste,f);s.land=f+1;s.ang=0}else{s.krasj++;s.ned=.9;s.pang=true}s.w=0}
 }else if(n){if(n.k==='loop'&&s.x>=n.x){s.x=n.x;s.loop=.001}
  else if(n.k==='rampe'){const u=(s.x-n.x)/150;if(u>=1){s.luft=true;s.vy=-n.v;s.y=-n.h;s.ang=.5;s.i++}else if(u>0){s.y=-n.h*u*u;s.ang=.5*u}}}
 if(s.x>s.mal)s.ferdig=true}

// --- Hundeturen: 0 bein, 1 måke, 2 kos, 3 snill (skal IKKE forstyrres) ---
const TUR=34;
const lagTur=()=>({x:0,stopp:0,neste:1,h:[0,1,2].map(()=>({k:-1,t:0,full:1,glad:0})),bein:0,maake:0,kos:0,snill:0,floke:0,ev:null,ferdig:false});
function turSteg(s,dt,r=Math.random){if(s.ferdig)return;s.h.forEach(h=>h.glad=Math.max(0,h.glad-dt));if(s.stopp>0){s.stopp-=dt;return}
 s.x+=dt;s.h.forEach((h,i)=>{if(h.k<0||(h.t-=dt)>0)return;if(h.k===3){s.snill++;h.glad=1;s.ev=['snill',i]}else{s.floke++;s.stopp=1.1;s.ev=['floke',i]}h.k=-1});
 if((s.neste-=dt)<=0){const fri=[0,1,2].filter(i=>s.h[i].k<0);if(fri.length&&s.x<TUR-2.5){const h=s.h[fri[Math.floor(r()*fri.length)]],q=r();h.k=q<.32?0:q<.56?1:q<.78?2:3;h.t=h.full=2.4-s.x*.02}s.neste=1.35-s.x*.018}
 if(s.x>=TUR)s.ferdig=true}
function turTrykk(s,i){const h=s.h[i];if(s.ferdig||s.stopp>0||!h||h.k<0)return null;const k=['bein','maake','kos','forstyrr'][h.k];h.k=-1;if(k==='forstyrr'){s.floke++;s.stopp=1.1}else{s[k]++;h.glad=1}s.ev=[k,i];return k}

// --- Den gamle pumpa: ekspertene tar alltid feil, og pumpa går alltid igjen ---
const PUMPER=4,EKSPERT=[['«Nå er den ferdig.','Vi har målt med linjal.»'],['«Feil avdeling. Vi ser bare på små pumper.»','«Og vi ser bare på store.»'],['«Den burde ikke gå.»','«Det har den aldri brydd seg om.»'],['«Vi fyller ut skjemaet.»','Skjemaet ga opp før pumpa.']];
const PUMPEJA=['«Medisinsk sett uforklarlig.»','«Han sparker hardt», sier kusken.','«Dette står ikke i boka.»','«Da må vi bestille ny bok.»'],PUMPENEI=['Gunnar traff en hatt. Hatten er ferdig.','Gunnar bommet med vilje. Sier han.','Luft er også et mål.'];
const lagPumpe=(r=Math.random)=>({r:0,fase:0,ft:0,q:0,p:0,g:.3+r()*.4,w:.32,bom:0,fart:1,ev:null,ferdig:false});
function pumpeSteg(s,dt,r=Math.random){if(s.ferdig)return;s.ft+=dt;
 if(s.fase===0){s.fart=Math.max(0,1-s.ft/1.3);if(s.ft>1.6){s.fase=1;s.ft=0;s.q=0}}
 else if(s.fase===1){s.q+=dt*(2.5+s.r*.45);s.p=.5-.5*Math.cos(s.q)}
 else if(s.fase===3){if(s.ft>.8){s.fase=1;s.ft=0}}
 else{s.fart=Math.min(1.6,s.ft*4);if(s.ft>1.8){if(++s.r>=PUMPER){s.ferdig=true;return}s.fase=0;s.ft=0;s.g=.25+r()*.5;s.w=.32-s.r*.035}}}
function pumpeSpark(s){if(s.fase!==1||s.ferdig)return null;const ja=Math.abs(s.p-s.g)<=s.w/2;s.ft=0;s.fase=ja?2:3;if(!ja)s.bom++;s.ev=ja?'ja':'nei';return ja}

// --- Kartet over Dalen: steder, veier og veivalg ---
// STEDER følger DALFOLK. x,y er midt på forkanten av huset, w bredden som sperrer.
const KW=2000,KH=1500,STEDER=[[190,730,104],[180,430,120],[800,730,96],[190,1110,120],[260,920,108],[230,1300,170],[750,920,120],[800,1110,150],[740,1300,90],[650,345,86],[830,430,110],[640,730,88],[1240,745,96],[1525,1010,124],[1600,1250,136],[1550,370,96],[1150,1312,116]];
const BUTIKK=11,TUN=16;
const FJELL=[500,205],GRUVA=[400,668],TORG=[500,752],BEKK=[[95,170],[120,330],[100,470],[210,552],[380,566],[560,548],[720,566],[880,540],[1010,556],[1160,594],[1290,618],[1400,632]],TJERN=[1500,640,184,102];
const dorTil=i=>i<0?[GRUVA[0],GRUVA[1]+28]:[STEDER[i][0],STEDER[i][1]+22];
// Veiene er faste baner. Alle som går, følger dem, og ringveien binder husene sammen på utsiden.
const VEIER=[[[FJELL[0],FJELL[1]+28],[508,480],[496,640],[500,752],[506,1000],[498,1200],[500,1390]],...STEDER.slice(0,12).map((_,i)=>{const [x,y]=dorTil(i);return[[500,y],[(500+x)/2,y+(i%2?5:-5)],[x,y]]}),
 [dorTil(0),[80,752],[58,850],[60,942],[58,1040],[60,1132],[58,1230],[80,1322],dorTil(5)],[dorTil(4),[60,942]],[dorTil(3),[60,1132]],
 [dorTil(10),[920,452],[940,545],[940,650],[938,752],[940,850],[940,942],[938,1040],[940,1132],[938,1230],[915,1322],dorTil(8)],[dorTil(2),[938,752]],[dorTil(6),[940,942]],[dorTil(7),[940,1132]],
 // østsida: hovedveien sør for tjernet, fjellveien i nord, runden i skogen og stien langs havet
 [[938,752],[1060,762],[1180,800],[1300,850],[1450,860],[1600,850],[1750,800],[1840,700]],[[1840,700],[1860,560],[1800,430],[1640,400],[1450,420],[1250,430],[1100,430],[1010,470],[930,498]],
 [[1375,855],[1360,960],[1380,1080],[1370,1200],[1400,1300],[1520,1340],[1700,1330],[1800,1230],[1810,1080],[1780,950],[1675,825]],[[939,1181],[1060,1195],[1200,1160],[1375,1140]],
 [[1240,825],dorTil(12)],[[1370,1020],[1450,1036],dorTil(13)],[dorTil(13),[1660,1040],[1795,1015]],[dorTil(14),[1610,1335]],[dorTil(15),[1545,410]],[[1525,855],[1518,800],[1512,768]],
 [dorTil(-1),[400,752]],
 // hjem til tunet ditt, sør i skogen
 [[1200,1160],[1258,1230],[1246,1320],dorTil(16),[1040,1348],[930,1290]]];
// Samme kurve brukes til å tegne veien og til å gå på den.
const kurve=l=>{const u=[l[0]];let p=l[0];for(let i=1;i<l.length-1;i++){const b=i===l.length-2?l[i+1]:[(l[i][0]+l[i+1][0])/2,(l[i][1]+l[i+1][1])/2],n=Math.max(2,Math.ceil((Math.hypot(l[i][0]-p[0],l[i][1]-p[1])+Math.hypot(b[0]-l[i][0],b[1]-l[i][1]))/10));for(let k=1;k<=n;k++){const t=k/n,m=1-t;u.push([m*m*p[0]+2*m*t*l[i][0]+t*t*b[0],m*m*p[1]+2*m*t*l[i][1]+t*t*b[1]])}p=b}
 if(l.length===2){const n=Math.ceil(Math.hypot(l[1][0]-p[0],l[1][1]-p[1])/10);for(let k=1;k<=n;k++)u.push([p[0]+(l[1][0]-p[0])*k/n,p[1]+(l[1][1]-p[1])*k/n])}return u};
const KURVER=VEIER.map(kurve),PKT=KURVER.flat(),NABO=PKT.map(()=>[]);
{let n=0;const v=[];KURVER.forEach((k,i)=>k.forEach((_,j)=>{v[n]=i;if(j){NABO[n].push(n-1);NABO[n-1].push(n)}n++}));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(v[a]!==v[b]&&Math.hypot(PKT[a][0]-PKT[b][0],PKT[a][1]-PKT[b][1])<13){NABO[a].push(b);NABO[b].push(a)}}
const tilLinje=(x,y,l)=>{let m=1e9;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],p=l[i][0]-a,q=l[i][1]-b,k=clamp01(((x-a)*p+(y-b)*q)/(p*p+q*q||1));m=Math.min(m,Math.hypot(x-a-p*k,y-b-q*k))}return m};
// Veipunktene ligger i ruter på 80, så vi bare leter i nabolaget i stedet for i hele dalen.
const RUTE=80,RUTER=new Map(),ruteNr=(a,b)=>a*1000+b;PKT.forEach((p,n)=>{const k=ruteNr(Math.floor(p[0]/RUTE),Math.floor(p[1]/RUTE));RUTER.has(k)?RUTER.get(k).push(n):RUTER.set(k,[n])});
const naerPkt=(x,y)=>{let b=0,m=1e9;const X=Math.floor(x/RUTE),Y=Math.floor(y/RUTE);for(let g=0;g<60&&m>=(g-1)*RUTE;g++)for(let i=-g;i<=g;i++)for(let j=-g;j<=g;j+=Math.abs(i)===g||!g?1:2*g)for(const n of RUTER.get(ruteNr(X+i,Y+j))||[]){const h=Math.hypot(PKT[n][0]-x,PKT[n][1]-y);if(h<m||h===m&&n<b){m=h;b=n}}return b};
const veiAvstand=(x,y)=>{const p=PKT[naerPkt(x,y)];return Math.hypot(p[0]-x,p[1]-y)},paaVei=(x,y,r=17)=>veiAvstand(x,y)<r;
const sperret=(x,y)=>x<20||x>KW-20||y<FJELL[1]+12||y>1404||Math.abs(x-GRUVA[0])<64&&y>GRUVA[1]-62&&y<GRUVA[1]+5||((x-TJERN[0])/TJERN[2])**2+((y-TJERN[1])/TJERN[3])**2<1||STEDER.some(([a,b,w])=>Math.abs(x-a)<w/2+6&&y>b-62&&y<b+5);
// Korteste vei langs banene, med et siste lite steg bort til målet.
function finnVei(ax,ay,bx,by){const a=naerPkt(ax,ay),b=naerPkt(bx,by),D=PKT.map(()=>1e9),fra=[],ferdig=[],aapne=new Set([a]);D[a]=0;
 while(aapne.size){let n=-1;for(const q of aapne)if(n<0||D[q]<D[n])n=q;if(n===b)break;aapne.delete(n);ferdig[n]=1;for(const m of NABO[n]){if(ferdig[m])continue;const d=D[n]+Math.hypot(PKT[n][0]-PKT[m][0],PKT[n][1]-PKT[m][1]);if(d<D[m]){D[m]=d;fra[m]=n;aapne.add(m)}}}
 if(D[b]>=1e9)return[];const v=[];for(let n=b;n!=null;n=fra[n])v.push(PKT[n]);v.reverse();const h=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 if(v.length>1&&h([ax,ay],v[1])<=h(v[0],v[1])+2)v.shift();if(v.length>1&&h([bx,by],v[v.length-2])<=h(v[v.length-1],v[v.length-2])+2)v.pop();v.push([bx,by]);return v}
// Gullvogna ved gruva fylles på fem minutter. Den venter på deg, og renner aldri over.
const VOGNTID=300e3,vognFull=(d,now)=>clamp01((now-d.vogn)/VOGNTID);
function tomVogn(d,now){const m=vognFull(d,now);if(m<.2)return 0;d.vogn=now;d.v++;return m}
const helt=d=>d.fam[d.hvem]?d.hvem:-1;
