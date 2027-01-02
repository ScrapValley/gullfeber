{
const $=q=>document.querySelector(q),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEY='gullfeber1';
let S=fresh(),tab='menn',tele=null,birdAt=0,birdT=-1,nextTele=100,nextBird=55,rows=[],sig='',newsAt=0,ready=false;

// --- Tall ---
const BIG=['millioner','milliarder','billioner','billiarder','trillioner','trilliarder','kvadrillioner','kvadrilliarder','kvintillioner','kvintilliarder','sekstillioner','sekstilliarder','septillioner','septilliarder','oktillioner','oktilliarder','nonillioner','nonilliarder','desillioner','desilliarder'];
const SHORT=['mill.','mrd.','bill.','brd.','trill.','trd.','kvadr.','kvadrd.','kvint.','kvintd.','sekst.','sekstd.','sept.','septd.','okt.','oktd.','non.','nond.','des.','desd.'];
const nf=(x,d=0)=>x.toLocaleString('nb-NO',{minimumFractionDigits:d,maximumFractionDigits:d});
function num(x,long){if(x<1e6)return nf(Math.floor(x));let e=Math.floor(Math.log10(x)/3+1e-9);
  if(x/1e3**e>=999.95)e++;const k=e-2;
  if(k>=BIG.length){const p=Math.floor(Math.log10(x)+1e-9);return nf(x/10**p,2)+'e'+p}
  const v=x/1e3**e;return nf(v,v<10?2:v<100?1:0)+' '+(long?BIG:SHORT)[k]}
const kr=(x,l)=>num(x,l)+' kr';
const dur=s=>s<60?nf(s,s<10?1:0)+' s':s<3600?Math.floor(s/60)+' min '+Math.floor(s%60)+' s':Math.floor(s/3600)+' t '+Math.floor(s%3600/60)+' min';

// --- Lyd: alt lages her, ingen lydfiler ---
let ac=null,ut=null;const stoy={};
function note(f,t=0,len=.2,type='triangle',v=.12){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,a);
  g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,a+.008);g.gain.exponentialRampToValueAtTime(.0005,a+len);o.connect(g).connect(ut);o.start(a);o.stop(a+len+.02)}
