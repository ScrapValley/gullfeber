// Scenene i historien, og selve Skrapfesten med fyrverkeri.
function lagFest({U,$,D,spill,lukk,apne}){
const {P,R,O,L,T,at,star,guy,mule,mix,blinker,kle,hund,katt2}=FX.tegn,INKK='#2a1226',sin=Math.sin,cos=Math.cos;
const meg=d=>helt(d)<0?{...kle(d.ant),stovler:'#ffcb2e'}:famLook(d.fam[helt(d)]);
const navn=(d,h)=>h===-1?(helt(d)<0?'Graveren':d.fam[helt(d)].n||'Deg'):h===-2?'Direktør Gråsten':folkNavn(d,h);
const kjede=(c,x0,y0,x1,y1,n,fn)=>{c.strokeStyle='#5b3a2a';c.lineWidth=1.5;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2,Math.max(y0,y1)+34,x1,y1);c.stroke();for(let i=1;i<n;i++){const k=i/n,u=1-k;fn(u*u*x0+2*u*k*(x0+x1)/2+k*k*x1,u*u*y0+2*u*k*(Math.max(y0,y1)+34)+k*k*y1,i)}};
const FARGE=['#e0483f','#ffcb2e','#5fbcc4','#e58aa0','#8fcf7a','#d7a6e0'];
function bak(c,t,natt,n){const g=c.createLinearGradient(0,0,0,330);g.addColorStop(0,natt?'#141644':'#f59c86');g.addColorStop(.6,natt?'#4a3a86':'#ffcf96');g.addColorStop(1,natt?'#a45a8a':'#ffeec2');c.fillStyle=g;c.fillRect(0,0,400,520);
 if(natt)for(let i=0;i<60;i++){c.globalAlpha=.35+.35*sin(t*1.6+i*2);O(c,i*89%400,i*47%210,1+i%3*.4,'#fff')}else{c.globalAlpha=.4;for(let i=0;i<9;i++)at(c,200,250,1,t*.05+i*.7,()=>P(c,'M0 0l-34-420h68z','#fff3b060'));c.globalAlpha=1;O(c,200,250,44,'#fff3b0')}c.globalAlpha=1;
 P(c,'M0 300l60-90 50 50 70-110 80 120 50-60 90 100v220H0z',natt?'#2f2a66':'#c98a9a');P(c,'M0 330v-40q90-50 200-14t200-16v90z',natt?'#24506a':'#8fbf7a');P(c,'M0 330v-14q110-26 210-4t190-8v216H0z',natt?'#2c6a5c':'#6cb060');
 for(const [x,s] of [[26,1.1],[372,1.3],[68,.8],[330,.75]])at(c,x,322,s*1.6,sin(t*.8+x)*.02,()=>{R(c,-3,-14,6,15,'#5f3428');P(c,'M-19-10l19-26 19 26z',natt?'#1f5a50':'#3f8f52');P(c,'M-14-26l14-24 14 24z',natt?'#28705f':'#4da25c')});
 if(n>=2)kjede(c,-10,40,210,30,11,(x,y,i)=>P(c,`M${x-9} ${y}h18l-9 17z`,FARGE[i%6]));if(n>=4)kjede(c,190,30,410,46,10,(x,y,i)=>{O(c,x,y+8,14+sin(t*3+i)*2,'#ffe58f30');O(c,x,y+7,6,i%2?'#ffe58f':'#ffb36b',7);R(c,x-3,y,6,3,INKK)})}
function person(c,d,h,x,y,s,t,o={}){if(h===8){hund(c,1,x-52,y,1.25*s/2.2,t*2,false,{glad:1});hund(c,2,x+52,y,1.25*s/2.2,t*2+2,false,{glad:1});hund(c,0,x,y+8,1.6*s/2.2,t*2+4,false,{glad:1,blink:blinker(t,1)});return}if(h===10){mule(c,x-14,y,s*.9,t*2,false);return}if(h===11)return PARK.skjaere(c,x,y,s,t);
 guy(c,x,y,s,{...(h===-1?meg(d):h===-2?GRASTEN:DALFOLK[h].look),blink:blinker(t,h+3),look:[o.f?-.6:.6,0],bob:sin(t*2)*.7,flip:o.f,...o})}
