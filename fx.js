// Canvas-laget: scenen på toppen, de ti hulene og partiklene over hele skjermen.
// Endrer aldri spilltilstanden. ui.js kaller FX.*, og leser svaret fra FX.hit().
const FX=(()=>{
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,rnd=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,k)=>a+(b-a)*k,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const paths={},P=(c,d,f,s,w)=>{const p=paths[d]||(paths[d]=new Path2D(d));if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w||2;c.stroke(p)}};
const R=(c,x,y,w,h,f,r=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const O=(c,x,y,r,f,ry=r)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,Math.max(0,r),Math.max(0,ry),0,0,TAU);c.fill()};
const L=(c,pts,s,w)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
const T=(c,t,x,y,n,f,font='Barlow')=>{c.fillStyle=f;c.font=`700 ${n}px ${font},sans-serif`;c.textAlign='center';c.fillText(t,x,y)};
const at=(c,x,y,s,a,fn)=>{c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(s,abs(s));fn();c.restore()};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,k)=>{const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(lerp(v,y[i],k)).toString(16).padStart(2,'0')).join('')};
const gold=(c,x,y,r,a=0)=>at(c,x,y,r,a,()=>{P(c,'M-5 3l-1-5 4-4 5 1 3 4-2 5-5 1z',Y);P(c,'M-1 5l1-5 5-1-2 5z',YD);P(c,'M-5-2l3-3 3 1-3 3z','#fff3a8')});
const star=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.25:r,a=i*TAU/8;c.lineTo(x+cos(a)*q,y+sin(a)*q)}c.fill()};

// --- Figurer med ledd ---
function limb(c,x1,y1,x2,y2,l,bend,w,col,hand){const a=Math.atan2(y2-y1,x2-x1),d=Math.min(Math.hypot(x2-x1,y2-y1),2*l-.01),h=Math.sqrt(l*l-d*d/4)*bend;
  const mx=x1+cos(a)*d/2-sin(a)*h,my=y1+sin(a)*d/2+cos(a)*h,ex=x1+cos(a)*d,ey=y1+sin(a)*d;L(c,[[x1,y1],[mx,my],[ex,ey]],col,w);if(hand)O(c,ex,ey,w*.52,hand)}
const HATS={
 slouch:(c,h)=>{P(c,'M-17-7q17-8 34 0-2 4-6 3-11-4-22 0-4 1-6-3z',h);P(c,'M-10-8q-1-13 6-12l4 3 4-3q7-1 6 12-10-3-20 0z',h);P(c,'M-10-11q10-3 20 0v3q-10-3-20 0z',Y);P(c,'M5-19q6 1 5 11l-5-1z','#0003')},
 hard:(c,h)=>{P(c,'M-14-6q14-5 28 0v2q-14-4-28 0z',h);P(c,'M-11-7q0-12 11-12t11 12q-11-4-22 0z',h);O(c,7,-11,3.6,'#fff8d0');P(c,'M-3-19h5v11h-5z','#fff5')},
 bowler:(c,h)=>{P(c,'M-14-7q14 5 28 0-2 5-14 5t-14-5z',h);P(c,'M-9-6q-1-13 9-13t9 13q-9 3-18 0z',h);P(c,'M-9-9q9 3 18 0v3q-9 3-18 0z','#d9303f')},
 top:(c,h)=>{R(c,-14,-8,28,3,h,1);R(c,-9,-26,18,19,h,1);R(c,-9,-13,18,4,'#d9303f')},
 cap:(c,h)=>{P(c,'M-11-5q0-12 11-12t11 12z',h);R(c,-3,-7,19,4,INK,2);O(c,0,-12,2.4,Y)},
 bun:(c,h)=>{O(c,0,-15,5.5,h);P(c,'M-11 1q-3-15 11-15t11 15q-3-8-11-8t-11 8z',h)},
 rain:(c,h)=>{P(c,'M-12-6q3-13 12-13t12 13l5 5q-17-6-34 0z',h);P(c,'M4-18q7 3 8 12l5 5-9-3z','#0002')},
 blomst:(c,h)=>{P(c,'M-12 0q-2-16 12-16t12 16q-10-9-24 0z','#c96a2e');for(let i=0;i<6;i++){const a=i*TAU/6;O(c,-7+cos(a)*4,-11+sin(a)*4,3.2,h)}O(c,-7,-11,2.8,Y)},
 krone:(c)=>{P(c,'M-11-6l-2-15 7 6 6-9 6 9 7-6-2 15z',Y);P(c,'M4-6l2-9 7-6-2 15z',YD);R(c,-11,-8,22,4,YD);O(c,0,-11,2,'#e0483f')},
 kanin:(c)=>{for(const q of [-1,1])at(c,q*6,-13,1,q*.2,()=>{O(c,0,-11,4.6,'#fff',12);O(c,0,-10,2.3,'#f4a9c0',8)});P(c,'M-13 5q-4-20 13-20t13 20q-3-12-13-12t-13 12z','#fff');P(c,'M4-13l-8-5v10zM4-13l8-5v10z','#7a3b8f');O(c,4,-13,2.4,'#d7a6e0')},
 gevir:(c)=>{for(const q of [-1,1]){L(c,[[q*6,-9],[q*10,-19],[q*9,-27]],'#8a5236',3.2);L(c,[[q*10,-19],[q*17,-24]],'#8a5236',3);L(c,[[q*8,-14],[q*14,-14]],'#8a5236',2.6)}P(c,'M-12 2q-2-17 12-17t12 17q-5-10-12-10t-12 10z','#a8683c')},
 drage:(c)=>{for(const q of [-1,1]){P(c,q<0?'M-9-9l-13-15 1 9-5 0 6 6-4 2 11 4z':'M9-9l13-15-1 9 5 0-6 6 4 2-11 4z','#7a4a9c');for(let i=0;i<3;i++)L(c,[[q*12,1+i*5],[q*(20-i),4+i*6]],'#8d5bb0',4)}P(c,'M-13 12q-5-32 13-32t13 32l-4-1q3-20-9-20t-9 20z','#d6407f');P(c,'M-3-13q0-14 3-20 4 8 3 20z','#7a4a9c');for(const q of [-1,1]){O(c,q*12,-8,4,'#fff',5);O(c,q*13,-8,2.4,'#2f9c95',3.4);O(c,q*13.4,-8,1,INK,2)}},
 hjelm:(c,h)=>{P(c,'M-13-1q-2-18 13-18t14 18z',h);P(c,'M-14-3h29v3.500q-15 3-29 0z',INK);for(const q of [-6,1,8])P(c,`M${q}-15l3 0-1 8h-4z`,'#0005');L(c,[[-11,1],[-6,11],[2,13]],INK,1.6)},
 kort:(c,h)=>{P(c,'M-12 1q-3-16 12-16t12 16l-3-1q-1-7-5-7-8 2-12 0-1 4-1 7z',h)},
 langt:(c,h)=>{P(c,'M-12 3q-4-19 12-19t12 19q-3-9-10-11-3 6-14 11z',h)},
 bob:(c,h)=>{P(c,'M-12 3q-4-19 12-19t12 19q-3-10-12-11-8 1-12 11z',h)},
 hale:(c,h)=>{P(c,'M-9-11q-14-3-12 12 1 8 6 9-1-8 3-12z',h);P(c,'M-12 0q-2-16 12-16t12 16q-4-9-12-9t-12 9z',h);O(c,-10,-10,2.4,'#e0483f')},
 kroll:(c,h)=>{for(let i=0;i<9;i++){const a=Math.PI*(1.08+i*.105);O(c,cos(a)*-11,sin(a)*12+1,5,h)}O(c,0,-11,7,h)},
 doc:(c,h)=>{P(c,'M-11-3q0-13 11-13t11 13q-11-5-22 0z',h);O(c,3,-13,4.5,'#b9c3d1');O(c,3,-13,2,'#fff')}};
// o: shirt, pants, hat, hc (hattefarge), beard, skin, walk, rh/lh (hender), bob, lean, blink, look, mouth, soot, wild
const HC={bun:'#33202b',rain:Y,hard:Y,top:INK,bowler:INK,blomst:'#e58aa0',cap:'#2f3a63'};
const kle=a=>({shirt:a.shirt,beard:a.beard,hat:a.hat,hc:HC[a.hat]||W,motiv:a.motiv});
const MOT={eple:c=>{O(c,-2,0,4.6,'#e0483f',5);O(c,2,0,4.6,'#e0483f',5);O(c,0,.3,4,'#fff6e0',3.6);O(c,-1,0,.7,INK);O(c,1.2,0,.7,INK);P(c,'M0-5q1-4 5-3-1 4-5 3z','#4d9a52')},
 stjerne:c=>{c.fillStyle=Y;c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();for(let i=0;i<10;i++){const q=i%2?2.8:6,a=i*TAU/10-TAU/4;c.lineTo(cos(a)*q,sin(a)*q)}c.closePath();c.fill();c.stroke()},
 knapp:c=>{O(c,0,0,5.4,'#4d9a52');O(c,0,0,4,'#a5dc86');for(const [a,b] of [[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]])O(c,a,b,.8,'#2f6e3c')},
 kanin:c=>{O(c,-2,-4.5,1.5,'#fff',3.6);O(c,2,-4.5,1.5,'#fff',3.6);O(c,0,1,4.6,'#fff',4);O(c,-1.6,.6,.7,INK);O(c,1.6,.6,.7,INK);O(c,0,2.2,.8,'#e58aa0')},
 snurr:c=>{c.strokeStyle='#fff';c.lineWidth=1.8;c.beginPath();for(let a=0;a<13;a+=.3)c.lineTo(cos(a)*a*.42,sin(a)*a*.42);c.stroke()}};
