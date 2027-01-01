/* Det skular og foreldre treng rundt spelet: oppgåveark til utskrift, personvern, tilgjenge, større tekst og rolegare skjerm.
   Teksten ligg her, og app.js kallar skule(c) med det han deler. */

/* Kven som er ansvarleg for appen. Fyll ut begge før skular tek han i bruk. Står dei tomme, seier personvernsida at det ikkje er avklart. */
const ANSVARLEG={namn:'',epost:''};
const OPPDATERT='2027-01-01';

Object.assign(TEXT.nn,{
 visH:'Tekst og skjerm',visT:'Vala gjeld berre dette barnet, og blir verande på denne eininga.',storleik:'Storleik på teksten',storleikar:['Vanleg','Større','Størst'],roleg:'Rolegare skjerm',rolegT:'Ingen rørsler, klossregn eller vibrering.',paa:'På',av:'Av',
 personvern:'Personvern',tilgjenge:'Tilgjenge',oppdatert:'Sist oppdatert',
 utanNett:{ja:'Appen er klar til bruk utan nett.',nei:(a,b)=>`Gjer appen klar til bruk utan nett: ${a} av ${b} flagg er lagra.`,ikkje:'Opne appen éin gong med nett, så verkar han utan nett etterpå.'},
 ark:'Oppgåveark',arkT:'Lag eit ark med oppgåver til utskrift. Fasiten kjem på eit eige ark.',arkFag:'Fag eller oppgåvesett',heile:f=>'Alt i '+f.toLowerCase(),arkTal:'Tal på oppgåver',arkFasit:'Ta med fasit',arkNytt:'Lag nye oppgåver',arkTomt:'Her er det ingen oppgåver som passar på papir. Vel noko anna.',
 arkNamn:'Namn',arkDato:'Dato',fasit:'Fasit',arkRekk:'Skriv 1, 2, 3 … i rutene.',arkPar:'Set strek mellom det som høyrer saman.',arkVal:'Set kryss.',arkFerre:n=>n==1?'Det finst berre éi oppgåve her.':`Det finst berre ${n} oppgåver her.`});
Object.assign(TEXT.nb,{
 visH:'Tekst og skjerm',visT:'Valgene gjelder bare dette barnet, og blir værende på denne enheten.',storleik:'Størrelse på teksten',storleikar:['Vanlig','Større','Størst'],roleg:'Roligere skjerm',rolegT:'Ingen bevegelser, klossregn eller vibrering.',paa:'På',av:'Av',
 personvern:'Personvern',tilgjenge:'Tilgjengelighet',oppdatert:'Sist oppdatert',
 utanNett:{ja:'Appen er klar til bruk uten nett.',nei:(a,b)=>`Gjør appen klar til bruk uten nett: ${a} av ${b} flagg er lagret.`,ikkje:'Åpne appen én gang med nett, så virker den uten nett etterpå.'},
 ark:'Oppgaveark',arkT:'Lag et ark med oppgaver til utskrift. Fasiten kommer på et eget ark.',arkFag:'Fag eller oppgavesett',heile:f=>'Alt i '+f.toLowerCase(),arkTal:'Antall oppgaver',arkFasit:'Ta med fasit',arkNytt:'Lag nye oppgaver',arkTomt:'Her er det ingen oppgaver som passer på papir. Velg noe annet.',
 arkNamn:'Navn',arkDato:'Dato',fasit:'Fasit',arkRekk:'Skriv 1, 2, 3 … i rutene.',arkPar:'Sett strek mellom det som hører sammen.',arkVal:'Sett kryss.',arkFerre:n=>n==1?'Det finnes bare én oppgave her.':`Det finnes bare ${n} oppgaver her.`});

