// Østsida av Dalen: fisk, kafé, museum og skattekart. I tillegg ekspedisjoner for formennene. Ingen DOM.
// [navn, vekt i trekningen, vanskelighet 0-1, minste og største lengde i cm, når den biter, farge, knapper, hva den er]
const FISK=[
 ['Støvelabbor',10,.1,12,40,'','#c9a24a',1,'Bor i støvler. Betaler ikke husleie.'],
 ['Gullørret',7,.3,20,60,'','#ffcb2e',1,'Ikke av ekte gull. Vi har bitt i den.'],
 ['Sur sild',10,.15,10,28,'','#8fa9bd',1,'Den ville egentlig bli noe helt annet.'],
 ['Skattefisk',6,.35,22,22,'','#7f8f6a',1,'Alltid 22 cm. Tar 22 prosent.'],
 ['Gjeldsgjedde',5,.55,50,130,'','#6d8a4a',2,'Du låner den bare. Renten er høy.'],
 ['Brunostsvømmer',6,.3,8,24,'','#b87842',1,'Firkantet. Svømmer best i skiver.'],
 ['Direktørkrabbe',4,.5,14,45,'','#e0483f',2,'Går sidelengs i karrieren.'],
 ['Vannskrekktorsk',5,.4,30,90,'','#a98f78',2,'Takket deg for at du dro den opp.'],
 ['Hatten til Steinar',5,.05,30,30,'','#ffcb2e',1,'Han har lett siden mandag.'],
 ['Kommunal laks',4,.6,60,120,'dag','#e58aa0',2,'Biter bare i kontortida.'],
 ['Månekarpe',7,.45,30,80,'natt','#dbe3ec',2,'Lyser svakt. Sover aldri. Kjenner du deg igjen?'],
 ['Nattlampe',6,.55,15,50,'natt','#7d5ba6',2,'Har egen lampe og leser på sengekanten.'],
 ['Paraplyål',8,.45,40,110,'regn','#5fa8d9',2,'Kommer bare opp når det er like vått over vannet.'],
 ['Venstre gummistøvel',6,.2,44,44,'regn','#e0b52a',2,'Størrelse 44. Noen savner den.'],
 ['Høyre gummistøvel',6,.2,44,44,'natt','#e0b52a',2,'Den andre! Noen gikk hjem med våte sokker.'],
 ['Direktøren for tjernet',2,.85,150,240,'tolv','#2f3a63',8,'Han eier vannet du står i. Han var ikke fornøyd.']];
