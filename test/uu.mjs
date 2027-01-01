// Universell utforming: går gjennom alle skjermar, dialogar og oppgåver i appen, og skal gi 0 feil.
// Treng playwright og axe-core: npm i --no-save playwright axe-core
// Start først: npx wrangler dev --port 8787 --var LOKAL:1. Køyr: node test/uu.mjs [adresse] [--raskt]
// --raskt hoppar over gjennomspelinga av alle oppgåvene. --profil=2,4 tek berre desse radene i PROFIL.
// --spel=1,2 spelar berre gjennom oppgåvene på desse trinna.
import fs from 'node:fs';
import {createRequire} from 'node:module';
const req=createRequire(import.meta.url),{chromium}=req('playwright'),AXE=fs.readFileSync(req.resolve('axe-core/axe.min.js'),'utf8');
const args=process.argv.slice(2),U=args.find(a=>/^http/.test(a))||'http://localhost:8787/',RASKT=args.includes('--raskt'),BERRE=args.find(a=>/^--profil=/.test(a))?.slice(9).split(',').map(Number),SPEL=args.find(a=>/^--spel=/.test(a))?.slice(7).split(',').map(Number);
const INN=new URL('../public/innhald/',import.meta.url).pathname,les=f=>JSON.parse(fs.readFileSync(INN+f));
const funn=new Map,sett=new Set;let skjermar=0,oppgaver=0;
const feil=(kva,kvar,x='')=>{const k=kva+(x?' :: '+x:'');if(!funn.has(k))funn.set(k,new Set);funn.get(k).add(kvar)};

