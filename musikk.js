// Musikken: skrevne små melodier som bytter etter stedet, spillet, været, årstiden og døgnet. Alt lages i nettleseren.
// Hver stil: steg i sekunder, akkorder (halvtoner fra grunntonen), melodi i skalatrinn (. er pause), bass, trommer og klang.
const DUR=[0,2,4,5,7,9,11],MOLL=[0,2,3,5,7,8,10];
const C_=[0,4,7],Dm=[2,5,9],Em=[4,7,11],F_=[5,9,12],G_=[7,11,14],Am=[9,12,16],am=[0,3,7],dm=[5,8,12],eD=[7,11,14],fD=[8,12,15],gD=[10,14,17],cD=[3,7,10];
const STILER={
 dag:{s:.29,g:262,sk:DUR,ch:[C_,Am,F_,G_,C_,Am,G_,C_],m:'2.4.7.645.7.5.4.3.5.7.534.6.4.1.2.4.9.877.5.4.5.4.3.1...0...2...',bas:'0...2...',ark:'.1.2.1.2',tr:'k.h.s.h.',lead:'triangle',v:.09,v2:.055},
 kveld:{s:.34,g:233,sk:DUR,ch:[C_,Em,F_,C_,F_,C_,Dm,G_],m:'4...2.4.6...4...5...7.5.4.......3...5.7.4...2...1...3.2.1.......',bas:'0...1...',ark:'.1.2.1.2',tr:'..h...h.',lead:'triangle',v:.09,v2:.055},
 natt:{s:.4,g:196,sk:DUR,ch:[Am,F_,C_,G_,Am,F_,G_,C_],m:'5...4.2.3.......2.4.7...6...4...5...7.9.7...5...4.6.4.1.2.......',bas:'0.......',ark:'..1.2.1.',tr:'',lead:'sine',v:.1,v2:.05},
 gruve:{s:.185,g:131,sk:DUR,ch:[C_,C_,F_,C_,G_,F_,C_,G_],m:'4.4.7.4.2.0.....3.3.5.7.4.2.....4.6.8.6.5.3.....4.2.0.2.1...4...',bas:'0.2.0.2.',ark:'.1.2.1.2',tr:'k.s.k.s.',lead:'triangle',v:.12,v2:.03,okt:2},
 feber:{s:.125,g:147,sk:DUR,ch:[C_,F_,G_,C_],m:'4.7.9.7.5.7.9...8.6.4.6.7.4.2.4.',bas:'0.2.0.2.',ark:'.1.2.1.2',tr:'k.s.k.sh',lead:'square',v:.045,v2:.03,okt:2},
 fiske:{s:.36,g:220,sk:DUR,ch:[C_,F_,C_,G_,Am,F_,G_,C_],m:'4.....2.3.....5.4...2.......1...5...4...3.5.7...6.4...1.2.......',bas:'0...1...',ark:'012.21..',tr:'',lead:'sine',v:.1,v2:.075},
 flukt:{s:.13,g:147,sk:MOLL,ch:[am,am,fD,eD],m:'0.0.2.3.4.3.2.0.0.0.2.3.7.6.4...5.5.4.3.5.7.5...4.4.6.4.8.6.4.1.',bas:'00.00.00',ark:'',tr:'k.hsk.hs',lead:'sawtooth',v:.04,v2:.03},
 lop:{s:.155,g:196,sk:DUR,ch:[C_,G_,Am,F_],m:'7.4.2.4.7.9.7...8.6.4.6.8...6...9.7.5.7.9.b.9...7.5.3.5.7...8...',bas:'0.0.1.1.',ark:'.2.2.2.2',tr:'k.h.s.hh',lead:'square',v:.04,v2:.025},
 stunt:{s:.14,g:165,sk:MOLL,ch:[am,gD,fD,eD],m:'7776543.6665432.5554321.4...4.6.7.7.9.7.6.6.8.6.5.5.7.5.4.6.8.b.',bas:'0.00.0.0',ark:'',tr:'k.shk.sh',lead:'sawtooth',v:.04,v2:.03},
 dypet:{s:.21,g:147,sk:MOLL,ch:[am,fD,am,eD,am,dm,fD,eD],m:'0...4...7...6.4.2...5.......4.2.0...4...9...7.6.4...2...1.......',bas:'0..0.2..',ark:'.1.2..1.',tr:'k..hk.h.',lead:'triangle',v:.09,v2:.04},
 hav:{s:.25,g:220,sk:DUR,b:6,ch:[C_,C_,F_,C_,Am,F_,G_,G_,C_,Em,F_,C_,Dm,G_,C_,C_],m:'4..7..6.5...3..5..4.....5..4..3.2...1..2..4.....7..9..8.7...5..7..4.....3..5..6.4...2..1..0.....',bas:'0..1..',ark:'.12.21',tr:'k..h..',lead:'triangle',v:.095,v2:.05},
 kafe:{s:.19,g:175,sk:DUR,ch:[C_,Am,Dm,G_,C_,C_,F_,G_],m:'4.24.7.42.45.7..3.5.35.79.8.64..4.24.7.49.7.42..5.35.7.98.6.4...',bas:'0.2.1.2.',ark:'.1.2.1.2',tr:'k.hhs.h.',lead:'triangle',v:.1,v2:.04},
 pumpe:{s:.24,g:131,sk:MOLL,ch:[am,am,dm,eD],m:'0.......2...3...4.......3...1...',bas:'0..0....',ark:'....1.2.',tr:'k..k....',lead:'triangle',v:.09,v2:.04},
 sak:{s:.31,g:147,sk:MOLL,ch:[am,dm,am,eD],m:'4..3.2..0.......5..4.3..2.......4..6.7..4...2...1.......4.......',bas:'0.1.2.1.',ark:'...1...2',tr:'h..hh..h',lead:'triangle',v:.085,v2:.03},
 hage:{s:.24,g:262,sk:DUR,b:6,ch:[C_,F_,G_,C_,Am,Dm,G_,C_],m:'4.2.4.5.3.5.6.4.6.7.....9.7.5.7.5.3.4.6.4.2.....',bas:'0.....',ark:'..1.2.',tr:'',lead:'triangle',v:.09,v2:.055},
 radio:{s:.33,g:175,sk:DUR,ch:[C_,Em,Dm,G_],m:'4.....6.7...4...5...3...4.......2.....4.6...4...3...1...2.......',bas:'0..2..1.',ark:'..1.2...',tr:'k..hs..h',lead:'sine',v:.09,v2:.05},
 hjem:{s:.27,g:233,sk:DUR,ch:[C_,F_,Am,G_,C_,F_,G_,C_],m:'2.3.4...5.4.3...4.5.7...6.4.....2.3.4.7.9.7.5...4.3.1...0.......',bas:'0...2...',ark:'.12.1.2.',tr:'h...h.h.',lead:'triangle',v:.09,v2:.055},
 museum:{s:.2,g:220,sk:DUR,ch:[C_,G_,Am,Em,F_,C_,F_,G_],m:'7.6.7.4.6.4.6.8.5.4.5.9.4.6.4.2.3.5.7.5.4.2.4.7.5.3.5.7.6.4.6.8.',bas:'0.1.2.1.',ark:'01210121',tr:'',lead:'square',v:.022,v2:.025},
 tur:{s:.2,g:233,sk:DUR,ch:[C_,C_,F_,G_],m:'4.4.5.4.7.4.2...4.4.5.4.9.7.....3.5.7.9.8.7.5...6.4.6.8.7.......',bas:'0.2.0.2.',ark:'.1.1.1.1',tr:'k.s.k.ss',lead:'sine',v:.09,v2:.04},
 kremmer:{s:.21,g:185,sk:MOLL,ch:[am,eD,am,dm],m:'0.2.4.2.7.6.4...1.4.6.4.8...6...7.6.4.2.3.2.0...5.4.3.5.4.......',bas:'0.2.0.2.',ark:'.1.2.1.2',tr:'k..hk.h.',lead:'triangle',v:.09,v2:.04},
 scene:{s:.36,g:220,sk:DUR,ch:[Am,F_,C_,G_],m:'5...7...9...7...5.......4.......2...4...7...4...6.......4...1...',bas:'0.......',ark:'.1.2.1..',tr:'',lead:'sine',v:.075,v2:.045},
 fest:{s:.15,g:196,sk:DUR,ch:[C_,F_,G_,C_,Am,F_,G_,C_],m:'4.7.9.7.4.7.....5.7.9.b.9.7.....8.6.4.6.8.9.8...7.4.2.4.7.......9.9.b.9.7.5.....7.7.9.7.5.3.....6.8.b.8.6.4.6.8.7.7.7...7.......',bas:'0.2.1.2.',ark:'.1.2.1.2',tr:'k.shk.sh',lead:'square',v:.04,v2:.035},
};
// Tittelen på skjermen avgjør stilen
const STILTITTEL=[[/Tjernet/,'fiske'],[/Kveldsjobb/,'flukt'],[/Dypet/,'dypet'],[/Skjærgården|Båtbua|Havboka/,'hav'],[/Måkevakta/,'lop'],[/Fyrvakta|Biblioteket/,'natt'],[/Vulkangrillen/,'kafe'],[/Manetkoret/,'stille'],[/Hinder/,'lop'],[/WhatMofo|stunt/i,'stunt'],[/Kafé/,'kafe'],[/pumpa/i,'pumpe'],[/Kapittel|innringer/,'scene'],[/Skrapfesten/,'fest'],[/Hagen/,'hage'],[/Radio/,'radio'],[/Hytta|Familien|familien|Tunet/,'hjem'],[/Museet/,'museum'],[/Hundeturen/,'tur'],[/Kremmer|brukthandel|Skattekart/i,'kremmer'],[/Sak|Arkiv|Dunkel/i,'sak']];
const stilFor=t=>STILTITTEL.find(q=>q[0].test(t))?.[1]||'hjem';
const stegTall=q=>q==='.'||q==null?-1:q>='a'?q.charCodeAt(0)-87:+q;
function lagMusikk(U){let neste=0,n=0,sist='',rest=0;
 const tr=(q,t,v)=>{if(q==='k'){U.glid(130,45,t,.14,'sine',.2*v)}else if(q==='s'){U.puff(1900,t,.09,.09*v,'bandpass',.8)}else if(q==='h')U.puff(7500,t,.035,.035*v,'highpass')};
 // Kall ofte. o: stil, puls 0-1 for tempo, vinter, regn, natt, dans (nær dansegulvet), pav
 return o=>{const nu=U.tid();if(nu==null||o.stil==='stille')return;const k=STILER[o.stil]?o.stil:'dag';if(k!==sist){if(sist){neste=Math.max(neste,nu+.12);n=0}sist=k}if(neste<nu)neste=nu+.05;const S=STILER[k],B=S.b||8;
  while(neste<nu+.24){const t=neste-nu,takt=Math.floor(n/B),i=n%B,a=S.ch[takt%S.ch.length],f=h=>S.g*2**(h/12),mp=n%S.m.length,runde=Math.floor(n/S.m.length),myk=o.regn>.4?.7:1;
   const b=stegTall(S.bas[i]);if(b>=0)U.note(f(a[b]-(S.g>200?24:12)),t,S.s*3,'triangle',.12);
   if(S.ark){const q=stegTall(S.ark[i]);if(q>=0)U.note(f(a[q])/(S.g>200?2:1)*(S.okt?2:1),t,S.s*2.2,'sine',S.v2*1.35)}
   if(S.tr&&S.tr[i]!=='.')tr(S.tr[i],t,myk*(k==='dag'?.55:1));
   // Andre runde får en variasjon, så melodien ikke går i stå.
   let m=stegTall(S.m[mp]);if(m>=0&&runde%4===3&&i%4===2)m+=2;if(m>=0&&!(runde%4===2&&takt%4===1)){const h=S.sk[m%7]+12*Math.floor(m/7),y=f(h)*(S.okt||1)*(o.vinter&&S.lead!=='sawtooth'&&S.g>200?1:1),v=S.v*myk;U.note(y,t,S.s*2.4,S.lead,v);if(runde%2)U.note(y*1.004,t,S.s*2.4,S.lead,v*.45);
    if(o.vinter&&S.lead!=='sawtooth'){U.note(y*4,t,.7,'sine',.016);U.note(y*2,t,.9,'sine',.022)}else if(o.regn>.4)U.note(y*2,t+.02,.6,'sine',.02)}
   if(o.vinter&&i%2===0&&S.tr)U.puff(9000,t,.05,.018,'highpass');
   if(o.dans){if(i%4===0)U.glid(120,42,t,.13,'sine',.22);if(i%4===2)U.puff(6500,t,.04,.05,'highpass')}
   if(o.pav&&i%4===2)U.note(f(a[2]+12),t,.7,'sine',.022);
   neste+=S.s*(1-.28*(o.puls||0));n++}}}
