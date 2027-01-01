/* Hjelp steg for steg til spela appen lagar sjølv. Stega leier mot svaret utan å seie det.
   Oppgåvene i innhald/ har si eiga hjelp i feltet «hjelp». Test: node test/hjelp.mjs */
const HJELP={
 /* Reknestrategi for a op b. Gir to eller tre steg. */
 rekn(sp,a,op,b){
  const n=sp=='nn',ti=x=>x-x%10,L=(nn,nb)=>n?nn:nb;
  if(op=='+'){
   if(b>a)return[L('Byt om på tala. Det er lettast å starte med det største.','Bytt om på tallene. Det er lettest å starte med det største.'),...HJELP.rekn(sp,b,op,a)];
   if(a+b<=10||b<4)return[L(`Start på ${a}.`,`Start på ${a}.`),L(`Tel ${b} vidare.`,`Tell ${b} videre.`)];
   const opp=(10-a%10)%10;
   if(b<10){if(!opp)return[L(`${a} er berre heile tiarar.`,`${a} er bare hele tiere.`),L(`Då treng du berre setje ${b} på einarplassen.`,`Da trenger du bare å sette ${b} på enerplassen.`)];
    if(opp>=b)return[L(`Sjå berre på einarane: ${a%10} + ${b}.`,`Se bare på enerne: ${a%10} + ${b}.`),L(`Set svaret saman med ${ti(a)}.`,`Sett svaret sammen med ${ti(a)}.`)];
    return[L(`Fyll opp til heil tiar: ${a} + ${opp} = ${a+opp}.`,`Fyll opp til hel tier: ${a} + ${opp} = ${a+opp}.`),L(`Du har brukt ${opp} av ${b}. Legg til dei ${b-opp} som er att.`,`Du har brukt ${opp} av ${b}. Legg til de ${b-opp} som er igjen.`)]}
   const h=b-b%100,t=b%100-b%10,e=b%10,d=[h,t,e].filter(x=>x);
   if(d.length<2)return[L(`Legg til ${b} i eitt hopp. Sjå kva siffer som endrar seg.`,`Legg til ${b} i ett hopp. Se hvilke siffer som endrer seg.`),L(`Rekn ${b>99?'hundrarane':'tiarane'} for seg.`,`Regn ${b>99?'hundrerne':'tierne'} for seg.`)];
   let x=a;return[L(`Del opp ${b}: ${d.join(' + ')}.`,`Del opp ${b}: ${d.join(' + ')}.`),...d.slice(0,-1).map(y=>`${x} + ${y} = ${x+=y}`),L(`No står det berre att å leggje til ${d.at(-1)}.`,`Nå gjenstår det bare å legge til ${d.at(-1)}.`)]}
  if(op=='−'){
   if(b<4)return[L(`Start på ${a}.`,`Start på ${a}.`),L(`Tel ${b} bakover.`,`Tell ${b} bakover.`)];
   if(a-b<4)return[L(`Tala ligg nær kvarandre. Start på ${b}.`,`Tallene ligger nær hverandre. Start på ${b}.`),L(`Kor mange steg er det opp til ${a}?`,`Hvor mange steg er det opp til ${a}?`)];
   if(b<10){const e=a%10;if(a<=10||e>=b)return a<=10?[L(`Hald opp ${a} fingrar.`,`Hold opp ${a} fingre.`),L(`Ta ned ${b} av dei. Kor mange er oppe?`,`Ta ned ${b} av dem. Hvor mange er oppe?`)]
     :[L(`Sjå berre på einarane: ${e} − ${b}.`,`Se bare på enerne: ${e} − ${b}.`),L(`Set svaret saman med ${ti(a)}.`,`Sett svaret sammen med ${ti(a)}.`)];
    if(!e)return[L(`Ta ${b} bort frå den siste tiaren: 10 − ${b} = ${10-b}.`,`Ta ${b} bort fra den siste tieren: 10 − ${b} = ${10-b}.`),L(`Set det saman med ${a-10}.`,`Sett det sammen med ${a-10}.`)];
    return[L(`Gå ned til heil tiar: ${a} − ${e} = ${a-e}.`,`Gå ned til hel tier: ${a} − ${e} = ${a-e}.`),L(`Du har teke bort ${e} av ${b}. Ta bort dei ${b-e} som er att.`,`Du har tatt bort ${e} av ${b}. Ta bort de ${b-e} som er igjen.`)]}
   const d=[b-b%100,b%100-b%10,b%10].filter(x=>x);
   if(d.length<2)return[L(`Ta bort ${b} i eitt hopp. Sjå kva siffer som endrar seg.`,`Ta bort ${b} i ett hopp. Se hvilke siffer som endrer seg.`),L(`Sjekk svaret: svaret + ${b} skal bli ${a}.`,`Sjekk svaret: svaret + ${b} skal bli ${a}.`)];
   let x=a;return[L(`Del opp ${b}: ${d.join(' + ')}. Ta bort éin del om gongen.`,`Del opp ${b}: ${d.join(' + ')}. Ta bort én del om gangen.`),...d.slice(0,-1).map(y=>`${x} − ${y} = ${x-=y}`),L(`No står det berre att å ta bort ${d.at(-1)}.`,`Nå gjenstår det bare å ta bort ${d.at(-1)}.`)]}
  if(op==':'){const q=a/b;if(b==2)return[L('Å dele på 2 er å finne halvparten.','Å dele på 2 er å finne halvparten.'),L(`Kva tal må du leggje saman med seg sjølv for å få ${a}?`,`Hvilket tall må du legge sammen med seg selv for å få ${a}?`)];return[L(`Tenk gonge: kva gonger ${b} blir ${a}?`,`Tenk gange: hva ganger ${b} blir ${a}?`),
   q>5?L(`5 · ${b} = ${5*b}. Kor mange ${b}-arar treng du til for å nå ${a}?`,`5 · ${b} = ${5*b}. Hvor mange ${b}-ere trenger du til for å nå ${a}?`):L(`Tel med ${b} om gongen til du når ${a}. Kor mange hopp blei det?`,`Tell med ${b} om gangen til du når ${a}. Hvor mange hopp ble det?`)]}
  /* Gonge: bruk eit stykke barnet kan frå før */
  if(a!=10&&(b==10||a==5&&b==2||[2,5].includes(b)&&![2,5].includes(a)))return HJELP.rekn(sp,b,op,a).map((x,i)=>i?x:L(`${a} · ${b} er det same som ${b} · ${a}. `,`${a} · ${b} er det samme som ${b} · ${a}. `)+x);
  const g=k=>`${k} · ${b} = ${k*b}`;
  return{2:[L('Å gonge med 2 er å doble.','Å gange med 2 er å doble.'),L(`Legg saman ${b} + ${b}.`,`Legg sammen ${b} + ${b}.`)],
   3:[L('Ta det dobbelte først.','Ta det dobbelte først.')+` ${g(2)}.`,L(`Legg til éin ${b}-ar til.`,`Legg til én ${b}-er til.`)],
   4:[L('Å gonge med 4 er å doble to gonger.','Å gange med 4 er å doble to ganger.')+` ${g(2)}.`,L(`Doble ${2*b}.`,`Doble ${2*b}.`)],
   5:[L('5 er halvparten av 10.','5 er halvparten av 10.')+` ${g(10)}.`,L(`Kva er halvparten av ${10*b}?`,`Hva er halvparten av ${10*b}?`)],
   6:[L('Start med femgongen.','Start med femgangen.')+` ${g(5)}.`,L(`Legg til éin ${b}-ar til.`,`Legg til én ${b}-er til.`)],
   7:[L('Del opp 7 i 5 og 2.','Del opp 7 i 5 og 2.')+` ${g(5)}. ${g(2)}.`,L('Legg saman dei to svara.','Legg sammen de to svarene.')],
   8:[L('Å gonge med 8 er å doble svaret i firegongen.','Å gange med 8 er å doble svaret i firegangen.')+` ${g(4)}.`,L(`Doble ${4*b}.`,`Doble ${4*b}.`)],
   9:[L('9 er éin mindre enn 10.','9 er én mindre enn 10.')+` ${g(10)}.`,L(`Ta bort éin ${b}-ar.`,`Ta bort én ${b}-er.`)],
   10:[L('Når du gongar med 10, flyttar sifra seg éin plass mot venstre.','Når du ganger med 10, flytter sifrene seg én plass mot venstre.'),L(`${b} einarar blir til ${b} tiarar.`,`${b} enere blir til ${b} tiere.`)]}[a]||[]},
 /* id er spelet, args er verdiane til oppgåva, og ord er ordet på vald målform */
 spel(sp,id,args,ord){
  const L=(nn,nb)=>sp=='nn'?nn:nb;
  if(id=='sum'||id=='gonge')return HJELP.rekn(sp,+args[0],args[1],+args[2]);
  if(id=='tel')return[L('Trykk på éin om gongen medan du tel høgt.','Trykk på én om gangen mens du teller høyt.'),...(args[0]>5?[L('Det er 5 i kvar full rekkje. Start på 5 og tel vidare.','Det er 5 i hver full rekke. Start på 5 og tell videre.')]:[])];
  if(id=='max'){const min=args[0]=='min';return Math.max(...args.slice(1))>20?[L('Sjå på tiarane først. Det er det første sifferet.','Se på tierne først. Det er det første sifferet.'),min?L('Finn talet med færrast tiarar.','Finn tallet med færrest tiere.'):L('Finn talet med flest tiarar.','Finn tallet med flest tiere.'),L('Er tiarane like? Då ser du på einarane.','Er tierne like? Da ser du på enerne.')]
   :[L('Tel høgt frå 1.','Tell høyt fra 1.'),min?L('Det minste talet er det du seier først.','Det minste tallet er det du sier først.'):L('Det største talet er det du seier sist.','Det største tallet er det du sier sist.')]}
  if(id=='first')return[L('Sei ordet høgt og sakte.','Si ordet høyt og sakte.'),L('Kva gjer munnen din heilt i starten?','Hva gjør munnen din helt i starten?')];
  if(id=='build')return[L('Sei ordet sakte, lyd for lyd.','Si ordet sakte, lyd for lyd.')];
  if(id=='read')return[L('Sei kva du ser på biletet.','Si hva du ser på bildet.'),L(`Ordet har ${ord.length} bokstavar. Sjå på den første og den siste.`,`Ordet har ${ord.length} bokstaver. Se på den første og den siste.`)];
  return[]}
};
if(typeof module!='undefined')module.exports=HJELP;