/* ---------- Det som blir sjekka på kvar skjerm, i nettlesaren ---------- */
const iSida=async({axeKjelde,full,avstand})=>{
 const ut=[],namn=e=>(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'.'+[...e.classList].join('.')+' «'+(e.getAttribute('aria-label')||e.textContent).trim().replace(/\s+/g,' ').slice(0,40)+'»');
 const rot=document.querySelector('dialog[open]')||document.querySelector('#app'),synleg=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!='hidden'&&+s.opacity>0};
 const vent=[];
 if(full){if(!window.axe)(0,eval)(axeKjelde);
  const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'],resultTypes:['violations','incomplete']});
  for(const v of r.violations)for(const n of v.nodes)ut.push(['axe '+v.id,n.target.join(' ')+' '+(n.any[0]?.message||n.all[0]?.message||n.none[0]?.message||'').slice(0,150)]);
  for(const v of r.incomplete)for(const n of v.nodes){if(v.id=='heading-order')continue;/* den første overskrifta på sida */if(v.id=='color-contrast')vent.push(n.target[0]);else ut.push(['axe usikker '+v.id,n.target.join(' ')+' '+(n.any[0]?.message||'').slice(0,120)])}}
 const de=document.documentElement;
 if(de.scrollWidth>innerWidth+1)ut.push(['rullar sidelengs','+'+(de.scrollWidth-innerWidth)]);
 if(!/^n[nb]$/.test(de.lang))ut.push(['språk på sida',de.lang]);if(!document.title)ut.push(['tittel','']);
 const knappar=[...rot.querySelectorAll('button,a[href],input,select,summary')].filter(synleg);
 for(const e of knappar){const r=e.getBoundingClientRect(),t=(e.closest('label')||e).getBoundingClientRect();if(t.width<24||t.height<24)ut.push(['trykkflate under 24',namn(e)+` ${Math.round(r.width)}×${Math.round(r.height)}`])}
 /* Tekst som stikk ut av skjermen, av knappen sin, eller som er klipt */
 const gong=document.createTreeWalker(rot,NodeFilter.SHOW_TEXT);let n;const R=document.createRange(),tekstar=[];
 while(n=gong.nextNode()){if(!n.data.trim())continue;const p=n.parentElement;if(!/[\p{L}\d]/u.test(n.data)||!synleg(p)||p.closest('.sr,option,[aria-hidden=true] svg,script,.papir'))continue;R.selectNodeContents(n);
  for(const r of R.getClientRects()){if(r.width<2)continue;
   if(r.right>innerWidth+1||r.left<-1){ut.push(['tekst utanfor skjermen',namn(p)]);break}
   const b=p.closest('button,.card,dialog,.papir');if(b){const k=b.getBoundingClientRect();if(r.right>k.right+1.5||r.left<k.left-1.5||r.bottom>k.bottom+6&&!b.matches('dialog')){ut.push(['tekst utanfor knappen',namn(b)]);break}}
   let c=p;while(c&&c!=rot){const s=getComputedStyle(c);if(s.overflowX!='visible'&&s.overflowX!='auto'&&s.overflowX!='scroll'&&!c.matches('.page,html,body')){const k=c.getBoundingClientRect();if(r.right>k.right+2||r.left<k.left-2||s.overflowY!='clip'&&(r.bottom>k.bottom+4||r.top<k.top-4)){ut.push(['tekst er klipt',namn(p)]);break}}c=c.parentElement}}
  if(/(?<![\p{L}'])(the|what|you|she|this|have|does|are|which)(?![\p{L}'])/iu.test(n.data)&&!p.closest('[lang=en]')&&!/lis, or similar/.test(n.data))ut.push(['engelsk utan språkmerke',namn(p)]);
  const px=parseFloat(getComputedStyle(p).fontSize)*(p.currentCSSZoom||1);if(px<13.9&&!avstand&&!p.closest('.gkart'))ut.push(['tekst under 14 px',namn(p)+' '+px])}
 /* Knappar som ligg oppå kvarandre */
 const fri=knappar.filter(e=>!e.closest('.meny,.nett,.top')&&e.tagName=='BUTTON');
 for(let i=0;i<fri.length;i++)for(let j=i+1;j<fri.length;j++){const a=fri[i].getBoundingClientRect(),b=fri[j].getBoundingClientRect();if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>4&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>4)ut.push(['knappar overlappar',namn(fri[i])+' og '+namn(fri[j])])}
 /* Bilete og figurar må anten ha namn eller vere skjulte */
 for(const e of rot.querySelectorAll('svg,img,[role=img]')){if(e.closest('[aria-hidden=true]'))continue;if(!(e.getAttribute('aria-label')||e.getAttribute('alt')!=null))ut.push(['bilete utan namn',namn(e)+' i '+namn(e.parentElement)])}
 return{ut,vent}};
