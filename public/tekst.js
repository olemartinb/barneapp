/* All tekst i appen. Same nøklar på nynorsk (nn) og bokmål (nb). */
const TEXT={
nn:{title:'Klossar',lang:'Målform',
 matematikk:'Matte',norsk:'Norsk',engelsk:'Engelsk',samfunnsfag:'Samfunnsfag',naturfag:'Naturfag',kroppsoving:'Kroppsøving',
 tel:'Tel',sum:'Pluss og minus',max:'Størst og minst',gonge:'Gonge og dele',first:'Første bokstav',build:'Bygg ordet',read:'Les ordet',
 qTel:'Kor mange er det?',qSum:'Kor mykje blir det?',qMax:'Kva tal er størst?',qMin:'Kva tal er minst?',
 qFirst:'Kva er den første bokstaven?',qBuild:'Bygg ordet!',qRead:'Kva ord passar til biletet?',
 hRor:'Finn god plass, og gjer det på din måte.',start:'Start',rorOk:'Eg er ferdig',okRor:['Bra jobba!','Supert!','Sterkt!','Så fint!'],
 hRekk:'Trykk i rett rekkjefølgje.',hPar:'Trykk på to som høyrer saman.',
 
 ok:['Heilt rett!','Bra jobba!','Supert!','Det klarte du!','Så fint!'],
 no:['Prøv ein gong til!','Ikkje heilt. Sjå ein gong til!','Nesten! Prøv igjen!'],next:'Neste',del:'Visk ut',
 endH:'Du bygde vidare!',again:'Spel igjen',home:'Tilbake',
 back:'Tilbake',soundOn:'Lyd er på',soundOff:'Lyd er av',stars:n=>n+' av 3 klossar',blocks:(n,m)=>n+' av '+m+' klossar',step:(n,m)=>'Oppgåve '+n+' av '+m,castle:(n,m)=>'Slott, '+n+' av '+m+' delar er bygde',
 round:n=>'Runden gav '+n+' av 3 klossar.',endAll:'Slottet er ferdig!',yours:'Slottet du byggjer',what:'Kva vil du byggje vidare på?',pickTr:'Kva trinn går du på?',samfunn:'Samfunn',
 who:'Kven spelar?',kid:n=>'Barn '+n,addKid:'Legg til barn',edit:'Endre figur og namn',kidName:'Namn eller kallenamn (kan stå tomt)',kidFig:'Vel ein figur',fig:n=>'Figur '+n,saveKid:'Lagre',cancel:'Avbryt',rmKid:'Fjern barnet',rmSure:'Trykk igjen for å fjerne',
 dag:'Dagens tre',dagSub:'Tre korte rundar',dagN:n=>n+' av 3 rundar er ferdige',dagNext:'Neste runde',dagDone:'Ferdig for i dag!',dagBye:'Kom gjerne tilbake i morgon.',rep:'Hugsar du denne?',
 teach:'Lenkjer for lærarar',teachT:'Vel eit oppgåvesett og del lenkja eller QR-koden. Elevane kjem rett til oppgåvene, utan konto, og ingenting blir lagra om dei.',link:'Lenkje',qr:'QR-kode til oppgåvesettet',copy:'Kopier lenkja',copied:'Lenkja er kopiert',copyNo:'Marker og kopier lenkja sjølv',endG:'Ferdig!',toApp:'Til Klossar',
 adult:'For vaksne',adultT:['Dette er ein tidleg prototype for barn på 1. til 7. trinn. Ein runde har opptil seks oppgåver. Det er inga tid og ingen måte å tape på.',
 'Oppgåver barnet bommar på, kjem att neste dag og igjen etter to veker.',
 'Appen har ikkje reklame eller konto. Figur, kallenamn og klossar blir berre lagra på denne eininga.'],
 reset:'Slett klossane',resetDone:'Klossane er sletta',close:'Lukk'},
nb:{title:'Klosser',lang:'Målform',
 matematikk:'Matte',norsk:'Norsk',engelsk:'Engelsk',samfunnsfag:'Samfunnsfag',naturfag:'Naturfag',kroppsoving:'Kroppsøving',
 tel:'Tell',sum:'Pluss og minus',max:'Størst og minst',gonge:'Gange og dele',first:'Første bokstav',build:'Bygg ordet',read:'Les ordet',
 qTel:'Hvor mange er det?',qSum:'Hvor mye blir det?',qMax:'Hvilket tall er størst?',qMin:'Hvilket tall er minst?',
 qFirst:'Hva er den første bokstaven?',qBuild:'Bygg ordet!',qRead:'Hvilket ord passer til bildet?',
 hRor:'Finn god plass, og gjør det på din måte.',start:'Start',rorOk:'Jeg er ferdig',okRor:['Bra jobbet!','Supert!','Sterkt!','Så fint!'],
 hRekk:'Trykk i riktig rekkefølge.',hPar:'Trykk på to som hører sammen.',
 
 ok:['Helt riktig!','Bra jobbet!','Supert!','Det klarte du!','Så fint!'],
 no:['Prøv en gang til!','Ikke helt. Se en gang til!','Nesten! Prøv igjen!'],next:'Neste',del:'Visk ut',
 endH:'Du bygde videre!',again:'Spill igjen',home:'Tilbake',
 back:'Tilbake',soundOn:'Lyd er på',soundOff:'Lyd er av',stars:n=>n+' av 3 klosser',blocks:(n,m)=>n+' av '+m+' klosser',step:(n,m)=>'Oppgave '+n+' av '+m,castle:(n,m)=>'Slott, '+n+' av '+m+' deler er bygget',
 round:n=>'Runden ga '+n+' av 3 klosser.',endAll:'Slottet er ferdig!',yours:'Slottet du bygger',what:'Hva vil du bygge videre på?',pickTr:'Hvilket trinn går du på?',samfunn:'Samfunn',
 who:'Hvem spiller?',kid:n=>'Barn '+n,addKid:'Legg til barn',edit:'Endre figur og navn',kidName:'Navn eller kallenavn (kan stå tomt)',kidFig:'Velg en figur',fig:n=>'Figur '+n,saveKid:'Lagre',cancel:'Avbryt',rmKid:'Fjern barnet',rmSure:'Trykk igjen for å fjerne',
 dag:'Dagens tre',dagSub:'Tre korte runder',dagN:n=>n+' av 3 runder er ferdige',dagNext:'Neste runde',dagDone:'Ferdig for i dag!',dagBye:'Kom gjerne tilbake i morgen.',rep:'Husker du denne?',
 teach:'Lenker for lærere',teachT:'Velg et oppgavesett og del lenken eller QR-koden. Elevene kommer rett til oppgavene, uten konto, og ingenting blir lagret om dem.',link:'Lenke',qr:'QR-kode til oppgavesettet',copy:'Kopier lenken',copied:'Lenken er kopiert',copyNo:'Marker og kopier lenken selv',endG:'Ferdig!',toApp:'Til Klosser',
 adult:'For voksne',adultT:['Dette er en tidlig prototype for barn på 1. til 7. trinn. En runde har opptil seks oppgaver. Det er ingen tid og ingen måte å tape på.',
 'Oppgaver barnet bommer på, kommer tilbake neste dag og igjen etter to uker.',
 'Appen har ikke reklame eller konto. Figur, kallenavn og klosser blir bare lagret på denne enheten.'],
 reset:'Slett klossene',resetDone:'Klossene er slettet',close:'Lukk'}};
