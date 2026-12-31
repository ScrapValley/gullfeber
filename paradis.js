// Dalen utvikler seg: byggverk fra brukthandelen, dyr som flytter inn når de trives, og glimt på bakken. Ingen DOM.
// [nøkkel, navn, pris, hva Skjæra sier om det, x, y]
const BYGG=[
 ['lykt','Gatelykter',4,'Lyser om natta. Fant dem i en annen dal.',531,690],
 ['blomst','Blomsterbed',5,'Sommerfugler liker dem. Jeg liker sommerfuglene. De er blanke.',565,812],
 ['benk','Benker',6,'Helt nye. De har bare vært sittet på av deg.',566,704],
 ['bie','Bikuber',8,'Tre kuber. Biene er med på kjøpet, enten du vil eller ikke.',372,672],
 ['dam','Andedam',10,'Vannet er brukt, men bare av fisk.',405,1238],
 ['kiosk','Vaffelkiosk',12,'Gratis lukt. Vaflene står folk i kø for.',430,906],
 ['baal','Bålplass',12,'Folk samles her når det blir mørkt.',650,1396],
 ['lek','Lekeplass',14,'For barn i alle størrelser. Kommunen sier nei. Jeg hører dårlig.',600,1262],
 ['pav','Musikkpaviljong',18,'Da får dalen en melodi til. Gunnar spiller triangel.',608,884],
 ['fyr','Fyrtårn',24,'Det sto bare der. På en holme. Med folk i.',884,1462],
 ['molle','Vindmølle',30,'Lager strøm til skiltet mitt. Skiltet sier STENGT.',1236,1092],
 ['bad','Badestamp',34,'Varmt vann. Ikke spør hvordan det ble varmt.',1690,470],
 ['teleskop','Stjernekikkert',38,'Gjennom den ser du fremtiden. Den er liten og rund.',1300,372],
 ['hjul','Pariserhjul',90,'Fra toppen ser du alt jeg har solgt deg.',1712,1190],
 ['statue','Statue av deg',150,'Den er av gull. Nesten. Den er av noe gult.',1130,962],
 ['ballong','Luftballong',40,'Kurven er min gamle. Gullet i bunnen er ikke ditt.',500,420]];
const byggeAv=k=>BYGG.find(b=>b[0]===k),antBygg=d=>Object.keys(d.bygg).length,sumHj=d=>d.venn.reduce((s,v)=>s+hjerter(v),0);
// [nøkkel, art, antall, hjem x, y, rekkevidde, krav, hint, beskjed, fart]
const ARTER=[
 ['hone','Høner',3,300,1070,60,()=>true,'','Tre høner eier plassen ved låven. De lar deg gå forbi.',20],
 ['kanin','Kaniner',2,360,810,60,d=>(d.tell.hogst||0)>=2,'Kommer når det er høstet to ganger i hagen.','To kaniner har flyttet inn. Borghild teller gulrøtter.',38],
 ['sau','Sauer',4,430,1050,55,d=>sumHj(d)>=4,'Kommer når dere har fire hjerter til sammen i dalen.','Fire sauer har flyttet inn. Alle følger den som ikke vet veien.',18],
 ['sommer','Sommerfugler',5,600,800,130,d=>!!d.bygg.blomst,'Kommer når dalen har blomsterbed.','Sommerfuglene er her! Skjæra følger nøye med.',30],
 ['and','Ender',3,405,1236,36,d=>!!d.bygg.dam,'Trenger en dam.','Tre ender har inntatt dammen. De har ikke bestilt.',14],
 ['pinn','Pinnsvin',1,640,1010,70,d=>!!d.bygg.benk,'Liker å bo under en benk.','Et pinnsvin har flyttet inn under benken. Sett deg forsiktig.',12],
 ['rev','Rev',1,720,610,80,d=>sumHj(d)>=10,'Kommer når dere har ti hjerter til sammen.','En rev har flyttet inn. Den påstår at den er en busk.',34],
 ['ugle','Ugle',1,800,618,1,d=>!!d.bygg.lykt&&d.sak>=1,'Trenger gatelykter og en løst sak.','En ugle sitter på arkivtaket. Den vet hvem som gjorde det.',0],
 ['raa','Rådyr',2,860,850,60,d=>antBygg(d)>=5,'Kommer når dalen har fem ting fra brukthandelen.','To rådyr har flyttet inn. De later som de ikke ser deg.',30],
 ['sel','Sel',1,600,1456,50,d=>(d.tell.tur||0)>=2,'Dukker opp etter to hundeturer.','En sel ligger ved brygga. Den har fått jobb som badevakt.',12],
 ['elg','Elg',1,690,545,40,d=>nivaa(d)>=3,'Kommer bare til et ekte paradis.','ELGEN ER HER. Den vet ikke at den er en attraksjon.',10],
 ['gris','Griser',3,1450,1110,60,d=>(d.tell.kafe||0)>=2,'Kommer når det har ligget nok smuler ved kafeen.','Tre griser har åpnet restavdeling bak kafeen.',20],
 ['bever','Bever',1,1300,700,44,d=>antFisk(d)>=5,'Vil se at du kan fem slags fisk.','En bever har flyttet inn ved tjernet. Den har søkt om byggetillatelse.',16],
 ['drage','Smådrage',1,1690,560,60,d=>nivaa(d)>=4,'Bor bare i en ekte eventyrdal.','EN DRAGE! Den er liten, varm og litt sjenert.',34]];