/* Kontrast når axe ikkje kjenner bakgrunnen: gøym teksten, ta bilete av staden der han står, og mål mot den verste flata */
const kontrast=async(p,sel)=>{
 const e=p.locator(sel).first();if(!await e.count())return null;
 const s=await e.evaluate(e=>{const fast=[...document.querySelectorAll('.meny,.top')].filter(x=>!x.contains(e)&&!e.contains(x));fast.forEach(x=>x.style.visibility='hidden');e.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
  const g=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),r=document.createRange(),ut=[];let n;while(n=g.nextNode()){if(!/[\p{L}\d]/u.test(n.data))continue;const s=getComputedStyle(n.parentElement);r.selectNodeContents(n);for(const k of r.getClientRects()){/* berre høgda på bokstavane, ikkje heile linja */const px=parseFloat(s.fontSize)*(n.parentElement.currentCSSZoom||1),h=Math.min(k.height,px*.75);if(k.width>2)ut.push({x:k.x,y:k.y+(k.height-h)/2,b:k.width,h,f:s.color,px,w:+s.fontWeight})}}
  const st=document.createElement('style');st.id='uugoym';st.textContent='*{color:transparent!important;caret-color:transparent!important}';document.head.append(st);return ut});
 const vp=p.viewportSize(),ut=[];
 for(const k of s.slice(0,6)){const x=Math.max(0,k.x),y=Math.max(0,k.y),clip={x,y,width:Math.min(k.x+k.b,vp.width)-x,height:Math.min(k.y+k.h,vp.height)-y};if(clip.width<3||clip.height<3)continue;ut.push([k,(await p.screenshot({clip})).toString('base64')])}
 await p.evaluate(()=>{document.getElementById('uugoym')?.remove();document.querySelectorAll('.meny,.top').forEach(x=>x.style.visibility='')});
 for(const[k,d]of ut){const min=await p.evaluate(async([d,f])=>{const i=new Image;i.src='data:image/png;base64,'+d;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);const a=x.getImageData(0,0,c.width,c.height).data,l=(r,g,b)=>{const q=[r,g,b].map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*q[0]+.7152*q[1]+.0722*q[2]},m=(/^color\(srgb/.test(f)?f.match(/[\d.]+/g).map(v=>v*255):f.match(/[\d.]+/g).map(Number)),t=l(...m),v=[];for(let j=0;j<a.length;j+=4){const k=l(a[j],a[j+1],a[j+2]);v.push((Math.max(t,k)+.05)/(Math.min(t,k)+.05))}v.sort((p,q)=>p-q);return v[Math.floor(v.length*.04)]},[d,k.f]);
  const krav=k.px>=24||k.px>=18.66&&k.w>=700?3:4.5;if(min<krav)return`${min.toFixed(2)} av ${krav}`}
 return null};

/* ---------- Brukarar og skjermstorleikar ---------- */
const tilstand=(tr,sp,vis)=>({cur:0,snd:false,barn:[{tr,sp,namn:'Aleksander',fig:'engelsk',sist:Math.floor(Date.now()/864e5)-1,vis,tent:60,gt:{'2x3':2,'3x4':3,'7x8':1},
  st:{['sum-'+tr]:2,['max-'+tr]:3},svar:{[tr+'|sum']:[2,8,12],['0|v-flagg']:[1,4,6],['0|g']:[3,20,30]},rep:{'0|v-flagg|se':[1,0]},
  feil:{'0|v-flagg|no':[2,0,20800,'Sverige'],[tr<5?tr+'|sum|5|+|3':'0|v-by|dk']:[1,0,20800,'7']},kan:{no:1,se:3}},{tr:5,sp:'nb',namn:'Maximiliane'}],kl:[]});
const STORE={jone:[390,844],smal:[320,640],stor:[1280,800],ligg:[740,360],forstorra:[320,256]};
/* [trinn, målform, skjerm, tekst og skjerm, tekstavstand] */
const PROFIL=[[1,'nn','jone',{}],[6,'nb','jone',{}],[2,'nb','smal',{t:2,r:1}],[6,'nn','smal',{t:2}],[4,'nn','stor',{}],[7,'nb','stor',{t:2}],[1,'nb','ligg',{}],[5,'nn','ligg',{}],[3,'nn','forstorra',{}],[6,'nb','forstorra',{}],[1,'nn','smal',{},1],[6,'nn','jone',{},1],[3,'nb','jone',{t:1}]];
const AVSTAND='*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}';
const SIDER=['','dagens','fag-norsk','fag-matematikk','fag-engelsk','fag-samfunnsfag','fag-naturfag','fag-kroppsoving','fag-krle','fag-musikk','fag-mathelse','fag-kunst','verda','verda-eu','verda-as','trening','bygg','saman','framgang','ov','laerar','klasse-dome','klasse-dome-3','klasse-dome-11','maal','ark','personvern','tilgjenge',
 'tel','sum','max','gonge','first','build','read','v-flagg-eu','v-land-eu','v-by-eu','g-7','g-bl','h-ti','h-pluss','h-minus','h-dobbel'];