// En samtale: én replikk om gangen, trykk for å gå videre.
function scene(tittel,linjer,ferdig,natt=false){const d=D();let i=0,t=0,u=0,slutt=false;const neste=()=>{const l=linjer[i][1];if(u*38<l.length){u=99;return}if(slutt)return;U.sfx('hit');if(++i>=linjer.length){slutt=true;i=linjer.length-1;ferdig();return}u=0};
 spill(tittel,(p,k)=>{if(p||k===' '||k==='Enter'){neste();return true}},(c,dt)=>{t+=dt;const [h,tx]=linjer[i],u0=u;u+=dt;const vist=tx.slice(0,Math.floor(u*38)),taler=u*38<tx.length;if(taler&&Math.floor(u*11)>Math.floor(u0*11))U.note((h===10?170:h===8?260:h===-2?200:300+(h+3)*17)*(1+Math.random()*.12),0,.05,'triangle',.045);
  bak(c,t,natt,d.saga.n);const and=[...new Set(linjer.map(l=>l[0]))].filter(q=>q!==h),venst=and.find(q=>q!==-1)??and[0];
  O(c,130,372,80,'#0002',12);O(c,292,372,60,'#0002',10);const jeg=h===-1?venst:h,annen=h===-1?-1:and.includes(-1)?-1:venst;
  if(jeg!=null)person(c,d,jeg,130,368,2.7,t,{mouth:h===jeg&&taler?Math.abs(sin(t*13))*.9:0,brow:h===jeg?2:0,rh:h===jeg?[14+sin(t*3)*3,-34]:null});if(annen!=null)person(c,d,annen,300,368,2.2,t,{f:1,mouth:h===annen&&taler?Math.abs(sin(t*13))*.9:0});
  R(c,14,384,372,124,'#0003',18);R(c,14,380,372,122,'#fff',18);const n=navn(d,h);c.font='700 15px Barlow,sans-serif';const w=c.measureText(n).width+26;R(c,h===annen?386-w-14:28,366,w,28,'#ffcb2e',14);T(c,n,(h===annen?386-w-14:28)+w/2,385,15,INKK);
  const l=[''];for(const o of vist.split(' '))(l[l.length-1]+o).length>39?l.push(o+' '):l[l.length-1]+=o+' ';c.textAlign='left';c.font='600 17.500px Barlow,sans-serif';c.fillStyle=INKK;l.forEach((q,j)=>c.fillText(q.trimEnd(),32,420+j*23));if(!taler)P(c,`M356 ${484+sin(t*6)*3}h16l-8 9z`,'#7a3b8f')})}
// Kalles når du snakker med den som eier kapittelet.
function videre(){const d=D(),q=sagaNaa(d);if(!q){fest();return}const kap=d.saga.n+1;
 if(!d.saga.s){scene(q.fest?'Skrapfesten':'Kapittel '+kap,q.inn,()=>{sagaStart(d);if(q.fest){sagaFerdig(d);U.sfx('fever');U.save();fest(true);return}U.sfx('hire');U.toast('Kapittel '+kap+': '+q.t);U.save();lukk()},!!q.fest);return}
 if(sagaKlar(d))scene(q.t,q.ut,()=>{sagaFerdig(d);U.sfx('fever');U.toast(`Kapittel ${kap} er fullført! +${q.k} knapper`);U.save();lukk()});else{U.toast(sagaTekst(d));lukk()}}