const antFisk=d=>FISK.filter((_,i)=>d.fisk[i]).length;
const biter=(d,f,{natt,regn})=>!f[5]||(f[5]==='natt'?natt:f[5]==='dag'?!natt:f[5]==='regn'?regn:antFisk(d)>=12);
function trekkFisk(d,v,r=Math.random){const l=FISK.map((f,i)=>[i,biter(d,f,v)?f[1]*(d.fisk[i]?1:1.6):0]);let s=r()*l.reduce((a,q)=>a+q[1],0);for(const [i,w] of l){if(!w)continue;if((s-=w)<=0)return i}return 0}
function faaFisk(d,i,r=Math.random){const f=FISK[i],cm=Math.round(f[3]+(f[4]-f[3])*Math.pow(r(),1.6)),g=d.fisk[i],ny=!g,rek=!!g&&cm>g.cm;d.fisk[i]={n:(g?.n||0)+1,cm:Math.max(cm,g?.cm||0)};const k=f[7]+(ny?2:0);d.knapp+=k;d.venn[12]+=1;if(![8,13,14].includes(i))faa(d,'fisk');hend(d,'fisk');d.v++;return{cm,ny,rek,k}}
// Museet: alt du har funnet eller fisket, kan stilles ut én gang.
const UTST=()=>[...FUNN.map((n,i)=>({k:'g'+i,n,har:d=>!!d.funn[i],h:'Dukker opp i jord, stein og langs veien.'})),...FISK.map((f,i)=>({k:'k'+i,n:f[0],har:d=>!!d.fisk[i],h:{'':'Svømmer i tjernet.',natt:'Biter bare om natta.',dag:'Biter bare om dagen.',regn:'Biter bare når det regner.',tolv:'Viser seg først når du har tatt tolv andre slag.'}[f[5]]}))];
const MUSTRINN=[[5,10,'Museet har fått et tak.'],[12,20,'Kommunen har vært på besøk. De ble imponert, og så ble de redde.'],[20,30,'Museet er nå størst i dalen. Det var det fra før også.'],[27,60,'ALT er stilt ut! Konservatoren gråter i en utstilt lefse.']];
function stillUt(d){const l=UTST().filter(q=>!d.mus2[q.k]&&q.har(d));if(!l.length)return null;const for_=Object.keys(d.mus2).length;for(const q of l)d.mus2[q.k]=1;const n=for_+l.length;let k=l.length*2,sier='';for(const [m,g,t] of MUSTRINN)if(for_<m&&n>=m){k+=g;sier=t}d.knapp+=k;d.venn[14]+=l.length;hend(d,'gave',l.length);d.v++;return{n:l.length,k,sier}}
// Kafeen: hver gjest vil ha én til tre ting.
const MENY=['Vaffel','Kaffe','Brunost','Gulrot','Kake','Saft'];
const KAFETALE=['Jeg har ventet siden i går.','Uten løk, takk. Også på vaffelen.','Er brunosten lokal?','Det samme som vanlig. Jeg har aldri vært her før.','Kan jeg betale med en stein?','Bare litt. Altså mye.','Er dette kafeen? Jeg skulle til tannlegen.'];
function lagGjest(nr,r=Math.random){const n=1+Math.floor(r()*Math.min(3,1+nr/3)),b=[];while(b.length<n)b.push(Math.floor(r()*MENY.length));return{b,igjen:[...b],taal:Math.max(9,17-nr*.35)+n*2.5,maks:Math.max(9,17-nr*.35)+n*2.5,sier:velg(KAFETALE,r)}}
const kafeLonn=(d,n)=>{const k=n<1?0:Math.min(7,1+Math.floor(n/3));d.knapp+=k;d.best.kafe=Math.max(d.best.kafe,n);d.venn[13]+=n>=4?3:1;hend(d,'kafe');d.v++;return k};
// Skattekart: skatten ligger alltid langs en vei, godt unna der du kjøpte kartet.
const SKATTPRIS=2,HINT=[[q=>Math.hypot(q[0]-TJERN[0],q[1]-TJERN[1])<330,'Det lukter fisk der den ligger.'],[q=>q[1]>1230,'Du hører bølger der den ligger.'],[q=>q[1]<470,'Det er mer stein enn vett der den ligger.'],[q=>q[0]>1300,'Langt mot øst. Ta med matpakke.'],[q=>q[0]>950,'Et sted mellom det gamle og det nye.'],[q=>q[0]<300,'Langt mot vest. Der har noen gått før.'],[()=>true,'Midt i dalen. Alle har gått forbi den.']];
function kjopKart(d,r=Math.random){const pris=d.tell.skatt?SKATTPRIS:0;if(d.skatt||d.knapp<pris)return false;const [x,y]=dorTil(15),l=PKT.map((p,i)=>i).filter(i=>Math.hypot(PKT[i][0]-x,PKT[i][1]-y)>380);d.knapp-=pris;d.skatt=1+velg(l,r);d.v++;return true}
const skattHint=d=>HINT.find(h=>h[0](PKT[d.skatt-1]))[1];
const VARME=[[60,'GLOHETT!','#e0483f'],[160,'Varmt','#ff8a3d'],[330,'Lunkent','#ffcb2e'],[620,'Kaldt','#8ecdc6'],[1e9,'Iskaldt','#5fa8d9']];
const varme=(d,x,y)=>{const p=PKT[d.skatt-1],h=Math.hypot(p[0]-x,p[1]-y);return[...VARME.find(v=>h<v[0]),h]};
function gravSkatt(d,r=Math.random){if(!d.skatt)return null;d.skatt=0;const k=5+Math.floor(r()*6);d.knapp+=k;d.venn[15]+=3;hend(d,'skatt');d.v++;return{k,f:finn(d,.6,r)}}
// Ekspedisjoner: formannen reiser, og en fetter tar vakta så lenge.
const TURER=[{n:'Se bak neste haug',min:5,k:2,hjem:'Bak haugen var det en haug.'},{n:'Lete etter brunost i tåka',min:30,k:6,hjem:'Fant brunosten. Tåka var inni den.'},{n:'Toget til ingensteds, tur-retur',min:240,k:18,hjem:'Det var akkurat som hjemme, bare med billett.'},{n:'Til verdens ende og hjem til middag',min:720,k:40,hjem:'Verdens ende var stengt for sesongen. Fikk en kopp.'}],MAKSTUR=3;
const paaTur=(d,i)=>d.eksp.some(q=>q.i===i);
function sendTur(s,t,now){const d=s.dal,i=s.mgr.findIndex((m,i)=>m&&!paaTur(d,i));if(i<0||!TURER[t]||d.eksp.length>=MAKSTUR)return -1;d.eksp.push({i,t,til:now+TURER[t].min*60e3});d.v++;return i}
function hentTur(d,n,now,r=Math.random){const q=d.eksp[n];if(!q||now<q.til)return null;d.eksp.splice(n,1);const t=TURER[q.t];d.knapp+=t.k;hend(d,'eksp');d.v++;return{i:q.i,k:t.k,hjem:t.hjem,f:finn(d,.3+q.t*.2,r)}}
function reviveOst(d,o,now=Date.now()){FISK.forEach((_,i)=>{const q=o.fisk?.[i];if(q&&q.n>=1)d.fisk[i]={n:Math.floor(tall(q.n)),cm:Math.floor(tall(q.cm,999))}});for(const q of UTST())if(o.mus2?.[q.k])d.mus2[q.k]=1;d.skatt=heltall(o.skatt,PKT.length+1);d.ost=o.ost?1:0;
 if(Array.isArray(o.eksp))for(const q of o.eksp)if(q&&TURER[q.t]&&Number.isInteger(q.i)&&q.i>=0&&q.i<10&&Number.isFinite(q.til)&&d.eksp.length<MAKSTUR&&!paaTur(d,q.i))d.eksp.push({i:q.i,t:q.t,til:Math.min(q.til,now+TURER[q.t].min*60e3)})}
// Døgnet i Dalen varer i sju minutter: 0 er dag, 1 er natt. Kveldslyset kommer rett før og rett etter.
const DOGN=420,natta=ms=>{const q=ms/1000%DOGN/DOGN;return Math.max(0,Math.min(1,Math.min((q-.68)/.06,(.97-q)/.06)))},gyllen=ms=>{const q=ms/1000%DOGN/DOGN;return Math.max(0,1-Math.abs(q-.65)/.09,1-Math.abs(q-.99)/.05,1-Math.abs(q+.01)/.05)};
