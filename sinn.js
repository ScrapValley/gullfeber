// Hva folk i Dalen tenker, mener, husker og trenger. Ingen DOM.
const TEMA=['lava','brunost','kommunen','skjæra','havet','dans','kaffe','regn','stillhet','gull'];
const FOR=[x=>forst(x)+' er undervurdert.',x=>`Jeg kunne snakket om ${x} hele dagen.`,x=>`Uten ${x} hadde dalen bare vært et hull.`],MOT=[x=>forst(x)+' er overvurdert.',x=>`Jeg stoler ikke på ${x}.`,x=>`Noen burde si fra om ${x}. Høyt.`],VET=[x=>`Jeg vet ikke helt hva jeg mener om ${x}.`,x=>`Jeg har aldri tenkt på ${x} før nå.`];
const ENIG=['Endelig noen som sier det!','Akkurat. Skriv det ned.','Der er vi helt på linje.'],UENIG=['Da kan vi ikke dele benk.','Det var det rareste jeg har hørt i dag.','Du har rett til å ta feil.'],SNUDD=['Hm. Nå fikk du meg til å tenke.','Jeg liker ikke at du har et poeng.'];
// Tre kapitler om livet til hver, låst opp av hjerter.
const LIV={n0:['Jeg flyttet hit for å slappe av i ett år. Det var for tretti år siden, og jeg har fortsatt ikke satt meg.','Mannen min plantet det første treet. Jeg vanner det først hver morgen, før kaffen.','Jeg redd for at hagen dør med meg. Så så jeg deg høste. Nå sover jeg godt.'],
n1:['Alt jeg eier, har jeg satt på dette vaskeverket. Pluss en bøtte jeg har lånt.','Faren min lette etter gull hele livet. Han fant elleve gram. Han lo da han fortalte det.','Jeg tror ikke jeg leter etter gull lenger. Jeg liker bare å høre maskinen gå.'],
n2:['Jeg hvisker fordi det høres viktigere ut. Prøv selv.','Den første saken min var min egen lue. Jeg satt på den.','Jeg løser saker fordi jeg vil at ting skal gi mening. Det gjør de sjelden. Men folk hører på.'],
n3:['Jeg har aldri stjålet noe. Ting blir bare med.','Jeg har sju utbetalte bøter. Muldyret har elleve.','Jeg vil egentlig åpne et drosjeselskap. Et ærlig et. Ikke si det til noen.'],
n4:['Jeg innreder når jeg er lei meg. Derfor er hytta så fin.','Jeg flyttet sytten ganger som barn. Nå flytter jeg bare sofaen.','Det fineste i hytta er ikke en ting. Det er at noen kommer på besøk.'],
n5:['Jeg har falt mer enn noen i dalen. Det betyr at jeg har reist meg mest.','Jeg var redd for høyder. Så bygde jeg løypa lavt og sa at bakken var lava.','Jeg trenger ikke vinne. Men si at jeg sa det, så nekter jeg.'],
n6:['Jeg har øvd på den samme dansen i fire år. Den varer i tolv sekunder.','Ingen så på da jeg begynte. Det var da jeg danset best.','Jeg skal slutte å telle hvem som ser på. I morgen. Eller etter denne.'],
n7:['Jeg abonnerte i 2015 og har ventet siden. Jeg har pakket med matpakke.','Videoene fikk meg til å le et år da jeg ikke lo så mye.','Jeg ville bare si takk. Så ble jeg boende.'],
n9:['Jeg startet radioen fordi det var så stille etter klokka ni.','Folk ringer om naboer og lefser. Så blir det stille i røret. Da begynner den ekte samtalen.','Jeg har ingen gode råd. Jeg bare legger ikke på.'],
n12:['Jeg har fisket i tjernet i nitten år. Jeg har fått åtte fisk og veldig god tid.','Broren min sier at jeg burde få meg en jobb. Han sitter inne hele dagen.','Jeg slipper de fleste ut igjen. Ikke si det til fisken.'],
n13:['Kafeen skulle hete Kafé Ro. Så åpnet vi.','Jeg lærte å lage mat av bestemor. Hun brant alt, men folk ble sittende.','Det beste jeg vet, er når noen blir igjen etter at koppen er tom.'],
n14:['Museet startet med én stein. Den var ikke engang gammel.','Jeg skriver en lapp til alt. Ting uten lapp blir så fort glemt.','Den fineste gjenstanden står ikke utstilt. Det er en tegning fra en unge som kom innom.'],
n15:['Jeg har aldri gått meg bort. Kartet har gått feil.','Som liten tegnet jeg kart hjem fra skolen, i tilfelle noen flyttet huset.','Det mest nyttige kartet jeg har laget, er til en venn. Det viser hvor nøkkelen ligger.'],
n10:['Iiiih.','Iiih iih. Iiih.','Iih. (Han ser på pumpa. Så ser han på deg.)']};
LIV.n0[2]='Jeg var redd for at hagen skulle dø med meg. Så så jeg deg høste. Nå sover jeg godt.';LIV.n3[1]='Jeg har sju ubetalte bøter. Muldyret har elleve.';LIV.n7[0]='Jeg abonnerte i 2015 og har ventet siden. Med matpakke.';
const KAPKRAV=[1,3,6];
const TORR=['Gummistøvler? Det er jo sol.','Kommer det flom, eller er det mote?','Fine støvler. Hvor er båten?'],VAAT=['Jeg har våte sokker. Begge to.','Hvorfor lo jeg av støvlene dine?','Splæsj. Splæsj. Dette er livet mitt nå.','Du er tørr på beina. Jeg hater at du hadde rett.'];
const TINGER=[['en lefse','lefsa'],['et brev','brevet'],['et syltetøyglass','syltetøyet'],['en skrue','skruen'],['en hatt','hatten'],['en brunost','brunosten'],['en trompet','trompeten'],['et bilde av en stein','steinbildet']];
const FINNSTED=[[502,300,'nær gruva'],[940,650,'ved østbrua'],[60,1040,'på vestveien'],[938,1230,'på østveien'],[498,1150,'nord for brygga'],[80,1322,'borte ved lavaen'],[720,452,'mot pumpehuset'],[60,850,'vest for hytta'],[1060,764,'like over til østsida'],[1846,640,'helt øst'],[1378,1080,'i skogen ved kafeen'],[1250,430,'på fjellveien i øst']];
const lagMening=(d,id)=>d.men[id]=d.men[id]||TEMA.map((_,i)=>{let h=7;for(const c of id)h=(h*31+c.charCodeAt(0))%9973;return(h*(i+3)*17+i*i*5)%7-3});
const mene=(v,x,r)=>velg(v>0?FOR:v<0?MOT:VET,r)(x),husk=(a,t)=>{a.minne=[t,...(a.minne||[])].slice(0,4)};
// En samtale om et tema. Venner påvirker hverandre, uvenner skyves lenger fra hverandre.
function temaPrat(s,d,x,y,f,r){const i=Math.floor(r()*TEMA.length),t=TEMA[i],a=lagMening(d,x.id),b=lagMening(d,y.id),va=a[i],vb=b[i],l=[[x,mene(va,t,r)]];let dr=0;
 if(va*vb>0){l.push([y,velg(ENIG,r)],[x,velg(GODT,r)]);dr=1}
 else if(!va||!vb){l.push([y,mene(vb,t,r)]);if(!vb)b[i]=Math.sign(va);dr=r()<.6?1:0}
 else if(f>=2||r()<.3){l.push([y,mene(vb,t,r)],[x,'Tenk deg om, da.'],[y,velg(SNUDD,r)]);b[i]+=Math.sign(va);dr=1}
 else{l.push([y,velg(UENIG,r)],[x,velg(SURT,r)]);b[i]=Math.max(-3,Math.min(3,vb+Math.sign(vb)));dr=-1}
 const o=dr<0?'Vi ble uenige.':'Det var en fin prat.';husk(x,`Jeg snakket med ${y.navn} om ${t}. ${o}`);husk(y,`${x.navn} ville snakke om ${t}. ${o}`);return[l,dr]}
