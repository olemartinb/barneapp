/* All tekst i appen. Same nøklar på nynorsk (nn) og bokmål (nb). */
const TEXT={
nn:{title:'Lundeleik',tag:'Hjelp lunden å fange fisk!',level:'Trinn',lang:'Målform',soon:'Fleire oppgåver for dette trinnet kjem snart.',
 matematikk:'Matte',norsk:'Norsk',engelsk:'Engelsk',samfunnsfag:'Samfunnsfag',naturfag:'Naturfag',
 tel:'Tel',sum:'Pluss og minus',max:'Størst og minst',gonge:'Gonge og dele',first:'Første bokstav',build:'Bygg ordet',read:'Les ordet',
 qTel:'Kor mange er det?',qSum:'Kor mykje blir det?',qMax:'Kva tal er størst?',qMin:'Kva tal er minst?',
 qFirst:'Kva er den første bokstaven?',qBuild:'Bygg ordet!',qRead:'Kva ord passar til biletet?',
 hRekk:'Trykk i rett rekkjefølgje.',hPar:'Trykk på to som høyrer saman.',
 plus:'pluss',minus:'minus',gong:'gonger',delt:'delt på',
 ok:['Heilt rett!','Bra jobba!','Supert!','Det klarte du!','Så fint!'],
 no:['Prøv ein gong til!','Ikkje heilt. Sjå ein gong til!','Nesten! Prøv igjen!'],next:'Neste',del:'Visk ut',
 endH:'Nebbet er fullt!',endP:'No får pysja mat. Takk for hjelpa!',again:'Spel igjen',home:'Til fuglefjellet',
 back:'Tilbake',listen:'Høyr oppgåva',soundOn:'Lyd er på',soundOff:'Lyd er av',stars:n=>n+' av 3 stjerner',
 adult:'For vaksne',adultT:['Dette er ein tidleg prototype for barn på 1. til 7. trinn. Ein runde har opptil seks oppgåver. Det er inga tid og ingen måte å tape på.',
 'Appen har ikkje reklame og ber ikkje om opplysningar om barnet. Stjernene blir berre lagra på denne eininga.',
 'Opplesinga brukar stemma som ligg på eininga. Ho er som regel laga for bokmål, så uttalen av nynorsk kan bli litt rar.'],
 noVoice:'Fann inga norsk stemme på denne eininga, så oppgåvene blir ikkje lesne opp.',reset:'Slett stjernene',resetDone:'Stjernene er sletta',close:'Lukk'},
nb:{title:'Lundeleik',tag:'Hjelp lunden å fange fisk!',level:'Trinn',lang:'Målform',soon:'Flere oppgaver for dette trinnet kommer snart.',
 matematikk:'Matte',norsk:'Norsk',engelsk:'Engelsk',samfunnsfag:'Samfunnsfag',naturfag:'Naturfag',
 tel:'Tell',sum:'Pluss og minus',max:'Størst og minst',gonge:'Gange og dele',first:'Første bokstav',build:'Bygg ordet',read:'Les ordet',
 qTel:'Hvor mange er det?',qSum:'Hvor mye blir det?',qMax:'Hvilket tall er størst?',qMin:'Hvilket tall er minst?',
 qFirst:'Hva er den første bokstaven?',qBuild:'Bygg ordet!',qRead:'Hvilket ord passer til bildet?',
 hRekk:'Trykk i riktig rekkefølge.',hPar:'Trykk på to som hører sammen.',
 plus:'pluss',minus:'minus',gong:'ganger',delt:'delt på',
 ok:['Helt riktig!','Bra jobbet!','Supert!','Det klarte du!','Så fint!'],
 no:['Prøv en gang til!','Ikke helt. Se en gang til!','Nesten! Prøv igjen!'],next:'Neste',del:'Visk ut',
 endH:'Nebbet er fullt!',endP:'Nå får lundeungen mat. Takk for hjelpen!',again:'Spill igjen',home:'Til fuglefjellet',
 back:'Tilbake',listen:'Hør oppgaven',soundOn:'Lyd er på',soundOff:'Lyd er av',stars:n=>n+' av 3 stjerner',
 adult:'For voksne',adultT:['Dette er en tidlig prototype for barn på 1. til 7. trinn. En runde har opptil seks oppgaver. Det er ingen tid og ingen måte å tape på.',
 'Appen har ikke reklame og ber ikke om opplysninger om barnet. Stjernene blir bare lagret på denne enheten.',
 'Opplesingen bruker stemmen som ligger på enheten, så uttalen kan variere.'],
 noVoice:'Fant ingen norsk stemme på denne enheten, så oppgavene blir ikke lest opp.',reset:'Slett stjernene',resetDone:'Stjernene er slettet',close:'Lukk'}};
/* Orda i ordspela. Nøkkelen er namnet på teikninga i app.js. */
const WORDS={
 sol:{nn:'sol',nb:'sol'},hus:{nn:'hus',nb:'hus'},fisk:{nn:'fisk',nb:'fisk'},baat:{nn:'båt',nb:'båt'},eple:{nn:'eple',nb:'eple'},ost:{nn:'ost',nb:'ost'},is:{nn:'is',nb:'is'},
 bil:{nn:'bil',nb:'bil'},ball:{nn:'ball',nb:'ball'},tre:{nn:'tre',nb:'tre'},maane:{nn:'måne',nb:'måne'},fjell:{nn:'fjell',nb:'fjell'},hjarte:{nn:'hjarte',nb:'hjerte'},
 mjolk:{nn:'mjølk',nb:'melk'},auge:{nn:'auge',nb:'øye'},egg:{nn:'egg',nb:'egg'},bok:{nn:'bok',nb:'bok'},nokkel:{nn:'nøkkel',nb:'nøkkel'},sau:{nn:'sau',nb:'sau'},sopp:{nn:'sopp',nb:'sopp'}};
/* Ord der første bokstav ikkje blir uttalt, og som derfor ikkje er med i «Første bokstav» */
const SILENT={nn:['hjarte'],nb:['hjarte']};