// Tone som glir, til mjau, voff og snørelyd
function glid(f1,f2,t=0,len=.2,type='triangle',v=.12){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f1,a);o.frequency.exponentialRampToValueAtTime(f2,a+len);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,a+len*.2);g.gain.exponentialRampToValueAtTime(.0005,a+len);o.connect(g).connect(ut);o.start(a);o.stop(a+len+.02)}
// Støy er grunnlaget for vann, vind, regn, ild og fottrinn.
let sus=null;const susLyd=()=>{if(sus)return sus;const n=ac.sampleRate*3;sus=ac.createBuffer(1,n,ac.sampleRate);const d=sus.getChannelData(0);let b=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;b=b*.6+w*.4;d[i]=b}for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[n-4000+i]*(1-k)}return sus};
function puff(fr,t=0,len=.08,v=.1,type='bandpass',q=1){if(!ac)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),a=ac.currentTime+t;s.buffer=susLyd();f.type=type;f.frequency.value=fr;f.Q.value=q;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.0005,a+len);s.connect(f).connect(g).connect(ut);s.start(a,Math.random()*2,len+.05)}
// Bakgrunnslyder som går hele tiden. Kall med ønsket styrke; det som ikke nevnes, toner ut.
const ATMO={vann:['bandpass',900,.7,.5],hav:['lowpass',520,.5,.12],vind:['lowpass',300,.6,.07],regn:['highpass',2200,.4,0],ild:['bandpass',480,1.5,2.3],hule:['lowpass',170,1,.05]};
function atmos(v={}){if(!ac||ac.state!=='running')return;const på=S.sfx&&!document.hidden;for(const k in ATMO){const m=på?(v[k]||0):0;let l=stoy[k];if(!l){if(m<.002)continue;const [type,fr,q,lfo]=ATMO[k],s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=susLyd();s.loop=true;f.type=type;f.frequency.value=fr;f.Q.value=q;g.gain.value=0;s.connect(f).connect(g).connect(ut);s.start();if(lfo){const o=ac.createOscillator(),og=ac.createGain();o.frequency.value=lfo;og.gain.value=fr*.35;o.connect(og).connect(f.frequency);o.start()}l=stoy[k]={g,m:0}}if(Math.abs(l.m-m)>.003||m===0&&l.m){l.m=m;l.g.gain.setTargetAtTime(m,ac.currentTime,.4)}}}
const SFX={heis:()=>{glid(90,240,0,.55,'sawtooth',.03);[0,.14,.28,.42].forEach(t=>puff(700,t,.05,.12));note(1175,.55,.3)},vogn:()=>{for(let i=0;i<9;i++)note(1300+Math.random()*1100,i*.045,.12,'triangle',.07);puff(600,0,.25,.2)},riste:()=>{for(let i=0;i<4;i++)puff(2600+i*300,i*.07,.09,.12,'highpass')},hakke:()=>{note(1500,0,.05,'square',.04);puff(700,0,.12,.3);puff(300,.12,.2,.2,'lowpass')},plukke:()=>{note(700,0,.06,'sine',.12);glid(700,1250,.05,.1,'sine',.1)},snosteg:()=>{puff(900+Math.random()*300,0,.09,.09,'bandpass',2);puff(2600,.03,.05,.04,'highpass')},snoball:()=>{puff(1000,0,.14,.3,'lowpass');puff(3000,.01,.08,.09,'highpass')},svisj:()=>puff(1500,0,.14,.06,'bandpass',3),koke:()=>{for(let i=0;i<9;i++)glid(180+Math.random()*160,420+Math.random()*260,i*.13,.09,'sine',.08);puff(500,0,1.2,.08,'lowpass')},hammer:()=>{[0,.17,.34].forEach(t=>{note(240,t,.06,'square',.06);puff(1100,t,.06,.22)});note(880,.52,.3)},papir:()=>{puff(3500,0,.1,.12,'highpass');puff(2500,.12,.16,.1,'highpass');note(988,.3,.25);note(1319,.4,.35)},klapp:()=>{for(let i=0;i<26;i++)puff(1100+Math.random()*900,Math.random()*1.7,.035,.09,'bandpass',1.4)},jubel:()=>{for(const f of [330,415,494])glid(f*.8,f*1.25,Math.random()*.1,.6,'sawtooth',.018)},boing:()=>{glid(160,520,0,.16,'sine',.18);glid(520,200,.16,.22,'sine',.12)},bae:()=>{for(let i=0;i<5;i++)glid(330,300,i*.075,.07,'sawtooth',.05)},klukk:()=>{[0,.13,.26].forEach((t,i)=>glid(620+i*60,480,t,.07,'triangle',.11));glid(900,560,.42,.2,'triangle',.11)},prat:()=>{const f=240+Math.random()*260;for(let i=0;i<3;i++)glid(f*(1+Math.random()*.2),f*(.9+Math.random()*.25),i*.07,.055,'triangle',.022)},iih:()=>{glid(700,1300,0,.22,'sawtooth',.035);glid(1300,500,.22,.4,'sawtooth',.03)},bjeller:()=>{for(let i=0;i<5;i++)note(2093+i%2*500,i*.12,.3,'sine',.03)},rakett:()=>glid(300,1500,0,.65,'sine',.035),smell:()=>{puff(220,0,.7,.5,'lowpass');puff(2600,.05,.6,.07,'highpass')},steg:()=>puff(420+Math.random()*200,0,.06,.09,'lowpass'),vaatsteg:()=>{puff(1300,0,.1,.12);glid(500,240,0,.07,'sine',.03)},plask:()=>{puff(900,0,.35,.35);glid(700,180,0,.18,'sine',.09)},kast:()=>glid(900,1900,0,.28,'sine',.05),napp:()=>{glid(420,180,0,.12,'sine',.2);glid(420,180,.16,.12,'sine',.2);note(1320,.02,.2)},snelle:()=>note(1500+Math.random()*300,0,.025,'square',.022),mynt:()=>{note(1320,0,.08,'triangle',.09);note(1760,.06,.22,'triangle',.09)},dor:()=>{puff(300,0,.12,.3,'lowpass');note(520,.09,.12);note(660,.17,.2)},mjau:()=>{glid(560,900,0,.16,'triangle',.12);glid(900,480,.16,.3,'triangle',.12)},voff:()=>{glid(420,170,0,.11,'sawtooth',.11);glid(460,180,.17,.12,'sawtooth',.11)},dyr:()=>{glid(700,950,0,.09,'sine',.09);glid(800,1100,.11,.12,'sine',.09)},fugl:()=>{const f=2300+Math.random()*900,n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++)glid(f,f*(1.1+Math.random()*.3),i*.11,.07,'sine',.028)},siriss:()=>{for(let i=0;i<4;i++)note(4300,i*.045,.03,'sine',.012)},ugle:()=>{glid(420,380,0,.25,'sine',.05);glid(400,350,.4,.5,'sine',.05)},knitre:()=>puff(1800+Math.random()*1500,0,.03,.12),drypp:()=>glid(1500,700,0,.07,'sine',.03),hit:()=>{note(190+Math.random()*60,0,.07,'square',.05);note(1200,0,.05,'triangle',.04)},buy:()=>{note(520,0,.09);note(780,.06,.14)},
  crack:()=>{note(90,0,.3,'sawtooth',.09);note(140,.03,.2,'square',.05);[784,988,1175].forEach((f,i)=>note(f,.1+i*.06,.18))},hire:()=>[392,494,587,784].forEach((f,i)=>note(f,i*.07,.2)),fever:()=>[300,400,500,650,800,1000].forEach((f,i)=>note(f,i*.05,.2,'sawtooth',.05)),
  tele:()=>[0,.09,.18,.36].forEach(t=>note(880,t,.05,'square',.04)),bad:()=>{note(220,0,.25,'sawtooth',.05);note(165,.18,.4,'sawtooth',.05)},
  bust:()=>[500,420,340,260,180,90].forEach((f,i)=>note(f,i*.12,.3,'sawtooth',.06))};
