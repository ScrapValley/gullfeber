// Småpraten i Dalen: hva folk sier for seg selv om været, døgnet, stedet og deg, og hva bestemte par snakker om. Ingen DOM.
const KOMMENTAR={
 vind:['Hatten min! Den dro uten meg!','Det blåser så skjegget får egen mening.','Vinden kommer fra øst. Den vil tilbake.','Hold fast i høna!','Jeg går rett frem, men jeg kommer dit borte.','Frisk luft! Veldig mye av den!'],
 sno:['Det snør! Eller så har himmelen flass.','Snø er bare regn med god tid.','Jeg fanget et snøfnugg. Det var likt alle de andre.','Kaldt på nesa. Varmt i støvlene. Perfekt.','Noen har laget en snøengel. Den ligner et muldyr.','Snø på taket, kaffe i koppen.'],
 vinter:['Frossen dal, varm vaffel.','Jeg har tre gensere på. Den innerste er en vaffel.','Se, pusten min! Den går tur uten meg.'],
 vaar:['Kjenner du lukta? Våren har parkert.','Trærne har fått blomster. Jeg har fått allergi.','Alt spirer. Også skjegget til Steinar.'],
 sommer:['Så varmt at brunosten vurderer å bli saus.','Sommer! Jeg har brettet opp det ene buksebeinet.','I dag bader jeg. I skyggen.'],
 host:['Se på fargene! Trærne har pusset opp.','Et blad falt på meg. Jeg tar det personlig.','Høst er bare sommer med genser.'],
 mat:['{meg}, lukter det mat fra tunet ditt?','Jeg drømte om en rett i natt. Spør meg hva jeg liker!','Noen må finne opp en ny vaffel. Kanskje deg, {meg}?'],
 regn:['Det regner. Eller lekker himmelen? Ring Steinar.','Jeg elsker regn. Fra innsiden.','Paraplyen min er bare en hatt med ambisjoner.','Nå vanner det seg selv. Endelig litt innsats.','Er det vått ute, eller er det bare meg?','Håret mitt har gitt opp.','Dette er ikke regn. Dette er dugg med dårlig dømmekraft.','Alle lo av gummistøvlene. Hvem ler nå?'],
 etter:['Det sluttet! Hvem skal vi takke?','Kjenn den lukta. Våt jord og våt kommune.','Nå kommer meitemarkene ut. Vær høflig.','Tørt igjen. Sokkene mine har ikke hørt det ennå.'],
 morgen:['God morgen! Er det for tidlig for vaffel?','Jeg har stått opp. Resten får komme av seg selv.','Morgenstund har gull i munn. Jeg fant bare en tann.','Så stille det er. Hvem har gjort noe galt?','Ny dag, samme hull.'],
 dag:['Fint lys i dag. Nesten så man vil gjøre noe.','Jeg skulle bare en tur. Det var for tre timer siden.','Solen skinner på alle. Også på dem som ikke har betalt.','Hvis noen spør, så jobber jeg.','Hørte du det? Nei? Bra.'],
 kveld:['Se på himmelen! Den har samme farge som brunost.','Nå blir alt gull. Gratis. Ikke si det til Steinar.','Den beste timen på dagen. Den varer i to minutter.','Snart kveld. Jeg har fått gjort nesten ingenting. Deilig.'],
 natt:['Så mange stjerner. Hvem støvsuger der oppe?','Ildfluene er ute. De har lampe med seg hjemmefra.','Jeg får ikke sove. Månen ser på meg.','Hysj. Hønene sover. Den ene snorker.','Det er natt. Bare rare folk er ute nå. Hei!','Mørkt i dag. Altså i natt.'],
 vann:['Hører du bekken? Den har aldri spurt om lønn.','Jeg så en fisk. Den så meg også.','Vannet er helt klart. Det er jeg som er litt uklar.'],
 hav:['Havet! Det er bare en veldig stor dam uten skilt.','Her kunne jeg stått i timevis. Det gjør jeg også.','Bølgene kommer tilbake hver gang. Fint gjort.'],
 fjell:['Fjellet har ligget der hele livet. Latsabb.','Det rumler. Er det fjellet eller magen min?','Tynn luft her oppe. Jeg puster ekstra.'],
 deg:['Hei, {meg}!','Der går {meg}. Se naturlig ut.','{meg}! Fine hunder. Er alle dine?','Å, {meg}! Jeg skulle akkurat si noe. Nå glemte jeg det.','{meg} er ute og går. Da blir det en bra dag.','Hils på Gunnar fra meg, {meg}!'],
 fest:['Har du øvd på dansen til Skrapfesten?','Jeg har pyntet hatten. Den er klar for fest.','Paragraf fire? Jeg har lest den. Den er kort og sur.','Parkeringsplass? Her? Over min døde vaffel.'],
 redd:['Tenk at vi reddet hele dalen. Med suppe.','Gråsten danser som en parkeringsplass. Men han danser.','Det er fest i kveld også. Det er det fine med å vinne.'],
 natur:['Hun der sauen så rart på meg. Jeg så rart tilbake.','Kattene bestemmer her. Vi andre leier.','Noen har gått i blomsterbedet. Det var meg.','Trærne har vokst. Eller så har jeg krympet.']};