// Svart katt med hvitt bryst. Dømmer alt og alle.
function katt2(c,x,y,s,t,vill,graa){at(c,x,y,s,0,()=>{const S=graa?'#625d69':'#231a24';L(c,[[12,-4],[24,-5],[28+sin(t*2)*3,-16]],S,5);P(c,'M-13 0q-4-20 5-30h9q14 10 13 30z',S);P(c,'M-9-28q-3 12 0 18 5-6 6-18z','#fff');if(graa)P(c,'M-11-30q-5 18 1 30h12q4-16-1-30z','#fff');O(c,-8,-1,4.5,'#fff',2.6);O(c,1,-1,4.5,'#fff',2.6);
 at(c,-4,-34,1,sin(t*.6)*.06,()=>{P(c,'M-10-4l0-15 8 7zM10-4l0-15-8 7z',S);O(c,0,0,11,S,9.5);if(graa)P(c,'M0-7q3 5 9 6 3 7-9 10.500-12-3.500-9-10.500 6-1 9-6z','#fff');const b=blinker(t,graa?9:6);for(const q of [-4.5,4.5]){O(c,q,-1,3.2,'#d9c94a',b?.4:vill?3.4:2.4);if(!b)O(c,q+sin(t*.5),-1,vill?2:.9,INK,2.2)}O(c,0,3.500,1.4,graa?'#ee9fae':'#6b4a55',1);for(const q of [-1,1])for(const a of [0,3])L(c,[[q*5,4+a*.5],[q*15,3+a]],graa?'#8d8794':'#ffffffaa',.8)})})}
// Tre små hunder: 0 svart og hvit, 1 hvit dott, 2 karamell. go = labber, o: glad, sitt, se
const PELS=[['#fff','#dcd9e6','#2f2836'],['#fff','#e4dfe0','#fff'],['#d99a5e','#b87842','#d99a5e']];
function hund(c,i,x,y,s,ph,go,o={}){const [f,m,hf]=PELS[i];at(c,x,y,s,0,()=>{const b=go?abs(sin(ph))*-2:sin(ph*.4)*.4,g=o.glad?14:3;
  for(const [lx,q,k] of [[-9,2,m],[9,5,m],[-13,0,f],[13,3.1,f]]){const u=go?sin(ph+q)*4:0;L(c,[[lx,-9+b],[lx+u,-2-(go?Math.max(0,cos(ph+q))*3:0)]],k,5)}
  const v=sin(ph*(o.glad?3:1))*(g/30);at(c,-15,-17+b,1,v-.2,()=>{if(i===2){O(c,-2,-5,6.5,m);O(c,-1,-5,4,f)}else{P(c,'M2 4q-16 0-14-16 1-6 6-5 6 1 6 8 1 6 6 6z',m);P(c,'M2 2q-11-2-10-13 1-4 4-3 4 1 4 7 1 5 5 5z',f)}});
  c.translate(0,b);for(const q of [-13,-6,1,8,14])O(c,q,-10,5,m,5.5);O(c,0,-15,18,f,8.5);O(c,11,-17,8,f,8.5);if(i===0)O(c,-9,-18,5.5,'#2f2836',4.5);
  L(c,[[8,-22],[15,-11]],['#4aa3c7','#e0483f','#7a3b8f'][i],3);
  at(c,18,-25,1,(o.sniff?.5:0)+sin(ph*.7)*.05,()=>{const e=i===0?'#1f1a26':i===1?m:'#a96a38';O(c,0,0,9.5,hf,9);if(i!==0)for(let k=0;k<7;k++)O(c,cos(k*.9+2.2)*8,sin(k*.9+2.2)*7,3.6,f);
   if(i===0)P(c,'M2-9q4 0 4 5l3 7-8 0q1-7-1-10z','#fff');O(c,6,4,5.5,i===2?'#f0c795':'#fff',4.6);P(c,'M-7-8q-8 1-6 12 1 5 5 3 3-5 4-12z',e);P(c,'M4-9q7-3 9 5l-4 1q-4-1-5-6z',e);
   if(o.blink)L(c,[[1,-1],[4,-1]],i?INK:'#d99a5e',1.5);else{if(i===0)O(c,2.5,-1,2.7,'#c98a52');O(c,2.5,-1,1.8,INK);O(c,3,-1.6,.6,'#fff');O(c,8,-1.5,1.6,INK)}
   O(c,10,2,2.2,INK,1.8);if(o.glad)P(c,'M5 6q3 2 5 0 1 7-2 7t-3-7z','#f07a8c')})})}
function guy(c,x,y,s,o){const w=o.walk,b=(o.bob||0)+(w!=null?-abs(sin(w))*2:0),sk=o.soot?'#4b3a44':o.skin||SK,sh=o.shirt||'#e0483f',pa=o.pants||'#33406b',ln=o.lean||0;
 at(c,x,y,o.flip?-s:s,0,()=>{c.scale(1,1);
  const foot=(k,q)=>{const f=w!=null?sin(w+q)*8:k*5,u=w!=null?Math.max(0,cos(w+q))*5:0;limb(c,k*4,-17+b,f,-3-u,8,-1,7,pa);P(c,'M0 0',pa);at(c,f,-u,1,0,()=>{if(o.stovler)R(c,-4.500,-13,8.500,13,o.stovler,2);P(c,'M-4 0v-5h6q6 0 6 5z',o.stovler||WD);if(o.stovler)R(c,-5,-13.500,9.500,3,'#e09a12',1)})};
  if(o.hat==='drage')for(const q of [-1,1]){const f=sin((w||0)+(o.bob||0)*2)*3;c.fillStyle='#8d5bb0';c.beginPath();c.moveTo(q*6,-36+b);c.lineTo(q*30,-46+b+f);c.lineTo(q*27,-30+b+f);c.lineTo(q*20,-32+b);c.lineTo(q*18,-20+b);c.lineTo(q*8,-22+b);c.fill()}
  if(o.lh)limb(c,-7+ln,-34+b,o.lh[0],o.lh[1],11,o.lb||1,6.5,mix(sh,INK,.25),sk);
  foot(-1,Math.PI);foot(1,0);
  c.save();c.translate(ln*.5,b);P(c,'M-10-15q-3-23 10-24t11 24q-10 3-21 0z',sh);P(c,'M4-38q9 4 7 23l-6 1q3-12-1-24z','#0002');
  if(o.hat==='drage'&&!o.motiv){P(c,'M-5-37h12l1 22h-13z','#e0483f');for(let i=0;i<3;i++)L(c,[[-5,-32+i*6],[7,-32+i*6]],'#b52c35',1.4)}
  if(o.motiv&&MOT[o.motiv])at(c,1,-23,1,0,()=>MOT[o.motiv](c));
  if(o.coat)P(c,'M-10-15q-2-20 6-23l3 24zM11-15q1-20-5-23l-3 24z',o.coat);
  else if(o.braces!==false&&!o.motiv&&o.hat!=='drage'){L(c,[[-5,-37],[-6,-16]],pa,2.5);L(c,[[5,-37],[6,-16]],pa,2.5);R(c,-10,-19,21,5,pa,2)}
  if(o.apron)P(c,'M-7-30h14l3 18h-20z','#fff');c.restore();
  // hode
  at(c,1+ln*1.4,-48+b+(o.nod||0),1,o.tilt||0,()=>{const lx=clamp(o.look?.[0]||0,-1,1)*1.3,ly=clamp(o.look?.[1]||0,-1,1);
   O(c,-10,1,3,mix(sk,INK,.15));O(c,0,0,11,sk,11.5);P(c,'M4-11q8 3 7 12-1 8-7 10 5-10 0-22z','#0001');
   if(o.fregner)for(const [a,q] of [[-7,3],[-5,4.5],[-4,2.5],[7,3],[8.500,4.5],[9,2]])O(c,a,q,.65,'#c2703f');
   if(o.beard){const j=(o.jaw||0)-(o.kort?6:0);c.fillStyle=o.beard;c.beginPath();c.moveTo(-11,0);c.quadraticCurveTo(-13,17+j,1,20+j);c.quadraticCurveTo(14,17+j,11,0);c.quadraticCurveTo(6,5,0,5);c.quadraticCurveTo(-6,5,-11,0);c.fill();P(c,'M5 5q5-1 6-4 1 13-7 17 3-6 1-13z','#0002')}
   if(o.stache)P(c,'M1 5q-6-4-11 2 7 4 11 0 4 4 11 0-5-6-11-2z',o.stache);
   if(o.hair&&o.langt)P(c,'M-11-3q-7 14-4 30l8-3q-4-12-1-24zM11-3q6 14 4 30l-8-3q4-12 1-24z',o.hair);else if(o.hair)P(c,'M-11-3q-6 9-3 17l6-2q-3-7 0-14zM11-3q5 9 3 17l-6-2q3-7 0-14z',o.hair);
   if(o.mouth)O(c,2,8,3.2,'#7a1f35',o.mouth*3.4+.4);else if(!o.beard&&!o.stache)L(c,[[-2,6.500],[2,8],[6,6]],'#7a3a35',1.5);
   for(const e of [-3.5,5]){if(o.blink)L(c,[[e-2,-1],[e+2,-1]],INK,1.6);
    else if(o.wild){O(c,e,-1,3.7,'#fff');O(c,e+sin(o.wild*9)*1.2,-1+cos(o.wild*9)*1.2,2,YD)}
    else{O(c,e,-1,2.9,'#fff');O(c,e+lx,-1+ly,1.6,INK)}}
   L(c,[[-6.5,-5.5-(o.brow||0)],[-1.5,-5-(o.brow||0)*.4]],o.beard||o.stache||o.hair||INK,2);L(c,[[3,-5-(o.brow||0)*.4],[8,-5.5-(o.brow||0)]],o.beard||o.stache||o.hair||INK,2);
   O(c,2.5,3,2.9,mix(sk,'#e0483f',.35),2.4);if(o.hat==='gevir')O(c,2.5,3,3.8,'#e0483f');if(o.glass){c.strokeStyle=typeof o.glass==='string'?o.glass:Y;c.lineWidth=1.4;for(const e of [-3.5,5]){c.beginPath();c.arc(e,-1,4.2,0,TAU);c.stroke()}}
   c.save();c.translate(0,o.hop||0);HATS[o.hat||'slouch'](c,o.hc||W);c.restore()});
  if(o.held)o.held();
  if(o.rh)limb(c,8+ln,-33+b,o.rh[0],o.rh[1],11,o.rb||1,6.5,sh,sk)})}
