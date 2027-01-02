// Ren spillogikk uten DOM, så den kan testes i Node.
const MARKS=[25,50,100,200,300,400];
const TOP=1e300;
function fresh(){return{v:1,cash:0,run:0,all:0,n:[1,0,0,0,0,0,0,0,0,0],prog:Array(10).fill(0),on:Array(10).fill(false),mgr:Array(10).fill(false),kurs:Array(10).fill(0),
  up:{},teeth:0,earned:0,perks:{},feats:{},resets:0,taps:0,fevers:0,birds:0,teles:0,heat:0,hot:0,buff:null,sfx:true,music:true,vol:.7,lydv:1,fx:true,tre:1,mode:'1',t:0,dal:freshDal()}}
// Gjør et lagret spill trygt: ukjente eller ødelagte felt får standardverdi.
function revive(o){const f=fresh();if(!o||typeof o!=='object'||o.v!==1)return null;
  for(const k in f){const d=f[k],x=o[k];
    if(typeof d==='number'){if(Number.isFinite(x)&&x>=0)f[k]=x}
    else if(typeof d==='boolean'){if(typeof x==='boolean')f[k]=x}
    else if(Array.isArray(d)){if(Array.isArray(x))f[k]=d.map((e,i)=>typeof e==='number'?(Number.isFinite(x[i])&&x[i]>=0?x[i]:e):!!x[i])}
    else if(k==='up'||k==='perks'||k==='feats'){if(x&&typeof x==='object')for(const q in x)if(x[q])f[k][q]=1}}
  if(['1','10','100','neste','maks'].includes(o.mode))f.mode=o.mode;
  if(!(o.lydv>=1)){f.music=true;f.vol=.7;f.lydv=1}f.vol=Math.min(1,f.vol);f.kurs=f.kurs.map(k=>Math.min(KURS.length,Math.floor(k)));f.dal=reviveDal(o.dal);arValg=f.dal.aar;
  if(o.buff&&o.buff.m>0&&o.buff.m<=10&&o.buff.s>0&&o.buff.s<=600)f.buff={m:o.buff.m,s:o.buff.s};
  return f}
const nextMark=n=>MARKS.find(m=>m>n)||(Math.floor(n/100)+1)*100;
const marksHit=n=>n<400?MARKS.filter(m=>m<=n).length:6+Math.floor((n-400)/100);
// De seks første merkene dobler farten, resten dobler inntekten.
const cycle=(s,i)=>LAYERS[i].t/2**Math.min(6,marksHit(s.n[i]));
function always(s){let m=1+.03*s.teeth;m*=1+.01*Object.keys(s.feats).length;m*=1+.01*vennebonus(s.dal);m*=dypBonus(s.dal)*havBonus(s.dal);
  if(s.perks.krone)m*=1.5;if(s.perks.gebiss)m*=5;if(s.perks.smil)m*=10;if(s.perks.gane)m*=50;if(s.perks.kjeve)m*=1000;
  for(const k in s.up)if(k[0]==='g')m*=2;return m}
const boost=s=>(s.hot>0?3:1)*(s.buff?s.buff.m:1);
function payout(s,i){let m=LAYERS[i].rev*(i?.75:1)*s.n[i]*always(s);m*=2**s.kurs[i];for(let k=0;k<UP_FACTORS.length;k++)if(s.up['l'+i+'_'+k])m*=3;
  return m*2**Math.max(0,marksHit(s.n[i])-6)}
const rate=s=>LAYERS.reduce((a,_,i)=>a+(s.n[i]&&s.mgr[i]?payout(s,i)/cycle(s,i):0),0);
// Inntekt til belønninger teller også lag du kjører selv, så tidlig spill får noe igjen.
const worth=s=>LAYERS.reduce((a,_,i)=>a+(s.n[i]?payout(s,i)/cycle(s,i)*(s.mgr[i]?1:.3):0),0);
function earn(s,x){s.cash=Math.min(TOP,s.cash+x);s.run=Math.min(TOP,s.run+x);s.all=Math.min(TOP,s.all+x)}
function tick(s,dt,onPay){const b=boost(s);let sum=0;
  for(let i=0;i<10;i++){if(!s.n[i]||!(s.mgr[i]||s.on[i]))continue;
    s.prog[i]+=dt/cycle(s,i);
    if(s.prog[i]>=1){const c=s.mgr[i]?Math.floor(s.prog[i]):1,p=payout(s,i)*c*b;sum+=p;
      s.prog[i]=s.mgr[i]?s.prog[i]-c:0;s.on[i]=false;if(onPay)onPay(i,p)}}
  earn(s,sum);
  if(s.hot>0){s.hot=Math.max(0,s.hot-dt);s.heat=s.hot/feverLen(s)*100}else s.heat=Math.max(0,s.heat-dt*2.5);
  if(s.buff&&(s.buff.s-=dt)<=0)s.buff=null;return sum}
function away(s,sec){const cap=(s.perks.natt?24:8)*3600,dt=Math.min(cap,Math.max(0,sec));
  s.hot=0;s.heat=0;s.buff=null;return tick(s,dt)}