function hilsen(s,d,a,{stovler,regn},r=Math.random){if(regn&&stovler&&r()<.7)return VAAT[r()<.5?3:1];if(regn&&r()<.6)return velg(VAAT.slice(0,3),r);if(stovler&&!regn&&r()<.3)return velg(TORR,r);
 const k=BEHOV.reduce((m,b)=>a.b[b]>a.b[m]?b:m);return r()<.5?smaa(a,r):NOED[k]}
function tanke(s,d,a,meg,r=Math.random){const n=s.ag.filter(b=>b!==a&&b.id!==a.id).map(b=>[b,forhold(d,a.id,b.id)]).sort((p,q)=>Math.abs(q[1])-Math.abs(p[1]))[0],l=[];
 if(a.minne?.length)l.push(velg(a.minne,r),a.minne[0]);if(a.rykte)l.push((a.rykte.ledd>1?'Dette er helt sant: ':'Har du hørt det? ')+ryktTekst(a.rykte,meg));if(n&&Math.abs(n[1])>1)l.push(n[1]>0?`${n[0].navn} og jeg har blitt gode venner.`:`${n[0].navn} og jeg snakker ikke sammen. Jeg savner det litt. Ikke si det.`);l.push(`Akkurat nå? Jeg ${hvorEr(a).replace(/^er /,'er ').replace(/^skal/,'skal')}. Lengre enn det planlegger jeg ikke.`);return velg(l,r)}