// Det folk sier mens de holder på med noe
const VEDSIDEN={jobb:{n0:['Drikk, små venner. Nei, ikke du, snegle.','Denne gulroten har holdning.'],n1:['Venstre. Nei, det andre venstre.','Én skrue til overs. Det er enten bra eller veldig ille.'],n2:['Fotspor. Størrelse muldyr.','Alle er mistenkt. Særlig benken.'],n3:['Jeg vasker vogna. Fingeravtrykkene må bort. Støvet, mener jeg.'],n4:['Litt til venstre. Perfekt. Vi begynner på nytt.','Kan man tapetsere en katt? Jeg spør for en katt.'],n5:['Opp, ned, au. Opp, ned, au.','Denne lavaen trenger ny maling.'],n6:['Fem, seks, sju, muldyr!','Hofta sier ja, kneet sender brev.'],n7:['Oppdater. Oppdater. Oppdater.','Først! … Vent, det er ingen video.'],n9:['Test, test. Kaffe, kaffe.','No har me fire lyttarar. Tre er høner.'],n10:['Iiih.'],n12:['Kom da, vennen. Jeg skal bare snakke.','Stille. Nå tenker den.'],n13:['Bord to vil ha regningen. Bord to er meg.','Vaffelen er formet som Norge. Omtrent.'],n14:['Lapp på. Lapp av. Riktig lapp på.','Dette er fra fortiden. Det er også støvet.'],n15:['Hmm. Dalen er bredere enn arket.','Jeg tegner deg inn. Du ble en busk.']},
 kaffe:['Sterk nok til å holde skjeen stående.','Påfyll? Alltid påfyll.'],kafe:['Jeg tar det vanlige. Hva er det?','Vaffel til meg. Og én til meg.'],dans:['Se på armene! Nei, ikke de. DE!','Jeg danser som ingen ser på. De ser på.'],lop:['Så varm den lavaen ser ut i dag.','Jeg hopper i morgen. Sa jeg i går også.'],brygge:['Kom til meg, hatt.','Noe nappet! Det var brygga.'],fiske:['Her er det stort. Det kjenner jeg i støvelen.','Fisken er ute til lunsj.'],baal:['Hvem har tatt den siste marshmallowen? Hvorfor ser alle på meg?','Det var en gang et hull. Slutt.'],lek:['Min tur! Jeg er voksen, så det teller dobbelt.'],tur:['Bare til neste sving. Så til neste.','Jeg går ikke meg bort. Jeg går meg rundt.','Skogen lukter grønt i dag.'],blomst:['Denne er til mamma. Denne er til muldyret.','Elsker, elsker ikke, elsker brunost.','En blå! Eller en trist hvit.'],vasse:['KALDT! Deilig! KALDT!','En krabbe hilste. Med klypa.'],bad:['Femten minutter til. Så er jeg suppe.','Badeanda har reservert plassen min.'],benk:['Her sitter jeg godt. Ikke be meg om noe.','Benken har hørt alt. Den sier ingenting.'],gull:['Glimtet det? Nei, det var tanna mi.'],dyr:['Hvem er flink? Du er flink. Og du. Og du.'],krim:['Kaka forsvant klokka to. Magen rumlet klokka tre.'],kveld:['Planen er enkel. Det er derfor den er farlig.']};