const disc=s=>s.perks.bro?.85:1;
function price(s,i,k){const l=LAYERS[i];return l.cost*disc(s)*l.g**s.n[i]*(l.g**k-1)/(l.g-1)}
function amount(s,i){const l=LAYERS[i];if(s.mode==='neste')return nextMark(s.n[i])-s.n[i];
  if(s.mode==='maks'){let k=Math.floor(Math.log(s.cash*(l.g-1)/(l.cost*disc(s)*l.g**s.n[i])+1)/Math.log(l.g));
    while(k>0&&price(s,i,k)>s.cash)k--;return Math.max(1,k)}
  return +s.mode}
function buy(s,i,k){const p=price(s,i,k);if(!(p<=s.cash))return false;s.cash-=p;s.n[i]+=k;return true}
const start=(s,i)=>{if(!s.n[i]||s.on[i]||s.mgr[i])return false;s.on[i]=true;return true};
const feverLen=s=>s.perks.feber?40:20;
function heat(s,x){if(s.hot>0)return false;s.heat=Math.min(100,s.heat+x);if(s.heat<100)return false;s.hot=feverLen(s);s.fevers++;return true}
const swing=s=>Math.max(1,worth(s)*.04)*boost(s);
const foremanCost=(s,i)=>FOREMAN_COST[i]*(s.perks.fe?.1:1);
function hire(s,i){const p=foremanCost(s,i);if(s.mgr[i]||!s.n[i]||p>s.cash)return false;s.cash-=p;s.mgr[i]=true;s.on[i]=false;return true}
const upNavn=(i,k)=>UP_NAMES[i][k]||UP_MER[k-5]+' '+UP_NAMES[i][4][0].toLowerCase()+UP_NAMES[i][4].slice(1);
const kursPris=(s,i)=>LAYERS[i].cost*1e4*3e3**s.kurs[i]*(s.perks.fe?.1:1);
function kurs(s,i){const p=kursPris(s,i);if(!s.mgr[i]||s.kurs[i]>=KURS.length||p>s.cash)return false;s.cash-=p;s.kurs[i]++;return true}
function upgrades(s){const out=[];
  LAYERS.forEach((l,i)=>{for(let k=0;k<UP_FACTORS.length;k++)if(!s.up['l'+i+'_'+k]){if(s.n[i])out.push({id:'l'+i+'_'+k,layer:i,name:upNavn(i,k),d:l.name+' tjener 3 ganger så mye',cost:l.cost*UP_FACTORS[k]});break}});
  let g=0;while(s.up['g'+g])g++;
  const u=GLOBAL_UPS[g]||{name:'Strategisk omstilling nr. '+(g-5),cost:1e31*1e7**(g-5)};
  if(u.cost<TOP)out.push({id:'g'+g,layer:-1,name:u.name,d:'Alt tjener dobbelt så mye',cost:u.cost});
  return out.sort((a,b)=>a.cost-b.cost)}
function upgrade(s,id){const u=upgrades(s).find(u=>u.id===id);if(!u||u.cost>s.cash)return false;s.cash-=u.cost;s.up[id]=1;return true}
const teethTotal=all=>Math.floor(6*(all/1e10)**.42);
const teethForAll=n=>1e10*(n/6)**(1/.42);
const pending=s=>Math.max(0,teethTotal(s.all)-s.earned);
function bankrupt(s){const p=pending(s);if(!p)return null;const f=fresh();
  for(const k of ['all','perks','feats','taps','fevers','birds','teles','sfx','music','vol','fx','mode','dal'])f[k]=s[k];
  f.teeth=s.teeth+p;f.earned=s.earned+p;f.resets=s.resets+1;
  if(s.perks.impl)for(let i=0;i<4;i++)f.mgr[i]=true;if(s.perks.diplom)f.kurs=s.kurs.map(k=>Math.floor(k/2));return f}
function perk(s,id){const p=PERKS.find(p=>p.id===id);if(!p||s.perks[id]||p.cost>s.teeth)return false;s.teeth-=p.cost;s.perks[id]=1;return true}
function newFeats(s){return FEATS.map((f,i)=>i).filter(i=>!s.feats[i]&&FEATS[i][2](s)).map(i=>(s.feats[i]=1,i))}

// Veiviseren: tre små mål for den som er helt ny. m er stedet pila peker på, -1 er gruva.
function veiviser(s){if(s.resets||s.all>5e4)return null;
 if(s.taps<10)return{m:-1,i:0,t:'Gå til gruva',g:`Hakk i fjellet: ${s.taps} av 10`};
 if(s.n[0]<5)return{m:-1,i:1,t:'Kjøp vaskepanner i gruva',g:`Kjøp vaskepanner: ${s.n[0]} av 5`};
 if(s.dal.venn.every(v=>!v))return{m:-2,i:2,t:'Si hei til Tante Borghild på torget',g:'Gå opp i dalen og hils på tante'};return null}