const NIVAA=['Grusplass','Grend','Idyll','Paradis','Eventyrdal'],GRENSE=[0,12,34,70,140];
const trivsel=d=>sumHj(d)+antBygg(d)*4+Object.keys(d.dyrt).length*2;
function nivaa(d){const t=trivsel(d);let n=0;while(n<4&&t>=GRENSE[n+1])n++;return n}
function kjopBygg(d,k){const b=byggeAv(k);if(!b||d.bygg[k]||d.knapp<b[2])return false;d.knapp-=b[2];d.bygg[k]=1;hend(d,'bygg');d.v++;return true}
// Nye arter flytter inn én om gangen, så hver får sitt øyeblikk.
function nyArt(d){const a=ARTER.find(a=>!d.dyrt[a[0]]&&a[6](d));if(!a)return null;d.dyrt[a[0]]={t:0,n:''};d.v++;return a}
const GLIMT=15,GLIMTTID=45e3;
// Hvert glimt har en plass langs veien og en tid det er klart igjen. Tiden går også når du er borte.
const glimtPlass=(d,i)=>{const p=PKT[(i*97+((d.plukk[i]||0)/1000|0)*31)%PKT.length];return[p[0]+(i%2?9:-9),p[1]+4]};
function plukk(d,x,y,now,r=Math.random){for(let i=0;i<GLIMT;i++){if((d.plukk[i]||0)>now)continue;const p=glimtPlass(d,i);if(Math.hypot(p[0]-x,p[1]-y)>24)continue;const f=r()<.12?finn(d,1,r):-1;if(f<0)d.knapp++;d.plukk[i]=now+GLIMTTID*(1+r()*2);return{p,f}}return null}
// Dyrene: redde til de kjenner deg. Flokkdyr holder sammen, reven sniker seg etter hønene.
function lagDyr(d,r=Math.random){const l=[];for(const a of ARTER)if(d.dyrt[a[0]])for(let i=0;i<a[2];i++)l.push({k:a[0],i,a,x:a[3]+(r()-.5)*a[5],y:a[4]+(r()-.5)*a[5]*.5,mx:a[3],my:a[4],ro:r()*4,f:r()<.5,ph:r()*6,gaar:false,glad:0,redd:0});return l}
const FLOKK={sau:1,hone:1,and:1};
function dyrSteg(l,d,dt,meg,natt=0,r=Math.random){for(const q of l){const a=q.a,t=d.dyrt[q.k]?.t||0,h=Math.hypot(meg.x-q.x,meg.y-q.y);q.ph+=dt;q.glad=Math.max(0,q.glad-dt);q.redd=Math.max(0,q.redd-dt);
  if(!a[9])continue;const sover=natt>.6&&q.k!=='pinn'&&q.k!=='rev'&&q.k!=='sel'||natt<.3&&q.k==='pinn'&&t<3;q.sover=sover&&h>70;if(q.sover||q.glad>0){q.gaar=false;continue}
  if(h<62&&meg.gaar&&t<2&&q.k!=='and'&&q.k!=='sel'&&q.k!=='sommer'){q.redd=.9;q.mx=q.x+(q.x-meg.x)/(h||1)*70;q.my=q.y+(q.y-meg.y)/(h||1)*40}
  else if((q.ro-=dt)<0){q.ro=(q.k==='sommer'?.8:2.5)+r()*5;const n=q.k==='rev'&&l.find(z=>z.k==='hone'&&z.i===0);
   if(t>=4&&h<170&&h>50&&r()<.6&&q.k!=='and'&&q.k!=='sel'){q.mx=meg.x+(r()-.5)*60;q.my=meg.y+24+r()*14}
   else if(n&&r()<.35){q.mx=n.x+46;q.my=n.y+6}
   else if(FLOKK[q.k]&&q.i&&r()<.75){const s=l.find(z=>z.k===q.k&&z.i===0);q.mx=s.mx+(r()-.5)*44;q.my=s.my+(r()-.5)*24}
   else{const v=r()*6.3,m=Math.sqrt(r())*a[5];q.mx=a[3]+Math.cos(v)*m;q.my=a[4]+Math.sin(v)*m*(q.k==='and'?.45:.55)}}
  const dx=q.mx-q.x,dy=q.my-q.y,s=Math.hypot(dx,dy);q.gaar=s>3;if(q.gaar){const f=Math.min(s,a[9]*(q.redd?3.4:1)*dt),x=q.x+dx/s*f,y=q.y+dy/s*f;if(q.k==='sommer'||!sperret(x,y)||q.k==='sel'){q.x=x;q.y=y}else q.mx=q.x,q.my=q.y;if(Math.abs(dx)>1)q.f=dx<0}
  if(FLOKK[q.k])for(const z of l)if(z!==q&&z.k===q.k){const u=q.x-z.x,v=q.y-z.y,m=Math.hypot(u,v*1.6);if(m<17&&m>.01){q.x+=u/m*dt*9;q.y+=v/m*dt*6}}}}