function mule(c,x,y,s,ph,go){at(c,x,y,s,0,()=>{const b=go?abs(sin(ph))*-2.5:sin(ph*.3)*.5;
  for(const [lx,q,f] of [[-20,2,'#5d4a4d'],[14,5,'#5d4a4d'],[-13,0,'#7d6664'],[21,3.1,'#7d6664']]){const k=go?sin(ph+q)*7:0,u=go?Math.max(0,cos(ph+q))*4:0;L(c,[[lx,-16+b],[lx+k*.3+2,-8],[lx+k,-2-u]],f,5);R(c,lx+k-3,-3-u,7,3,INK,1)}
  L(c,[[-29,-26+b],[-35,-20+b+sin(ph*.7)*2],[-34,-12+b]],'#5d4a4d',3);c.translate(0,b);
  P(c,'M-30-28q14-7 40-4l16 4q4 12-6 16-20 7-42 1-10-3-8-17z','#947a78');P(c,'M-29-18q25 8 54-3-1 7-6 9-20 6-41 1-6-2-7-7z','#735c60');P(c,'M-14-33h21v12h-21z','#c93f4f');P(c,'M-14-33h21v3h-21z','#f27a6a');
  at(c,24,-27,1,sin(ph*.9)*.09,()=>{P(c,'M-9 9q-2-14 4-27l9-4q12 3 16 13 0 6-7 6l-9-3-3 17z','#947a78');P(c,'M9-15q10 1 11 6 0 6-7 6l-6-2z','#d3bfb8');const f=sin(ph*1.3)*.25;at(c,0,-20,1,-.2+f,()=>P(c,'M-3 1l-2-17q7 4 7 16z','#735c60'));at(c,5,-20,1,.25-f,()=>P(c,'M-3 1l1-17q6 5 5 17z','#735c60'));O(c,8,-14,1.8,INK);L(c,[[14,-6],[19,-6]],INK,1.3)})})}