// Faste samtaler mellom bestemte folk: 0 er den første i navnet, 1 er den andre.
const PAR={
 'n0-n1':[[[0,'Du skylder meg fortsatt en trillebår.'],[1,'Den er på vaskeverket. Som del av vaskeverket.'],[0,'Virker det?'],[1,'Bedre enn vaskeverket.']],[[1,'Hvorfor er gulrøttene dine sure?'],[0,'De har hørt deg synge.']]],
 'n0-n13':[[[1,'Jeg trenger flere gulrøtter.'],[0,'Til kaka?'],[1,'Til Gunnar. Han betaler best.']]],
 'n0-n4':[[[1,'Hagen din trenger puter.'],[0,'Hagen min trenger regn.'],[1,'Regnfaste puter!'],[0,'… Send meg to.']]],
 'n0-n9':[[[1,'Du må komme på radioen, Borghild.'],[0,'Hva skal jeg si?'],[1,'Det du sa til rabarbraen i går. Eg gret.']]],
 'n1-n5':[[[0,'Kan du hoppe over vaskeverket?'],[1,'Selvfølgelig.'],[0,'Kan du skru på en bolt på vei over?']]],
 'n1-n14':[[[1,'Har du noe gammelt til museet?'],[0,'Hele vaskeverket.'],[1,'Noe som virker?'],[0,'Nei.']]],
 'n2-n3':[[[0,'Hvor var du i går kveld?'],[1,'Hjemme.'],[0,'Og muldyret?'],[1,'Også hjemme. Hjemme hos noen.']],[[1,'Du følger etter meg.'],[0,'Jeg går bare samme vei. I tolv dager.']]],
 'n2-n9':[[[0,'Podkasten min har mørk stemning.'],[1,'Radioen min har ein varmeovn.'],[0,'… Kan jeg sitte hos deg?']]],
 'n2-n14':[[[0,'Denne vasen. Hvem laget den?'],[1,'Det er en bøtte.'],[0,'Og hvem vil at vi skal tro det?']]],
 'n3-n15':[[[0,'Har du et kart over bakveiene?'],[1,'Alle mine kart viser bakveiene. Uten vilje.']]],
 'n4-n6':[[[1,'Kan du pynte dansegulvet?'],[0,'Med hva?'],[1,'Lys! Farger! Noe mykt der Helmer lander!']]],
 'n5-n6':[[[0,'Dans er bare hopp uten mål.'],[1,'Hopp er bare dans uten takt.'],[0,'Skal vi møtes på midten?'],[1,'Jeg fanger deg ikke.']]],
 'n5-n12':[[[0,'Fisk står jo bare stille.'],[1,'Du har aldri stått stille i hele ditt liv.'],[0,'Jeg prøvde en gang. Det var forferdelig.']]],
 'n6-n7':[[[1,'Jeg laget en video av dansen din.'],[0,'Hvor mange så den?'],[1,'Jeg. Mange ganger. På en støttende måte.']]],
 'n7-n9':[[[0,'Er dette direkte?'],[1,'Dette er torget, vennen.'],[0,'FØRST på torget!']]],
 'n12-n13':[[[1,'Fikk du noe i dag?'],[0,'Ro i sjela.'],[1,'Kan den stekes?']],[[0,'Suppa di smakte støvel.'],[1,'Takk! Det er støvelsuppe.']]],
 'n12-n15':[[[1,'Jeg tegnet tjernet ditt.'],[0,'Det er firkantet.'],[1,'Arket var det også.']]],
 'n13-n14':[[[0,'Du satte lapp på vaffelen min.'],[1,'«Vaffel, ca. klokka ti.» Et viktig funn.'],[0,'Jeg skulle spise den.'],[1,'Ikke rør utstillingen.']]],
 'n14-n15':[[[0,'Kartet ditt henger opp ned på museet.'],[1,'Nei. Museet står opp ned under kartet.']]],
 'n0-n10':[[[0,'Er du sulten, Gunnar?'],[1,'Iiih.'],[0,'Du fikk nettopp.'],[1,'Iiiih!'],[0,'Greit. Én til.']]],
 'n4-n10':[[[0,'Stå stille, så knyter jeg sløyfa.'],[1,'(Tygger.)'],[0,'… Så lager jeg en ny.']]],
 'n1-n9':[[[0,'Kan du spille noe for vaskeverket? Det sørger.'],[1,'Kva likar det?'],[0,'Rytmisk banking.']]]};
