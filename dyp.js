// Dypet: du tar heisen ned og graver selv. Ren logikk, ingen DOM.
// Brettet er 9 ruter bredt og 150 dypt, i seks lag på 25. Hver tur er ny, og alt du finner, får du beholde.
const DW=9,DLAG=25,DBUNN=150,T_TOM=0,T_JORD=1,T_STEIN=2,T_MALM=3,T_OLJE=4,T_KRUTT=5,T_FUNN=6;
// [navn, hardhet, verdi av én klump, hva klumpene heter, jord, mørk jord, malm]
const DYPLAG=[['Kjelleren',0.34,1,'kobberknapper','#a8683c','#8a5236','#ff9d5c'],['Leira',1.7,2.4,'sølvskjeer','#b06a5a','#94524a','#dfe8f2'],['Krystallsalen',8.5,5.76,'krystaller','#5b6fb5','#46579a','#8ff0ee'],['Ostegangen',42.5,13.8,'brunost','#d9a441','#b98430','#a8622f'],['Kontoret',212.5,33.2,'binders av gull','#6f8f86','#58766e','#ffcb2e'],['Ekkoets hall',1062,79.6,'stjernestøv','#4a3568','#392850','#ffe58f']];
// [id, navn, hva den gjør, høyeste nivå, startpris, prisen ganges med]
const DYPOPP=[['hakke','Hakke','Graver raskere',20,10,2.24],['olje','Olje','Lampa varer lenger',12,20,2.6],['sekk','Sekk','Alt er verdt mer',16,28,2.4],['sko','Støvler','Du går raskere',6,20,3.4],['lykt','Lykt','Du ser lenger i mørket',5,15,4],['flaks','Nese for malm','Mer malm i fjellet',6,40,4.2],['armer','Lange armer','Graver litt på sidene også',4,150,7],['krutt','Dynamitt','Ett smell til per tur',5,90,5],['gunnar','Gunnar','Sparker løs malm for deg',5,400,6],['hund','Hundenese','Flere rare ting å finne',4,250,7],['kaffe','Kaffe','En kjapp start på turen',4,120,6]];
// Fire rare ting i hvert lag. [navn, hva lappen sier]
const DYPFUNN=[['Et syltetøyglass','Merket «1924». Smaker fortsatt av «1923».'],['Den andre sokken','Alle har lurt. Nå vet vi.'],['En nøkkel','Den passer til ingenting. Den har prøvd.'],['Bestemors radio','Spiller bare værmeldinger. Fra i går.'],
['En sint leirkrukke','Den ble laget sånn. Ingen har sagt unnskyld.'],['Et fotavtrykk','Størrelse 46. Peker oppover. Det er bra.'],['En skje som er en gaffel','Den vil ikke snakke om det.'],['En hårføner av stein','Fra før strømmen. De var optimister.'],
['En krystall som nynner','Alltid refrenget. Aldri verset.'],['Et speil som er litt tregt','Du ser deg selv fra i stad.'],['En frossen nys','Ikke tin den innendørs.'],['En pingvin av glass','Den er på gjennomreise.'],
['Verdens eldste brunost','Den har fått egen personlighet og stemmerett.'],['En ostehøvel for kjemper','Brukt én gang. Det holdt.'],['En mus med doktorgrad','Avhandlingen handlet om hull.'],['En oppskrift','«Ta det du har. Håp.»'],
['Skjema 7B','Søknad om å få skjema 7A.'],['En stresset plante','Den har ikke hatt ferie siden 1988.'],['En kaffekopp','Det står «Verdens nest beste sjef».'],['Et møte','Det pågår fortsatt. Ikke forstyrr.'],
['Et «hallo» i en boks','Ubrukt. Spart til noen kom.'],['Halve månen','Den andre halvparten er ute i kveld.'],['En stein som lytter','Den bruker litt tid på å svare. Omtrent ni tusen år.'],['Svaret','Det står «ja». Spørsmålet mangler.']];
// Ekkoet snakker én gang når du når et nytt lag. 0 er Ekkoet, 1 er deg.
const DYPTALE=[[[1,'Hallo?'],[0,'Hallo?'],[1,'Er det noen her nede?'],[0,'… her nede.'],[1,'Det sa ikke jeg.'],[0,'Ikke jeg.']],
[[1,'Ekko!'],[0,'Ja?'],[1,'Et ekko skal gjenta det jeg sier.'],[0,'Jeg har gjort det i fire tusen år. Jeg er litt lei.']],
[[0,'Du kom lenger enn de andre.'],[1,'Hvilke andre?'],[0,'Ingen. Jeg ville bare si noe hyggelig.']],
[[0,'Ikke spis veggene.'],[1,'Jeg spiste ikke veggene.'],[0,'Du har brunost på haka.'],[1,'… det er gammel brunost.']],
[[0,'Her holdt de møter om hvor dypt det var lov å grave.'],[1,'Hva ble de enige om?'],[0,'At de skulle ha et møte til.'],[0,'Så gikk de opp for å spise lunsj. Det var i 1988.']],
[[0,'Du er nesten nede hos meg.'],[1,'Hva er der nede?'],[0,'Jeg. Og veldig god plass.'],[0,'Ingen har noen gang kommet helt ned. De roper bare, og så går de hjem.']],
[[1,'Hei. Jeg kom helt ned.'],[0,'…'],[0,'Jeg vet ikke hva jeg skal si. Ingen har sagt noe først som var til meg.'],[1,'Du trenger ikke gjenta noe.'],[0,'Kan jeg si noe helt nytt?'],[1,'Ja.'],[0,'Takk for at du kom.'],[1,'Takk for at du kom.'],[0,'Hei! Det var jo min replikk!']]];
const freshDyp=()=>({best:0,malm:0,lv:{},funn:{},sett:0,turer:0,alt:0,v:0});
const dypLv=(y,k)=>y.lv[k]||0,dypLag=r=>Math.max(0,Math.min(5,Math.floor(r/DLAG)));
const dypOpp=k=>DYPOPP.find(q=>q[0]===k),dypPris=(y,k)=>{const q=dypOpp(k),n=dypLv(y,k);return n>=q[3]?Infinity:Math.ceil(q[4]*q[5]**n)};
function dypKjop(y,k){const p=dypPris(y,k);if(!(y.malm>=p))return false;y.malm-=p;y.lv[k]=dypLv(y,k)+1;y.v++;return true}
const DYPTALL={kraft:y=>1.5**dypLv(y,'hakke'),tid:y=>24+dypLv(y,'olje')*4,verdi:y=>1.34**dypLv(y,'sekk'),fart:y=>4.6*(1+dypLv(y,'sko')*.17),syn:y=>2.1+dypLv(y,'lykt')*.75};
// Gruva oppe tjener 20 % mer for hvert lag du har nådd. De rare tingene gir 1 % hver.
const dypBonus=d=>1+(d.dyp.best>0?dypLag(d.dyp.best)*.2+(d.dyp.best>=DBUNN?.3:0):0)+Object.keys(d.dyp.funn).length*.01;
const dypStart=y=>Array.from({length:dypLag(Math.min(y.best,DBUNN-1))+1},(_,i)=>i);
function reviveDyp(o){const y=freshDyp();if(!o||typeof o!=='object')return y;y.best=Math.floor(tall(o.best,DBUNN));y.malm=tall(o.malm,1e15);y.alt=tall(o.alt,1e15);y.turer=Math.floor(tall(o.turer));y.sett=Math.min(DYPTALE.length,Math.floor(tall(o.sett)));for(const q of DYPOPP){const n=Math.min(q[3],Math.floor(tall(o.lv?.[q[0]])));if(n)y.lv[q[0]]=n}for(let i=0;i<DYPFUNN.length;i++)if(o.funn?.[i])y.funn[i]=1;return y}
// --- Én tur ---
function nyDypTur(y,lag=0,r=Math.random){const s={y,r,rader:[],x:4,y0:lag*DLAG,ry:lag*DLAG,cx:4,cy:lag*DLAG,fx:4,fy:lag*DLAG,k:1,t:DYPTALL.tid(y),tmax:DYPTALL.tid(y),gaatt:0,sekk:0,antall:0,kjede:0,kjedeT:0,nye:[],knapper:0,krutt:dypLv(y,'krutt'),gT:3,ev:[],dypest:lag*DLAG,ferdig:false,bunn:false,mot:0};dypRad(s,s.cy+30);for(let x=3;x<6;x++)for(let q=0;q<2;q++)s.rader[s.cy+q][x]={k:T_TOM};
 // Første tur har malm midt i veien, så alle får råd til den første hakka.
 if(!y.turer&&!lag)for(const [x,q] of [[4,3],[5,4],[4,5],[3,6],[4,7],[4,8],[5,9],[4,10],[4,12],[4,13]]){const c=s.rader[q][x];c.k=T_MALM;c.hp=c.m=DYPLAG[0][1]*1.2}return s}