// --- Hulene, 160 × 110, gulv på 98 ---
const lampe=(c,x,t)=>{const a=sin(t*1.1+x)*.05;at(c,x,-40,1,a,()=>{L(c,[[0,0],[0,52]],INK,2);c.fillStyle=`rgba(255,224,138,${.13+sin(t*13+x)*sin(t*7)*.02})`;c.beginPath();c.moveTo(-5,60);c.lineTo(5,60);c.lineTo(32,142);c.lineTo(-32,142);c.fill();R(c,-5,53,10,10,'#ffe58f',3);P(c,'M-7 54h14l-4-5h-6z',INK)})};
const bolge=(c,y,h,f,t,k)=>{c.fillStyle=f;c.beginPath();c.moveTo(-40,130);for(let x=-40;x<=200;x+=8)c.lineTo(x,y+sin(x*.07+t*k)*h);c.lineTo(200,130);c.fill()};
const blinker=(t,k)=>((t+k*1.7)%3.7)<.13;
const sover=(c,x,y,t)=>{for(let i=0;i<3;i++){const k=(t*.35+i/3)%1;c.globalAlpha=sin(k*Math.PI);T(c,'z',x+k*12+sin(k*6)*3,y-k*24,8+k*7,'#fff')}c.globalAlpha=1};
// p = arbeidsfase (står stille når laget hviler), t = tid, on = i gang
const HULE=[
(c,p,t,on)=>{lampe(c,126,t);bolge(c,88,2,'#45b3c4',t,1.5);
  const a=p*5,px=88+cos(a)*4,py=60+sin(a)*2;
  guy(c,62,97,.95,{shirt:'#d94f45',beard:'#8a8390',bob:on?sin(a)*1:sin(t*2)*.6,blink:!on||blinker(t,0),look:[1,1],rh:[16+cos(a)*4,-33+sin(a)*2],lh:[10+cos(a)*4,-31+sin(a)*2],tilt:sin(a)*.05});
  O(c,px+5,py+8,23,'#6d7488',7);O(c,px+5,py+6,19,'#434a61',5);c.save();c.beginPath();c.ellipse(px+5,py+6,19,5,0,0,TAU);c.clip();O(c,px+5+cos(a+2)*5,py+7,13,'#3c94a5',3);c.restore();
  for(let i=0;i<4;i++)gold(c,px+5+cos(a*1.1+i*1.6)*10,py+5+sin(a*1.1+i*1.6)*2.4,.6,a+i);
  for(let i=0;i<3;i++){const k=(p*1.5+i/3)%1;if(on)O(c,px+20+k*5,py+13+k*k*25,1.8*(1-k)+.6,'#9be5ec')}
  if(sin(t*2.3)>.7)star(c,px+2,py+1,7*sin((t*2.3)%TAU),'#fff');bolge(c,95,2,'#2b8ea6',t,-2);if(!on)sover(c,74,40,t)},
(c,p,t,on)=>{lampe(c,28,t);L(c,[[22,98],[26,44]],WD,6);L(c,[[134,98],[132,80]],WD,6);const ty=x=>30+(x-6)*.324;
  const lx=80+sin(p*1.1)*20;guy(c,lx,99,.78,{shirt:'#3c94a5',hat:'rain',hc:Y,hair:'#a33a2c',blink:!on||blinker(t,2),brow:on?2:0,mouth:on?.8:0,look:[0,-1],bob:on?sin(p*9)*.8:0,lh:on?[-9,-55]:[-9,-18],rh:on?[13,-54]:[12,-18]});
  c.fillStyle=W;c.beginPath();c.moveTo(6,30);c.lineTo(148,76);c.lineTo(148,88);c.lineTo(6,43);c.fill();L(c,[[6,31],[148,77]],'#5fd0dc',5);
  for(let i=0;i<7;i++){const x=6+((p*42+i*21)%142);L(c,[[x,ty(x)-1],[x+8,ty(x+8)-1]],'#e6fdff',2)}
  for(let i=0;i<2;i++){const x=6+((p*30+i*71)%142);gold(c,x,ty(x)-3-abs(sin(p*8+i)),.85,p*5)}
  for(let i=0;i<5;i++){const k=(p*1.1+i*.23)%1,x=44+i*20;if(on||i==2)P(c,'M0 0',Y),O(c,x,ty(x)+13+k*k*46,2.2,'#7fe0ea',3.2)}
  O(c,75,99,64,'#3c94a5aa',3);P(c,'M128 99q2-16 15-16t15 16z',YD);gold(c,140,86,1);gold(c,149,92,.8)},
(c,p,t,on)=>{lampe(c,136,t);R(c,4,24,92,74,W);R(c,4,24,92,8,WL);[18,40,62,84].forEach((x,i)=>at(c,x,38,1,sin(t*1.6+i)*.05*(on?1.6:1),()=>{L(c,[[-5,0],[5,0]],WL,4);L(c,[[0,0],[0,28]],WL,4);P(c,'M-7 26h14v12q-7 12-14 0z','#b9c3d1');P(c,'M0 26h7v12q-3 6-7 6z','#7f8aa0')}));
  const k=(p*.22)%1,inn=k<.5,x=inn?lerp(-22,82,k*2):lerp(82,-22,k*2-1);
  guy(c,x,99,.85,{shirt:inn?'#7d5ba6':'#5d9c8f',hat:'slouch',beard:'#7a4327',walk:p*7,flip:!inn,blink:blinker(t,1),rh:inn?[13,-20]:[12,-30],held:()=>{if(!inn)at(c,12,-30,1,-.5,()=>{L(c,[[0,14],[0,-22]],WL,3);P(c,'M-6-22h12v-9q-6-9-12 0z','#b9c3d1')})}});
  const hei=abs(k-.5)<.12;guy(c,124,97,.85,{shirt:'#2f9c95',hat:'bun',hc:'#33202b',skin:'#b97650',glass:1,flip:1,blink:!on||blinker(t,4),brow:hei?2:0,mouth:hei?.7:0,rh:hei?[17,-44]:[13,-27],lh:[-10,-22],bob:sin(t*2)*.6});
  R(c,98,74,52,24,WL,2);R(c,98,74,52,5,'#d99a62',2);T(c,'TIL LEIE',124,92,11,INK);if(hei)gold(c,106,60-sin((k-.38)/.24*Math.PI)*22,1,p*9);if(!on)sover(c,134,40,t)},
(c,p,t,on)=>{R(c,-30,6,220,14,'#c93f4f');T(c,'SISTE SLANT',80,17,11,'#fff');R(c,10,40,80,4,WL);R(c,10,60,80,4,WL);['#5fd0dc','#f27a6a',Y,'#8fcf7a','#d7a6e0','#5fd0dc'].forEach((f,i)=>{P(c,`M${16+i*12} 40v-9l2-3v-3h3v3l2 3v9z`,f);R(c,17+i*12,50,6,10,['#f27a6a','#8fcf7a','#5fd0dc','#d7a6e0',Y,'#f27a6a'][i],1)});
  const k=(p*.45)%1,g=clamp((k-.15)/.3),dr=k>.55&&k<.9;
  guy(c,34,97,.9,{shirt:'#fff',hat:'bowler',hc:INK,stache:INK,braces:false,blink:!on||blinker(t,3),look:[1,0],bob:on?sin(p*5):0,lean:k<.2?2:0,rh:[lerp(8,20,clamp(k/.2)*(1-g)),-26],lh:[-3,-24]});
  guy(c,134,99,.92,{shirt:'#7d5ba6',beard:'#c96a2e',flip:1,blink:dr||blinker(t,5),nod:dr?-1.500:0,tilt:dr?-.22:0,mouth:dr?1:0,rh:dr?[10,-46]:[17,-30],bob:sin(t*3)*.5});
  R(c,-30,74,142,30,W);R(c,-30,71,146,6,WL);for(let x=-20;x<110;x+=26)R(c,x,80,20,14,WD,2);
  const mug=(x,y,a=0)=>at(c,x,y,1,a,()=>{L(c,[[5,-8],[9,-7],[9,-3],[5,-2]],'#fff9',1.8);R(c,-5,-11,10,11,Y,1);O(c,-2,-11,3.4,'#fff');O(c,2,-12,3.6,'#fff')});
  mug(16,71);if(dr)mug(124,59,-.9);else mug(k<.15?50:lerp(50,110,g*(2-g)),71);if(!on)sover(c,44,36,t)},
(c,p,t,on)=>{lampe(c,30,t);for(let i=0;i<4;i++){const x=170-((p*46+i*58)%232);if(i==1){L(c,[[x,98],[x,40]],WD,5);P(c,`M${x-20} 32h44l8 8-8 8h-44z`,Y);T(c,'TAXI',x+3,44.500,12,INK)}else P(c,`M${x} 99q-4-14 4-18 10-4 13 8 7 0 6 10z`,'#0004')}
  for(let i=0;i<8;i++){const x=175-((p*70+i*28)%224);R(c,x,103,12,3,'#ffffff30',1)}
  mule(c,70,99,1.05,on?p*11:t*2,on);const b=on?-abs(sin(p*11))*3:0;
  guy(c,66,77+b,.72,{shirt:'#2f3a63',hat:'top',hc:INK,stache:'#5b5366',braces:false,blink:!on||blinker(t,2),mouth:on?.5+.5*sin(p*8):0,brow:on?2:0,hop:on?-abs(sin(p*11-.5))*5:0,rh:[17,-26],lh:on?[-12,-52+sin(p*9)*4]:[-8,-20]});
  P(c,'M54 63h25v14q-12 4-25 0z','#c93f4f');L(c,[[78,60+b],[96,58+b]],WD,1.8);if(on)for(let i=0;i<4;i++){const k=(p*1.8+i/4)%1;c.globalAlpha=(1-k)*.5;O(c,34-k*30,97-k*7,2+k*6,'#e6cdb8')}c.globalAlpha=1;if(!on)sover(c,104,40,t)},
(c,p,t,on)=>{lampe(c,48,t);[[2,72],[31,72],[16,46]].forEach(([x,y])=>{R(c,x,y,28,26,WL);R(c,x+20,y,8,26,W);R(c,x,y+8,28,1.5,WD);R(c,x,y+18,28,1.5,WD)});
  const k=(p*.17)%1,bang=k>.68,q=clamp((k-.68)/.2),soot=bang,f=clamp(k/.68),fx=lerp(78,128,f),fy=96-sin(f*Math.PI)*5;
  guy(c,78,99,.9,{shirt:soot?'#5a4350':'#7d5ba6',beard:soot?'#241a24':'#33202b',hc:soot?'#3a2830':'#c93f4f',soot,blink:!on||(soot?k>.95:blinker(t,1)),brow:f>.6?3:0,look:[1,1],bob:f>.6&&!bang?sin(p*30)*.8:0,hop:bang?-sin(q*Math.PI)*20:0,rh:f>.6?[4,-47]:[17,-14+sin(p*5)],lh:f>.6?[-9,-49]:[-9,-18]});
  if(!bang){L(c,Array.from({length:9},(_,i)=>{const z=lerp(f,1,i/8);return [lerp(78,128,z),96-sin(z*Math.PI)*5]}),'#e9d9c0',2.4);
    [0,1,2].forEach(i=>{R(c,126+i*9,60+(i%2)*2,8,38,'#e0483f',2);R(c,131+i*9,60+(i%2)*2,3,38,'#a82d3a',1)});R(c,124,74,31,8,INK);if(on){star(c,fx,fy,5+sin(t*40)*3,Y);star(c,fx,fy,3,'#fff');for(let i=0;i<5;i++)O(c,fx+sin(t*31+i*4)*8,fy-abs(cos(t*23+i*3))*10,1,Y)}}
  else{if(q<1){c.globalAlpha=1-q;O(c,140,80,12+q*55,'#fff3b0');star(c,140,80,30+q*60,Y);star(c,140,80,16+q*34,'#e0483f')}for(let i=0;i<9;i++){const a=i*.7,z=clamp((k-.68)/.32);c.globalAlpha=(1-z)*.7;O(c,138+cos(a)*z*46,84-abs(sin(a))*z*50-z*8,7+z*11,i%2?'#cbbcc4':'#8b7a86')}c.globalAlpha=1}
  if(!on)sover(c,90,40,t)},
(c,p,t,on)=>{lampe(c,128,t);const k=(p*.9)%1,hit=k>.42&&k<.55,h=k<.42?k/.42:k<.5?1-(k-.42)/.08:0;
  guy(c,78,92,.98,{shirt:'#8a5236',pants:'#2f3a63',hat:'bun',hc:'#c96a2e',glass:1,braces:false,blink:hit||!on||blinker(t,2),brow:h*3,look:[.3,1],bob:hit?2:-h*2,rh:[13,-24-h*24],lh:[-12,-20],held:()=>at(c,15,-22-h*24,1,0,()=>{R(c,-3,-12,6,12,WD,2);R(c,-10,0,20,6,'#d9303f',2)})});
  R(c,-30,78,220,9,WL,1);R(c,-30,85,220,4,W);for(let i=0;i<9;i++)O(c,((i*26+p*44)%234)-34,91,4,WD);
  const st=Math.floor(p*.9),off=clamp((k-.6)/.4),e=off*off*(3-2*off);for(let i=-2;i<3;i++){const x=90+(i+e)*46,done=i>0||(i==0&&k>=.45);at(c,x,75+(hit&&!i?1:0),1,0,()=>{P(c,'M-17-3l4-9h27l4 9q-2 6-6 3h-27q-4 2-2-3z','#f3dca6');L(c,[[-9,-3],[-3,-7],[2,-4],[7,-8]],W,1.5);if(done){L(c,[[7,-10],[13,-4]],'#d9303f',2.6);L(c,[[13,-10],[7,-4]],'#d9303f',2.6)}})}
  if(hit&&on)for(let i=0;i<6;i++)O(c,94+cos(i)*20*(k-.38)*8,70-abs(sin(i*2))*12,1.6,'#d9303f');if(!on)sover(c,92,36,t)},
(c,p,t,on)=>{for(let i=0;i<3;i++){const x=190-((p*60+i*80)%240);L(c,[[x,98],[x,34]],'#0005',4);L(c,[[x-9,42],[x+9,42]],'#0005',3)}R(c,-30,97,220,3,'#8b93a8');for(let i=0;i<11;i++)R(c,195-((p*90+i*24)%264),101,13,5,WD,1);
  const b=on?sin(p*17)*.9:0;c.save();c.translate(0,b);R(c,2,48,46,40,'#2f8f8b',3);R(c,2,48,46,6,'#63c2b8',3);[8,29].forEach((x,i)=>{R(c,x,58,14,14,'#ffe58f',2);O(c,x+7,68+sin(p*5+i)*1,4,['#c96a2e',SK][i]);R(c,x+2,62+sin(p*5+i),10,3,INK,1)});L(c,[[47,84],[58,84]],INK,4);
  R(c,56,38,32,50,'#c93f4f',2);R(c,61,45,20,18,'#ffe58f',2);c.save();c.beginPath();c.rect(61,38,24,25);c.clip();guy(c,70,86,.72,{shirt:'#2f3a63',hat:'cap',hc:'#2f3a63',beard:'#d8d2cb',blink:!on||blinker(t,1),look:[1,0],bob:b});c.restore();R(c,52,32,40,7,INK,2);
  P(c,'M86 56h46q10 0 10 16v16H86z','#3d3550');P(c,'M86 56h46q6 0 9 7H86z','#6b6184');P(c,'M114 56V38h-4v-7h19v7h-4v18z','#3d3550');R(c,98,50,9,7,Y,3);O(c,142,68,4,'#fff3b0');P(c,'M141 77l13 15h-13z',Y);c.restore();
  if(on){c.fillStyle='#fff3b022';c.beginPath();c.moveTo(144,68);c.lineTo(200,48);c.lineTo(200,96);c.fill()}
  const hj=[14,38,66,96,124];hj.forEach(x=>{O(c,x,89,9.5,INK);O(c,x,89,6,'#8b93a8');for(let i=0;i<2;i++){const a=p*9+i*1.57;L(c,[[x-cos(a)*6,89-sin(a)*6],[x+cos(a)*6,89+sin(a)*6]],INK,1.6)}O(c,x,89,2.4,YD)});const a=p*9;L(c,[[66+cos(a)*5,89+sin(a)*5],[124+cos(a)*5,89+sin(a)*5]],'#dbe3ec',3);
  for(let i=0;i<6;i++){const k=((on?p*.9:t*.15)+i/6)%1;c.globalAlpha=(1-k)*(on?.75:.3);O(c,119-k*(on?85:14),26-k*26,4+k*12,'#fff')}c.globalAlpha=1},
(c,p,t,on)=>{R(c,58,12,30,30,'#fff',3);P(c,'M70 17h6v7h7v6h-7v7h-6v-7h-7v-6h7z',YD);const sk=on?sin(p*34)*1.2:0;
  guy(c,128,99,.96,{shirt:'#e8eef5',coat:'#fff',hat:'doc',hc:'#e6e0e6',skin:'#8d5638',braces:false,flip:1,blink:blinker(t,2),look:[1,.5],mouth:on?.4+.4*sin(p*6):0,rh:[16,-30+sin(p*3)*4],lh:[-10,-22]});
  const n=on?14+((p*9)%34):12;at(c,111,64+sin(p*3)*3,1,0,()=>{P(c,`M-6 0h13v${n.toFixed(0)}l-3-3-3 3-3-3-4 3z`,'#fff');for(let y=4;y<n-5;y+=5)R(c,-3,y,7,1.5,'#8791a8')});
  L(c,[[4,56],[4,99]],'#b9c3d1',5);L(c,[[94,74],[94,99]],'#b9c3d1',5);R(c,2,80,94,10,'#e8eef5',2);R(c,7,70,26,11,'#fff',5);
  at(c,24+sk,68,1,-.25,()=>{O(c,0,0,11,Y);P(c,'M2-11a11 11 0 0 1 0 22q7-10 0-22z',YD);for(const e of [-4,4]){O(c,e,-2,3,'#fff');O(c,e+sin(p*7)*1.2,-2+cos(p*7)*1.2,1.5,INK)}O(c,0,5,3.4,'#7a1f35',on?2.500:1);const h=on?.5+.5*sin(p*2):.4;at(c,2,5,1,-.7,()=>{R(c,0,-2,24,4,'#fff',2);R(c,1,-1,4+17*h,2,'#d9303f',1)})});
  P(c,'M36 82q-1-15 10-14 14-5 26 1 20-3 22 13z','#5fbcc4');P(c,'M36 82q20-6 58 0v7H36z','#3c94a5');O(c,86+sk,66,4,SK,6);O(c,78-sk,67,4,SK,5);
  if(on)for(let i=0;i<5;i++){const k=(p*.5+i/5)%1;c.globalAlpha=1-k;gold(c,22+sin(i*3+p*2)*14,56-k*50,.45+k*.5,k*5)}c.globalAlpha=1},
(c,p,t,on)=>{R(c,3,6,154,66,WL,4);R(c,8,11,144,56,'#1b3a3c');for(let i=1;i<4;i++)R(c,8,11+i*14,144,1,'#ffffff20');c.save();c.beginPath();c.rect(8,11,144,56);c.clip();
  const v=x=>48-sin(x*.09)*9-sin(x*.23+1)*6-sin(x*.041)*7,pts=[];for(let i=0;i<=22;i++)pts.push([i*6,v(i*6+p*26)-i*.6]);c.fillStyle='#ffcb2e30';c.beginPath();c.moveTo(0,70);pts.forEach(q=>c.lineTo(...q));c.lineTo(132,70);c.fill();L(c,pts,Y,3.5);const e=pts[22];O(c,e[0],e[1],4+sin(t*8),'#fff');T(c,'+'+(400+Math.floor(p*7)%600)+' %',36,25,12,'#8fe3b0');c.restore();
  [[34,'#2f3a63','top','#5b5366',0],[80,'#7d5ba6','bowler','#c96a2e',2],[126,'#c93f4f','top',INK,4]].forEach(([x,s,h,st,q])=>{const j=on?abs(sin(p*5+q)):0,up=on&&sin(p*2.3+q)>0;guy(c,x,103-j*7,.76,{shirt:s,hat:h,hc:INK,stache:st,braces:false,blink:!on||blinker(t,q),brow:j*2,look:[0,-1],lh:up?[-14,-53]:[-11,-20],rh:up?[14,-54]:[12,-22],hop:-j*2,held:()=>{if(up)at(c,16,-58,1,.2,()=>R(c,-4,-6,9,11,'#fff',1))}})});
  if(on)for(let i=0;i<7;i++){const k=(p*.4+i/7)%1;c.globalAlpha=1-k;at(c,(i*29+p*3)%170-5,20+k*80,1,p*3+i,()=>R(c,-3,-4,6,8,'#fff'))}c.globalAlpha=1;if(!on)sover(c,88,56,t)}];