const REGNPAR=[[[0,'Du er våt.'],[1,'Du også.'],[0,'Da er vi enige om noe.']],[[0,'Skal vi gå inn?'],[1,'Hvor?'],[0,'Akkurat. Skal vi stå her?'],[1,'Ja, det blir fint.']],[[0,'De meldte sol.'],[1,'Hvem?'],[0,'Jeg.']]];
const SNOPAR=[[[0,'Snøballkrig?'],[1,'Nei.'],[0,'(Skjuler en snøball bak ryggen.)'],[1,'Jeg ser den.']],[[0,'Tror du snøen blir liggende?'],[1,'Hvor skulle den gått?']],[[0,'Vi burde lage en snømann.'],[1,'Han kan få jobben min.']]];
const NATTPAR=[[[0,'Får du ikke sove?'],[1,'Jo, jeg sover nå.'],[0,'Unnskyld. God natt.']],[[0,'Se, et stjerneskudd!'],[1,'Hva ønsket du deg?'],[0,'Lefse. Alltid lefse.']]];
const PROBLEM=['Unnskyld! Har du tid til en liten ting?','Der er du! Jeg trenger hjelp. Ikke farlig. Litt farlig.','Du! Jeg har et oppdrag. Det er nesten lovlig.','Psst. Kan du hjelpe meg med noe?'],BARE=['Hei! Jeg ville bare si hei. Hei.','Jeg gikk hele denne veien for å si at du er fin.','Fant deg! Nå er det din tur til å lete.','Jeg hadde noe viktig å si. Det kommer tilbake. Kanskje.'];
const forpar=(a,b)=>{const na=+a.id.slice(1),nb=+b.id.slice(1);return a.id[0]!=='n'||b.id[0]!=='n'?null:na<nb?[a,b]:[b,a]};
// Ferdige linjer til en samtale, eller null når paret ikke har noe eget å si akkurat nå.
function parPrat(s,a,b,natt,r){const p=forpar(a,b);let l=null,x=a,y=b;if((s.regn||0)>.4&&r()<.55)l=velg(s.sno?SNOPAR:REGNPAR,r);else if(natt>.6&&r()<.3)l=velg(NATTPAR,r);else if(p&&PAR[p[0].id+'-'+p[1].id]&&r()<.7){[x,y]=p;l=velg(PAR[x.id+'-'+y.id],r)}return l&&l.map(([h,t])=>[h?y:x,t])}
function replikk(s,d,a,natt,r=Math.random){const l=[],legg=(k,n)=>l.push([KOMMENTAR[k],n]),p=s.pos,q=s.fase??.3;
 const v=VEDSIDEN[a.g];if(!a.gaar||a.g==='tur'){const e=v&&(Array.isArray(v)?v:v[a.id]);if(e)l.push([e,5])}
 if((s.vind||0)>.35)legg('vind',4);if((s.regn||0)>.3)legg(s.sno?'sno':'regn',5);else if(s.torr>0)!s.sno&&legg('etter',3);legg(natt>.5?'natt':(s.guld||0)>.35?'kveld':q<.2?'morgen':'dag',2.5);
 if(a.y>1290)legg('hav',2);else if(a.y<500)legg('fjell',1.5);if(tilLinje(a.x,a.y,BEKK)<90)legg('vann',2);
 if(p&&Math.hypot(p[0]-a.x,p[1]-a.y)<120)legg('deg',4);legg(d.saga.n>=SAGA.length?'redd':d.saga.n>0?'fest':'natur',1.2);legg('natur',.8);if(s.as)legg(s.as,1.6);legg('mat',.7);l.push([EGNE[a.id]||EGNE[a.liker]||SMAA,2]);
 let k=r()*l.reduce((m,q)=>m+q[1],0);for(const [t,n] of l)if((k-=n)<=0)return velg(t,r).replaceAll('{meg}',s.meg||'Graveren');return velg(SMAA,r)}
// Høyst to småkommentarer om gangen, så skjermen ikke fylles av bobler.
function snakkSelv(s,d,dt,natt,r){if((s.regn||0)>.3)s.torr=25;else s.torr=Math.max(0,(s.torr||0)-dt);if((s.sn=(s.sn??2)-dt)>0)return;s.sn=1.4+r()*2.2;const p=s.pos,naer=a=>!p||Math.abs(a.x-p[0])<230&&Math.abs(a.y-p[1])<330;
 if(s.ag.filter(a=>a.si&&!a.prat&&naer(a)).length>1)return;const l=s.ag.filter(a=>!a.borte&&!a.inne&&!a.prat&&!a.hend&&!a.si&&!(a.vent>5)&&!(a.sagt>s.t)&&naer(a));if(!l.length)return;const a=velg(l,r);a.sagt=s.t+16+r()*14;si(a,replikk(s,d,a,natt,r),3.6)}
// Av og til er det folkene som finner deg, ikke omvendt.
function oppsok(s,d,dt,r=Math.random){const p=s.pos;if(!p)return null;let a=s.ag.find(a=>a.g==='deg'&&!a.hend);
 if(a){if(a.prat||a.vent>0)return null;if(Math.hypot(a.x-p[0],a.y-p[1])<62){a.vei=[];a.gaar=false;a.f=p[0]<a.x;a.vent=8;a.g='kaffe';a.gjor=0;si(a,velg(a.tilbud?PROBLEM:BARE,r),6);return a}if(!a.vei.length){if((a.proev=(a.proev||0)+1)>3){a.g='tur';a.gjor=0}else a.vei=finnVei(a.x,a.y,...PKT[naerPkt(...p)])}return null}
 if((s.sok=(s.sok??22)-dt)>0)return null;s.sok=50+r()*45;const l=s.ag.filter(a=>a.id!=='n10'&&!a.borte&&!a.inne&&!a.prat&&!a.hend&&!(a.vent>0)).map(a=>[a,Math.hypot(a.x-p[0],a.y-p[1])-(a.tilbud?200:0)]).filter(q=>q[1]<420).sort((a,b)=>a[1]-b[1]);if(!l.length)return null;a=l[0][0];a.g='deg';a.proev=0;a.gjor=6;a.vei=finnVei(a.x,a.y,...PKT[naerPkt(...p)]);return null}