const gaa=async(p,h)=>{await p.evaluate(h=>{if(location.hash.slice(1)==h)dispatchEvent(new HashChangeEvent('hashchange'));else location.hash=h},h);await p.waitForTimeout(110)};
const b=await chromium.launch();
const ny=async([tr,sp,skjerm,vis,avstand],tom)=>{const[w,h]=STORE[skjerm],c=await b.newContext({viewport:{width:w,height:h},bypassCSP:true,serviceWorkers:'block',reducedMotion:'reduce'});
 await c.addInitScript(s=>{if(s)localStorage.lundeleik??=s;const o=setTimeout;window.setTimeout=(f,t,...a)=>o(f,t>1000&&t<3000?60:t,...a)},tom?'':JSON.stringify(tilstand(tr,sp,vis)));
 const p=await c.newPage();p.setDefaultTimeout(5e3);p.on('pageerror',e=>feil('JavaScript-feil',`${tr}${sp}`,e.message));
 await p.goto(U);await p.waitForSelector(tom?'dialog[open]':'#app .page');if(avstand)await p.addStyleTag({content:AVSTAND});await p.evaluate(()=>document.fonts.ready);return{p,c,merke:`${tr}.${sp} ${skjerm}${vis.t?' tekst'+vis.t:''}${avstand?' avstand':''}`}};
const sjekk=async(x,namn,full=true)=>{skjermar++;const r=await x.p.evaluate(iSida,{axeKjelde:AXE,full,avstand:/avstand/.test(x.merke)});for(const[k,d]of r.ut)feil(k,namn+' @ '+x.merke,d);
 for(const s of r.vent){const m=await kontrast(x.p,s).catch(()=>null);if(m)feil('kontrast',namn+' @ '+x.merke,s+' '+m)}};
/* Tab gjennom sida: alt skal kunne nåast, ramma skal synast, og ingenting skal liggje oppå */
const tab=async(x,namn)=>{const tal=await x.p.evaluate(()=>{document.activeElement?.blur();const r=document.querySelector('dialog[open]')||document.querySelector('#app');return[...r.querySelectorAll('button:not(:disabled),input,select,summary,a[href]')].filter(e=>{const k=e.getBoundingClientRect();return k.width>1&&e.tabIndex>=0&&getComputedStyle(e).visibility!='hidden'&&!e.closest('details:not([open]) ul')}).length});
 const sedd=new Set;for(let i=0;i<Math.min(tal+3,70);i++){await x.p.keyboard.press('Tab');
  const r=await x.p.evaluate(()=>{const e=document.activeElement;if(!e||e==document.body||e.tagName=='DIALOG')return null;e.dataset.uu??=Math.random();const k=e.getBoundingClientRect(),s=getComputedStyle(e),d=[...Array(5)].flatMap((_,i)=>[...Array(5)].map((_,j)=>[k.x+k.width*(i+.5)/5,k.y+k.height*(j+.5)/5])).some(([a,b])=>{const t=document.elementFromPoint(a,b);return t&&(e.contains(t)||t.contains(e)&&t.closest('label'))});
   /* Farga på ramma mot flata ho ligg på */
   const innanfor=parseFloat(s.outlineOffset)<0;let f=innanfor?e:e.parentElement,bg='rgb(255, 255, 255)';while(f){const c=getComputedStyle(f).backgroundColor;if(!/, 0\)$|transparent/.test(c)&&!/rgba/.test(c)){bg=c;break}f=f.parentElement}
   const l=c=>{const q=(/^color\(srgb/.test(c)?c.match(/[\d.]+/g).slice(0,3).map(v=>v*255):c.match(/[\d.]+/g).slice(0,3).map(Number)).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*q[0]+.7152*q[1]+.0722*q[2]},a=l(s.outlineColor),c=l(bg),m=(Math.max(a,c)+.05)/(Math.min(a,c)+.05);
   return{id:e.dataset.uu,n:e.tagName.toLowerCase()+(e.id?'#'+e.id:'.'+e.className)+' «'+(e.getAttribute('aria-label')||e.textContent).slice(0,30)+'»',stil:s.outlineStyle,br:parseFloat(s.outlineWidth),m,d,bg,o:s.outlineColor}});
  if(!r)continue;if(sedd.has(r.id))break;sedd.add(r.id);
  if(r.stil=='none'||r.br<2)feil('fokus synest ikkje',namn+' @ '+x.merke,r.n);else if(r.m<3)feil('fokusramma har låg kontrast',namn+' @ '+x.merke,`${r.n} ${r.m.toFixed(1)} ${r.o} på ${r.bg}`);if(!r.d)feil('fokus er gøymt bak noko',namn+' @ '+x.merke,r.n)}
 if(sedd.size<Math.min(tal,70))feil('kan ikkje nåast med Tab',namn+' @ '+x.merke,`${sedd.size} av ${tal}`)};