const FOKUS=[74,84,100,90,72,96,86,92,72,80];

// --- Partikler over hele skjermen ---
const top=document.getElementById('fx'),tc=top.getContext('2d');let ps=[],dirty=false,on=true,kvote=0;
const add=o=>{if(on&&!still&&ps.length<340)ps.push({x:0,y:0,vx:0,vy:0,g:0,a:rnd(0,TAU),va:rnd(-8,8),r:4,t:0,life:1,...o})};
function burst(x,y,n,kind,col,v=220,extra={}){for(let i=0;i<n;i++){const a=rnd(0,TAU),q=rnd(.25,1)*v;add({kind,x,y,vx:cos(a)*q,vy:sin(a)*q-v*.5,g:640,r:rnd(3,7),life:rnd(.5,1.1),col:Array.isArray(col)?col[i%col.length]:col,...extra})}}
const mynter=(x,y,n)=>{const r=document.getElementById('cash').getBoundingClientRect();for(let i=0;i<n;i++)add({kind:'coin',sx:x,sy:y,mx:lerp(x,r.left+r.width/2,.3)+rnd(-90,90),my:y-rnd(60,150),ex:r.left+r.width/2,ey:r.top+r.height/2,life:rnd(.65,.95),t:-i*.06,r:rnd(1,1.5)})};
const KONF=[Y,'#e0483f','#5fd0dc','#fff','#8fcf7a','#d7a6e0'];
function partikler(dt){const w=innerWidth,h=innerHeight,d=Math.min(2,devicePixelRatio||1);if(top.width!==Math.round(w*d)||top.height!==Math.round(h*d)){top.width=Math.round(w*d);top.height=Math.round(h*d)}
  if(!ps.length&&!dirty)return;tc.setTransform(d,0,0,d,0,0);tc.clearRect(0,0,w,h);dirty=ps.length>0;
  ps=ps.filter(p=>{p.t+=dt;if(p.t<0)return true;const k=p.t/p.life;if(k>=1){if(p.kind==='coin')bump();return false}
   if(p.kind==='coin'){const e=k*k*(3-2*k),u=1-e;p.x=u*u*p.sx+2*u*e*p.mx+e*e*p.ex;p.y=u*u*p.sy+2*u*e*p.my+e*e*p.ey;gold(tc,p.x,p.y,p.r,p.a+p.t*p.va);return true}
   p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;tc.globalAlpha=clamp((1-k)*2.5);
   if(p.kind==='text'){tc.font='700 20px Barlow,sans-serif';tc.textAlign='center';tc.lineWidth=5;tc.lineJoin='round';tc.strokeStyle=INK;tc.strokeText(p.s,p.x,p.y);tc.fillStyle=p.col||'#fff';tc.fillText(p.s,p.x,p.y)}
   else if(p.kind==='chip')at(tc,p.x,p.y,p.r/5,p.a,()=>{P(tc,'M-5-2l5-4 5 3-1 6-6 2z',p.col);P(tc,'M0-6l5 3-1 6-3-3z','#0003')});
   else if(p.kind==='gold')gold(tc,p.x,p.y,p.r/5,p.a);
   else if(p.kind==='spark')L(tc,[[p.x,p.y],[p.x-p.vx*.03,p.y-p.vy*.03]],p.col,2.5);
   else if(p.kind==='puff')O(tc,p.x,p.y,p.r*(1+k*2.500),p.col);
   else if(p.kind==='konf')at(tc,p.x,p.y,1,p.a,()=>R(tc,-4,-2.500*abs(cos(p.t*9)),8,5*abs(cos(p.t*9))+.5,p.col));
   else if(p.kind==='fjær')at(tc,p.x+sin(p.t*6)*8,p.y,1,sin(p.t*6),()=>P(tc,'M-8 0q8-6 16 0-8 5-16 0z',p.col));
   else if(p.kind==='tann')at(tc,p.x,p.y,p.r/8,p.a,()=>P(tc,'M-10-9q5-5 10-1 6-4 10 1 4 6-1 12l-3 8q-3 3-4-3-2-5-5 0-1 6-4 3l-3-8q-5-6 0-12z',p.col));
   tc.globalAlpha=1;return true})}