// Sideoppdrag lages av det som faktisk skjer mellom folk.
function lagSide(s,d,a,r=Math.random){const andre=s.ag.filter(b=>b!==a&&b.id[0]==='n'),sur=andre.find(b=>forhold(d,a.id,b.id)<=-2),v=r();
 if(r()<.42){const g=velg(GJORE.filter(q=>q[0]!=='kafe'||a.id!=='n13'),r);return{t:'gjor',fra:a.id,k:g[0],n:g[1],ved:d.tell[g[0]]||0}}if(sur&&v<.6)return{t:'megle',fra:a.id,til:sur.id};if(v<.4)return{t:'bud',fra:a.id,til:velg(andre,r).id,ting:Math.floor(r()*TINGER.length)};
 const dy=ARTER.filter(q=>d.dyrt[q[0]]&&q[0]!=='sommer');if(v<.6&&dy.length)return{t:'dyr',fra:a.id,dyr:velg(dy,r)[0]};return{t:'finn',fra:a.id,ting:Math.floor(r()*TINGER.length),sted:Math.floor(r()*FINNSTED.length)}}
const navnTil=id=>VANER[+id.slice(1)]?.[0]||'Noen',artNavn=k=>ARTER.find(a=>a[0]===k)[1].toLowerCase();
// [det som telles, antall, spørsmålet, kort tekst, takken]
const GJORE=[['fisk',2,'Jeg har så lyst på fisk. Kan du dra opp to? Helst med ansikt.','fang 2 fisker','Den ene ligner på onkelen min. Perfekt.'],['hogst',2,'Kan du høste litt for meg? Jeg har lovet bort en suppe.','høst 2 ganger','Så friske! Suppa er reddet. Gjestene er mer usikre.'],['dans',1,'Jeg våger ikke danse alene. Kan du ta en sang først?','dans en sang','Jeg så deg! Nå tør jeg også. I morgen.'],['kafe',1,'Kalle trenger avløsning. Han serverte nettopp en serviett.','ta en vakt på kafeen','Kalle fikk hvile. Han sov i vaffelrøra.'],['skatt',1,'Jeg drømte om en skatt. Kan du sjekke om drømmen stemmer?','finn en skatt','Jeg visste det! I drømmen var du en hest, men ellers likt.'],['hakk',40,'Fjellet er for stille. Kan du hakke litt?','hakk 40 ganger i fjellet','Sånn ja. Nå sover jeg bedre.'],['radio',1,'Kan du svare en innringer? Det er sikkert mora mi.','svar en innringer','Det var mora mi. Hun likte deg best.'],['kok',1,'Magen min snakker høyere enn meg. Kan du koke noe?','kok en rett på tunet ditt','Det luktet helt hit! Naboen kom også. Og hans nabo.'],['sank',6,'Jeg trenger inspirasjon fra naturen. Uten å gå ut.','sank 6 ting ute','Naturen var akkurat som jeg husket den. Ute.'],['snekre',1,'Jeg liker lyden av hammer. Kan du snekre litt?','snekre en ting til tunet','Vakker lyd. Den siste skruen gråt jeg litt av.'],['tur',1,'Hundene ser så triste ut. Kan du gå en tur med dem?','gå en hundetur','De kom tilbake med gjørme og livsglede.']];
const gjorAv=q=>GJORE.find(g=>g[0]===q.k);
const sideSpor=q=>q.t==='gjor'?gjorAv(q)[2]:q.t==='megle'?`${navnTil(q.til)} og jeg er uvenner. Kan du si at jeg er lei meg? Jeg tør ikke selv.`:q.t==='bud'?`Kan du gi ${TINGER[q.ting][0]} til ${navnTil(q.til)}? Ikke spør hvorfor.`:q.t==='dyr'?`Jeg bekymrer meg for dyrene. Kan du klappe og hilse fra meg? Jeg tenker på: ${artNavn(q.dyr)}.`:`Jeg har mistet ${TINGER[q.ting][0]} ${FINNSTED[q.sted][2]}. Kan du finne den tingen?`;
const sideTekst=q=>q.ok?`Gå tilbake til ${navnTil(q.fra)}`:q.t==='gjor'?`For ${navnTil(q.fra)}: ${gjorAv(q)[3]}`:q.t==='megle'?`Si unnskyld til ${navnTil(q.til)} fra ${navnTil(q.fra)}`:q.t==='bud'?`Gi ${TINGER[q.ting][1]} fra ${navnTil(q.fra)} til ${navnTil(q.til)}`:q.t==='dyr'?`Klapp for ${navnTil(q.fra)}: ${artNavn(q.dyr)}`:`Finn ${TINGER[q.ting][1]} til ${navnTil(q.fra)} ${FINNSTED[q.sted][2]}`;
const sideMaal=q=>q.ok?q.fra:q.til||null;
function sideFerdig(s,d,q){const i=d.side.indexOf(q);if(i<0)return null;d.side.splice(i,1);d.sideN++;d.knapp+=3;d.venn[+q.fra.slice(1)]+=4;if(q.til){d.venn[+q.til.slice(1)]+=2;d.rel[relN(d,q.fra,q.til)]=q.t==='megle'?3:Math.min(9,forhold(d,q.fra,q.til)+1)}
 const a=s.ag.find(a=>a.id===q.fra);if(a)husk(a,'Du hjalp meg. Det glemmer jeg ikke.');hend(d,'side');d.v++;return q.t==='gjor'?gjorAv(q)[4]:q.t==='megle'?'Sa de det? Jeg er lei meg selv også. Takk.':q.t==='bud'?`Å! ${forst(TINGER[q.ting][1])}! Den har jeg ventet på siden mandag.`:q.t==='dyr'?'Hilste de tilbake? Nei, ikke si det. Jeg tror de gjorde det.':`${forst(TINGER[q.ting][1])}! Jeg hadde nesten kjøpt min egen tilbake av Skjæra.`}