const sfx=n=>{if(S.sfx)SFX[n]()};
const wake=()=>{try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();const k=ac.createDynamicsCompressor();k.threshold.value=-16;k.ratio.value=5;ut=ac.createGain();styrke();ut.connect(k).connect(ac.destination);{const n=Math.floor(ac.sampleRate*1.7),b=ac.createBuffer(2,n,ac.sampleRate);for(let q=0;q<2;q++){const d=b.getChannelData(q);let l=0;for(let i=0;i<n;i++){l=l*.45+(Math.random()*2-1)*.55;d[i]=l*(1-i/n)**3.2}}const rom=ac.createConvolver(),w=ac.createGain();rom.buffer=b;w.gain.value=.2;ut.connect(rom).connect(w).connect(k)}}if(ac.state!=='running')ac.resume().catch(()=>{})}catch{}};
const styrke=()=>{if(ut)ut.gain.value=S.vol*S.vol*3.2};
function music(){if($('#stage').open)DAL?.bakgrunn();if(!$('#stage').open&&!$('#start')){atmos({hule:.05,vind:.012});if(ac&&S.sfx&&Math.random()<.012)SFX.drypp()}if(!S.music||$('#stage').open||$('#start')||!ac||ac.state!=='running'||document.hidden)return;(gruveMus||=lagMusikk({note,puff,glid,tid:()=>ac.currentTime}))({stil:S.hot>0?'feber':'gruve',vinter:arstid(Date.now())==='vinter'})}
let gruveMus=null;

let DAL;const skjer=(k,n)=>{hend(S.dal,k,n);S.dal.v++};
// --- Småting på skjermen ---
function toast(t){const o=$('#stage').open?$('#stage'):document.body;if($('#toasts').parentNode!==o)o.append($('#toasts'));const d=document.createElement('div');d.textContent=t;$('#toasts').append(d);while($('#toasts').children.length>2)$('#toasts').firstChild.remove();setTimeout(()=>d.remove(),4200)}
const pop=(x,y,t,c)=>FX.text(x,y,t,c);
const set=(el,t)=>{if(el.textContent!==t)el.textContent=t};

// --- Gruva ---
$('#bird').innerHTML=BIRD;
const EDGES=['M0 12V7q60-9 130-3t150 1 140-3 180 4V12z','M0 12V5q80 8 170 1t160-2 120 4 150-4V12z'];
function build(){rows=[];$('#layers').innerHTML=LAYERS.map((l,i)=>{
    const top=`<svg class="edge" viewBox="0 0 600 12" preserveAspectRatio="none" aria-hidden="true"><path d="${EDGES[i%2]}"/></svg><i class="shaft"></i>`;
    if(S.n[i])return `<div class="layer" style="--r:${l.rock}" data-i="${i}">${top}<div class="cave"><button class="art" aria-label="Kjør ${l.name}"><canvas data-i="${i}" aria-hidden="true"></canvas><span class="tap">Kjør</span></button>
      <div class="info"><h2 class="lname">${l.name}</h2><p>${l.desc}</p><div class="nums"><span class="inc"></span><span class="tim"></span></div><div class="track"><div class="cartwrap"><div class="cart">${CART}</div></div></div></div>
      <div class="side"><button class="buy"><b></b><span></span></button><div class="mark"></div></div></div></div>`;
    if(i&&!S.n[i-1])return '';
    return `<div class="layer" style="--r:${l.rock}" data-i="${i}">${top}<button class="dig"><b>Grav deg ned til neste lag</b><span></span></button></div>`}).join('')
    +(S.n[9]?`<p class="deep">Under her er det bare advokater.</p>`:`<p class="deep">Det rumler lenger nede.</p>`);
  document.querySelectorAll('.layer').forEach(el=>{const i=+el.dataset.i,q=s=>el.querySelector(s);
    if(S.n[i]){rows[i]={el,cart:q('.cart'),inc:q('.inc'),tim:q('.tim'),buy:q('.buy'),b:q('.buy b'),c:q('.buy span'),mark:q('.mark')};
      q('.art').onclick=()=>{if(start(S,i))addHeat(1.5);else if(S.mgr[i])addHeat(.6);sfx('hit');draw()};
      q('.buy').onclick=()=>{const k=amount(S,i),m=marksHit(S.n[i]);if(buy(S,i,k)){sfx('buy');skjer('kjop',k);const h=marksHit(S.n[i]);if(h>m)FX.party(rows[i].el);else FX.buy(rows[i].buy);if(h>m)toast(`${LAYERS[i].name}: ${S.n[i]} stk! ${h<=6?'Dobbel fart.':'Dobbel inntekt.'}`);draw()}}}
    else{const d=q('.dig');rows[i]={dig:d,c:q('.dig span')};d.onclick=()=>{if(buy(S,i,1)){FX.dig(d);sfx('hire');toast('Nytt lag: '+LAYERS[i].name);build();draw();save()}}}});
  FX.reset()}