/* ---------- Alle skjermar og dialogar ---------- */
const TAB=new Set(['','fag-norsk','verda-eu','trening','bygg','saman','framgang','laerar','klasse-dome','ark','sum','build','v-land-eu','g-7','personvern']);
const skjermar1=async prof=>{const x=await ny(prof),{p}=x,lukk=async()=>{if(await p.$('dialog[open]'))await p.keyboard.press('Escape');await p.waitForTimeout(30)};
 for(const s of SIDER){await gaa(p,s);if(s&&await p.evaluate(()=>!location.hash.slice(1)))continue;await sjekk(x,s||'heim');if(TAB.has(s))await tab(x,s||'heim');
  if(await p.$('[data-fane="1"]')){await p.click('[data-fane="1"]');await sjekk(x,s+' fane 2');await tab(x,s+' fane 2');await p.click('[data-fane="0"]')}
  if(!await p.$('.q'))continue;
  /* Oppgåve: hjelp, feil svar og rett svar */
  if(await p.$('#hj')){for(let i=0;i<4&&await p.$('#hj:not([hidden])');i++)await p.click('#hj');await p.waitForTimeout(20);await sjekk(x,s+' med hjelp')}
  await gaa(p,s);if(await p.$('.opts:not(.let) .opt')){for(let i=0;i<4&&await p.$('.opts .opt')&&!await p.$('.opt.no');i++){if(i)await gaa(p,s);await p.evaluate(()=>document.querySelector('.opts .opt')?.click())}await sjekk(x,s+' etter svar')}
  else if(await p.$('.pad')){await p.click('[data-n="1"]');await p.click('[data-n="ok"]');await sjekk(x,s+' etter svar')}}
 const dlg=async(namn,f)=>{try{await gaa(p,'');await lukk();await f();await p.waitForSelector('dialog[open]',{timeout:3e3});await p.waitForTimeout(60);await sjekk(x,'dialog '+namn);await tab(x,'dialog '+namn)}catch(e){feil('fekk ikkje opna','dialog '+namn+' @ '+x.merke,e.message.split('\n')[0])}await lukk()};
 await dlg('kven',()=>p.click('#tr'));await dlg('endre barn',async()=>{await p.click('#tr');await p.click('#ed')});await dlg('nytt barn',async()=>{await p.click('#tr');await p.click('#nw')});
 await dlg('kode',async()=>{await p.click('#tr');await p.click('#kd')});await dlg('feil kode',async()=>{await p.click('#tr');await p.click('#kd');await p.fill('#kk','ABC');await p.click('dialog .btn');await p.waitForTimeout(80)});
 await dlg('tekst og skjerm',async()=>{await p.click('#tr');await p.click('#vs')});await dlg('vaksne',()=>p.click('#ad'));await dlg('om appen',async()=>{await p.click('#ad');await p.click('.om summary')});
 await dlg('ny klasse',async()=>{await gaa(p,'laerar');await p.click('#nk')});await dlg('lærarkode',async()=>{await gaa(p,'laerar');await p.click('#hk')});await dlg('del lenkje',async()=>{await gaa(p,'laerar');await p.locator('[data-id]').first().click();await p.waitForSelector('.qr svg')});
 await dlg('flagg',async()=>{await gaa(p,'verda-eu');await p.click('[data-fane="1"]');await p.locator('[data-k]').first().click()});
 /* Oppgåveark med lesetekst */
 await gaa(p,'ark');await p.selectOption('#av',`a:les-${prof[0]}-1`);await p.waitForSelector('.papir .lt');await sjekk(x,'ark med lesetekst');
 /* Spel saman: alle fire korta, og slutten */
 await gaa(p,'saman');await p.click('#sg');for(let i=0;i<4;i++){await p.waitForSelector('.q');await sjekk(x,'saman kort '+(i+1));
  if(await p.$('#vo')){await p.click('#vo');await sjekk(x,'saman ord');await p.click('#ok')}else if(await p.$('.sider')){const[g,m]=await p.evaluate(()=>[/·/.test(document.querySelector('.samsum').textContent),+document.querySelector('.q h2').textContent.match(/\d+/)[0]]);const v=await p.$$eval('.sider .opt',o=>o.map(x=>[+x.dataset.a,+x.textContent]));const A=v.filter(x=>!x[0]),B=v.filter(x=>x[0]);let l;for(const a of A)for(const c of B)if((g?a[1]*c[1]:a[1]+c[1])==m)l=[A.indexOf(a),B.indexOf(c)];await p.locator('[data-a="0"]').nth(l[0]).click();await p.locator('[data-a="1"]').nth(l[1]).click()}
  else if(await p.$('[data-r]'))await p.locator('[data-r]').first().click();else await p.click('#ok');
  await p.waitForSelector('#nx');await sjekk(x,'saman rett '+(i+1));await p.click('#nx')}await sjekk(x,'saman ferdig');
 await x.c.close()};