// Kattene følger ingen flokk. Den svarte sitter og dømmer folk, den grå klatrer på tak.
function lagKatter(){return['svart','graa'].map((k,i)=>({k,i,x:[312,820][i],y:[946,462][i],mx:0,my:0,vei:[],ro:3+i*4,gang:0,f:false,gaar:false,glad:0,tak:-1,ph:i*3}))}
function katteSteg(l,folk,dt,meg,r=Math.random){for(const q of l){q.ph+=dt;q.glad=Math.max(0,q.glad-dt);if(q.glad>0)continue;
 if(q.vei.length){gaaVei(q,58,dt);if(!q.vei.length&&q.vil>=0){q.tak=q.vil;q.vil=-1;q.x=STEDER[q.tak][0]-22;q.y=STEDER[q.tak][1]+1}continue}
 q.gaar=false;if((q.ro-=dt)>0)continue;q.ro=7+r()*14;if(q.tak>=0){[q.x,q.y]=dorTil(q.tak);q.tak=-1}
 q.vil=-1;const v=r();if(q.k==='graa'&&v<.55){q.vil=velg([0,1,2,3,4,9,10],r);q.vei=finnVei(q.x,q.y,...dorTil(q.vil))}
 else{const m=v<.75?meg:velg(folk,r)||meg;q.vei=finnVei(q.x,q.y,m.x+(r()<.5?-28:28),m.y+6)}}}
const KOSTID=12;
// Kos gir tillit. Ved 3, 6 og 10 gir arten en gave.
function kosDyr(d,q,t){const s=d.dyrt[q.k];q.glad=2.4;q.redd=0;if(!s||q.sist!=null&&t-q.sist<KOSTID)return 0;q.sist=t;if(s.t>=10)return 0;s.t++;const g={3:3,6:5,10:9}[s.t]||0;d.knapp+=g;d.v++;return g}