function addHeat(x){if(heat(S,x)){skjer('feber');FX.fever();sfx('fever');toast('Gullfeber! Alt tjener tre ganger så mye.')}}
$('#digger').onclick=e=>{const p=swing(S);earn(S,p);const br=FX.hit();if(br){skjer('stein');DAL.funn(.35);const q=swing(S)*8;earn(S,q);sfx('crack');pop(innerWidth<1000?innerWidth/2+60:$('#digger').offsetWidth/2+60,235,'Stein knust! +'+kr(q),'#ffcb2e')}S.taps++;skjer('hakk');addHeat(3.4);sfx('hit');const r=$('#digger').getBoundingClientRect();
  pop(e.clientX||r.left+r.width*.55,e.clientY||r.top+40,'+'+num(p));};
document.querySelectorAll('.modes button').forEach(b=>b.onclick=()=>{S.mode=b.dataset.m;draw()});

function draw(){
  set($('#cash'),kr(S.cash,innerWidth>420));
  const b=boost(S);set($('#rate'),kr(rate(S)*b)+' i sekundet'+(b>1?` (${b}×)`:''));
  set($('#feverTxt'),S.hot>0?`Gullfeber! 3× inntekt i ${Math.ceil(S.hot)} s`:S.buff?`${S.buff.m}× inntekt i ${Math.ceil(S.buff.s)} s`:'Gullfeber: hakk i fjellet for å fylle måleren');
  document.querySelectorAll('.modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));
  rows.forEach((r,i)=>{if(!r)return;
    if(r.dig){const p=price(S,i,1),ok=p<=S.cash;r.dig.classList.toggle('ok',ok);r.dig.setAttribute('aria-disabled',!ok);set(r.c,ok?`Pris ${kr(p)}. Du har råd!`:`Pris ${kr(p)}`);return}
    const c=cycle(S,i),on=S.on[i]||S.mgr[i],fast=S.mgr[i]&&c<.4,k=amount(S,i),p=price(S,i,k),ok=p<=S.cash,x=payout(S,i)*b;
    r.el.className='layer'+(S.mgr[i]?' auto':on?' run':'')+(fast?' fast':'');
    set(r.inc,fast?kr(x/c)+'/s':kr(x));set(r.tim,fast?'Går for fullt':dur(on?c*(1-Math.min(1,S.prog[i])):c));
    set(r.b,'Kjøp '+nf(k));set(r.c,kr(p));r.buy.classList.toggle('no',!ok);r.buy.setAttribute('aria-disabled',!ok);
    set(r.mark,`${nf(S.n[i])} av ${nf(nextMark(S.n[i]))}`)});
  const vv=veiviser(S),ve=$('#veiv');ve.hidden=!vv;if(vv)set(ve,'★ '+vv.g);$('#opp').classList.toggle('lokk',vv?.i===2);
  panel()}

// --- Kontoret ---
const item=(pic,n,d,btn)=>`<div class="item">${pic}<div><h3>${n}</h3><p>${d}</p></div>${btn}</div>`;
const pay=(act,id,cost,unit)=>`<button class="pay" data-a="${act}" data-id="${id}" data-c="${cost}">${unit||kr(cost)}</button>`;
// Ekspedisjoner: formenn reiser i ekte tid og kommer hjem med knapper.
const turer=()=>`<div class="turer"><h3>Ekspedisjoner</h3><p>Send en formann på tur etter knapper. En fetter tar vakta så lenge.</p>${S.dal.eksp.map((q,n)=>`<div class="opp"><div><b>${FOREMEN[q.i].name}</b><br>${TURER[q.t].n}</div>${q.til<=Date.now()?`<button class="pay" data-a="hent" data-id="${n}">Hent ${TURER[q.t].k} knapper</button>`:`<span data-til="${q.til}"></span>`}</div>`).join('')}${S.dal.eksp.length<MAKSTUR&&S.mgr.some((m,i)=>m&&!paaTur(S.dal,i))?`<div class="valg">${TURER.map((t,i)=>`<button data-a="send" data-id="${i}">${t.n}<br><b>${t.min<60?t.min+' min':t.min/60+' t'}: ${t.k} knapper</b></button>`).join('')}</div>`:'<p>Alle som kan reise, er på tur.</p>'}</div>`;
const TABS={
  dal:()=>DAL.fane(),
  menn:()=>`<h2>Formenn</h2><p>De holder lagene i gang, også når du er borte. Send dem på kurs for å tjene mer.</p>`+(S.mgr.some(Boolean)?turer():'')+FOREMEN.map((f,i)=>S.n[i]||S.mgr[i]?item(portrait(i),f.name,S.mgr[i]&&S.kurs[i]<KURS.length?`<b>${KURS[S.kurs[i]]}</b>. ${LAYERS[i].name} tjener dobbelt. Kurs ${S.kurs[i]+1} av ${KURS.length}.`:f.say+' Styrer '+LAYERS[i].name+'.',S.mgr[i]?S.kurs[i]<KURS.length?pay('kurs',i,kursPris(S,i)):'<span class="done">Utlært</span>':pay('hire',i,foremanCost(S,i))):'').join('')+(S.n[9]?'':'<p>Grav dypere for å møte flere.</p>'),
  opp:()=>`<h2>Utstyr</h2><p>Forbedringer med varig virkning, frem til konkursen.</p>`+(pending(S)>=Math.max(10,S.earned*.5)?`<p class="tips">Står det stille? Går du konkurs nå, får du ${num(pending(S))} gulltenner og ${num(pending(S)*3)} % mer inntekt for alltid.</p>`:'')+upgrades(S).map(u=>item(`<div class="sw" style="background:${u.layer<0?Y:LAYERS[u.layer].rock}"><svg viewBox="${u.layer<0?'0 0 24 24':'0 0 160 110'}">${u.layer<0?nug(12,12,1.6):SCENE[u.layer]}</svg></div>`,u.name,u.d+'.',pay('up',u.id,u.cost))).join(''),
  tann:()=>{const p=pending(S);return `<h2>Konkurs og tannhelse</h2><p>Går du konkurs, tar banken alt unntatt det du har i munnen. Hver gulltann gir 3 % mer inntekt.</p><div class="grin">${grin(S.earned)}</div>
    <p><span class="big">${num(S.teeth)}</span> ${S.teeth===1?'gulltann':'gulltenner'}, +${num(S.teeth*3)} % inntekt</p><p id="pend"></p><button class="pay wide${p?'':' no'}" data-a="bust" id="bust"></button>
    <h2>Tannlegen</h2><p>Varige behandlinger. De overlever konkursen, men tennene du betaler med gir ikke lenger inntekt.</p>`+PERKS.map(k=>item(`<div class="sw" style="background:#e8596a"><svg viewBox="0 0 40 32"><path d="M9 6q5-5 11-1 6-4 11 1 4 6-1 13l-3 9q-3 3-4-3-3-6-6 0-1 6-4 3l-3-9Q5 12 9 6z" fill="${S.perks[k.id]?Y:'#fff8ea'}"/></svg></div>`,k.name,k.d,S.perks[k.id]?'<span class="done">Satt inn</span>':pay('perk',k.id,k.cost,num(k.cost)+' tenner'))).join('')},
  bragd:()=>`<h2>Bragder</h2><p>Hver bragd gir 1 % mer inntekt. Du har ${Object.keys(S.feats).length} av ${FEATS.length}.</p><div class="featgrid">`+FEATS.map((f,i)=>`<div class="${S.feats[i]?'got':''}"><b>${f[0]}</b>${f[1]}</div>`).join('')+'</div>'};
function panel(){
  const s=[tab,tab==='dal'?S.dal.v:0,S.n.map(n=>+!!n),S.mgr,S.kurs,tab==='menn'?S.dal.eksp.map(q=>q.i+':'+(q.til<=Date.now())).join():'',Object.keys(S.up).length,S.teeth,S.earned,Object.keys(S.perks).length,Object.keys(S.feats).length,tab==='tann'&&!!pending(S)].join();
  if(s!==sig){sig=s;const t=$('#body').scrollTop;$('#body').innerHTML=TABS[tab]();$('#body').scrollTop=t;if(tab==='dal')DAL.tegnFane();document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tab))}
  document.querySelectorAll('#body [data-c]').forEach(b=>{const ok=+b.dataset.c<=(b.dataset.a==='perk'?S.teeth:S.cash);b.classList.toggle('no',!ok);b.setAttribute('aria-disabled',!ok)});
  if(tab==='dal')DAL.oppdater();document.querySelectorAll('#body [data-til]').forEach(e=>set(e,dur(Math.max(0,Math.ceil((e.dataset.til-Date.now())/1000)))));
  if(tab==='tann'){const p=pending(S);set($('#bust'),p?`Gå konkurs og få ${num(p)} ${p===1?'tann':'tenner'}`:'Ikke rik nok til å gå konkurs');
    set($('#pend'),`Neste tann når du har tjent ${kr(teethForAll(S.earned+p+1))} totalt. Du er på ${kr(S.all)}.`)}
  const n={menn:S.dal.eksp.some(q=>q.til<=Date.now())||S.mgr.some((m,i)=>!m&&S.n[i]&&foremanCost(S,i)<=S.cash),opp:upgrades(S)[0]?.cost<=S.cash,tann:pending(S)>=Math.max(10,S.earned)||PERKS.some(p=>!S.perks[p.id]&&p.cost<=S.teeth*.5),bragd:false,dal:DAL.varsel()};
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('new',!!n[b.dataset.t]))}
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=$('#panel');if(b.dataset.t==='dal'){tab='dal';sig='';panel();$('#body').scrollTop=0;a.classList.remove('open');DAL.kart();return}if(a.classList.contains('open')&&tab===b.dataset.t)a.classList.remove('open');else a.classList.add('open');tab=b.dataset.t;sig='';panel();$('#body').scrollTop=0};
$('#mine').addEventListener('pointerdown',()=>$('#panel').classList.remove('open'));
$('#body').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const {a,id}=b.dataset;
  if(a==='dal')DAL.klikk(id);
  if(a==='hire'&&hire(S,+id)){sfx('hire');toast(FOREMEN[id].name+' er ansatt.')}
  if(a==='kurs'&&kurs(S,+id)){sfx('hire');toast(`${FOREMEN[id].name} fullførte «${KURS[S.kurs[id]-1]}».`)}
  if(a==='send'){const i=sendTur(S,+id,Date.now());if(i>=0){sfx('dor');toast(`${FOREMEN[i].name} pakket en lefse og gikk.`);save()}}
  if(a==='hent'){const r=hentTur(S.dal,+id,Date.now());if(r){sfx('fever');toast(`${FOREMEN[r.i].name} er hjemme! +${r.k} knapper. ${r.hjem}`);if(r.f>=0)toast('Med i sekken: '+FUNN[r.f]);save()}}
  if(a==='up'&&upgrade(S,id))sfx('hire');
  if(a==='perk'&&perk(S,id))sfx('hire');
  if(a==='bust'&&pending(S))ask('Vil du gå konkurs?',`Du mister kassa, lagene, formennene og utstyret. Du får ${num(pending(S))} gulltenner og beholder behandlinger og bragder.`,'Gå konkurs',()=>{S=bankrupt(S);FX.bust();sfx('bust');build();sig='';tab='tann';toast('Banken tok alt. Du gliser likevel.');draw();save(true)});
  draw()};