/* Første opning, der appen spør kva trinn barnet går på */
const forste=async()=>{for(const prof of[[1,'nn','jone',{}],[1,'nn','smal',{}]]){const x=await ny(prof,1);await sjekk(x,'første opning');await tab(x,'første opning');await x.c.close()}};
/* Ingenting skal røre seg av seg sjølv i meir enn fem sekund (WCAG 2.2.2), og rolegare skjerm skal stogge alt */
const rorsle=async()=>{const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await c.addInitScript(s=>localStorage.lundeleik??=s,JSON.stringify(tilstand(1,'nn',{})));const p=await c.newPage();await p.goto(U);await p.waitForSelector('.page');
 for(const s of['','fag-matematikk','sum','bygg','saman','trening']){await gaa(p,s);for(const a of await p.evaluate(()=>document.getAnimations().map(a=>{const t=a.effect.getComputedTiming();return[a.animationName||a.transitionProperty,t.endTime]})))if(!(a[1]<=5000))feil('rørsle over 5 sekund',s||'heim',a[0]+' '+a[1])}await c.close()};

/* Berre tastatur: fokus skal aldri bli borte, og det som skjer, skal lesast opp */
const tastatur=async()=>{const x=await ny([1,'nn','jone',{}]),{p}=x,fok=()=>p.evaluate(()=>{const e=document.activeElement;return!e||e==document.body?'':(e.id||e.className||e.tagName)}),
  les=q=>p.evaluate(q=>document.querySelector(q)?.textContent||'',q),krev=(ok,kva)=>{if(!ok)feil('tastatur og opplesing',kva)},
  trykk=async q=>{await p.focus(q);await p.keyboard.press('Enter');await p.waitForTimeout(150)};
 await gaa(p,'fag-norsk');krev((await p.title()).startsWith('Norsk'),'tittel på fagsida');
 await gaa(p,'build');krev(await fok(),'fokus på ny oppgåve');
 /* Stav ordet med tastaturet. Ordet står som namn på biletet. */
 const ord=await p.$eval('.pic',e=>e.getAttribute('aria-label'));let n=0;
 for(const b of ord.toUpperCase()){const i=await p.$$eval('.opt',(o,b)=>o.findIndex(x=>x.textContent==b&&!x.matches('.used')),b);await p.locator('.opt').nth(i).focus();await p.keyboard.press('Enter');await p.waitForTimeout(150);krev(await fok(),'fokus etter bokstav');if(++n<ord.length)krev((await les('#live')).includes(n+' av '+ord.length),'bokstaven blir lesen opp')}
 await p.waitForTimeout(30);krev(await les('#live')||n,'rett svar blir lese opp');
 await gaa(p,'max');for(let i=0;i<4&&!await p.$('.opt.no');i++){await gaa(p,'max');await p.locator('.opt').first().focus();await p.keyboard.press('Enter')}await p.waitForTimeout(150);krev(await fok(),'fokus etter feil svar');krev(await les('#live'),'feil svar blir lese opp');krev(await p.$('.opt.no[aria-disabled=true]'),'brukt svar er merkt');
 await p.focus('#hj');for(let i=0;i<5&&await p.$('#hj:not([hidden])');i++){await p.keyboard.press('Enter');await p.waitForTimeout(120);krev(await fok(),'fokus etter hjelp')}krev((await les('#live')).length>3,'hjelpa blir lesen opp');
 /* Dialogar: fokus skal bli verande i dialogen når innhaldet blir bytt, og kome tilbake etterpå */
 const inne=()=>p.evaluate(()=>{const d=document.querySelector('dialog[open]');return!!d&&d!=document.activeElement&&d.contains(document.activeElement)});
 await gaa(p,'');await trykk('#tr');krev(await inne(),'fokus i dialogen');
 for(const k of['#ed','#nw','#vs','#kd']){if(!await p.$('dialog '+k)){await p.keyboard.press('Escape');await trykk('#tr')}await trykk(k);krev(await inne(),'fokus etter '+k)}
 await p.fill('#kk','ABC');await p.keyboard.press('Enter');await p.waitForTimeout(120);krev(await p.$('#kk[aria-invalid=true][aria-describedby]:focus'),'feil kode er kopla til feltet');
 await p.keyboard.press('Escape');await p.waitForTimeout(50);krev(await p.evaluate(()=>!document.querySelector('dialog[open]')),'Escape lukkar');
 await trykk('#ad');await trykk('#rs');await p.waitForTimeout(60);krev(await les('.dsei'),'«trykk igjen» blir lese opp i dialogen');await trykk('#cl');krev(await fok(),'fokus etter lukking');
 await x.c.close()};

