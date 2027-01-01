// Sjekkar oppgåvefilene i public/innhald. Køyr: node test/valider.mjs [mappe]
import fs from 'node:fs';
const dir=process.argv[2]||new URL('../public/innhald/',import.meta.url).pathname;
const FAG=['matematikk','norsk','engelsk','samfunnsfag','naturfag','kroppsoving','krle','musikk','mathelse','kunst'];let feil=0,tal=0,ids=new Set;
const e=(...a)=>{feil++;console.log('FEIL',...a)};
const tekst=(x,m,w)=>{for(const l of m?[m]:['nn','nb'])if(typeof x!='string'&&!x?.[l]?.trim?.())e(w,'manglar',l)};
const ulike=(a,w)=>{for(const l of['nn','nb']){const v=a.map(x=>typeof x=='string'?x:x?.[l]).filter(x=>x!=null);if(new Set(v).size<v.length)e(w,'like svar på',l,v.join(' | '))}};
for(let n=1;n<8;n++)for(const fil of['trinn','fag']){const f=`${dir}/${fil}-${n}.json`;if(!fs.existsSync(f)){console.log('manglar',f);continue}
 const d=JSON.parse(fs.readFileSync(f));if(d.trinn!==n)e(f,'feil trinn');
 for(const s of d.sett){if(!FAG.includes(s.fag))e(s.id,'ukjent fag',s.fag);if(!/^[a-z0-9-]+$/.test(s.id)||ids.has(s.id))e('ugyldig eller dobbel id',s.id);ids.add(s.id);tekst(s.tittel,0,s.id);s.hjelp?.forEach(x=>tekst(x,0,s.id));if(s.tekst){if(!Array.isArray(s.tekst)||!s.tekst.length)e(s.id,'tekst');else s.tekst.forEach(x=>tekst(x,0,s.id))}
  if(s.oppgaver.length<(s.tekst?5:6))console.log('merk',s.id,'har berre',s.oppgaver.length);
  for(const q of s.oppgaver){tal++;const w=s.id+'/'+q.id,m=q.maal;tekst(q.sporsmal,m,w);if(q.forklaring)tekst(q.forklaring,m,w);if(q.niva&&![1,2,3].includes(q.niva))e(w,'niva skal vere 1, 2 eller 3');q.hjelp?.forEach(x=>tekst(x,m,w));if(q.les&&(!q.les.tekst||!['nn','nb','en'].includes(q.les.sprak)))e(w,'les');
   if(q.type=='val'){q.alternativ.forEach(x=>tekst(x,m,w));ulike(q.alternativ,w);if(!q.alternativ[q.fasit])e(w,'fasit')}
   else if(q.type=='tal'){if(typeof q.fasit!='number'||String(q.fasit).length>9)e(w,'fasit må vere eit tal')}
   else if(q.type=='rekkjefolgje'){q.element.forEach(x=>tekst(x,m,w));ulike(q.element,w)}
   else if(q.type=='par'){q.par.flat().forEach(x=>tekst(x,m,w));ulike(q.par.map(p=>p[0]),w);ulike(q.par.map(p=>p[1]),w)}
   else if(q.type=='rorsle'){if(!q.ikon||q.sekund&&!(q.sekund>=5&&q.sekund<=60))e(w,'rorsle')}
   else e(w,'ukjent type',q.type)}}}
/* Minst 30 oppgåver per fag i trinn-N.json, trinn og målform, hjelp på alt som ikkje er rørsle, og gyldige kompetansemål */
const maal={sett:['maal','maal-fag'].flatMap(f=>JSON.parse(fs.readFileSync(`${dir}/${f}.json`)).sett)},steg=new Map(maal.sett.map(x=>[x.plan+x.etter,new Set(x.maal.map(m=>m.km))]));
maal.sett.forEach(x=>x.maal.forEach(m=>tekst(m,0,m.km)));
for(let n=1;n<8;n++)for(const fil of['trinn','fag']){const d=JSON.parse(fs.readFileSync(`${dir}/${fil}-${n}.json`));
 if(fil=='trinn')for(const f of FAG.slice(0,6))for(const l of['nn','nb']){const c=d.sett.filter(s=>s.fag==f).flatMap(s=>s.oppgaver).filter(q=>!q.maal||q.maal==l).length;if(c<30)e(f,n,l,'har berre',c)}
 for(const s of d.sett){const k=s.kompetansemaal,g=steg.get(k.kode+k.etterTrinn);if(!k.km?.length||k.km.some(x=>!g?.has(x)))e(s.id,'kompetansemål');for(const q of s.oppgaver)if(q.type!='rorsle'&&!q.hjelp&&!s.hjelp)e(q.id,'manglar hjelp')}}
const land=JSON.parse(fs.readFileSync(`${dir}/land.json`));if(land.length!=196||new Set(land.map(x=>x[0])).size!=196)e('land.json skal ha 196 ulike land');
for(const x of land)if(x.length!=6||!['eu','as','af','na','sa','oc'].includes(x[1])||!x[2]||!x[3]||x[5]&&!x[4]||!fs.existsSync(`${dir}/../flagg/${x[0]}.svg`))e('land',x);
/* Alt i public/ må vere med i sw.js, elles verkar det ikkje utan nett */
const pub=new URL('../public/',import.meta.url).pathname,sw=fs.readFileSync(pub+'sw.js','utf8'),filer=new Function('return '+/const FILER=(\[[\s\S]*?\]);/.exec(sw)[1])();
for(const f of fs.readdirSync(pub,{recursive:true}))if(fs.statSync(pub+f).isFile()&&!/^(flagg|_headers|index\.html|sw\.js|skrift\/LISENS)/.test(f)&&!filer.includes(f))e(f,'manglar i FILER i public/sw.js, og verkar ikkje utan nett');
console.log(tal,'oppgåver,',land.length,'land,',feil,'feil');process.exit(feil?1:0);