// --- Dialoger ---
const dlg=$('#dlg');
function ask(h,t,yes,fn){dlg.onclose=null;$('#dlgBody').innerHTML=`<h2></h2><p></p><div class="two"><button id="dNo">Avbryt</button><button id="dYes"></button></div>`;
  $('#dlg h2').textContent=h;$('#dlg p').textContent=t;$('#dYes').textContent=yes;$('#dNo').onclick=()=>dlg.close();$('#dYes').onclick=()=>{dlg.close();fn()};if(!dlg.open)dlg.showModal()}
let venter=null;
function tell(h,t,k='Flott'){if($('#start')){venter=[h,t,k];return}$('#dlgBody').innerHTML=`<h2></h2><p></p><div class="two"><button id="dNo">${k}</button></div>`;$('#dlg h2').textContent=h;$('#dlg p').textContent=t;$('#dNo').onclick=()=>dlg.close();if(!dlg.open)dlg.showModal()}
const valg=()=>{$('#dlgBody').innerHTML=`<h2>Valg</h2><label><input type="checkbox" id="oS">Lydeffekter</label><label><input type="checkbox" id="oM">Musikk</label><label class="volum">Lydstyrke <input type="range" id="oV" min="0" max="100" step="5"></label><p>Hører du ingenting? Sjekk at telefonen ikke står på lydløs.</p><label><input type="checkbox" id="oF">Bevegelse og partikler</label><label><input type="checkbox" id="o3">Verden i 3D</label><p id="where"></p>
  <label for="code">Lagringskode</label><textarea id="code" spellcheck="false" placeholder="Lim inn en kode her for å hente et spill"></textarea><div class="two"><button id="cCopy">Kopier koden min</button><button id="cLoad">Hent fra kode</button></div><div class="two"><button id="cWipe">Slett spillet</button><button id="cX">Lukk</button></div>`;
  $('#oS').checked=S.sfx;$('#oM').checked=S.music;$('#oF').checked=S.fx;$('#o3').checked=S.tre!==0&&VERDEN.kan(S);$('#o3').onchange=e=>{S.tre=e.target.checked?1:0;if(S.tre&&!VERDEN.igjen(S)){S.tre=0;e.target.checked=false;toast('Denne enheten klarer ikke 3D. Tegningen er også fin.')}};$('#oF').onchange=e=>{S.fx=e.target.checked;FX.settings(S.fx)};$('#where').textContent=cloud?'Spillet lagres på kontoen din og i denne nettleseren.':'Spillet lagres i denne nettleseren.';
  $('#oV').value=S.vol*100;$('#oV').oninput=e=>{S.vol=e.target.value/100;wake();styrke()};$('#oV').onchange=()=>sfx('hire');$('#oS').onchange=e=>S.sfx=e.target.checked;$('#oM').onchange=e=>{S.music=e.target.checked;wake()};
  $('#cCopy').onclick=async()=>{const c=btoa(JSON.stringify(pack()).replace(/[\u007f-\uffff]/g,q=>'\\u'+q.charCodeAt(0).toString(16).padStart(4,'0')));$('#code').value=c;try{await navigator.clipboard.writeText(c);$('#cCopy').textContent='Kopiert'}catch{$('#code').select()}};
  $('#cLoad').onclick=()=>{let n=null;try{n=revive(JSON.parse(atob($('#code').value.trim())))}catch{}if(!n){$('#where').textContent='Koden kunne ikke leses. Sjekk at du fikk med hele.';return}dlg.close();adopt(n);DAL.nytt();save(true);toast('Spillet er hentet.')};
  $('#cWipe').onclick=()=>ask('Slette spillet?','Alt forsvinner, også tenner og bragder. Det kan ikke angres.','Slett alt',()=>{S=fresh();FX.settings(true);build();sig='';draw();DAL.nytt();save(true)});
  $('#cX').onclick=()=>dlg.close();dlg.showModal()};