/* Kvar side er ei liste med [overskrift, avsnitt …]. Eit avsnitt som er ei liste, blir punkt. */
const SIDER={
 personvern:{
  nn:a=>[
   ['Kort sagt','Du kan bruke Klossar utan konto og utan å seie kven du er. Det du gjer, blir verande på eininga di, om ikkje ein vaksen slår på lagring på nett. Vi har ikkje reklame, og vi følgjer ikkje med på kva du gjer andre stader.'],
   ['Kven som er ansvarleg',a.namn?`${a.namn} er ansvarleg for appen. Kontakt: ${a.epost}`:'Dette er ikkje avklart enno, og blir fylt ut før skular tek appen i bruk.','Når ein skule brukar appen i undervisninga, er det kommunen eller skuleeigaren som er behandlingsansvarleg. Den som driv appen, er då databehandlar, og de treng ein databehandlaravtale.'],
   ['Det som ligg på eininga',['Kallenamnet, dersom nokon skriv eitt','Trinn, målform og figur','Klossar, svar på oppgåver og kva barnet bør øve meir på','Val av større tekst og rolegare skjerm','For lærarar: lærarkodar, og namna læraren sjølv skriv inn på klassar og elevar'],'Dette blir ikkje sendt til oss. Du slettar det under «For vaksne», eller ved å slette nettstaddata i nettlesaren.'],
   ['Det som blir lagra på nett, dersom ein vaksen vel det',['Trinn, målform og figur','Klossar, vanskegrad og det barnet har bygd','Svar på oppgåver, og siste svar som var feil','Datoen appen sist var i bruk','For klassar: eit nummer for kvar elev'],'Vi lagrar ikkje namn, e-post, fødselsdato eller IP-adresse. I staden for konto får barnet ein tilfeldig kode. Vi lagrar berre eit avtrykk av koden, ikkje koden sjølv. Lenkjer til enkeltoppgåver lagrar ingenting om elevane.','Opplysningane kan likevel vere personopplysningar, fordi den som har koden, veit kven barnet er.'],
   ['Kvifor vi har lov til å lagre det','Heime er grunnlaget samtykket frå den vaksne som slår på lagringa. Samtykket kan trekkjast når som helst ved å velje «Slett frå nettet». På skulen er det skuleeigaren som avgjer kva grunnlag behandlinga har.'],
   ['Kvar det ligg, og kven som får sjå det','Lageret er låst til EU: det både køyrer og lagrar der. Cloudflare driv lageret og nettstaden for oss som databehandlar. Cloudflare er eit amerikansk selskap. Førespurnader går gjennom det næraste datasenteret deira, og Cloudflare ser då tekniske opplysningar som IP-adressa, for å levere og verne nettstaden.','Den som har koden til barnet, kan opne framgangen. Læraren ser framgangen til elevane i klassen sin. Vi sel eller deler ikkje opplysningar.'],
   ['Kor lenge','Det du slettar, er borte frå appen med ein gong. Det som ikkje er brukt på 400 dagar, blir sletta av seg sjølv. Cloudflare kan ha tryggingskopiar i opptil 30 dagar etterpå.'],
   ['Rettane dine','Du kan be om å få sjå, rette, slette eller flytte opplysningane, og du kan protestere på behandlinga. Det meste gjer du sjølv i appen under «Framgang og lagring». Vi kan berre finne att opplysningar når du har koden. Er barnet elev, kan du spørje skulen.','Meiner du at vi gjer noko feil, kan du klage til Datatilsynet på datatilsynet.no.'],
   ['Informasjonskapslar og sporing','Appen brukar ikkje informasjonskapslar, analyseverktøy eller reklame. Han brukar lagringsplass i nettlesaren til det som står over, og til å verke utan nett.']],
  nb:a=>[
   ['Kort sagt','Du kan bruke Klosser uten konto og uten å si hvem du er. Det du gjør, blir værende på enheten din, om ikke en voksen slår på lagring på nett. Vi har ikke reklame, og vi følger ikke med på hva du gjør andre steder.'],
   ['Hvem som er ansvarlig',a.namn?`${a.namn} er ansvarlig for appen. Kontakt: ${a.epost}`:'Dette er ikke avklart ennå, og blir fylt ut før skoler tar appen i bruk.','Når en skole bruker appen i undervisningen, er det kommunen eller skoleeieren som er behandlingsansvarlig. Den som driver appen, er da databehandler, og dere trenger en databehandleravtale.'],
   ['Det som ligger på enheten',['Kallenavnet, dersom noen skriver ett','Trinn, målform og figur','Klosser, svar på oppgaver og hva barnet bør øve mer på','Valg av større tekst og roligere skjerm','For lærere: lærerkoder, og navnene læreren selv skriver inn på klasser og elever'],'Dette blir ikke sendt til oss. Du sletter det under «For voksne», eller ved å slette nettstedsdata i nettleseren.'],
   ['Det som blir lagret på nett, dersom en voksen velger det',['Trinn, målform og figur','Klosser, vanskegrad og det barnet har bygget','Svar på oppgaver, og siste svar som var feil','Datoen appen sist var i bruk','For klasser: et nummer for hver elev'],'Vi lagrer ikke navn, e-post, fødselsdato eller IP-adresse. I stedet for konto får barnet en tilfeldig kode. Vi lagrer bare et avtrykk av koden, ikke koden selv. Lenker til enkeltoppgaver lagrer ingenting om elevene.','Opplysningene kan likevel være personopplysninger, fordi den som har koden, vet hvem barnet er.'],
   ['Hvorfor vi har lov til å lagre det','Hjemme er grunnlaget samtykket fra den voksne som slår på lagringen. Samtykket kan trekkes når som helst ved å velge «Slett fra nettet». På skolen er det skoleeieren som avgjør hvilket grunnlag behandlingen har.'],
   ['Hvor det ligger, og hvem som får se det','Lageret er låst til EU: det både kjører og lagrer der. Cloudflare driver lageret og nettstedet for oss som databehandler. Cloudflare er et amerikansk selskap. Forespørsler går gjennom det nærmeste datasenteret deres, og Cloudflare ser da tekniske opplysninger som IP-adressen, for å levere og verne nettstedet.','Den som har koden til barnet, kan åpne framgangen. Læreren ser framgangen til elevene i klassen sin. Vi selger eller deler ikke opplysninger.'],
   ['Hvor lenge','Det du sletter, er borte fra appen med en gang. Det som ikke er brukt på 400 dager, blir slettet av seg selv. Cloudflare kan ha sikkerhetskopier i opptil 30 dager etterpå.'],
   ['Rettighetene dine','Du kan be om å få se, rette, slette eller flytte opplysningene, og du kan protestere på behandlingen. Det meste gjør du selv i appen under «Framgang og lagring». Vi kan bare finne igjen opplysninger når du har koden. Er barnet elev, kan du spørre skolen.','Mener du at vi gjør noe feil, kan du klage til Datatilsynet på datatilsynet.no.'],
   ['Informasjonskapsler og sporing','Appen bruker ikke informasjonskapsler, analyseverktøy eller reklame. Den bruker lagringsplass i nettleseren til det som står over, og til å virke uten nett.']]},
 tilgjenge:{
  nn:()=>[
   ['Målet','Alle barn skal kunne bruke Klossar. Vi går etter WCAG 2.1 på nivå A og AA, som er kravet til digitale læremiddel i skulen. Vi har testa appen sjølve. Ingen utanfrå har kontrollert han enno.'],
   ['Dette er på plass',['Skrifta er laga for barn som lærer å lese.','Teksten kan gjerast større, og skjermen rolegare, under «Tekst og skjerm».','Appen verkar på smale skjermar og med forstørring, og alle knappar er store.','Alt kan brukast med tastatur, og det synest kvar du er.','Ingen oppgåver har tidsfrist. Nedteljinga i kroppsøving kan hoppast over.','Farge er aldri den einaste måten å sjå på om noko er rett.','Ein skjermlesar får beskjed om rett, feil og hjelp. Bileta har namn, og engelske ord er merkte som engelsk.']],
   ['Dette er ikkje godt nok enno',['Oppgåver der barnet skal kjenne att eit flagg, kan ikkje løysast utan å sjå. Ei skildring ville røpa svaret.','Appen har ikkje innlesen lyd enno.','Vi har ikkje testa med skjermlesar på mobil og nettbrett, eller saman med barn som brukar hjelpemiddel.']],
   ['Korleis vi testa','1. januar 2027 gjekk ein automatisk test gjennom alle skjermane, dialogane og oppgåvene i appen, på alle trinn og begge målformer. Han brukar verktøyet axe-core, og sjekkar i tillegg tastatur, kontrast, 320 punkt breidd, forstørring, stor tekst og større avstand i teksten. Han fann 0 feil etter at vi hadde retta. Automatiske testar finn berre ein del av feila, så ein person bør òg kontrollere appen.']],
  nb:()=>[
   ['Målet','Alle barn skal kunne bruke Klosser. Vi går etter WCAG 2.1 på nivå A og AA, som er kravet til digitale læremidler i skolen. Vi har testet appen selv. Ingen utenfra har kontrollert den ennå.'],
   ['Dette er på plass',['Skriften er laget for barn som lærer å lese.','Teksten kan gjøres større, og skjermen roligere, under «Tekst og skjerm».','Appen virker på smale skjermer og med forstørring, og alle knapper er store.','Alt kan brukes med tastatur, og det synes hvor du er.','Ingen oppgaver har tidsfrist. Nedtellingen i kroppsøving kan hoppes over.','Farge er aldri den eneste måten å se på om noe er riktig.','En skjermleser får beskjed om riktig, feil og hjelp. Bildene har navn, og engelske ord er merket som engelsk.']],
   ['Dette er ikke godt nok ennå',['Oppgaver der barnet skal kjenne igjen et flagg, kan ikke løses uten å se. En beskrivelse ville røpet svaret.','Appen har ikke innlest lyd ennå.','Vi har ikke testet med skjermleser på mobil og nettbrett, eller sammen med barn som bruker hjelpemidler.']],
   ['Hvordan vi testet','1. januar 2027 gikk en automatisk test gjennom alle skjermene, dialogene og oppgavene i appen, på alle trinn og begge målformer. Den bruker verktøyet axe-core, og sjekker i tillegg tastatur, kontrast, 320 punkter bredde, forstørring, stor tekst og større avstand i teksten. Den fant 0 feil etter at vi hadde rettet. Automatiske tester finner bare en del av feilene, så en person bør også kontrollere appen.']]}
};

