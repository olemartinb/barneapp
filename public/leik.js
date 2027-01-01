/* Leik og tilpassing: vanskegrad som følgjer barnet, trening på gonging og hovudrekning, byggjeverda og «Spel saman».
   app.js kallar LEIK(...) med det sidene treng derfrå. Alt over LEIK er reine funksjonar, og dei blir testa i test/leik.mjs. */
Object.assign(TEXT.nn,{
 trening:'Rekne\u00ADtrening',treningT:'Øv i korte rundar. Her er det inga klokke.',tabellar:'Gongetabellen',tabell:n=>n+'-gongen',blanda:'Blanda',hovud:'Hovudrekning',
 g:'Gongetabellen','h-ti':'Tiarvenner','h-pluss':'Pluss i hovudet','h-minus':'Minus i hovudet','h-dobbel':'Dobbelt og halvparten',
 hTi:n=>({10:'Tiarvenner',100:'Hundrevenner',1000:'Tusenvenner'})[n],qTi:'Kva tal manglar?',qDob:n=>'Kva er det dobbelte av '+n+'?',qHalv:n=>'Kva er halvparten av '+n+'?',
 kart:'Gongekartet ditt',kartT:'Kvart svar du lærer, blir ein kloss. Jo sterkare farge, jo betre kan du det.',kartN:n=>`Du kan ${n} av 100 ruter på gongekartet.`,
 bygg:'Byggjeverda',byggT:'Trykk på ein kloss og så på ei rute.',tomt:n=>'Byggjeplass '+n,att:n=>n==1?'1 kloss att':n+' klossar att',tomme:'Løys oppgåver, så får du fleire klossar.',fekk:n=>`Du fekk ${n} klossar til Byggjeverda!`,tilBygg:'Bygg no',
 angre:'Angre',visk:'Ta bort ein kloss',toem:'Rydd plassen',toemSure:'Trykk igjen for å rydde',form:'Form',farge:'Farge',rute:(r,k,x)=>`Rad ${r}, plass ${k}: ${x}`,tom:'tom',
 KL:{k:'kloss',t:'tak',v:'skrått tak mot venstre',h:'skrått tak mot høgre',s:'boge',b:'dør',w:'vindauge',r:'rund kloss',a:'tre',o:'blome',g:'gjerde',f:'figur'},
 FA:['blå','gul','raud','rosa','grøn','kvit','brun','svart'],
 saman:'Spel saman',samanT:'For eitt barn og ein vaksen. Sit saman ved skjermen.',samanGo:'Start',barnet:'Barnet',vaksen:'Den vaksne',begge:'Begge to',
 talT:n=>`Lag ${n} saman`,talGong:n=>`Gong saman til ${n}`,talH:'Vel eitt tal kvar. Snakk saman!',talNo:(s,n)=>`De fekk ${s}. Prøv å byte eit tal!`,talOk:'De klarte det saman!',
 ordT:'Forklar ordet',ordH:'Berre barnet ser på skjermen. Forklar ordet utan å seie det. Den vaksne gjettar.',ordVis:'Vis ordet',ordIkkje:'Ikkje sei desse orda heller:',ordOk:'Den vaksne gjetta det!',ordNy:'Byt ord',
 tullT:'Rett eller tull?',tullH:'Den vaksne les høgt. Barnet svarar og seier kvifor.',rettS:'Rett',tullS:'Tull',tullJa:'Ja, det er rett!',tullNei:'Ja, det er tull!',tullFeil:'Ikkje heilt. Snakk om det saman.',
 gjerT:'Gjer dette saman',gjerOk:'Vi er ferdige',samanEnd:'Bra samarbeid!',samanIgjen:'Éin runde til',
 nivaa:['lett','litt lett','middels','litt vanskeleg','vanskeleg'],nivN:x=>'vanskegrad: '+x});