$('#openSet').onclick=valg;
// Veien mellom gruva og dalen
const oppIDalen=()=>{sfx('heis');$('#panel').classList.remove('open');DAL.kart()};$('#opp').onclick=oppIDalen;$('#veiv').onclick=()=>{if(veiviser(S)?.i===2)oppIDalen()};

// --- Telegrammer og skjæra ---
function openTele(){tele={d:TELEGRAMS[Math.floor(Math.random()*TELEGRAMS.length)],left:40};const el=$('#telegram');
  el.innerHTML=`<h2>Telegram fra ${tele.d.from}</h2><p>${tele.d.text}</p><div class="two"><button>${tele.d.a[0]}</button><button>${tele.d.b[0]}</button></div><div class="time"></div>`;
  const [a,b]=el.querySelectorAll('button');a.onclick=()=>answer(Math.random()<tele.d.a[1]?tele.d.a[2]:tele.d.a[3]);b.onclick=()=>answer(tele.d.b[1]);el.hidden=false;sfx('tele')}
// Telegrammer når deg også i dalen, men aldri midt i et minispill.
function telePlass(){const el=$('#telegram'),o=$('#stage').open?$('#stage'):document.body,vis=!$('#stage').open||DAL.iKart();if(el.parentNode!==o)o.append(el);if(el.hidden===vis)el.hidden=!vis;return vis}
function answer(o){let t=o.msg;if(o.s){const p=Math.max(20,worth(S)*o.s);earn(S,p);t+=` +${kr(p)}`}
  if(o.lose){const p=S.cash*o.lose;S.cash-=p;t+=` −${kr(p)}`}if(o.buff)S.buff={m:o.buff[0],s:o.buff[1]};
  sfx(o.lose?'bad':'hire');S.teles++;skjer('tele');toast(t);closeTele();draw()}