let bt=0;function bump(){const el=document.getElementById('cash');el.classList.add('bump');clearTimeout(bt);bt=setTimeout(()=>el.classList.remove('bump'),90)}

// --- Scenen på toppen, 260 enheter høy ---
const cv=document.getElementById('scene'),sc=cv.getContext('2d');
const STEIN=[['#8d4a5e','#c07482','#6b3350','gull'],['#3f7f8c','#77bcc0','#2b5a6d','krystall'],['#a9714c','#d9a272','#7d4d38','fossil'],['#5b5480','#8d84b5','#403a63','dypt']];
let sw=1,rist=0,sted={x:0,y:0,s:1},pek=[.6,.3],dag=30,auto=0,st={type:0,hp:12,ny:1,hopp:0},gå=0;
const TID=[[0,'#5f8fc4','#ffd0a8',.15],[.08,'#2fb0c4','#c9f0dc',0],[.5,'#2fb0c4','#c9f0dc',0],[.6,'#96508a','#ffa06e',.18],[.68,'#1d2452','#5a6aa6',.5],[.94,'#1d2452','#5a6aa6',.5],[1,'#5f8fc4','#ffd0a8',.15]];
const himmel=d=>{const i=TID.findIndex((q,i)=>TID[i+1]&&d<TID[i+1][0]),a=TID[i],b=TID[i+1],k=(d-a[0])/(b[0]-a[0]);return [mix(a[1],b[1],k),mix(a[2],b[2],k),lerp(a[3],b[3],k)]};
const HUS=[[-178,72,54,'#f27a6a','BANK',0],[-252,62,42,'#7fd0d4','PUB',0],[128,64,46,'#f3dca6','SPADER',3],[-332,68,60,'#d7a6e0','TANN',5],[300,72,64,'#8fcf7a','HOTELL',6],[-408,66,46,'#ffcb2e','KART',7],[384,74,76,'#f59c86','BØRS',9]];
const FOLK=[['#7d5ba6','slouch','#7a4327',13],['#2f9c95','bun',null,-10],['#2f3a63','top','#5b5366',8],['#c93f4f','bowler','#c96a2e',-15],['#8a5236','hard','#8a8390',18],['#5fbcc4','rain',null,-12]];
function hus(c,x,[,w,h,f,s],mork,t){const y=234;R(c,x,y-h,w,h,f);R(c,x+w*.7,y-h,w*.3,h,'#0002');R(c,x+5,y-h-27,w-10,22,f);R(c,x+5,y-h-27,w-10,4,'#fff6');R(c,x-4,y-h-7,w+8,7,WD);T(c,s,x+w/2,y-h-11,11,INK);R(c,x+w/2-7,y-26,14,26,WD);R(c,x+w-18,y-h-38,8,14,WD);
  const v=mork>.25?'#fff0a0':'#d9f3f0';R(c,x+8,y-h+10,12,14,v);R(c,x+w-20,y-h+10,12,14,v);if(mork>.25){c.globalAlpha=.25;O(c,x+14,y-h+17,16,Y);O(c,x+w-14,y-h+17,16,Y);c.globalAlpha=1}
  for(let i=0;i<4;i++){const k=(t*.16+i/4+abs(x)*.01)%1;c.globalAlpha=(1-k)*.45;O(c,x+w-14+k*k*26,y-h-40-k*38,3+k*8,'#fff')}c.globalAlpha=1}