// Festen: trykk på himmelen for fyrverkeri. Ingen poeng, ingen slutt.
function fest(ny){const d=D();let t=0,ra=[],gn=[],auto=.6,antall=0,lys=0;if(ny)U.toast('Skrapdalen er reddet! +60 knapper');
 const FORM=['kule','ring','hjerte','stjerne','knapp','palme'];
 const skyt=(x,y)=>{if(ra.length>8)return;antall++;U.sfx('rakett');ra.push({x:x+(Math.random()-.5)*40,y:352,sx:x+(Math.random()-.5)*40,mx:x,my:Math.max(36,Math.min(250,y)),t:0,f:FARGE[antall%6],k:FORM[Math.floor(Math.random()*6)]})};
 const smell=q=>{U.sfx('smell');lys=1;const n=q.k==='kule'?54:44,p=(vx,vy,f=q.f,l=1.4)=>gn.push({x:q.mx,y:q.my,vx,vy,f,t:l,l});for(let i=0;i<n;i++){const a=i/n*6.283;if(q.k==='hjerte'){const s=sin(a);p(16*s*s*s*6,-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))*6)}else if(q.k==='stjerne'){const r=95*(Math.abs((a*5/6.283)%1-.5)*1.1+.45);p(sin(a)*r,-cos(a)*r)}else if(q.k==='ring')p(cos(a)*100,sin(a)*100,i%2?q.f:'#fff');else if(q.k==='knapp'){if(i<32)p(cos(i/32*6.283)*96,sin(i/32*6.283)*96,'#5fbcc4');else{const m=(i-32)%4;p((m%2?28:-28)+Math.random()*8,(m<2?28:-28)+Math.random()*8,'#fff')}}else if(q.k==='palme')p(cos(a)*(50+Math.random()*50),-70-Math.random()*60,'#ffcb2e',2);else{const r=30+Math.random()*85;p(cos(a)*r,sin(a)*r,Math.random()<.2?'#fff':q.f)}}if(gn.length>520)gn.splice(0,gn.length-520)};
 const folk=[0,1,2,3,4,5,6,9,12,13,14,15];
 spill('Skrapfesten',(p,k)=>{if(p){skyt(p[0],p[1]);return true}if(k===' '||k==='Enter'){skyt(60+Math.random()*280,60+Math.random()*120);return true}},(c,dt)=>{t+=dt;if((auto-=dt)<0){auto=2.2+Math.random()*2;skyt(50+Math.random()*300,50+Math.random()*140);antall--}
  bak(c,t,true,99);lys=Math.max(0,lys-dt*2.5);if(lys>0){c.globalAlpha=lys*.16;R(c,0,0,400,520,'#ffe9b0');c.globalAlpha=1}
  for(const q of ra){q.t+=dt*1.25;const k=Math.min(1,q.t),e=1-(1-k)*(1-k);q.x=q.sx+(q.mx-q.sx)*e;q.y=352+(q.my-352)*e;c.globalAlpha=.5;L(c,[[q.x,q.y],[q.x-(q.mx-q.sx)*.05,q.y+22*(1-k)+4]],'#ffe58f',3);c.globalAlpha=1;O(c,q.x,q.y,3,'#fff');if(k>=1)smell(q)}ra=ra.filter(q=>q.t<1);
  c.globalCompositeOperation='lighter';for(const q of gn){q.t-=dt;q.vx*=1-dt*1.5;q.vy=q.vy*(1-dt*1.5)+34*dt;const x=q.x,y=q.y;q.x+=q.vx*dt;q.y+=q.vy*dt;const a=Math.max(0,q.t/q.l);c.globalAlpha=Math.min(1,a*1.6);L(c,[[x-q.vx*.05,y-q.vy*.05],[q.x,q.y]],q.f,2.6);O(c,q.x,q.y,1.5+a*1.5,q.f)}c.globalAlpha=1;c.globalCompositeOperation='source-over';gn=gn.filter(q=>q.t>0);
  // scenen, folket, benken
  R(c,120,322,160,20,'#7a4a34',4);R(c,124,318,152,7,'#c98a5a',3);for(const x of [126,268])R(c,x,250,6,72,'#5b3a2a');P(c,'M112 254l88-26 88 26z','#c93f4f');T(c,'SKRAPFESTEN',200,250,13,'#fff','Ultra');mule(c,192,318,.8,t*2,false);
  const dans=(i,x,y,s,l)=>{const v=t*6.5+i*.9;guy(c,x,y-Math.abs(sin(v))*7,s,{...l,blink:blinker(t,i),mouth:.8,flip:i%2,lh:[-14+sin(v)*3,-44-sin(v)*12],rh:[14+sin(v)*3,-44+sin(v)*12]})};
  O(c,200,470,230,'#0002',60);folk.forEach((h,i)=>{const r=Math.floor(i/6);dans(i,34+i%6*66+r*8,388+r*34,.95,DALFOLK[h].look)});d.fam.forEach((q,i)=>dans(i+20,60+i*(290/Math.max(1,d.fam.length)),470,1.25*famStr(q),famLook(q)));if(helt(d)<0)dans(30,d.fam.length?368:200,474,1.25,meg(d));
  R(c,300,494,88,6,'#b8764a',2);R(c,306,500,4,16,INKK);R(c,378,500,4,16,INKK);guy(c,324,508,1,{...GRASTEN,mouth:.6,blink:blinker(t,8),bob:sin(t*5),rh:[13,-40+sin(t*5)*4]});for(let i=0;i<3;i++)hund(c,i,40+i*52,512,.8,t*8+i,false,{glad:1});katt2(c,206,514,.7,t,false,false);katt2(c,366,494,.6,t+2,false,true);
  if(t<5||antall<1){c.globalAlpha=Math.min(1,t);R(c,70,278,260,32,'#ffffffe8',16);T(c,'Trykk på himmelen for fyrverkeri',200,299,15.500,INKK);c.globalAlpha=1}})}
return{videre,fest,scene}}