const vaskSide=q=>q&&['bud','megle','dyr','finn','gjor'].includes(q.t)&&(q.t!=='gjor'||gjorAv(q)&&q.n>0&&q.ved>=0)&&LIV[q.fra]&&(q.til==null||LIV[q.til])&&(q.t!=='bud'&&q.t!=='megle'||q.til)&&(q.t!=='bud'&&q.t!=='finn'||TINGER[q.ting])&&(q.t!=='finn'||FINNSTED[q.sted])&&(q.t!=='dyr'||ARTER.some(a=>a[0]===q.dyr));
// Hemmeligheter: [nøkkel, navn, hint, det som skjer]
const EGG=[['statue','Statuen som nøs','Muldyret på torget liker ikke å bli kilt. Prøv lenge nok.','Statuen nøs. Ingen vil tro deg.'],
['hunder','Tre klapp på ti sekunder','Tre haler, to hender, ti sekunder.','Alle tre hundene ble klappet samtidig. Nesten. De krever mer.'],
['skjaere','Skjæra snakker','Hun på butikktaket tåler mye. Men ikke fem ganger.','«Greit! Ta knappene. De var dine.»'],
['stjerne','Stjerneskuddet','Stå ytterst på brygga når det er mørkt.','Et stjerneskudd! Du ønsket deg noe. Gunnar ønsket seg en gulrot.'],
['brunost','Flytende brunost','Bekken gjemmer på en rar hemmelighet. Trykk på den.','En brunost fløt forbi. Den hadde det travelt.'],
['katter','Kattemøtet','Vær der når begge kattene møtes.','Kattemøte. Du er ikke invitert, men du får bli stående.'],
['pumpe','To gamle kjente','Gunnar går av og til hjem til pumpa. Bli med ham.','Gunnar la hodet mot pumpa. Den gikk litt jevnere etterpå.'],
['orm','Skrapsormen','Noe bor i tjernet. Det liker ikke å bli prikket på.','Skrapsormen stakk opp hodet, sa «hallo» og ble flau.'],
['par','Et helt par','Fisk opp to ting som hører sammen.','Begge støvlene! Noen kan endelig gå hjem.'],
['stovler','Tørr på beina','Gå tur i regn med riktig fottøy.','Alle andre har våte sokker. Du sier ingenting. Du bare smiler.']];
function finnEgg(d,k){if(d.egg[k])return null;d.egg[k]=1;d.knapp+=5;d.v++;return EGG.find(e=>e[0]===k)}
// Regnbyger følger klokka, så de er like for alle og trenger ingen lagring.
function regnNaa(ms){const p=ms/1000/240,n=Math.floor(p),q=p-n;return(n*7919+3)%5===0?Math.max(0,Math.min(1,Math.min(q/.06,(1-q)/.06))):0}