const gran=(c,x,y,k,t)=>at(c,x,y,k,sin(t*.9+x)*.018,()=>{R(c,-3,-12,6,12,WD);P(c,'M0-64l14 24h-7l12 18h-8l12 16h-46l12-16h-8l12-18h-7z','#1f7a6c');P(c,'M0-64l14 24h-7l12 18h-8l12 16H4z','#155d57')});
function rute(r){const d=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*d),h=Math.round(r.height*d);return [d,w,h]}
function scene(S,t,dt){const r=cv.getBoundingClientRect();if(r.bottom<60||!r.width)return;const [d,w,h]=rute(r);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const c=sc,s=h/260,B=w/s,m=B/2,hot=S.hot>0,lag=S.n.filter(Boolean).length;sted={x:r.left,y:r.top,s:s/d};
  if(on&&!still)dag+=dt;let [a,b,mork]=himmel((dag/300)%1);if(hot){const k=.65+sin(t*5)*.1;a=mix(a,'#d8452f',k);b=mix(b,'#ffd45e',k);mork*=.4}
  c.setTransform(s,0,0,s,0,0);const sx=rist*sin(t*71)*6,sy=rist*cos(t*57)*4;rist=Math.max(0,rist-dt*3.5);c.translate(sx,sy);
  const g=c.createLinearGradient(0,0,0,220);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-20,-20,B+40,300);
  if(mork>.2){c.globalAlpha=(mork-.2)*3;for(let i=0;i<46;i++)O(c,(i*97.3)%B,(i*53.7)%130,.7+(i%3)*.4+sin(t*2+i)*.3,'#fff')}c.globalAlpha=1;
  const f=(dag/300)%1,dagt=f<.64,k=dagt?f/.64:(f-.64)/.36,ox=lerp(-30,B+30,k),oy=130-sin(k*Math.PI)*88;
  if(dagt){at(c,ox,oy,1,t*.05,()=>{c.fillStyle='#fff3b030';for(let i=0;i<9;i++){c.rotate(TAU/9);c.beginPath();c.moveTo(0,0);c.lineTo(-14,150);c.lineTo(14,150);c.fill()}});O(c,ox,oy,40+sin(t)*2,'#fff3b055');O(c,ox,oy,27,'#fff3b0')}else{O(c,ox,oy,38,'#ffffff18');O(c,ox,oy,22,'#f2efff');O(c,ox-7,oy-4,4,'#d3cfe8');O(c,ox+6,oy+7,5,'#d3cfe8');O(c,ox+8,oy-8,3,'#d3cfe8')}
  for(let i=0;i<5;i++){const z=.6+(i%3)*.25,x=((i*211+t*(4+i*1.300))%(B+200))-100,y=24+(i*37)%62;c.globalAlpha=mork>.3?.25:.85;at(c,x,y,z,0,()=>P(c,'M-40 12q2-15 18-12 9-17 28-5 17-7 21 9 12 0 12 8z','#fff'))}c.globalAlpha=1;
  for(let i=0;i<4;i++){const x=((t*16+i*17+i*i*5)%(B+260))-60,y=62+i*7+sin(t+i)*5,v=sin(t*7+i)*4;if(dagt)L(c,[[x-7,y-v],[x,y],[x+7,y-v]],'#2a122680',1.8)}
  c.save();c.translate(m-450,0);P(c,'M-400 200L-280 110l90 60L-90 90 0 190 90 96l54 50L262 60l100 104 70-52 92 72 96-122 120 116 60-60 100 86 100-90 90 70 120-80 100 90v90H-400z',mix('#8fd0cc',b,.35));P(c,'M262 60l100 104-60-24-22-34-26 14-20-32zM620 62l120 116-70-34-20-34-22 14-18-34z','#ffffffa8');c.restore();
  c.fillStyle=mix('#4fae9f',b,.16);c.beginPath();c.moveTo(-20,280);for(let x=-20;x<=B+30;x+=20)c.lineTo(x,196+sin((x-m)*.013+1)*17+sin((x-m)*.031)*6);c.lineTo(B+30,280);c.fill();
  [[-430,228,1],[-290,222,.8],[-120,220,.65],[-96,223,.8],[176,221,.7],[278,226,1],[372,224,.8],[470,228,1.1],[-520,228,1.2],[560,228,1.200]].forEach(q=>gran(c,m+q[0],q[1],q[2],t));
  HUS.forEach(q=>{if(lag>=q[5])hus(c,m+q[0],q,mork,t)});
  // heistårnet
  const hx=Math.min(m+240,B-36);L(c,[[hx-30,236],[hx-7,112],[hx+7,112],[hx+30,236]],WD,8);L(c,[[hx-22,192],[hx+22,192]],W,6);L(c,[[hx-15,154],[hx+15,154]],W,6);P(c,`M${(hx-27).toFixed(0)} 114h54l-9-15h-36z`,'#c93f4f');const fart=S.mgr.some(Boolean)?t*(hot?9:3):0;c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.arc(hx,126,13,0,TAU);c.stroke();for(let i=0;i<3;i++){const q=fart+i*TAU/6;L(c,[[hx-cos(q)*12,126-sin(q)*12],[hx+cos(q)*12,126+sin(q)*12]],INK,2)}L(c,[[hx+13,126],[hx+13,238]],INK,1.8);const ky=196+sin(fart*.22)*32;R(c,hx+5,ky,17,14,'#8791a8',2);gold(c,hx+13,ky,1);
  c.fillStyle='#c9653c';c.beginPath();c.moveTo(-20,300);for(let x=-20;x<=B+30;x+=20)c.lineTo(x,232+sin((x-m)*.01)*2);c.lineTo(B+30,300);c.fill();c.strokeStyle='#f0a35c';c.lineWidth=6;c.beginPath();for(let x=-20;x<=B+30;x+=20)c.lineTo(x,233+sin((x-m)*.01)*2);c.stroke();
  for(let i=0;i<14;i++)O(c,(i*83+m)%B,243+(i*7)%16,2+(i%3),'#a94f30',1.500);
  FOLK.slice(0,Math.min(6,1+Math.ceil(lag/2))).forEach((q,i)=>{const v=q[3]*(hot?2.6:1),x=(((i*173+t*v)%(B+80))+B+80)%(B+80)-40;guy(c,x,240+(i%3)*1.5,.5,{shirt:q[0],hat:q[1],hc:i==1?'#33202b':i==5?Y:q[1]==='hard'?Y:INK,beard:i%2?null:q[2],stache:i%2?q[2]:null,walk:t*abs(v)*.42+i,flip:v<0,blink:blinker(t,i),mouth:hot?1:0,rh:hot?[12,-55]:[10+sin(t*5+i)*5,-19],lh:hot?[-12,-55]:[-9-sin(t*5+i)*5,-19]})});
  S.dal.fam.forEach((q,i)=>{const v=9+i%3*3,x=((i*97+40+t*v)%(B+90))-45,k=famStr(q)*.62;guy(c,x,245+i%2*2,k,{...famLook(q),walk:t*v*.4+i,blink:blinker(t,i+4),mouth:hot?1:0,rh:hot||(t+i*4)%11<1.5?[13,-54]:[10+sin(t*4+i)*4,-19],lh:hot?[-13,-54]:[-9-sin(t*4+i)*4,-19]});if(q.n)T(c,q.n,x,245-68*k-8,10,mork>.4?'#fff':INK)});
  if(lag>4){const x=((t*20)%(B+240))-120;mule(c,x,243,.55,t*8,true)}
  if(mork>.02){const q=c.createLinearGradient(0,90,0,215);q.addColorStop(0,'rgba(22,14,62,0)');q.addColorStop(1,`rgba(22,14,62,${mork*.75})`);c.fillStyle=q;c.fillRect(-20,90,B+40,200)}
  // stein
  const X=m+68,Yb=250,z=STEIN[st.type];st.ny=Math.min(1,st.ny+dt*3);st.hopp=Math.max(0,st.hopp-dt*7);const e=st.ny<1?1-cos(st.ny*9)*(1-st.ny):1;
  if(mork>.25){c.globalAlpha=.22;O(c,m,Yb-40,130+sin(t*9)*3,'#ffcb2e',75);c.globalAlpha=1}
  O(c,m,252,112,'#0000002e',7);c.save();c.translate(X+st.hopp*4,Yb);c.scale(e*(1+st.hopp*.05),e*(1-st.hopp*.07));
  P(c,'M-56 0l8-54 26-34 38-3 30 34 10 57z',z[0]);P(c,'M-56 0l8-54 26-34 12 40-16 48z',z[1]);P(c,'M16-91l30 34 10 57H18l8-46z',z[2]);P(c,'M-48-54l26-34 12 2-24 34z','#ffffff28');
  if(z[3]==='krystall')[[-20,-20,-.3],[12,-50,.2],[34,-14,.4],[-4,-66,-.1]].forEach(q=>at(c,q[0],q[1],1.200,q[2],()=>{P(c,'M-6 10l-2-18 7-10 7 10-1 18z','#8ff0ee');P(c,'M0-18l7 10-1 18h-5z','#48b9c8')}));
  else if(z[3]==='fossil'){at(c,6,-44,1.300,.15,()=>{P(c,'M-20 4q-2-16 14-17 18-1 20 11l8 5-9 7h-20q-11 0-13-6z','#f3e6c8');O(c,-2,-3,4,'#7d4d38');for(let i=0;i<5;i++)P(c,`M${-4+i*4} 9l2 4 2-4z`,'#f3e6c8')});gold(c,-24,-16,1.800);gold(c,30,-12,1.500)}
  else{gold(c,-20,-52,2.500);gold(c,14,-24,2);gold(c,20,-66,1.600);gold(c,-28,-14,1.600);if(z[3]==='dypt'){gold(c,-2,-42,2.700);gold(c,36,-40,1.800)}}
  const skade=12-st.hp;c.strokeStyle='#2a1226aa';c.lineWidth=2.4;c.lineCap='round';['M-46-40l14 4 5 12','M-32-36l12-10 10 5 6-12','M-27-24l10 8-3 12','M-4-53l12 7 3 14 12 5','M11-32l-8 14 5 14','M23-27l12-9 9 4','M-10-41l2 18-9 7'].slice(0,Math.ceil(skade/12*7)).forEach(q=>P(c,q,null,'#2a1226b0',2.4));
  if(sin(t*1.7)>.8)star(c,-18,-56,10*(sin(t*1.7)-.8)*5,'#fff');c.restore();
  if(S.dal.eier.svart)katt2(c,Math.min(m+158,B-40),252,.8,t,hot);
  if(S.dal.eier.graa)katt2(c,hx,100,.62,t+3,hot,true);
  // graveren
  const egen=S.mgr.some(Boolean);if(egen&&!still){auto+=dt*(hot?3.500:1);if(auto>1.6){auto=0;sw=0;st.hopp=.5;flis(3)}}
  sw=Math.min(1,sw+dt*3.2);const spenn=egen&&auto>1.2?(auto-1.2)/.4:0,v=sw<1?lerp(.36,-1.15,sw<.18?0:1-(1-(sw-.18)/.82)**3):-1.15-spenn*.55+sin(t*1.8)*.05,n=clamp((v+1.15)/1.51),gx=lerp(15,20,n),gy=lerp(-31,-26,n);
  const pick=()=>at(c,gx,gy,1,v,()=>{L(c,[[-9,0],[30,0]],WL,4.2);L(c,[[-9,-1],[30,-1]],'#d99a62',1.4);c.strokeStyle='#dbe3ec';c.lineWidth=5;c.lineCap='round';c.beginPath();c.arc(16,0,14,-1.15,1.15);c.stroke();c.strokeStyle='#8791a8';c.lineWidth=2;c.beginPath();c.arc(14.500,0,14,0,1.1);c.stroke()});
  const tørk=!egen&&sw===1&&(t%9)>7.4;
  guy(c,m-74+(hot?sin(t*50)*.8:0),252,2,{...kle(S.dal.ant),jaw:n*2+(hot?sin(t*12)*2:0),lean:n*7-1-spenn*3,bob:sw<1?n*4:sin(t*2.2)*.9-.5,brow:hot?3:spenn*2,blink:tørk||blinker(t,0),look:pek,wild:hot?t:0,mouth:hot?1:0,hop:sw<1?-n*3:0,held:pick,
    rh:tørk?[4+sin(t*8)*4,-54]:[gx+cos(v)*4,gy+sin(v)*4],rb:1,lh:[gx-cos(v)*6,gy-sin(v)*6],lb:1});
  if(S.dal.tell.tur)for(let i=0;i<3;i++){const v=sin(t*.35+i*2.1),go=abs(cos(t*.35+i*2.1))>.35,r=cos(t*.35+i*2.1)>0?1:-1;hund(c,i,m-150+v*16+(i-1)*32,254+i*2,.72*r,go?t*9+i:t*2+i,go,{glad:hot||(t+i*3)%9<2,blink:blinker(t,i+2)})}
  if(hot){for(let i=0;i<6;i++){const k=(t*1.4+i/6)%1;c.globalAlpha=(1-k)*.6;O(c,m-74+(i%2?24:-24)+sin(i*9+t*3)*5,134-k*36,3+k*7,'#fff')}c.globalAlpha=1}
  for(let i=0;i<9;i++){const x=(i*137+t*6)%B,y=120+(i*47)%100+sin(t+i*2)*9;c.globalAlpha=mork>.3?.5+.5*sin(t*3+i):.3;O(c,x,y,mork>.3?1.700:1,mork>.3?'#f4ff9a':'#fff')}c.globalAlpha=1}