function dypRad(s,til){const y=s.y,r=s.r,fl=dypLv(y,'flaks')*.022,hu=dypLv(y,'hund');while(s.rader.length<=Math.min(til,DBUNN)){const n=s.rader.length,l=dypLag(n),L=DYPLAG[l],rad=[];for(let x=0;x<DW;x++){const q=r();let k=T_JORD;if(n>=DBUNN)k=T_TOM;else if(q<.13+fl)k=T_MALM;else if(q<.25+fl)k=T_STEIN;else if(q<.264+fl)k=T_OLJE;else if(q<.279+fl)k=T_KRUTT;else if(q<.2815+fl+hu*.0012)k=T_FUNN;
  const hp=L[1]*(1+n%DLAG*.022)*(k===T_STEIN?2.8:k===T_MALM?1.35:k===T_FUNN?1.6:1);rad.push({k,hp,m:hp,l})}s.rader.push(rad)}}
const dypRute=(s,x,y)=>x<0||x>=DW||y<s.y0||y>DBUNN?null:s.rader[y]?.[x]||null;
function dypTa(s,x,y,hvem=0){const q=dypRute(s,x,y);if(!q||!q.k)return;const k=q.k,L=DYPLAG[q.l];q.k=T_TOM;s.ev.push(['brist',x,y,k,q.l]);
 if(k===T_MALM){s.kjede=s.kjedeT>0?Math.min(20,s.kjede+1):0;s.kjedeT=1.5;const v=L[2]*DYPTALL.verdi(s.y)*(1+s.kjede*.05)*(s.y.turer?1:2);s.sekk+=v;s.antall++;s.ev.push(['malm',x,y,v,s.kjede,hvem])}
 else if(k===T_OLJE){const p=Math.min(4,s.tmax-s.t+4);s.t+=p;s.ev.push(['olje',x,y])}
 else if(k===T_KRUTT)dypSmell(s,x,y,1);
 else if(k===T_FUNN){const l=q.l*4,m=[0,1,2,3].map(i=>l+i).filter(i=>!s.y.funn[i]&&!s.nye.includes(i));if(m.length){const i=m[Math.floor(s.r()*m.length)];s.nye.push(i);s.ev.push(['funn',x,y,i])}else{s.knapper+=2;s.ev.push(['knapp',x,y])}}}