/* Orda i ordspela. Nøkkelen er namnet på teikninga i app.js. */
const WORDS={
 sol:{nn:'sol',nb:'sol'},hus:{nn:'hus',nb:'hus'},fisk:{nn:'fisk',nb:'fisk'},baat:{nn:'båt',nb:'båt'},eple:{nn:'eple',nb:'eple'},ost:{nn:'ost',nb:'ost'},is:{nn:'is',nb:'is'},
 bil:{nn:'bil',nb:'bil'},ball:{nn:'ball',nb:'ball'},tre:{nn:'tre',nb:'tre'},maane:{nn:'måne',nb:'måne'},fjell:{nn:'fjell',nb:'fjell'},hjarte:{nn:'hjarte',nb:'hjerte'},
 mjolk:{nn:'mjølk',nb:'melk'},auge:{nn:'auge',nb:'øye'},egg:{nn:'egg',nb:'egg'},bok:{nn:'bok',nb:'bok'},nokkel:{nn:'nøkkel',nb:'nøkkel'},sau:{nn:'sau',nb:'sau'},sopp:{nn:'sopp',nb:'sopp'}};
/* Ord der første bokstav ikkje blir uttalt, og som derfor ikkje er med i «Første bokstav» */
const SILENT={nn:['hjarte'],nb:['hjarte']};
