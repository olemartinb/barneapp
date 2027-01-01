/* Bruk utan nett. Alt appen treng, blir lagra på eininga første gongen han blir opna med nett.
   Nye filer i public/ må inn i FILER. «node test/valider.mjs» seier frå dersom ei manglar.
   Flagga blir henta frå land.json når appen har starta. Byt tal i FAST om eit flagg eller ei skrift blir endra. */
const HER='klossar',FAST='klossar-fast-1';
const FILER=['./','stil.css','tekst.js','app.js','skule.js','qr.js','hjelp.js','engelsk.js','leik.js','leik.css','manifest.webmanifest','ikon-192.png','ikon-512.png',
 'innhald/land.json','innhald/saman.json','innhald/maal.json','innhald/maal-fag.json',...[1,2,3,4,5,6,7].flatMap(n=>[`innhald/trinn-${n}.json`,`innhald/fag-${n}.json`]),'skrift/andika-latin-400-normal.woff2','skrift/andika-latin-700-normal.woff2'];
const erFast=p=>/\/(flagg|skrift)\//.test(p),lager=p=>caches.open(erFast(p)?FAST:HER);
const legg=async(u,o)=>{const r=await fetch(u,o);if(r.ok&&!r.redirected)await(await lager(new URL(u,location).pathname)).put(u,r);return r.ok};
addEventListener('install',e=>{skipWaiting();
 /* Kvar fil for seg, så éi som manglar, ikkje stoggar resten */
 e.waitUntil(Promise.allSettled(FILER.map(u=>legg(u,{cache:'no-cache'}))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=HER&&x!=FAST).map(x=>caches.delete(x)))).then(()=>clients.claim())));

/* Appen spør om alt er klart. Flagg som manglar, blir henta fire om gongen. */
const flagga=async hent=>{
 const l=await caches.match('innhald/land.json');if(!l)return{har:0,av:1};
 const alle=(await l.json()).map(x=>`flagg/${x[0]}.svg`),k=await caches.open(FAST),manglar=[];
 for(const u of alle)if(!await k.match(u))manglar.push(u);
 let feil=0;const ko=[...manglar];
 if(hent)await Promise.all([1,2,3,4].map(async()=>{while(ko.length&&feil<3)if(!await legg(ko.shift()).catch(()=>false))feil++}));
 let att=0;for(const u of[...manglar,...FILER])if(!await caches.match(u))att++;
 return{har:alle.length-att,av:alle.length,klar:!att}};
addEventListener('message',e=>{if(e.data!='klar?'&&e.data!='hent')return;e.waitUntil(flagga(e.data=='hent').then(r=>e.ports[0]?.postMessage(r)))});

/* Nettet først, så appen alltid er ny. Svarar ikkje nettet på tre sekund, til dømes i bilen, kjem den lagra kopien,
   og det neste halve minuttet blir alt teke frå eininga, så delane høyrer saman. */
let tregt=0;
addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/api/'))return;
 const nokkel=q.mode=='navigate'&&u.pathname==new URL('./',location).pathname?'./':q;
 const lagra=()=>caches.match(nokkel,{ignoreVary:true});
 const nett=()=>fetch(q).then(r=>{if(r.ok&&r.status==200&&!r.redirected){const c=r.clone();e.waitUntil(lager(u.pathname).then(k=>k.put(nokkel,c)).catch(()=>{}))}return r});
 e.respondWith((async()=>{
  const c=await lagra();if(c&&(erFast(u.pathname)||Date.now()-tregt<3e4))return c;
  const n=nett();if(!c)return n;
  let t;const vent=new Promise(ok=>t=setTimeout(()=>{tregt=Date.now();ok(c)},3e3));e.waitUntil(n.catch(()=>{}));
  return Promise.race([n.catch(()=>{tregt=Date.now();return c}),vent]).finally(()=>clearTimeout(t))})())});