Object.assign(TEXT.nb,{
 trening:'Regne\u00ADtrening',treningT:'Øv i korte runder. Her er det ingen klokke.',tabellar:'Gangetabellen',tabell:n=>n+'-gangen',blanda:'Blandet',hovud:'Hoderegning',
 g:'Gangetabellen','h-ti':'Tiervenner','h-pluss':'Pluss i hodet','h-minus':'Minus i hodet','h-dobbel':'Dobbelt og halvparten',
 hTi:n=>({10:'Tiervenner',100:'Hundrevenner',1000:'Tusenvenner'})[n],qTi:'Hvilket tall mangler?',qDob:n=>'Hva er det dobbelte av '+n+'?',qHalv:n=>'Hva er halvparten av '+n+'?',
 kart:'Gangekartet ditt',kartT:'Hvert svar du lærer, blir en kloss. Jo sterkere farge, jo bedre kan du det.',kartN:n=>`Du kan ${n} av 100 ruter på gangekartet.`,
 bygg:'Byggeverdenen',byggT:'Trykk på en kloss og så på en rute.',tomt:n=>'Byggeplass '+n,att:n=>n==1?'1 kloss igjen':n+' klosser igjen',tomme:'Løs oppgaver, så får du flere klosser.',fekk:n=>`Du fikk ${n} klosser til Byggeverdenen!`,tilBygg:'Bygg nå',
 angre:'Angre',visk:'Ta bort en kloss',toem:'Rydd plassen',toemSure:'Trykk igjen for å rydde',form:'Form',farge:'Farge',rute:(r,k,x)=>`Rad ${r}, plass ${k}: ${x}`,tom:'tom',
 KL:{k:'kloss',t:'tak',v:'skrått tak mot venstre',h:'skrått tak mot høyre',s:'bue',b:'dør',w:'vindu',r:'rund kloss',a:'tre',o:'blomst',g:'gjerde',f:'figur'},
 FA:['blå','gul','rød','rosa','grønn','hvit','brun','svart'],
 saman:'Spill sammen',samanT:'For ett barn og en voksen. Sitt sammen ved skjermen.',samanGo:'Start',barnet:'Barnet',vaksen:'Den voksne',begge:'Begge to',
 talT:n=>`Lag ${n} sammen`,talGong:n=>`Gang sammen til ${n}`,talH:'Velg ett tall hver. Snakk sammen!',talNo:(s,n)=>`Dere fikk ${s}. Prøv å bytte et tall!`,talOk:'Dere klarte det sammen!',
 ordT:'Forklar ordet',ordH:'Bare barnet ser på skjermen. Forklar ordet uten å si det. Den voksne gjetter.',ordVis:'Vis ordet',ordIkkje:'Ikke si disse ordene heller:',ordOk:'Den voksne gjettet det!',ordNy:'Bytt ord',
 tullT:'Riktig eller tull?',tullH:'Den voksne leser høyt. Barnet svarer og sier hvorfor.',rettS:'Riktig',tullS:'Tull',tullJa:'Ja, det er riktig!',tullNei:'Ja, det er tull!',tullFeil:'Ikke helt. Snakk om det sammen.',
 gjerT:'Gjør dette sammen',gjerOk:'Vi er ferdige',samanEnd:'Bra samarbeid!',samanIgjen:'Én runde til',
 nivaa:['lett','litt lett','middels','litt vanskelig','vanskelig'],nivN:x=>'vanskegrad: '+x});

/* ---------- Vanskegrad ----------
   S.niv: «trinn|aktivitet» → 0–19. Kvart steg på 4 er eitt nivå, 0 (lett) til 4 (vanskeleg), og 2 er det vanlege for trinnet.
   Rett på første forsøk gir +1 og feil gir −3, så barnet hamnar der det klarar om lag tre av fire. */
const NIV={midt:[1,1.5,2,2.5,3],
 av:x=>Math.floor((x??10)/4),
 steg:(x,ok)=>Math.max(0,Math.min(19,(x??10)+(ok?1:-3))),
 /* Rekkjefølgja på oppgåver i eit sett. niva (1–3) er valfritt i filene. */
 sorter:(a,l)=>{const m=NIV.midt[l];return a.map(q=>[q,Math.abs((q.niva||2)-m)+Math.random()*.9]).sort((x,y)=>x[1]-y[1]).map(x=>x[0])}};

/* ---------- Gongetabellen ----------
   S.gt: «3x7» (minste først) → 1–3. 2 og 3 reknar vi som at barnet kan det. */