function closeTele(){tele=null;$('#telegram').hidden=true;nextTele=130+Math.random()*130}
$('#bird').onclick=e=>{const p=Math.max(50,worth(S)*(60+Math.random()*120));earn(S,p);S.birds++;skjer('fugl');sfx('hire');const bx=e.clientX||100,by=e.clientY||150;pop(bx,by,'+'+kr(p),'#ffcb2e');FX.feathers(bx,by);FX.coins(bx,by,8);toast(`Skjæra slapp gullet. +${kr(p)}`);endBird()};
function endBird(){birdT=-1;$('#bird').hidden=true;nextBird=80+Math.random()*100}
function events(dt){
  if(verkTick(S.dal,dt)&&S.dal.verk.uke<3)toast('Noe røyk i vaskeverket. Steinar venter i Dalen.');
  if(tele){if(!telePlass())return;tele.left-=dt;$('.time').style.transform=`scaleX(${Math.max(0,tele.left/40)})`;if(tele.left<=0)closeTele()}
  else if(S.all>300&&(nextTele-=dt)<0&&!dlg.open&&(!$('#stage').open||DAL.iKart()))openTele();
  if(birdT<0&&S.all>100&&(nextBird-=dt)<0){birdT=0;$('#bird').hidden=false}
  if(birdT>=0&&(birdT+=dt)>13)endBird()}
function news(){const l=NEWS.filter(n=>n[0]<=S.all);const pool=S.all<100?l.slice(0,1):l.slice(-6);let t;do t=pool[Math.floor(Math.random()*pool.length)][1];while(pool.length>1&&t===$('#news').textContent);$('#news').textContent=t}

// --- Lagring: nettleseren hele tiden, kontoen hvert minutt når den er tilgjengelig ---
const SID=Math.random().toString(36).slice(2);
let cloud=null,cloudT=0,cloudOk=false,busy=false;
const pack=()=>({...S,t:Date.now()});
function save(now){if(!ready)return;try{localStorage.setItem(KEY,JSON.stringify(pack()))}catch{}if(now)push()}
async function push(){if(!cloud||!cloudOk||busy)return;busy=true;try{const p=pack();await cloud.set({sid:SID,t:p.t,save:JSON.stringify(p)});cloudT=p.t}catch{}busy=false}
async function pull(){if(!cloud||busy)return;busy=true;try{const n=await cloud.get();if(!n.metadata?.fromCache){cloudOk=true;const d=n.exists&&n.data();
    if(d&&d.sid!==SID&&d.t>Math.max(cloudT,bootT)){const g=revive(JSON.parse(d.save));if(g){cloudT=d.t;adopt(g);DAL.nytt();toast('Hentet spillet fra kontoen din.')}}}}catch{}busy=false}