/* ---------- Spel gjennom alle oppgåvene ---------- */
const alle=async(tr,sp,skjerm,vis)=>{
 const filer=[`trinn-${tr}.json`,`fag-${tr}.json`].filter(f=>fs.existsSync(INN+f)).map(f=>[f,les(f)]),ids=[],q={};
 const x=await ny([tr,sp,skjerm,vis]),{p}=x;
 /* Del setta i bitar på seks, så kvar runde har med alle */
 for(const[f,d]of filer){const ut=[];for(const s of d.sett){const o=s.oppgaver.filter(q=>!q.maal||q.maal==sp);for(let i=0;i<o.length;i+=6){const id=`${s.id}-x${i}`;ids.push(id);ut.push({...s,id,oppgaver:o.slice(i,i+6)})}}for(const s of d.sett)for(const o of s.oppgaver)q[o.id]=o;await p.route('**/innhald/'+f,r=>r.fulfill({json:{...d,sett:ut}}))}
 await p.evaluate(()=>{const d=JSON.parse(localStorage.lundeleik);d.barn[0].rep={};d.barn[0].feil={};localStorage.lundeleik=JSON.stringify(d)});await p.reload();await p.waitForSelector('.page');
 const tx=v=>typeof v=='string'?v:v?.[sp]??v?.nn??'';
 for(const id of ids){await gaa(p,id);if(await p.$('#tl')){await sjekk(x,id+' tekst',false);await p.click('#tl')}
  const sett=q;for(let n=0;n<6&&await p.$('.q');n++){oppgaver++;await sjekk(x,id+' nr '+(n+1),false);
   const r=await p.evaluate(()=>({t:document.querySelector('.q h3,.q h1,.q [role=heading]').textContent,k:document.querySelector('.pairs')?'par':document.querySelector('.pad')?'tal':document.querySelector('#ror')?'ror':'val',o:[...document.querySelectorAll('.opt')].map(x=>x.textContent)}));
   const o=Object.values(sett).find(o=>(!o.maal||o.maal==sp)&&tx(o.sporsmal)==r.t&&(o.type=='val'&&r.k=='val'&&r.o.includes(tx(o.alternativ[o.fasit]))&&r.o.length==o.alternativ.length&&o.alternativ.every(a=>r.o.includes(tx(a)))||o.type=='rekkjefolgje'&&r.k=='val'&&o.element.every(a=>r.o.includes(tx(a)))||o.type=='par'&&r.k=='par'&&o.par.every(a=>r.o.includes(tx(a[0])))||o.type=='tal'&&r.k=='tal'||o.type=='rorsle'&&r.k=='ror'));
   if(!o){feil('fann ikkje oppgåva',id,r.t);break}
   await p.evaluate(([type,a])=>{const k=(s,t)=>[...document.querySelectorAll(s)].find(x=>x.textContent==t&&!x.matches('.yes'))?.click();
    if(type=='val')k('.opt',a);else if(type=='rekkjefolgje')a.forEach(x=>k('.opt',x));else if(type=='par')a.forEach(([x,y])=>{k('.L',x);k('.R',y)});else if(type=='tal'){for(const c of a)document.querySelector(`[data-n="${c}"]`).click();document.querySelector('[data-n=ok]').click()}else{document.querySelector('#ror').click();document.querySelector('#ror')?.click()}},
    [o.type,o.type=='val'?tx(o.alternativ[o.fasit]):o.type=='rekkjefolgje'?o.element.map(tx):o.type=='par'?o.par.map(y=>y.map(tx)):o.type=='tal'?String(o.fasit).replace('.',',').replace('-','−'):'']);
   if(await p.$('#nx')){await sjekk(x,id+' forklaring',false);await p.click('#nx')}else await p.waitForTimeout(85)}
  if(n_ikkje_ferdig(await p.$('.end')))feil('runden blei ikkje ferdig',id)}
 await sjekk(x,'slutt på runden');await x.c.close()};