const GT={nokkel:(a,b)=>Math.min(a,b)+'x'+Math.max(a,b),
 av:(x,op,y)=>op==':'?GT.nokkel(x/y,y):GT.nokkel(x,y),
 svar:(gt,k,ok)=>{const n=Math.max(0,Math.min(3,(gt[k]||0)+(ok?1:-1)));if(n)gt[k]=n;else delete gt[k]},
 kan:gt=>{let n=0;for(let a=1;a<11;a++)for(let b=1;b<11;b++)n+=(gt[GT.nokkel(a,b)]||0)>1;return n},
 /* Éin runde: t er 1–10 eller 'bl'. Mest av det barnet ikkje kan enno, og nokre det kan. */
 runde:(gt,t,tr,n=10)=>{
  const st=k=>gt[k]||0,mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);let p=[];
  if(t=='bl'){const T=tr<4?[2,3,4,5,10]:[2,3,4,5,6,7,8,9,10],s=new Set;for(const a of T)for(let b=2;b<11;b++)s.add(GT.nokkel(a,b));
   const alle=mix([...s]),ny=alle.filter(k=>st(k)<2).sort((a,b)=>(st(b)>0)-(st(a)>0)),kan=alle.filter(k=>st(k)>1);
   p=[...ny.slice(0,Math.max(7,n-kan.length))];p=[...p,...kan.slice(0,n-p.length)].map(k=>k.split('x').map(Number))}
  else for(let b=1;b<11;b++)p.push([+t,b]);
  return mix(p).slice(0,n).map(([a,b])=>{if(Math.random()<.5)[a,b]=[b,a];
   return tr>3&&st(GT.nokkel(a,b))>1&&Math.random()<.5?[a*b,':',t=='bl'||a==t?a:b]:[a,'·',b]})}};

/* ---------- Hovudrekning ---------- */
const HR={typar:['h-ti','h-pluss','h-minus','h-dobbel'],
 heil:(tr,l)=>tr<3?10:tr<5?(l<2?10:100):l<2?100:1000,
 lag:(s,tr,l)=>{const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
  /* Størst mogleg svar, trinn 1–7 og nivå 0–4 */
  M=[[5,7,10,15,20],[10,15,20,40,60],[20,40,60,100,200],[40,60,100,200,500],[60,100,200,500,1000],[100,200,500,1000,2000],[100,300,1000,2000,5000]][tr-1][l];
  if(s=='h-ti'){const h=HR.heil(tr,l),e=h==10?1:h==100?(l>2||tr>4&&l>0?1:10):l>3?10:l>2?50:100;return[r(1,h/e-1)*e,'t',h]}
  /* Det ein legg til eller trekkjer frå, er rundt når tala er store, så det går i hovudet */
  const e=M<=100?1:M<=500?5:M<=1000?10:50,k=M/e;
  if(s=='h-dobbel'){const D=Math.max(6,M/2),f=D<=100?1:D<=500?5:50,a=r(1,Math.floor(D/f))*f;return Math.random()<.5?[a,'d']:[a*2,'h']}
  const sum=r(Math.max(3,Math.ceil(k/3)),k)*e,b=r(1,Math.max(1,Math.min(sum/e-1,M<=20?sum/e-1:M<=60?9:k)))*e;
  return s=='h-pluss'?[sum-b,'+',b]:[sum,'−',b]},
 svar:([a,op,b])=>op=='t'?b-a:op=='d'?a*2:op=='h'?a/2:op=='+'?+a+ +b:op=='−'?a-b:op==':'?a/b:a*b};

/* ---------- Byggjeverda ----------
   S.verd: tre byggjeplassar, kvar ein tekst med to teikn per rute (form og farge), «..» er tom. S.tent: klossar barnet har tent. */
const BV={K:8,R:9,FORMER:'ktvhsbwraogf',
 tom:()=>'..'.repeat(72),ok:p=>typeof p=='string'&&/^(?:[ktvhsbwraogf][0-7]|\.\.){72}$/.test(p),
 brukt:v=>v.reduce((n,p)=>n+72-p.match(/../g).filter(x=>x=='..').length,0),
 set:(p,i,x)=>p.slice(0,i*2)+x+p.slice(i*2+2),
 /* Startgåva, og klossar for det barnet har gjort før byggjeverda kom */
 start:S=>10+6*Object.values(S.svar||{}).reduce((n,v)=>n+(+v[0]||0),0)};
