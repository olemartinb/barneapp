/* Merkjer engelsk tekst med lang="en" i engelskfaget, så ein skjermlesar uttalar orda på engelsk.
   I oppgåvefilene er engelsk tekst lik på nynorsk og bokmål. NORSK er unntaka: norske ord som òg er like.
   I norske setningar er det engelske anten i «hermeteikn», etter «Fyll inn:» eller i lista LAUS. Testa i test/engelsk.mjs. */
const ENGELSK=(()=>{
 const NORSK=new Set('mamma|bror|pappa|søster|unnskyld|hei|takk|stol|sol|hei og ha det|nei og ja|ja og nei|bad|kjøkken|soverom|synge|sykle|ekorn|slange|skilpadde|irland|nasjonaldagen i canada|brasil|kina|middag|kveldsmat|skottland|midten|venstre|til slutt|eventuelt|aldri|aktivt|aktuelt|faktisk|bokhandel|bibliotek|lese|skrive|onsdag|fredag|søndag|brød|ost|eple|januar|mai|juni|oktober|bestemor|hoppe|skog|elv|fjell|øy|når|lekser|matpause|timeplan|familie og kropp|mat og drikke|ting rundt deg|snakk engelsk|fritid og kropp|mat og butikk|dyr og natur|spør og svar|fortid og spørsmål|storbritannia og irland|les og forstå|verbtider|usa og canada|grammatikk i bruk|t|r'.split('|'));
 /* Norske ord som står i «hermeteikn» i hjelpa */
 const SITAT=new Set('dogg|hallo|kor mange|hvor mange|mor|far|munn|øre|korleis har du det?|hvordan har du det?|likar du|liker du|mei|kvar|hvor|ver så god|vær så god|såg|så|eventuelt|høgare enn|høyere enn|aktuelt|i|tek|tar|fordi|sjølv om|selv om|med'.split('|'));
 const LAUS=['one, two, three, four, five …','How are you?','What is your name?','Do you like pizza?','The teacher says:',"I'm good ___ football.",'good … something.','Half past four','Last night','Yesterday','Eat',"They're",'they are','I have','he has','He does','I …','I, you, we','they','He, she','he, she','it','the …','plays','Hello','girl','dog','fish','Monday','May',"I'm",'First, Then …','… watching','louse – lice',"St Patrick's Day"];
 const re=new RegExp(`(?<![\\p{L}'])(?:${LAUS.map(x=>x.replace(/[.?|…]/g,'\\$&').replace(/\\…/g,'…')).join('|')})(?![\\p{L}'])`,'gu');
 const norsk=/[æøåÆØÅ]|(?<![\p{L}'])(?:er|det|du|og|av|ein|eit|en|et|svaret|ordet|som|har|får|alle|finn|fyll|start i|den|men|jente|hund|fisk|dagen|huset|dyret|du|var|sam|tel|tell|over \d+)(?![\p{L}'])/iu;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),en=s=>`<span lang="en">${esc(s)}</span>`;
 /* Er heile teksten engelsk? */
 const heil=(s,lik)=>lik&&/\p{L}/u.test(s)&&!NORSK.has(s.toLowerCase())&&!/^Fyll inn:/.test(s)&&!(norsk.test(s.replace(/«[^»]*»/g,''))&&!/^Sam woke/.test(s));
 const laus=s=>{let u='',i=0;for(const m of s.matchAll(re)){u+=esc(s.slice(i,m.index))+en(m[0]);i=m.index+m[0].length}return u+esc(s.slice(i))};
 const html=(s,lik)=>{if(heil(s,lik))return en(s);
  const f=/^(Fyll inn: )(.*?)( \(.*\)| Vi b[uo]r der\.)?$/.exec(s);if(f)return esc(f[1])+en(f[2])+esc(f[3]||'');
  return s.split(/(«[^»]*»)/).map(d=>d[0]=='«'&&!SITAT.has(d.slice(1,-1).toLowerCase())?'«'+en(d.slice(1,-1))+'»':laus(d)).join('')};
 /* Tekst → HTML for alt i engelsksetta som har engelsk i seg */
 const kart=new Map;
 const legg=(x,kvar='')=>{if(!x||typeof x=='string')return;for(const l of['nn','nb']){const s=x[l];if(!s||kart.has(s))continue;const h=html(s,x.nn===x.nb);if(h.includes('<span'))kart.set(s,h)}};
 const registrer=sett=>{for(const s of sett)if(s.fag=='engelsk'){legg(s.tittel);s.hjelp?.forEach(x=>legg(x));for(const q of s.oppgaver){[q.sporsmal,q.forklaring,...q.hjelp||[],...q.alternativ||[],...q.element||[],...(q.par||[]).flat()].forEach(x=>legg(x))}}return sett};
 /* mk: teksten som HTML med språkmerke */
 const mk=(s,fag)=>fag=='engelsk'&&kart.get(s)||esc(s).replace('«thank you»','«<span lang="en">thank you</span>»');
 /* Svar som er sett saman av fleire delar, eller korta ned */
 const del=a=>Array.isArray(a)?a.map(p=>Array.isArray(p)?p.map(x=>mk(x,'engelsk')).join(' – '):mk(p,'engelsk')).join(Array.isArray(a[0])?', ':' → '):mk(a,'engelsk');
 return{registrer,mk,del,html}})();
if(typeof module!='undefined')module.exports={ENGELSK};
