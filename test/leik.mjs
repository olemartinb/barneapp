// Testar vanskegrad, gongetabell, hovudrekning, byggjeverda og innhaldet til «Spel saman». Køyr: node test/leik.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const les=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),m={exports:{}},c=vm.createContext({module:m});
vm.runInContext(les('public/tekst.js')+';globalThis.TEXT=TEXT',c);const TEXT=c.TEXT;vm.runInContext(les('public/leik.js'),c);const{NIV,GT,HR,BV,SAMTAL,BKLOSS}=m.exports;
let feil=0;const ok=(x,t)=>{if(!x)feil++;console.log(x?'ok  ':'FEIL',t)};
ok(Object.keys(TEXT.nn).join()==Object.keys(TEXT.nb).join(),'same tekstar på nynorsk og bokmål');
/* Vanskegrad: simuler barn som klarer kvart nivå med ulikt hell */
const snitt=lett=>{let x,s=0;for(let i=0;i<4000;i++){x=NIV.steg(x,Math.random()<lett-NIV.av(x)*.15);if(i>500)s+=NIV.av(x)}return s/3500};
const sv=snitt(.75),mid=snitt(1.05),st=snitt(1.6);ok(sv<1&&mid>1.2&&mid<3&&st>3.7,`nivået følgjer barnet (${[sv,mid,st].map(x=>x.toFixed(1))})`);
ok(NIV.av(undefined)==2,'nye barn byrjar på middels');ok(NIV.av(NIV.steg(NIV.steg(10,true),true))==3&&NIV.av(NIV.steg(10,false))==1,'to rette opp, éin feil ned');
const a=[1,1,2,2,3,3].map((niva,i)=>({niva,i})),gj=l=>{let s=0;for(let i=0;i<300;i++)s+=NIV.sorter(a,l)[0].niva;return s/300};ok(gj(0)<1.2&&gj(4)>2.8,'lette oppgåver først på lågt nivå, vanskelege på høgt');
/* Gongetabell */
let bra=true;for(let i=0;i<500;i++)for(const t of['bl',1,7,10])for(const tr of[3,6]){const gt={'7x8':3,'2x7':2},r=GT.runde(gt,t,tr),n=r.map(x=>GT.av(...x));
 if(r.length!=10||new Set(n).size!=10||r.some(([x,op,y])=>!Number.isInteger(HR.svar([x,op,y]))||op==':'&&(tr<4||!gt[GT.av(x,op,y)]))||t!='bl'&&n.some(k=>!k.split('x').includes(String(t))))bra=false}ok(bra,'ti ulike gongestykke i kvar runde, og deling berre når barnet kan gongestykket');
const gt={};GT.svar(gt,'7x8',1);GT.svar(gt,'7x8',1);ok(gt['7x8']==2&&GT.kan(gt)==2,'7 · 8 og 8 · 7 tel som same stykke');GT.svar(gt,'7x8',0);GT.svar(gt,'7x8',0);ok(!('7x8'in gt),'gløymt stykke blir teke bort');
/* Hovudrekning */
const daarleg=[];for(const t of HR.typar)for(let tr=1;tr<8;tr++)for(let l=0;l<5;l++){const s=new Set;for(let i=0;i<400;i++){const x=HR.lag(t,tr,l),r=HR.svar(x);s.add(x.join());if(!Number.isInteger(r)||r<1||x.some(y=>typeof y=='number'&&(y<1||!Number.isInteger(y))))daarleg.push([t,tr,l,...x])}if(s.size<4)daarleg.push([t,tr,l,'berre '+s.size])}
ok(!daarleg.length,'hovudrekning gir heile, positive svar '+daarleg.slice(0,5).join(' / '));
/* Byggjeverda */
const p=BV.set(BV.tom(),5,'k3');ok(BV.ok(p)&&p.slice(10,12)=='k3'&&BV.brukt([p,BV.tom(),BV.tom()])==1&&!BV.ok(p+'k1'),'byggjeplassen');ok(BV.start({svar:{x:[3,1,1]}})==28&&[...BV.FORMER].every(f=>BKLOSS[f]('#fff')&&TEXT.nn.KL[f]),'startgåve og former');
/* Spel saman */
bra=true;for(let i=0;i<1000;i++)for(let tr=1;tr<8;tr++){const s=SAMTAL(tr);if(s.sider.some(x=>x.length!=6||new Set(x).size!=6)||!s.sider[0].some(a=>s.sider[1].some(b=>(s.gong?a*b:a+b)==s.maal)))bra=false}ok(bra,'«Lag talet saman» har alltid ei løysing');
const D=JSON.parse(les('public/innhald/saman.json')),to=x=>x?.nn?.trim()&&x?.nb?.trim();
for(const b of['1-2','3-4','5-7']){const d=D[b];ok(d.ord.length>9&&d.ord.every(x=>to(x.ord)&&x.ikkje.length==3&&x.ikkje.every(to))&&d.tull.length>9&&d.tull.every(x=>to(x.t)&&to(x.f)&&typeof x.rett=='boolean')&&d.gjer.length>9&&d.gjer.every(x=>x.ikon&&to(x.t)),'innhald for '+b)}
console.log(feil,'feil');process.exit(feil?1:0);
