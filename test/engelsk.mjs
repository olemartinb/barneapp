// Testar språkmerkinga i public/engelsk.js mot alle engelsksetta. Køyr: node test/engelsk.mjs
import fs from 'node:fs';
const m={exports:{}},pub=new URL('../public/',import.meta.url).pathname;new Function('module',fs.readFileSync(pub+'engelsk.js','utf8'))(m);const{ENGELSK:E}=m.exports;
let feil=0,tal=0;const e=(...a)=>{feil++;console.log('FEIL',...a)};
const rein=h=>h.replace(/<[^>]+>/g,'').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(n)),
 ENG=/(?<![\p{L}'])(the|what|you|she|this|have|does|are|which|where|when|who|is the|my|your|we|they)(?![\p{L}'])/iu,
 NOR=/[æøåÆØÅ]|(?<![\p{L}'])(er|det|ikkje|ikke|ein|eit|som|og|kva|hva|ordet|svaret|gir|seier|sier)(?![\p{L}'])/iu;
const sjekk=(x,w)=>{if(!x||typeof x=='string')return;for(const l of['nn','nb']){const s=x[l];if(!s)continue;tal++;const h=E.html(s,x.nn===x.nb);
 if(rein(h)!=s)e(w,'teksten er endra',s,h);
 const utan=rein(h.replace(/<span lang="en">[\s\S]*?<\/span>/g,' ')),med=[...h.matchAll(/<span lang="en">([\s\S]*?)<\/span>/g)].map(y=>rein(y[1])).join(' ');
 if(ENG.test(utan))e(w,'engelsk utan merke:',s);if(NOR.test(med))e(w,'norsk merkt som engelsk:',s)}};
for(const f of fs.readdirSync(pub+'innhald').filter(f=>/^(trinn|fag)-/.test(f)))for(const s of JSON.parse(fs.readFileSync(pub+'innhald/'+f)).sett)if(s.fag=='engelsk')
 for(const x of[s.tittel,...s.hjelp||[],...s.oppgaver.flatMap(q=>[q.sporsmal,q.forklaring,...q.hjelp||[],...q.alternativ||[],...q.element||[],...(q.par||[]).flat()])])sjekk(x,s.id);
console.log(tal,'tekstar,',feil,'feil');process.exit(feil?1:0);