const punkt=(x,y)=>[sted.x+x*sted.s,sted.y+y*sted.s],treff=()=>punkt(cv.width/(sted.s*Math.min(2,devicePixelRatio||1))/2+20,196);
function flis(n){const [x,y]=treff();if(y<90)return;burst(x,y,n,'chip',STEIN[st.type].slice(0,3),190);for(let i=0;i<n/2;i++)add({kind:'spark',x,y,vx:-rnd(60,260),vy:-rnd(20,260),g:500,life:rnd(.2,.45),col:'#fff3a8'})}

// --- Hulene tegnes bare når de er synlige ---
let ruter=[],fase=Array(10).fill(0).map((_,i)=>i*1.300),annen=0;const io=new IntersectionObserver(l=>l.forEach(e=>{const q=ruter.find(q=>q&&q.el===e.target);if(q)q.vis=e.isIntersecting}),{rootMargin:'40px'});
function huler(S,t,dt){for(let i=0;i<10;i++){const q=ruter[i];if(!q)continue;const go=S.mgr[i]||S.on[i];if(go&&on&&!still)fase[i]+=dt*(S.hot>0?1.9:1);if(!q.vis)continue;
  const r=q.el.getBoundingClientRect();if(!r.width)continue;const [d,w,h]=rute(r);if(q.el.width!==w||q.el.height!==h){q.el.width=w;q.el.height=h}const c=q.c;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);
  const s=Math.max(Math.min(w/160,h/110),h/110*.8),bw=w/s,ox=bw>=160?(bw-160)/2:-clamp(FOKUS[i]-bw/2,0,160-bw);c.setTransform(s,0,0,s,ox*s,h-110*s);
  R(c,-60,98,280,20,'#00000040');HULE[i](c,fase[i],t,!!go);c.globalAlpha=1;
  for(let k=0;k<6;k++){const x=(k*37+t*3+i*11)%160,y=(k*29+sin(t*.7+k)*8+i*7)%90;c.globalAlpha=.25+.2*sin(t*2+k);O(c,x,y,.8,'#ffe9b0')}c.globalAlpha=1}}

addEventListener('pointermove',e=>{const [x,y]=punkt(cv.width/(sted.s*Math.min(2,devicePixelRatio||1))/2-70,150);pek=[clamp((e.clientX-x)/160,-1,1),clamp((e.clientY-y)/160,-1,1)]},{passive:true});
let klokke=0;
return {
 tegn:{P,R,O,L,T,at,gold,star,guy,mule,mix,blinker,kle,hund,katt2,mot:MOT},
 settings:v=>{on=v;if(!v)ps=[]},
 reset:()=>{io.disconnect();ruter=[];document.querySelectorAll('.art canvas').forEach(el=>{const i=+el.dataset.i;ruter[i]={el,c:el.getContext('2d'),vis:true};io.observe(el)})},
 frame:(S,dt)=>{if(on&&!still)klokke+=dt;else klokke=1;if(!on||still){sw=1;rist=0}
   if(!on||still){if((annen+=dt)<.25)return;annen=0}
   scene(S,klokke,dt);if(!on||still){huler(S,klokke,0);partikler(1);return}
   if((annen+=dt)>.03){huler(S,klokke,annen);annen=0}
   if(S.hot>0&&Math.random()<dt*26)add({kind:'gold',x:rnd(0,innerWidth),y:-10,vy:rnd(120,260),vx:rnd(-20,20),g:120,r:rnd(4,9),life:3});
   kvote=Math.min(4,kvote+dt*4);partikler(dt)},
 // Returnerer true når steinen sprekker
 hit:()=>{sw=0;auto=0;st.hopp=1;rist=Math.max(rist,.25);st.hp--;flis(7);if(st.hp>0)return false;const [x,y]=punkt(cv.width/(sted.s*Math.min(2,devicePixelRatio||1))/2+68,205);
   burst(x,y,26,'chip',STEIN[st.type].slice(0,3),380,{r:11});burst(x,y,14,'gold',Y,340);for(let i=0;i<8;i++)add({kind:'puff',x,y:y+20,vx:rnd(-120,120),vy:rnd(-50,0),r:rnd(8,16),life:.8,col:'#f0cfae88'});mynter(x,y,8);rist=1;st={type:(st.type+1+Math.floor(Math.random()*3))%4,hp:12,ny:0,hopp:0};return true},
 text:(x,y,s,col)=>add({kind:'text',x:x+(col?0:rnd(-34,34)),y:y-14-(col?0:rnd(0,18)),vx:col?0:rnd(-30,30),vy:col?-35:-110,s,col,life:col?1.7:.75}),
 coins:(x,y,n=5)=>mynter(x,y,n),
 pay:(el)=>{if(kvote<1||!el)return;const r=el.getBoundingClientRect();if(r.top<90||r.bottom>innerHeight-50)return;kvote--;mynter(r.right,r.top+8,3)},
 buy:el=>{const r=el.getBoundingClientRect();for(let i=0;i<9;i++)add({kind:'spark',x:rnd(r.left,r.right),y:r.top+4,vx:rnd(-90,90),vy:-rnd(80,240),g:500,life:rnd(.3,.6),col:Y})},
 party:el=>{const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,55,'konf',KONF,430,{g:420,life:1.7});rist=.4},
 dig:el=>{const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;for(let i=0;i<34;i++)add({kind:'chip',x:rnd(r.left,r.right),y,vx:rnd(-160,160),vy:-rnd(100,420),g:900,r:rnd(5,13),life:rnd(.6,1.3),col:getComputedStyle(el.closest('.layer')).getPropertyValue('--r')});for(let i=0;i<14;i++)add({kind:'puff',x:rnd(r.left,r.right),y,vx:rnd(-60,60),vy:rnd(-60,10),r:rnd(12,24),life:rnd(.6,1.1),col:'#f0cfae77'});rist=1},
 feathers:(x,y)=>burst(x,y,14,'fjær',['#241a33','#fff','#2c6d86'],200,{g:90,life:1.6}),
 fever:()=>{rist=1;burst(innerWidth/2,innerHeight*.35,40,'gold',Y,560,{r:9,life:1.5})},
 bust:()=>{rist=1;for(let i=0;i<70;i++)add({kind:i%3?'chip':'tann',x:rnd(0,innerWidth),y:-rnd(10,300),vx:rnd(-40,40),vy:rnd(100,300),g:700,r:rnd(9,18),life:rnd(1.3,2.300),col:i%3?LAYERS[i%10].rock:i%2?Y:'#fff8ea'})},
 // for tester
 _set:o=>{if('dag'in o)dag=o.dag;if('fase'in o)fase=fase.map(()=>o.fase)},_n:()=>ps.length};
})();