function skule(c){
 const{app,dlg,esc}=c,T=()=>c.T(),$=q=>app.querySelector(q);

 /* ---------- Større tekst og rolegare skjerm ----------
    Ligg i vis på barnet: {t: 0–2, r: 0/1}. Blir aldri sendt til nettet, for det kan seie noko om helsa til barnet. */
 const mitt=()=>c.ALLE.barn[c.ALLE.cur]||{};
 const vising=()=>{const v=mitt().vis||{},d=document.documentElement.dataset;d.tekst=v.t||0;if(v.r)d.roleg='';else delete d.roleg};
 function visForm(){
  const v={t:0,r:0,...mitt().vis},rad=(id,h,x,i)=>`<h3 id="${id}">${h}</h3><div class="val3" role="group" aria-labelledby="${id}">${x.map((n,j)=>`<button class="btn alt" data-g="${id}" data-j="${j}" aria-pressed="${j==i}">${n}</button>`).join('')}</div>`;
  dlg.innerHTML=`<h2 id="ah">${T().visH}</h2><p>${T().visT}</p>${rad('vt',T().storleik,T().storleikar,v.t)}${rad('vr',T().roleg,[T().av,T().paa],v.r)}<p>${T().rolegT}</p><div class="btns"><button class="btn" id="cl">${T().close}</button></div>`;
  dlg.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{v[b.dataset.g=='vt'?'t':'r']=+b.dataset.j;mitt().vis=v;c.skriv();vising();dlg.querySelectorAll(`[data-g=${b.dataset.g}]`).forEach(y=>y.setAttribute('aria-pressed',y==b))});
  dlg.querySelector('#cl').onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();
 }

 /* ---------- Bruk utan nett ---------- */
 const sw=spm=>new Promise(ok=>{const s=navigator.serviceWorker?.controller;if(!s)return ok(null);const k=new MessageChannel,t=setTimeout(()=>ok(null),6e4);k.port1.onmessage=e=>{clearTimeout(t);ok(e.data)};s.postMessage(spm,[k.port2])});
 /* Hent flagga i ro etter at appen har starta, om ikkje eininga sparer på data */
 if('serviceWorker'in navigator)navigator.serviceWorker.ready.then(()=>setTimeout(()=>{if(navigator.onLine&&!navigator.connection?.saveData)sw('hent')},4e3));
 const nettStatus=el=>sw('klar?').then(r=>{if(!el.isConnected)return;el.textContent=r?.klar?T().utanNett.ja:r?T().utanNett.nei(Math.max(0,r.har),r.av):T().utanNett.ikkje;if(r&&!r.klar&&dlg.open)setTimeout(()=>nettStatus(el),2e3)});

 /* Knappar i «For vaksne» */
 function vaksne(){
  const b=document.createElement('div');b.className='btns';b.innerHTML=`<button class="btn alt" id="vi">${T().visH}</button>${['ark','personvern','tilgjenge'].map(x=>`<button class="btn alt" data-h="${x}">${T()[x]}</button>`).join('')}`;
  const p=document.createElement('p');dlg.querySelector('.btns').after(b,p);b.append(dlg.querySelector('#cl'));nettStatus(p);
  b.querySelector('#vi').onclick=visForm;b.querySelectorAll('[data-h]').forEach(x=>x.onclick=()=>{dlg.close();c.go(x.dataset.h)});
 }

 /* ---------- Personvern og tilgjenge ---------- */
 function side(id){
  const avsnitt=x=>Array.isArray(x)?`<ul class="pkt">${x.map(y=>`<li>${esc(y)}</li>`).join('')}</ul>`:`<p>${esc(x)}</p>`;
  app.innerHTML=c.kort(1,T()[id],SIDER[id][c.S.sp](ANSVARLEG).map(([h,...a])=>`<h2>${esc(h)}</h2>${a.map(avsnitt).join('')}`).join('')+`<p><small>${T().oppdatert}: ${new Date(OPPDATERT+'T12:00').toLocaleDateString(c.S.sp=='nn'?'nn-NO':'nb-NO',{day:'numeric',month:'long',year:'numeric'})}</small></p>`);
  $('#bk').onclick=()=>c.go('');c.spraak(()=>side(id));
 }

 /* ---------- Oppgåveark ---------- */
 const val={id:'',n:12,f:1};let qs=[],forS='';
 /* Oppgåver som passar på papir, éin gong kvar. Spela appen lagar sjølv, blir trekte fleire gonger. */
 const trekk=(id,n)=>{const ut=new Map;for(let i=0;i<8&&ut.size<n;i++)for(const a of c.fresh(id)){const q=c.make(id,a);if(q&&q.k!='ror'&&!ut.has(q.key))ut.set(q.key,q)}return[...ut.values()]};
 const lagArk=()=>{const[t,x]=val.id.split(':');
  if(t=='v'){const[,m,r]=/^(v-\w+)-(\w+)$/.exec(x);return c.mix(c.iReg(r,m)).slice(0,val.n).map(y=>c.make(m,[y[0]])).filter(Boolean)}
  if(t=='a'){const l=trekk(x,val.n),nr=q=>+q.key.split('-').at(-1);return(c.lesSett(x)?l.sort((a,b)=>nr(a)-nr(b)):l).slice(0,val.n)}
  /* Heile faget: éi oppgåve frå kvart sett etter tur. Lesetekstane er ikkje med, for spørsmåla treng teksten sin. */
  const l=c.inFag(x).filter(a=>!c.lesSett(a.id)).map(a=>trekk(a.id,val.n)),ut=[];for(let i=0;ut.length<val.n&&l.some(y=>y[i]);i++)for(const y of l)if(y[i]&&ut.length<val.n)ut.push(y[i]);return ut};
 const BOK='ABCDEFGH',rute='<i class="rute"></i>';
 const papir=q=>{const m=x=>c.mk(x,q.fag);
  const v=q.v,bilete=v.k=='pic'?`<span class="pbil">${c.pic(v.p)}</span>`:v.k=='items'?`<span class="ptel">${c.pic(v.p).repeat(v.n)}</span>`:v.k=='flagg'?`<span class="pflagg">${c.flagg(v.c,T().flaggAlt).replace(' loading="lazy"','')}${v.n?`<b>${esc(v.n)}</b>`:''}</span>`:'';
  const t=`<p class="pt">${m(q.t)}</p>${bilete}`,strek=`<span class="pstrek"></span>${q.e?' '+esc(q.e):''}`;
  if(v.k=='sum')return`<p class="psum">${v.a} ${v.op} ${v.b} = <span class="pstrek"></span></p>`;
  if(q.b)return t+`<p class="pbok">${q.o.map(esc).join(' &nbsp; ')}</p><p>${[...q.a].map(()=>'<i class="rute stor-r"></i>').join('')}</p>`;
  if(q.k=='tal')return t+`<p>${strek}</p>`;
  if(q.k=='rekk')return t+`<p class="ph">${T().arkRekk}</p><ul>${q.o.map(x=>`<li>${rute}<span>${m(x)}</span></li>`).join('')}</ul>`;
  if(q.k=='par')return t+`<p class="ph">${T().arkPar}</p><div class="ppar"><ul>${q.l.map(x=>`<li><span>${m(x)}</span> <b>•</b></li>`).join('')}</ul><ul>${q.o.map(x=>`<li><b>•</b> <span>${m(x)}</span></li>`).join('')}</ul></div>`;
  if(q.img)return t+`<div class="pimg">${q.o.map((x,i)=>`<span>${rute}${BOK[i]}${c.flagg(x,T().flaggN(i+1)).replace(' loading="lazy"','')}</span>`).join('')}</div>`;
  if(q.o)return t+`<ul>${q.o.map(x=>`<li>${rute}<span>${m(x)}</span></li>`).join('')}</ul>`;
  return t+`<p>${strek}</p>`};
 const svaret=q=>q.img?BOK[q.o.indexOf(q.a)]:q.k=='par'?q.a.map(p=>p.join(' – ')).join(', '):Array.isArray(q.a)?q.a.join(' → '):q.a+(q.e?' '+q.e:'');
 const merke=q=>q.v.k=='sum'?`${q.v.a} ${q.v.op} ${q.v.b} = `:'';
 function ark(){
  const FAGA=Object.keys(c.FAG).filter(f=>c.inFag(f).some(a=>trekk(a.id,1).length)),opt=(v,n)=>`<option value="${esc(v)}" ${v==val.id?'selected':''}>${esc(n)}</option>`;
  const gyldig=[...FAGA.flatMap(f=>['f:'+f,...c.inFag(f).map(a=>'a:'+a.id)])];if(!gyldig.includes(val.id)&&!/^v:/.test(val.id))val.id=gyldig[0]||'v:v-flagg-eu';
  const S=c.S,nokkel=[S.tr,S.sp,val.id,val.n].join();if(nokkel!=forS){qs=lagArk();forS=nokkel}
  const[t,x]=val.id.split(':'),namn=t=='f'?T()[x]:t=='v'?c.akt(x).name:c.akt(x)?.name||'',h=`<header class="parkh"><b>${esc(namn)}</b><span>${t=='v'?'':S.tr+'. trinn'}</span>`;
  app.innerHTML=c.kort(1,T().ark,`<div class="noprint"><p>${T().arkT}</p>${c.trs(S.tr)}
  <label class="felt">${T().arkFag}<select id="av">${FAGA.map(f=>`<optgroup label="${T()[f]}">${opt('f:'+f,T().heile(T()[f]))}${c.inFag(f).filter(a=>trekk(a.id,1).length).map(a=>opt('a:'+a.id,a.name)).join('')}</optgroup>`).join('')}${c.SPEL.map(m=>`<optgroup label="${T().verda}: ${T()[m]}">${['alle',...c.REG].map(r=>opt(`v:${m}-${r}`,`${T()[m]}: ${T().reg[r]}`)).join('')}</optgroup>`).join('')}</select></label>
  <label class="felt">${T().arkTal}<select id="an">${[6,12,18,24,30].map(n=>`<option ${n==val.n?'selected':''}>${n}</option>`).join('')}</select></label>
  <label class="kryss"><input type="checkbox" id="af" ${val.f?'checked':''}> ${T().arkFasit}</label>
  <div class="btns v"><button class="btn" id="pr" ${qs.length?'':'disabled'}>${T().skrivUt}</button><button class="btn alt" id="ny">${T().arkNytt}</button></div><p role="status">${qs.length?qs.length<val.n?T().arkFerre(qs.length):'':T().arkTomt}</p></div>
  ${qs.length?`<section class="papir" aria-label="${T().ark}">${h}<span>${T().arkNamn}: <i class="pstrek"></i></span><span>${T().arkDato}: <i class="pstrek kort"></i></span></header>${t=='a'&&c.lesSett(x)?c.lesTekst(c.lesSett(x)):''}<ol class="popp">${qs.map(q=>`<li>${papir(q)}</li>`).join('')}</ol></section>
  ${val.f?`<section class="papir pfasit" aria-label="${T().fasit}">${h}<b>${T().fasit}</b></header><ol>${qs.map(q=>`<li>${esc(merke(q))}<b>${q.fag=='engelsk'?ENGELSK.del(q.a):esc(svaret(q))}</b></li>`).join('')}</ol></section>`:''}`:''}`);
  $('#bk').onclick=()=>c.go('laerar');c.spraak(ark);
  const igjen=q=>{ark();$(q)?.focus()};
  $('#av').onchange=e=>{val.id=e.target.value;igjen('#av')};$('#an').onchange=e=>{val.n=+e.target.value;igjen('#an')};$('#af').onchange=e=>{val.f=e.target.checked;igjen('#af')};
  $('#ny').onclick=()=>{forS='';igjen('#ny')};$('#pr').onclick=()=>print();
  app.querySelectorAll('.trs button').forEach((b,i)=>b.onclick=async()=>{if(await c.bytTrinn(i+1,'#ark')){ark();app.querySelectorAll('.trs button')[i].focus()}});
 }
 return{vising,visForm,vaksne,sider:{ark,personvern:()=>side('personvern'),tilgjenge:()=>side('tilgjenge')}};
}