let bootT=0;
function adopt(g){S=g;styrke();FX.settings(S.fx);const gone=g.t?(Date.now()-g.t)/1000:0;tele&&closeTele();
  if(gone>1){const p=away(S,gone);if(gone>60&&p>0)tell('Gruva gikk uten deg',`Du var borte i ${dur(gone)}. Formennene tjente ${kr(p,true)} og sier at de nesten ikke tok pauser.`)}
  build();sig='';draw()}
async function link(){try{const c=window.claude;if(!c?.use)return;const [db,u]=await Promise.all([c.use('db'),c.use('user')]);const id=await u?.id();if(!db||!id)return;cloud=db.doc('data/users/'+id+'/spill');await pull()}catch{}}

// --- Løkka ---
let fxErr=false,last=performance.now(),slow=0,fifth=0,hidAt=0;
function step(dt){tick(S,dt,(i)=>FX.pay(rows[i]?.el.querySelector('.track')));events(dt);
  if((slow+=dt)>.12){slow=0;draw();music();const nye=newFeats(S);if(nye.length){toast((nye.length>1?"Bragder: ":"Bragd: ")+nye.map(i=>FEATS[i][0]).join(", "));sfx("hire")}}
  if((newsAt-=dt)<0){newsAt=11;news()}
  const f=Math.floor(fifth/5);fifth+=dt;if(Math.floor(fifth/5)>f)save(Math.floor(fifth/5)%12===0&&(cloudOk||(pull(),false)))}
function frame(t){const dt=Math.max(0,(t-last)/1000);last=t;if(!document.hidden){step(Math.min(dt,1));
  rows.forEach((r,i)=>{if(!r||!r.cart)return;const c=cycle(S,i),p=S.mgr[i]&&c<.4?(t/500)%1:Math.min(1,S.prog[i]);r.cart.style.transform=`translateX(${p*100}%) translateY(${S.mgr[i]||S.on[i]?-Math.abs(Math.sin(t/70+i))*1.6:0}px)`});
  $('#feverBar').style.transform=`scaleX(${S.heat/100})`;
  if(!$('#stage').open)try{FX.frame(S,Math.min(dt,.1))}catch(e){if(!fxErr){fxErr=true;console.error(e)}}
  if(birdT>=0)$('#bird').style.transform=calm?'translate(40vw,60px)':`translate(${birdT/13*(innerWidth+140)-120}px,${90+Math.sin(birdT*1.6)*50}px)`}
  requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',async()=>{if(document.hidden){atmos({});hidAt=Date.now();save(true)}else{const g=(Date.now()-hidAt)/1000;last=performance.now();if(hidAt&&g>1){S.t=hidAt;adopt(S);bootT=hidAt}hidAt=0;pull()}});
addEventListener('pagehide',()=>save(true));
for(const e of ['pointerdown','pointerup','click'])addEventListener(e,wake);addEventListener('keydown',wake);

DAL=lagDal({get S(){return S},$,note,puff,glid,atmos,stille:()=>atmos({}),sfx,toast,kr,num,save,lat:()=>Math.min(.35,ac?.outputLatency||0),tid:()=>ac&&ac.state==='running'?ac.currentTime:null,tegn:draw,liste:()=>$('#panel').classList.add('open'),lukkPanel:()=>$('#panel').classList.remove('open'),valg,nyDag:()=>{sig=''}});
function boot(d){if(ready)return;let g=revive(d?.S);if(!g)try{g=revive(JSON.parse(localStorage.getItem(KEY)))}catch{}
  if(g){bootT=g.t;adopt(g)}else{build();draw()}
  ready=true;news();newsAt=11;last=performance.now();requestAnimationFrame(frame);link();if($('#start'))setTimeout(()=>{if($('#start'))DAL.varm()},250)}
// En lenke fra noen du kjenner: tunet deres, eller en takk for besøket
let fraLenke='';const lesLenke=()=>{if(!/^#(tun|takk)=/.test(location.hash))return;fraLenke=location.hash;try{history.replaceState(null,'',location.pathname+location.search)}catch{}if(!$('#start'))brukLenke()},brukLenke=()=>{const l=fraLenke;fraLenke='';if(!l)return false;if(!$('#stage').open)DAL.kart();DAL.lenke(l);return true};addEventListener('hashchange',lesLenke);lesLenke();
// Startskjermen: ett trykk, så får lyden også lov til å starte.
$('#startK').onclick=()=>{wake();sfx('fever');$('#start').remove();DAL.kart();const l=brukLenke();if(venter)tell(...venter);else if(!S.all&&!l)tell('Velkommen til Skrapdalen','Du har arvet ei gruve. Vi er lei for det. Gå bort og se på den, så setter vi på kaffe imens. Hilsen Tante Borghild og resten av dalen.','Takk, tror jeg')};$('#startK').focus({preventScroll:true});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S:pack()}));
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
}
