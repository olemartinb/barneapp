// Testar hjelpa til reknespela: kvart reknestykke i teksten må stemme, og ingen steg skal gi bort heile svaret. Køyr: node test/hjelp.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const m={exports:{}};vm.runInNewContext(fs.readFileSync(new URL('../public/hjelp.js',import.meta.url),'utf8'),{module:m});const H=m.exports;
let tal=0,feil=0;const e=(...a)=>{if(feil++<20)console.log('FEIL',...a)};
const svar=(a,op,b)=>op=='+'?a+b:op=='−'?a-b:op==':'?a/b:a*b;
const prov=(a,op,b)=>{for(const sp of['nn','nb']){const s=H.rekn(sp,a,op,b),t=s.join(' ');tal++;
 if(s.length<2||s.some(x=>!x||/undefined|NaN/.test(x)))e(a,op,b,s);
 for(const[,v,h]of t.matchAll(/(\d+(?: [+−·] \d+)+) = (\d+)/g)){const d=v.split(' ');let r=+d[0];for(let i=1;i<d.length;i+=2)r=svar(r,d[i],+d[i+1]);if(r!=+h)e('rekning',v,h)}
 for(const[,n,v]of t.matchAll(/Del opp (\d+): (\d+(?: \+ \d+)*)/g))if(v.split(' + ').reduce((x,y)=>x+ +y,0)!=+n)e('oppdeling',n,v);
 const r=svar(a,op,b);if(![a,b].includes(r)&&new RegExp(`= ${r}(?!\\d)`).test(t)&&!(op=='·'))e('gir bort svaret',a,op,b,t)}};
for(let a=1;a<=20;a++)for(let b=1;b<=20;b++){prov(a,'+',b);if(a>b)prov(a,'−',b)}
for(let i=0;i<4000;i++){const x=21+Math.floor(Math.random()*979),y=5+Math.floor(Math.random()*(x-10));prov(x,'−',y);prov(x-y,'+',y)}
for(let a=2;a<=10;a++)for(let b=2;b<=10;b++){prov(a,'·',b);prov(a*b,':',a);if(new RegExp(`(^|\\D)${a*b}(\\D|$)`).test(H.rekn('nn',a,'·',b).join(' ')))e('gir bort svaret',a,b)}
for(const[id,a,o]of[['tel',[7]],['max',['max',3,18,9]],['max',['min',34,43,77,12]],['first',['sol'],'sol'],['build',['sol'],'sol'],['read',['sol'],'sol']])for(const sp of['nn','nb'])if(!H.spel(sp,id,a,o).length)e(id);
console.log(tal,'reknestykke,',feil,'feil');process.exit(feil?1:0);