const n_ikkje_ferdig=e=>!e;

/* ---------- Køyr, høgst seks om gongen ---------- */
const jobbar=[...PROFIL.filter((_,i)=>SPEL?0:!BERRE||BERRE.includes(i)).map(f=>()=>skjermar1(f)),...(BERRE&&!BERRE.includes(-1)||SPEL?[]:[forste,rorsle,tastatur]),...(RASKT||BERRE?[]:(SPEL||[1,2,3,4,5,6,7]).flatMap(tr=>[()=>alle(tr,'nn','smal',{}),()=>alle(tr,'nb','jone',{t:2})]))],t0=Date.now();
await Promise.all([...Array(+process.env.JOBBAR||6)].map(async()=>{let j;while(j=jobbar.shift())await j().catch(e=>feil('testen stoppa','',e.message.split('\n').slice(0,3).join(' ')))}));
await b.close();
for(const[k,v]of[...funn].sort())console.log(`FEIL ${k}\n     ${[...v].slice(0,3).join(' | ')}${v.size>3?` og ${v.size-3} til`:''}`);
console.log(`${skjermar} skjermar og ${oppgaver} oppgåver sjekka på ${Math.round((Date.now()-t0)/1000)} s: ${funn.size} feil`);process.exit(funn.size?1:0);