const BFARGE=['#3553FF','#FFC61A','#F04A2A','#FFA9D0','#00976E','#FFFFFF','#8A5A34','#33343F'];
/* Ei rute er 40×40. c er fargen. */
const BKLOSS={
 k:c=>`<path d="M0 0h40v40H0z" fill="${c}"/><path d="M0 0h40v40H0z" fill="url(#lys)"/>`,
 t:c=>`<path d="M0 40 20 4l20 36z" fill="${c}"/><path d="M0 40 20 4l20 36z" fill="url(#lys)"/>`,
 v:c=>`<path d="M0 40 40 0v40z" fill="${c}"/><path d="M0 40 40 0v40z" fill="url(#lys)"/>`,
 h:c=>`<path d="M40 40 0 0v40z" fill="${c}"/><path d="M40 40 0 0v40z" fill="url(#lys)"/>`,
 s:c=>`<path d="M0 40a20 34 0 0 1 40 0z" fill="${c}"/><path d="M0 40a20 34 0 0 1 40 0z" fill="url(#lys)"/>`,
 b:c=>`<path d="M0 0h40v40H0z" fill="${c}"/><path d="M0 0h40v40H0z" fill="url(#lys)"/><path d="M9 40V20a11 11 0 0 1 22 0v20z" fill="#5A3A22"/><circle cx="26" cy="28" r="2" fill="#FFC61A"/>`,
 w:c=>`<path d="M0 0h40v40H0z" fill="${c}"/><path d="M0 0h40v40H0z" fill="url(#lys)"/><rect x="8" y="8" width="24" height="24" rx="3" fill="#FFF0A8" stroke="#fff" stroke-width="3"/><path d="M20 8v24M8 20h24" stroke="#fff" stroke-width="2.5"/>`,
 r:c=>`<circle cx="20" cy="20" r="19" fill="${c}"/><circle cx="20" cy="20" r="19" fill="url(#lys)"/>`,
 a:c=>`<path d="M17 24h6v16h-6z" fill="#7A4A2B"/><g fill="${c}"><circle cx="20" cy="11" r="10"/><circle cx="11" cy="19" r="9"/><circle cx="29" cy="19" r="9"/></g><circle cx="17" cy="9" r="4" fill="#fff" opacity=".25"/>`,
 o:c=>`<path d="M20 20v20M20 34q-9 0-9-7M20 36q9 0 9-7" stroke="#2C7A45" stroke-width="3" fill="none"/><g fill="${c}">${[0,72,144,216,288].map(d=>`<circle cx="20" cy="7" r="5.5" transform="rotate(${d} 20 15)"/>`).join('')}</g><circle cx="20" cy="15" r="4.5" fill="#FFC61A" stroke="#0002"/>`,
 g:c=>`<g fill="${c}" stroke="#0003" stroke-width=".8"><path d="M0 20h40v5H0zM0 31h40v5H0z"/><path d="M4 40V17l4-5 4 5v23zM16 40V17l4-5 4 5v23zM28 40V17l4-5 4 5v23z"/></g>`,
 f:c=>`<rect x="5" y="9" width="30" height="31" rx="10" fill="${c}"/><rect x="5" y="9" width="30" height="31" rx="10" fill="url(#lys)"/><g fill="#fff" stroke="#0002"><circle cx="14" cy="22" r="5.5"/><circle cx="26" cy="22" r="5.5"/></g><g fill="#16161F"><circle cx="15" cy="23" r="2.8"/><circle cx="27" cy="23" r="2.8"/></g><path d="M15 32q5 4 10 0" stroke="#16161F" stroke-width="2" stroke-linecap="round" fill="none"/>`};
const bkloss=x=>x=='..'?'':`<svg viewBox="0 0 40 40" aria-hidden="true">${BKLOSS[x[0]](BFARGE[x[1]])}</svg>`;

/* ---------- Spel saman: «Lag talet saman». Kvar får seks tal, og det finst alltid minst éi løysing. ---------- */
const SAMTAL=tr=>{const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),gong=tr>3,
  [a,b]=gong?(tr<6?[r(3,9),r(3,9)]:[r(4,12),r(6,12)]):tr==1?[r(1,8),r(1,8)]:tr==2?[r(4,14),r(3,9)]:[r(12,60),r(11,39)],
  maal=gong?a*b:a+b,sider=[a,b].map(x=>{const s=new Set([x]),m=gong?12:tr==1?9:tr==2?15:70;while(s.size<6)s.add(r(gong?2:1,m));return[...s].sort((p,q)=>p-q)});
 return{gong,maal,sider}};