function dypSmell(s,x,y,r){s.ev.push(['smell',x,y,r]);for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(Math.abs(a)+Math.abs(b)<r*2)dypTa(s,x+a,y+b)}
function dypKast(s){if(s.krutt<1||s.ferdig)return false;s.krutt--;dypSmell(s,s.cx,s.cy,2);return true}
function dypHogg(s,x,y,kr){const q=dypRute(s,x,y);if(!q||!q.k)return true;q.hp-=kr;if(q.hp<=0){dypTa(s,x,y);return true}return false}
// maal: [x,y] i ruter, eller null når fingeren er oppe
function dypSteg(s,dt,maal){if(s.ferdig)return;const y=s.y;s.gaatt+=dt;s.t-=dt;s.kjedeT-=dt;const kopp=s.gaatt<dypLv(y,'kaffe')*3+(dypLv(y,'kaffe')?2:0)?1.7:1,kraft=DYPTALL.kraft(y)*kopp,fart=DYPTALL.fart(y)*kopp;
 dypRad(s,s.cy+30);s.graver=null;
 if(s.k<1){s.k=Math.min(1,s.k+dt*fart);if(s.k>=1){s.fx=s.cx;s.fy=s.cy}}
 if(s.k>=1&&maal){const dx=maal[0]-s.cx,dy=maal[1]-s.cy;let rx=0,ry=0;if(Math.max(Math.abs(dx),Math.abs(dy))>.55){if(Math.abs(dx)>Math.abs(dy))rx=Math.sign(dx);else ry=Math.sign(dy);let q=dypRute(s,s.cx+rx,s.cy+ry);if(!q){if(rx){rx=0;ry=Math.abs(dy)>.55?Math.sign(dy):0}else{ry=0;rx=Math.abs(dx)>.55?Math.sign(dx):0}q=rx||ry?dypRute(s,s.cx+rx,s.cy+ry):null}
   if(q){if(rx)s.mot=rx;if(q.k){s.graver=[s.cx+rx,s.cy+ry,rx,ry];const a=dypLv(y,'armer');if(a)for(const e of [-1,1])dypHogg(s,s.cx+rx+(ry?e:0),s.cy+ry+(rx?e:0),dt*kraft*.25*a);dypHogg(s,s.cx+rx,s.cy+ry,dt*kraft)}
    if(!q.k){s.fx=s.cx;s.fy=s.cy;s.cx+=rx;s.cy+=ry;s.k=0;s.dypest=Math.max(s.dypest,s.cy)}}}}
 s.x=s.fx+(s.cx-s.fx)*s.k;s.ry=s.fy+(s.cy-s.fy)*s.k;
 const g=dypLv(y,'gunnar');if(g&&(s.gT-=dt)<0){s.gT=4.2/(1+g*.55);let b=null,m=99;for(let a=-4;a<=4;a++)for(let e=-3;e<=5;e++){const q=dypRute(s,s.cx+a,s.cy+e),h=Math.hypot(a,e);if(q?.k===T_MALM&&h<m){m=h;b=[s.cx+a,s.cy+e]}}if(b){s.ev.push(['spark',...b]);dypTa(s,...b,1)}}
 if(s.cy>=DBUNN&&s.k>=1){s.bunn=true;s.ferdig=true}if(s.t<=0){s.t=0;s.ferdig=true}}
// Opp igjen. Ingenting mistes, uansett hvordan turen gikk.
function dypFerdig(d,s){const y=d.dyp,for_=dypLag(Math.min(y.best,DBUNN-1)),ny=s.dypest>y.best;y.best=Math.max(y.best,Math.min(DBUNN,s.dypest));y.malm+=s.sekk;y.alt+=s.sekk;y.turer++;for(const i of s.nye)y.funn[i]=1;const kn=s.knapper+s.nye.length*4;d.knapp+=kn;y.v++;d.v++;return{ny,nyttLag:dypLag(Math.min(y.best,DBUNN-1))>for_,knapper:kn}}
// Hvilken samtale med Ekkoet som venter: én per lag, og den siste på bunnen
const dypTale=(y,cy)=>{const n=cy>=DBUNN?6:dypLag(cy);return n>=y.sett?n:-1};