const LEIK=({S,T,tx,app,dlg,live,$,go,esc,I,shape,pic,rain,tone,save,sikker,size,young,mix,day,mine})=>{
 const topp='<header class="top"><button class="ib" id="bk" aria-label="'+'%">'+I.back+'</button>',hovud=(x='')=>topp.replace('%',T().back)+x+'</header>';
 const sei=s=>{const m=$('.msg');if(m)m.textContent=s;live.textContent=s};
 const vent=()=>S().tent??=BV.start(S()),att=()=>Math.max(0,vent()-BV.brukt(S().verd));
 const gi=n=>{vent();S().tent+=n};

 /* ---------- Reknetrening: id «g-7», «g-bl» eller «h-pluss» ---------- */
 const akt=id=>{const m=/^(g)(?:-(10|[1-9]|bl))?$|^(h-(?:ti|pluss|minus|dobbel))$/.exec(id);if(!m)return null;
  const t=m[1]||m[3],b=m[2];return{id,fag:'matematikk',t,b,ic:'',st:0,name:t=='g'?b>0?T().tabell(b):T().g:namn(t)}};
 const namn=t=>t=='h-ti'?T().hTi(HR.heil(S().tr,NIV.av(S().niv['0|h-ti']))):T()[t];
 const lag=(t,a)=>{const[x,op,y]=a,tal={k:'tal',a:String(HR.svar([+x,op,+y]))};
  return op=='t'?{...tal,t:T().qTi,v:{k:'rekn',txt:`${x} + __ = ${y}`}}
   :op=='d'||op=='h'?{...tal,t:(op=='d'?T().qDob:T().qHalv)(x),v:{k:'none'}}
   :{...tal,t:T().qSum,v:{k:'rekn',txt:`${x} ${op} ${y}`,rute:t=='g'?op==':'?[x/y,+y]:[+x,+y]:0},h:HJELP.rekn(S().sp,+x,op,+y)}};
 const runde=(a,due)=>{
  const d=due(a.t).filter(q=>!(a.b>0)||GT.av(...q.key.split('|').slice(2).map((x,i)=>i==1?x:+x)).split('x').includes(a.b)).slice(0,3),har=new Set(d.map(q=>q.key)),r=[];
  if(a.t=='g'){const gk=new Set(d.map(q=>{const[,,x,op,y]=q.key.split('|');return GT.av(+x,op,+y)}));r.push(...GT.runde(S().gt,a.b||'bl',S().tr).filter(x=>!gk.has(GT.av(...x))))}
  else for(let i=0;i<200&&r.length<10;i++){const x=HR.lag(a.t,S().tr,NIV.av(S().niv['0|'+a.t])),k=['0',a.t,...x].join('|');if(!har.has(k)){har.add(k);r.push(x)}}
  return{d,nye:r.slice(0,10-d.length)}};
 /* Aldri fleire rader enn kolonnar, så talknappane får plass under */
 const rute=(r,[a,b]=[...r].sort((x,y)=>x-y))=>b>10?'':`<div class="card rute" id="help" hidden aria-hidden="true" style="--k:${b}">${'<i></i>'.repeat(a*b)}</div>`;
 const visual=v=>`<div class="sum${v.txt.length>9?' lang':''}">${v.txt.replace('__','<span class="hol"></span>')}</div>${v.rute?rute(v.rute):''}`;
 const svar=(k,ok)=>{const[,t,x,op,y]=k.split('|');if(t=='g')GT.svar(S().gt,GT.av(+x,op,+y),ok)};
 function trening(){
  const knapp=(id,x,c='')=>`<button class="opt ${c}" data-h="${id}">${x}</button>`,g=S().gt,n=GT.kan(g);
  app.innerHTML=`<div class="page fagbg ${size()} matematikk tren">${hovud()}<main class="in"><div class="fh">${shape('matematikk',young())}<div><h1>${T().trening}</h1><p>${T().treningT}</p></div></div>
  ${S().tr>2?`<h2>${T().tabellar}</h2><div class="tab">${[1,2,3,4,5,6,7,8,9,10].map(x=>`<button class="opt" data-h="g-${x}" aria-label="${T().tabell(x)}">${x}</button>`).join('')}${knapp('g-bl',T().blanda,'brei')}</div>`:''}
  <h2>${T().hovud}</h2><div class="hr">${HR.typar.map(t=>knapp(t,namn(t))).join('')}</div>
  ${S().tr>2?`<h2>${T().kart}</h2><p>${T().kartT}</p><div class="gkart" role="img" aria-label="${T().kartN(n)}">${Array.from({length:100},(_,i)=>{const a=Math.floor(i/10)+1,b=i%10+1,s=g[GT.nokkel(a,b)]||0;return`<i class="s${s}">${a*b}</i>`}).join('')}</div><p>${T().kartN(n)}</p>`:''}</main></div>`;
  $('#bk').onclick=()=>go('');app.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>go(b.dataset.h))}

 /* ---------- Byggjeverda ---------- */
 const val={plass:0,f:'k',c:'0',visk:false};
 function bygg(){
  const s=S();if(!Array.isArray(s.verd)||s.verd.length!=3||!s.verd.every(BV.ok))s.verd=[BV.tom(),BV.tom(),BV.tom()];
  const p=val.plass,angre=[],rute=i=>s.verd[p].slice(i*2,i*2+2),namn=x=>x=='..'?T().tom:`${T().KL[x[0]]}, ${T().FA[x[1]]}`;
  app.innerHTML=`<div class="page bygg ${size()}">${hovud(`<h1 class="sr">${T().bygg}</h1><div class="sp plass">${[0,1,2].map(i=>`<button aria-label="${T().tomt(i+1)}" aria-pressed="${i==p}">${i+1}</button>`).join('')}</div><b class="att"></b>`)}
  <main class="bv"><div class="nett" style="--K:${BV.K};--R:${BV.R}">${Array.from({length:72},(_,i)=>`<button data-i="${i}" tabindex="${i==64?0:-1}"></button>`).join('')}</div>
  <div class="kasse"><p class="msg" aria-hidden="true">${T().byggT}</p><div class="former" role="group" aria-label="${T().form}">${[...BV.FORMER].map(f=>`<button data-f="${f}" aria-label="${T().KL[f]}"></button>`).join('')}</div>
  <div class="fargar" role="group" aria-label="${T().farge}">${BFARGE.map((c,i)=>`<button data-c="${i}" aria-label="${T().FA[i]}" style="--f:${c}"></button>`).join('')}</div>
  <div class="btns"><button class="btn alt" id="vk">${T().visk}</button><button class="btn alt" id="an">${T().angre}</button><button class="btn alt" id="ry">${T().toem}</button></div></div></main></div>`;
  const celler=[...app.querySelectorAll('.nett button')];
  const mal=i=>{const x=rute(i),c=celler[i];c.innerHTML=bkloss(x);c.setAttribute('aria-label',T().rute(Math.floor(i/BV.K)+1,i%BV.K+1,namn(x)))};
  const stat=()=>{$('.att').textContent=T().att(att());$('#an').disabled=!angre.length;
   app.querySelectorAll('[data-f]').forEach(b=>{b.innerHTML=bkloss(b.dataset.f+val.c);b.setAttribute('aria-pressed',!val.visk&&b.dataset.f==val.f)});
   app.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==val.c));$('#vk').setAttribute('aria-pressed',val.visk)};
  /* Tom rute: set ned. Same kloss: ta bort. Annan kloss: byt. */
  let strok=null;
  const set=i=>{const no=rute(i),vil=strok.bort?'..':val.f+val.c;if(no==vil)return;
   if(no=='..'&&!att()){sei(T().tomme);return}
   if(!strok.endra){strok.endra=1;angre.push(s.verd[p]);if(angre.length>50)angre.shift()}
   s.verd[p]=BV.set(s.verd[p],i,vil);mal(i);if(vil!='..'){celler[i].firstChild.classList.add('ny');tone([330+(BV.R-Math.floor(i/BV.K))*40],.06)}stat()};
  const byrj=i=>{strok={bort:val.visk||rute(i)==val.f+val.c};set(i)},slutt=()=>{if(strok?.endra){s.sist=day();save()}strok=null};
  const nett=$('.nett'),paa=e=>{const c=document.elementFromPoint(e.clientX,e.clientY)?.closest('.nett button');return c?+c.dataset.i:-1};
  nett.onpointerdown=e=>{if(e.button)return;const i=paa(e);if(i<0)return;if(e.target.hasPointerCapture?.(e.pointerId))e.target.releasePointerCapture(e.pointerId);byrj(i)};
  nett.onpointermove=e=>{if(strok&&e.isPrimary){const i=paa(e);if(i>=0)set(i)}};nett.onpointerup=nett.onpointercancel=nett.onpointerleave=slutt;
  nett.onclick=e=>{if(e.detail)return;const c=e.target.closest('button');if(c){byrj(+c.dataset.i);slutt();live.textContent=c.getAttribute('aria-label')}};
  nett.onkeydown=e=>{const i=celler.indexOf(document.activeElement),d={ArrowLeft:i%BV.K?-1:0,ArrowRight:i%BV.K<BV.K-1?1:0,ArrowUp:-BV.K,ArrowDown:BV.K}[e.key];
   if(d==null||i<0)return;e.preventDefault();const c=celler[i+d];if(c&&d){celler[i].tabIndex=-1;c.tabIndex=0;c.focus()}};
  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{val.f=b.dataset.f;val.visk=false;stat()});
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{val.c=b.dataset.c;val.visk=false;stat()});
  app.querySelectorAll('.plass button').forEach((b,i)=>b.onclick=()=>{val.plass=i;bygg();app.querySelectorAll('.plass button')[i].focus()});
  $('#vk').onclick=()=>{val.visk=!val.visk;stat()};
  $('#an').onclick=()=>{s.verd[p]=angre.pop();celler.forEach((_,i)=>mal(i));save();stat()};
  const ry=()=>{$('#ry').textContent=T().toem;if(s.verd[p]==BV.tom())return;angre.push(s.verd[p]);s.verd[p]=BV.tom();celler.forEach((_,i)=>mal(i));save();stat()};
  sikker($('#ry'),ry);const spor=$('#ry').onclick;$('#ry').onclick=()=>{spor();if($('#ry').dataset.ok)$('#ry').textContent=T().toemSure};
  $('#bk').onclick=()=>go('');celler.forEach((_,i)=>mal(i));stat();if(!att())sei(T().tomme)}

 /* ---------- Spel saman: fire kort, eitt av kvart slag ---------- */
 let D;const hent=()=>D??=fetch('innhald/saman.json').then(r=>r.ok?r.json():Promise.reject()).catch(()=>{D=null;return null});
 const sist={};
 /* Trekk eit kort, og ta ikkje same kort igjen før alle har vore framme */
 const trekk=(k,a)=>{const b=sist[k]?.length?sist[k]:mix(a.map((_,i)=>i));const i=b.pop();sist[k]=b;return a[i]};
 const ramme=(kven,h,x,y)=>{app.innerHTML=`<div class="page fagbg ${size()} saman">${hovud(`<div class="pbs" role="img" aria-label="${T().step(sp.i+1,4)}">${[0,1,2,3].map(i=>`<i class="${i<sp.i?'done':i==sp.i?'now':''}"></i>`).join('')}</div><span class="ib gap"></span>`)}<section class="q"><p class="rep">${kven}</p>${x}<p class="msg"></p></section><section class="panel">${y}</section></div>`;
  $('#bk').onclick=()=>go('saman');const o=$('.q h2');scrollTo(0,0);if(o)o.focus({preventScroll:true})};
 let sp;
 const neste=()=>{sp.i++;if(sp.i<4)return KORT[sp.kort[sp.i]]();slutt()};
 const ferdig=(t,f)=>{if(sp.laas)return;sp.laas=1;const i=sp.i,no=sp;tone([523,659,784]);rain(16);sei(t);const p=$('.panel');p.innerHTML=`${f?`<p class="why">${esc(f)}</p>`:''}<button class="btn" id="nx">${T().next}</button>`;
  $('#nx').onclick=()=>{if(sp==no&&sp.i==i){sp.laas=0;neste()}};$('#nx').focus({preventScroll:true})};
 const KORT={
  tal(){const m=SAMTAL(S().tr),vel=[null,null],hv=Math.random()<.5?[0,1]:[1,0],kven=[T().vaksen,T().barnet];
   ramme(T().begge,'',`<h2 tabindex="-1">${(m.gong?T().talGong:T().talT)(m.maal)}</h2><p class="hint">${T().talH}</p><div class="sum samsum"><span>?</span> ${m.gong?'·':'+'} <span>?</span></div>`,
    `<div class="sider">${[0,1].map(a=>`<div role="group" aria-label="${kven[a]}"><b>${kven[a]}</b><div>${m.sider[hv[a]].map(x=>`<button class="opt" data-a="${a}">${x}</button>`).join('')}</div></div>`).join('')}</div>`);
   app.querySelectorAll('.sider .opt').forEach(b=>b.onclick=()=>{const a=+b.dataset.a;vel[a]=+b.textContent;app.querySelectorAll(`[data-a="${a}"]`).forEach(x=>x.setAttribute('aria-pressed',x==b));$('.samsum').children[a].textContent=vel[a];
    if(vel[0]==null||vel[1]==null)return;const r=m.gong?vel[0]*vel[1]:vel[0]+vel[1];if(r==m.maal)ferdig(T().talOk);else{tone([220,196]);sei(T().talNo(r,m.maal))}})},
  ord(){const k=trekk('ord'+sp.band,sp.d.ord);
   const fram=k=>ramme(T().barnet,'',`<h2 tabindex="-1">${esc(tx(k.ord))}</h2><div class="card ikkje"><p>${T().ordIkkje}</p><b>${k.ikkje.map(x=>esc(tx(x))).join(', ')}</b></div>`,`<button class="btn" id="ok">${T().ordOk}</button><button class="btn alt" id="ny">${T().ordNy}</button>`);
   const vis=k=>{fram(k);$('#ok').onclick=()=>ferdig(T().talOk);$('#ny').onclick=()=>vis(trekk('ord'+sp.band,sp.d.ord))};
   ramme(T().barnet,'',`<h2 tabindex="-1">${T().ordT}</h2><p class="lg">${T().ordH}</p>`,`<button class="btn" id="vo">${T().ordVis}</button>`);$('#vo').onclick=()=>vis(k)},
  tull(){const k=trekk('tull'+sp.band,sp.d.tull);
   ramme(T().begge,'',`<h2 tabindex="-1">${T().tullT}</h2><p class="hint">${T().tullH}</p><div class="card utsegn">${esc(tx(k.t))}</div>`,`<div class="opts"><button class="opt" data-r="1">${T().rettS}</button><button class="opt" data-r="0">${T().tullS}</button></div>`);
   app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const ok=+b.dataset.r==+k.rett;ferdig(ok?k.rett?T().tullJa:T().tullNei:T().tullFeil,tx(k.f))})},
  gjer(){const k=trekk('gjer'+sp.band,sp.d.gjer);
   ramme(T().begge,'',`<div class="card ikon" aria-hidden="true">${k.ikon}</div><h2 tabindex="-1" class="lg">${esc(tx(k.t))}</h2>`,`<button class="btn" id="ok">${T().gjerOk}</button>`);$('#ok').onclick=()=>ferdig(T().talOk)}};
 const par=()=>`<div class="to">${shape(S().fig,1,S().fig+' fig')}${shape(S().fig=='verda'?'norsk':'verda',1,'verda fig')}</div>`;
 function slutt(){gi(6);S().sist=day();save();
  app.innerHTML=`<section class="page end fagbg ${size()} saman"><h2 tabindex="-1">${T().samanEnd}</h2>${par()}<p>${T().fekk(6)}</p><div class="btns"><button class="btn" id="ig">${T().samanIgjen}</button><button class="btn alt" id="tb">${T().tilBygg}</button><button class="btn alt" id="hm">${T().home}</button></div></section>`;
  $('#ig').onclick=byrja;$('#tb').onclick=()=>go('bygg');$('#hm').onclick=()=>go('');$('.end h2').focus({preventScroll:true});tone([523,659,784,1047],.16);rain(40)}
 async function byrja(){const s=S(),d=await hent();if(!d||s!=S()||!mine('saman'))return d||sei(T().apiFeil[0]);const band=s.tr<3?'1-2':s.tr<5?'3-4':'5-7';
  sp={i:-1,band,d:d[band],kort:['tal','ord','tull','gjer'],laas:0};neste()}
 function saman(){
  app.innerHTML=`<div class="page end fagbg ${size()} saman intro">${hovud()}<h2 tabindex="-1">${T().saman}</h2>${par()}<p>${T().samanT}</p><p class="msg"></p><button class="btn" id="sg">${T().samanGo}</button></div>`;
  $('#bk').onclick=()=>go('');$('#sg').onclick=byrja;hent()}

 const LRAD=[['trening','matematikk','<span>7·8</span>'],['bygg','norsk',`<span class="mini">${bkloss('t2')}${bkloss('w1')}</span>`],['saman','saman','']];
 /* Tre snarvegar på framsida */
 const rad=()=>`<nav class="lrad">${LRAD.map(([id,c,ic])=>`<button class="${c}" data-l="${id}"><span class="lic" aria-hidden="true">${id=='trening'&&S().tr<3?'<span>3+4</span>':id=='saman'?par():ic}</span>${T()[id]}</button>`).join('')}</nav>`;
 const radPaa=()=>app.querySelectorAll('.lrad button').forEach(b=>b.onclick=()=>go(b.dataset.l));
 return{akt,lag,runde,visual,svar,gi,rad,radPaa,sider:{trening,bygg,saman}}};
if(typeof module!='undefined')module.exports={NIV,GT,HR,BV,SAMTAL,BKLOSS};
