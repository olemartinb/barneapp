{
/* ---------- Teikningar, 100×100 ---------- */
const P={
 sol:'<g stroke="#ff9f1c" stroke-width="7" stroke-linecap="round">'+[...Array(8)].map((_,i)=>`<path d="M50 6v11" transform="rotate(${i*45} 50 50)"/>`).join('')+'</g><circle cx="50" cy="50" r="25" fill="#ffc93c"/><path d="M50 75a25 25 0 0 0 20-40 30 30 0 0 1-32 37z" fill="#ff9f1c" opacity=".5"/>',
 hus:'<path d="M18 46h64v44H18z" fill="#d8402f"/><path d="M62 46h20v44H62z" fill="#b13024"/><path d="M8 50 50 14l42 36-6 6-36-30-36 30z" fill="#33424a"/><path d="M42 62h16v28H42z" fill="#fff"/><path d="M24 56h13v13H24zM64 56h13v13H64z" fill="#ffe28a" stroke="#fff" stroke-width="3"/>',
 fisk:'<path d="M70 50 94 30v40z" fill="#2b7fa3"/><path d="M6 50c14-28 48-30 70 0-22 30-56 28-70 0z" fill="#48a9c9"/><path d="M6 50c14 28 48 30 70 0-20 12-50 14-70 0z" fill="#2b7fa3"/><circle cx="24" cy="45" r="6" fill="#fff"/><circle cx="23" cy="45" r="3" fill="#10292e"/><path d="M38 36q9 14 0 28" fill="none" stroke="#1d5f7d" stroke-width="3"/>',
 baat:'<path d="M47 10h5v56h-5z" fill="#7a4a2b"/><path d="M54 14c22 12 28 30 30 46H54z" fill="#fff" stroke="#c9d6d8" stroke-width="2"/><path d="M44 22c-14 10-22 24-24 38h24z" fill="#ff6a2b"/><path d="M8 66h84c-4 16-14 22-22 22H28C18 88 11 80 8 66z" fill="#c43d2b"/><path d="M12 77h76c-5 8-12 11-18 11H28c-7 0-13-4-16-11z" fill="#8f2a1e"/>',
 eple:'<path d="M50 30C30 16 10 30 12 54c2 22 18 40 38 34 20 6 36-12 38-34 2-24-18-38-38-24z" fill="#e23c35"/><path d="M50 88c20 6 36-12 38-34 1-12-4-21-12-26 4 26-8 48-26 60z" fill="#b52825"/><path d="M50 32q-1-14 5-22" fill="none" stroke="#6b4226" stroke-width="5" stroke-linecap="round"/><path d="M55 20c6-12 18-12 26-10-4 10-14 16-26 10z" fill="#5f9e4a"/><ellipse cx="28" cy="46" rx="5" ry="9" fill="#fff" opacity=".5" transform="rotate(20 28 46)"/>',
 ost:'<path d="M6 50 70 20c14 4 22 14 24 30z" fill="#ffe28a"/><path d="M6 50h88v32H6z" fill="#ffc93c"/><g fill="#e8a317"><circle cx="28" cy="66" r="8"/><circle cx="58" cy="60" r="5"/><circle cx="74" cy="71" r="7"/><ellipse cx="62" cy="37" rx="8" ry="4"/></g>',
 is:'<path d="M30 48h40L50 96z" fill="#e0a050"/><path d="M50 48h20L50 96z" fill="#c4832f"/><path d="m35 58 22 22M66 58 44 80" stroke="#a86c22" stroke-width="2"/><circle cx="37" cy="38" r="17" fill="#ff8fa8"/><circle cx="63" cy="38" r="17" fill="#fff3d6" stroke="#ead9b0" stroke-width="1.5"/><circle cx="50" cy="20" r="16" fill="#7a4a2b"/>',
 bil:'<path d="M24 46c4-16 10-20 18-20h18c10 0 16 8 22 20z" fill="#bfe3ea" stroke="#1f6fb5" stroke-width="5"/><path d="M52 26v20" stroke="#1f6fb5" stroke-width="5"/><path d="M6 72V56c0-8 6-11 12-11h64c8 0 12 5 12 12v15z" fill="#2f8be0"/><path d="M6 64h88v8H6z" fill="#1f6fb5"/><g fill="#26343a"><circle cx="28" cy="73" r="12"/><circle cx="73" cy="73" r="12"/></g><g fill="#dfe7e9"><circle cx="28" cy="73" r="5"/><circle cx="73" cy="73" r="5"/></g>',
 ball:'<circle cx="50" cy="50" r="40" fill="#fff"/><path d="M50 10a40 40 0 0 1 38 28L50 50zM88 62a40 40 0 0 1-38 28V50zM12 62a40 40 0 0 1 0-24l38 12z" fill="#e23c35"/><path d="M50 10a40 40 0 0 0-38 28l38 12z" fill="#ffc93c"/><path d="M50 90a40 40 0 0 1-38-28l38-12z" fill="#2f8be0"/><circle cx="50" cy="50" r="40" fill="none" stroke="#10292e" stroke-opacity=".2" stroke-width="3"/>',
 tre:'<path d="M44 56h12l4 38H40z" fill="#7a4a2b"/><g fill="#5f9e4a"><circle cx="50" cy="28" r="22"/><circle cx="29" cy="46" r="20"/><circle cx="71" cy="46" r="20"/><circle cx="50" cy="52" r="18"/></g><path d="M71 26a20 20 0 0 1 0 40c-8 0-14-4-18-10 14 0 22-14 18-30z" fill="#447a34"/>',
 maane:'<rect width="100" height="100" rx="24" fill="#1d3a6b"/><path d="M62 14a38 38 0 1 0 22 56A32 32 0 0 1 62 14z" fill="#ffe28a"/><g fill="#fff"><circle cx="78" cy="30" r="3"/><circle cx="88" cy="48" r="2"/><circle cx="70" cy="46" r="2"/></g>',
 fjell:'<path d="M2 88 40 16l38 72z" fill="#6f8790"/><path d="M40 16l38 72H46z" fill="#4e646d"/><path d="M40 16 26 43l8-4 7 8 6-8 8 5z" fill="#fff"/><path d="M50 88 74 46l24 42z" fill="#8aa1a9"/><path d="M74 46l24 42H78z" fill="#647b84"/>',
 hjarte:'<path d="M50 90C14 64 6 46 10 30c5-18 30-20 40 0 10-20 35-18 40 0 4 16-4 34-40 60z" fill="#e8385a"/><path d="M50 90c36-26 44-44 40-60-1-5-4-9-8-12 4 26-10 50-32 72z" fill="#bd2545"/>',
 mjolk:'<path d="M28 34 38 14h28l8 20v58H28z" fill="#fff" stroke="#b9cdd2" stroke-width="2"/><path d="M58 34 66 14l8 20v58H58z" fill="#d5e4e8"/><path d="M38 8h28v9H38z" fill="#2f8be0"/><path d="M28 60q15-10 30 0v32H28z" fill="#2f8be0"/><path d="M58 60q8-6 16 0v32H58z" fill="#1f6fb5"/><path d="M43 38c-5 8-7 10-7 14a7 7 0 0 0 14 0c0-4-2-6-7-14z" fill="#bfe3ea" stroke="#2f8be0" stroke-width="2"/>',
 auge:'<path d="M4 52c22-34 70-34 92 0-22 32-70 32-92 0z" fill="#fff" stroke="#10292e" stroke-width="4"/><circle cx="50" cy="51" r="20" fill="#2f8be0"/><circle cx="50" cy="51" r="10" fill="#10292e"/><circle cx="57" cy="44" r="5" fill="#fff"/><path d="M14 28 8 18M32 17l-4-11M68 17l4-11M86 28l6-10" stroke="#10292e" stroke-width="4" stroke-linecap="round"/>',
 egg:'<path d="M50 8c20 0 34 30 34 50 0 22-15 34-34 34S16 80 16 58C16 38 30 8 50 8z" fill="#f3d3ae"/><path d="M66 18c11 12 18 28 18 40 0 22-15 34-34 34-8 0-16-2-22-7 34 0 48-32 38-67z" fill="#dcae80"/>',
 bok:'<path d="M50 26C36 14 18 14 6 18v62c14-4 32-2 44 8 12-10 30-12 44-8V18c-12-4-30-4-44 8z" fill="#c43d2b"/><path d="M50 28c-12-9-26-10-38-7v52c14-3 28 0 38 8z" fill="#fff"/><path d="M50 28c12-9 26-10 38-7v52c-14-3-28 0-38 8z" fill="#e9e2d0"/><path d="M20 34q12-1 22 5M20 46q12-1 22 5M20 58q12-1 22 5M80 34q-12-1-22 5M80 46q-12-1-22 5M80 58q-12-1-22 5" fill="none" stroke="#8a9a9e" stroke-width="3"/>',
 nokkel:'<circle cx="28" cy="50" r="17" fill="none" stroke="#e8a317" stroke-width="11"/><path d="M44 45h50v11h-6v12h-9V56h-7v9h-9v-9H44z" fill="#e8a317"/><path d="M44 51h50v5H44z" fill="#b97d08"/>',
 sau:'<path d="M32 68v22M44 70v20M62 70v20M74 66v24" stroke="#33424a" stroke-width="6" stroke-linecap="round"/><g fill="#f4efe2" stroke="#cfc6b0" stroke-width="2"><circle cx="38" cy="40" r="17"/><circle cx="58" cy="36" r="17"/><circle cx="76" cy="46" r="16"/><circle cx="70" cy="60" r="15"/><circle cx="48" cy="62" r="16"/></g><path d="M36 34h40v32H40z" fill="#f4efe2"/><path d="M12 40c0-10 24-14 26 2 1 14-6 26-14 26S12 54 12 40z" fill="#33424a"/><path d="M36 38q12-2 12 8-10 2-13-2z" fill="#33424a"/><circle cx="21" cy="46" r="3" fill="#fff"/><circle cx="31" cy="46" r="3" fill="#fff"/><path d="M16 36c0-12 20-13 22-1-8 5-15 5-22 1z" fill="#f4efe2"/>',
 sopp:'<path d="M40 50h20c0 16 6 28 8 38-10 6-26 6-36 0 4-10 8-22 8-38z" fill="#f7ecd7"/><path d="M54 50h6c0 16 6 28 8 38-4 3-10 4-15 4 5-12 5-28 1-42z" fill="#dcc9a3"/><path d="M6 54C6 26 26 10 50 10s44 16 44 44c-26 8-62 8-88 0z" fill="#e23c35"/><g fill="#fff"><circle cx="34" cy="32" r="8"/><circle cx="62" cy="26" r="6"/><circle cx="76" cy="44" r="7"/><circle cx="50" cy="48" r="6"/><circle cx="18" cy="47" r="4"/></g>'
};
const pic=id=>`<svg viewBox="0 0 100 100" aria-hidden="true">${P[id]}</svg>`;
const ico=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={back:ico('<path d="M14 5 7 12l7 7"/>'),del:ico('<path d="M9 5h12v14H9l-6-7zM12 9.5l5 5M17 9.5l-5 5"/>')};
const blocks=n=>`<span class="bl" role="img" aria-label="${T().stars(n)}">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
/* Kvart fag si form. y er høgda på auga. */
const FAG={norsk:{d:'M5 75A45 45 0 0 1 95 75z',y:56},matematikk:{d:'M10 10H90V90H10z',y:45},engelsk:{d:'M50 5A45 45 0 1 1 49.9 5z',y:46},samfunnsfag:{d:'M50 8L96 90H4z',y:66},naturfag:{d:'M10 90V45A35 35 0 0 1 45 10H90V55A35 35 0 0 1 55 90z',y:48},kroppsoving:{d:'M30 10H70L95 50L70 90H30L5 50z',y:46}};
/* Kloss med tjukn, lys ovanfrå og avrunda hjørne. #lys er definert i index.html. */
const shape=(f,eyes,c='')=>{const p=(x,y,fill)=>`<path transform="translate(5 ${y}) scale(.9)" d="${FAG[f].d}" fill="${fill}" stroke="${fill}" stroke-width="9" stroke-linejoin="round" ${x}/>`,h=f=='norsk'?'0 22 100 72':'0 0 100 110';
 return`<svg class="shape ${c}" viewBox="${h}" aria-hidden="true">${p('style="fill:color-mix(in srgb,var(--on) 68%,#000);stroke:color-mix(in srgb,var(--on) 68%,#000)"',12,'currentColor')}${p('',4,'var(--on)')}<path transform="translate(5 4) scale(.9)" d="${FAG[f].d}" fill="url(#lys)"/>${eyes?`<g transform="translate(50 ${FAG[f].y*.9+4})"><g class="eyes" style="animation-delay:-${(Math.random()*5).toFixed(1)}s"><circle cx="-13" r="9.5" fill="#fff"/><circle cx="13" r="9.5" fill="#fff"/><g class="pu"><circle cx="-13" r="5" fill="#16161F"/><circle cx="13" r="5" fill="#16161F"/><circle cx="-11.5" cy="-1.8" r="1.6" fill="#fff"/><circle cx="14.5" cy="-1.8" r="1.6" fill="#fff"/></g></g></g>`:''}</svg>`};
/* Slottet som barnet byggjer, kloss for kloss nedanfrå */
const B='#3553FF',Y='#FFC61A',RD='#F04A2A',PK='#FFA9D0',GR='#00976E';
const CASTLE=[['M10 92h40v20H10z',B],['M150 92h40v20h-40z',B],['M50 92h32v20H50zM118 92h32v20h-32z',Y],['M10 72h40v20H10z',B],['M150 72h40v20h-40z',B],['M50 72h32v20H50zM118 72h32v20h-32z',Y],['M82 72h36v26a18 18 0 0 0-36 0z',Y],['M10 72l20-34 20 34z',RD],['M150 72l20-34 20 34z',RD],['M70 52h60v20H70z',PK],['M70 32h60v20H70z',PK],['M70 32a30 30 0 0 1 60 0z',GR]];
const castle=(n,from=n)=>`<svg class="castle" viewBox="6 0 188 113" role="img" aria-label="${T().castle(n,CASTLE.length)}">${CASTLE.map(([d,c],i)=>i<n?`<g ${i>=from?`class="np" style="animation-delay:${.3+(i-from)*.3}s"`:''}><path d="${d}" fill="${c}" stroke="#16161F" stroke-opacity=".28" stroke-width="1.5" stroke-linejoin="round"/><path d="${d}" fill="url(#lys)"/></g>`:`<path d="${d}" fill="#fff" fill-opacity=".28" stroke="#fff" stroke-opacity=".75" stroke-width="1.2" stroke-linejoin="round"/>`).join('')}</svg>`;
const hero=(n,from,txt)=>`<div class="hero">${txt?`<p>${txt}</p>`:''}${castle(n,from)}</div>`;

/* ---------- Oppgåver ---------- */
const T=()=>TEXT[S.sp],W=id=>WORDS[id][S.sp];
const N=6,rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rnd(0,a.length-1)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=(a,b)=>[...Array(b-a+1)].map((_,i)=>a+i);
const near=(a,n,min=0)=>{const c=mix([a-1,a+1,a-2,a+2,a+3].filter(x=>x>=min)).slice(0,n-1);return mix([a,...c]).map(String)};
const cs=(s,l)=>l?s:s.toLocaleUpperCase('nb');
/* ONE lagar éi oppgåve ut frå få verdiar, så ho kan byggjast opp att når ho kjem til repetisjon. GEN vel verdiane til ein ny runde. */
const calc=(a,op,b)=>op=='+'?a+b:op=='−'?a-b:op==':'?a/b:a*b;
const ONE={
 tel:(l,n)=>({t:T().qTel,v:{k:'items',n:+n,p:pick(['fisk','eple','egg','ball','sopp','sau'])},o:near(+n,3+l,1),a:String(n)}),
 sum:(l,x,op,y)=>{const a=calc(+x,op,+y);return{t:T().qSum,v:{k:'sum',a:+x,b:+y,op,help:!l,dots:l<2},...(l<2?{o:near(a,3+l)}:{k:'tal'}),a:String(a)}},
 gonge:(l,x,op,y)=>({t:T().qSum,v:{k:'sum',a:+x,b:+y,op},k:'tal',a:String(calc(+x,op,+y))}),
 max:(l,lo,...o)=>({t:lo=='min'?T().qMin:T().qMax,v:{k:'none'},o:mix(o).map(String),a:String(Math[lo](...o))}),
 first:(l,w)=>{const a=W(w)[0];
  return{t:T().qFirst,w,v:{k:'pic',p:w},o:mix([a,...mix([...'abefhikmnoprstå'].filter(x=>x!=a)).slice(0,2+l)]).map(x=>cs(x,l)),a:cs(a,l)}},
 build:(l,w)=>{const a=cs(W(w),l),x=l?[pick([...'aeimnorst'].filter(c=>!a.includes(c)))]:[];
  let o;do o=mix([...a,...x]);while(o.join('').startsWith(a));return{t:T().qBuild,v:{k:'pic',p:w},b:1,o,a}},
 read:(l,w)=>{const a=W(w),sc=x=>(x[0]==a[0]?-2:0)+Math.abs(x.length-a.length)+Math.random()*2.5;
  const c=Object.keys(WORDS).filter(x=>x!=w).map(x=>[sc(W(x)),W(x)]).sort((p,q)=>p[0]-q[0]).slice(0,2+l).map(x=>x[1]);
  return{t:T().qRead,v:{k:'pic',p:w},o:mix([a,...c]).map(x=>cs(x,l)),a:cs(a,l)}}
};
const many=f=>{const seen=new Set,r=[];while(r.length<N){const a=f(r.length),k=a+'';if(!seen.has(k)){seen.add(k);r.push(a)}}return r};
const GEN={
 tel:l=>mix(l?range(9,20):range(2,10)).slice(0,N).map(n=>[n]),
 sum:l=>many(i=>{const m=i%2,x=[rnd(3,10),rnd(8,20),rnd(20,100),rnd(100,1000)][l],y=l==0?rnd(1,x-1):l==1?rnd(2,Math.min(9,x-1)):rnd(5,x-5);return m?[x,'−',y]:[x-y,'+',y]}),
 gonge:l=>many(i=>{const a=l>2?rnd(2,10):pick([2,3,4,5,10]),b=rnd(2,10);return l>2&&i%2?[a*b,':',a]:[a,'·',b]}),
 max:l=>range(1,N).map(i=>{let o;if(l){const d=rnd(1,8),e=rnd(d+1,9);o=[d*10+e,e*10+d];while(o.length<4){const x=rnd(11,99);o.includes(x)||o.push(x)}}else o=mix(range(1,20)).slice(0,3);return[i%2?'max':'min',...o]}),
 first:()=>mix(Object.keys(WORDS).filter(w=>!SILENT[S.sp].includes(w))).slice(0,N).map(w=>[w]),
 build:l=>mix(Object.keys(WORDS).filter(w=>l?W(w).length>3:W(w).length<5)).slice(0,N).map(w=>[w]),
 read:()=>mix(Object.keys(WORDS)).slice(0,N).map(w=>[w])
};
/* Spel som appen lagar sjølv, med kva trinn dei gjeld for */
const GAMES=[['tel','matematikk',1,2,pic('eple')],['sum','matematikk',1,4,'<span>+ −</span>'],['max','matematikk',1,2,'<span>3 &lt; 8</span>'],['gonge','matematikk',3,5,'<span>3 · 4</span>'],
 ['first','norsk',1,2,'<span>Aa</span>'],['build','norsk',1,2,'<span>s-o-l</span>'],['read','norsk',1,2,pic('bok')]];
/* ---------- Innhald frå filer: innhald/trinn-1.json til trinn-7.json ---------- */
const DATA={};
const load=n=>DATA[n]??=fetch(`innhald/trinn-${n}.json`).then(r=>r.ok?r.json():Promise.reject()).then(d=>d.sett||[]).catch(()=>{delete DATA[n];return[]});
const tx=x=>typeof x=='string'?x:x?.[S.sp]??x?.nn??'';
const usable=s=>s.oppgaver.filter(q=>!q.maal||q.maal==S.sp);
const fromFile=q=>{
 const r={t:tx(q.sporsmal),f:tx(q.forklaring),v:{k:'none'}};
 if(q.type=='val'){const a=q.alternativ.map(tx);return{...r,o:mix(a),a:a[q.fasit]}}
 if(q.type=='tal')return{...r,k:'tal',a:String(q.fasit).replace('.',',').replace('-','−'),e:tx(q.eining)};
 if(q.type=='rekkjefolgje'){const a=q.element.map(tx);let o;do o=mix(a);while(a.length>1&&o.join('|')==a.join('|'));return{...r,k:'rekk',o,a}}
 if(q.type=='par'){const a=q.par.map(p=>p.map(tx));return{...r,k:'par',l:mix(a.map(p=>p[0])),o:mix(a.map(p=>p[1])),a}}
 if(q.type=='rorsle')return{...r,k:'ror',v:{k:'ikon',i:q.ikon},s:q.sekund||0,a:''};
 return null};

/* ---------- Repetisjon ----------
   S.rep: «trinn|aktivitet|verdiar» → [dag, steg]. Ei oppgåve barnet bomma på, kjem att neste dag.
   Går ho bra då, kjem ho att etter to veker, og går ho bra igjen, er ho lært. */
const day=()=>{const d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
const make=(id,args)=>{
 const a=acts().find(x=>x.id==id);if(!a)return null;
 const set=sets.find(s=>s.id==id),raw=set&&usable(set).find(q=>q.id==args[0]),q=set?raw&&fromFile(raw):ONE[id](S.tr-1,...args);
 return q?{...q,key:[S.tr,id,...args].join('|'),fag:a.fag,name:a.name}:null};
const fresh=id=>{const set=sets.find(s=>s.id==id);return set?mix(usable(set)).map(q=>[q.id]):GEN[id]?.(S.tr-1)||[]};
const due=id=>Object.entries(S.rep).filter(([k,r])=>{const[t,i]=k.split('|');return r[0]<=day()&&t==S.tr&&(!id||i==id)})
 .sort((a,b)=>a[1][0]-b[1][0]).map(([k])=>{const[,i,...a]=k.split('|'),q=make(i,a);return q&&{...q,rep:1}}).filter(Boolean);
/* Ein runde: opptil tre oppgåver til repetisjon, resten nye */
const round=(id,all)=>{const d=due(all?'':id).slice(0,3),has=d.map(q=>q.key);
 return mix([...d,...fresh(id).map(a=>make(id,a)).filter(q=>q&&!has.includes(q.key)).slice(0,N-d.length)])};
const learn=(k,ok)=>{const r=S.rep[k];
 if(!ok)S.rep[k]=[day()+1,0];else if(r&&r[0]<=day()){if(r[1])delete S.rep[k];else S.rep[k]=[day()+14,1]}else return;save()};

/* ---------- Dagens tre: tre korte rundar i ulike fag, og så ferdig for i dag ---------- */
const plan=()=>{
 if(S.dag?.d==day()&&S.dag.tr==S.tr)return S.dag;
 const a=mix(acts()).sort((x,y)=>x.st-y.st),p=a.filter((x,i)=>a.findIndex(y=>y.fag==x.fag)==i),q=[...p,...a.filter(x=>!p.includes(x))].slice(0,3);
 return q.length<3?null:S.dag={d:day(),tr:S.tr,p:q.map(x=>x.id),n:0}};

/* ---------- Tilstand ---------- */
/* Alt ligg på eininga. ALLE er alle barna, og S er barnet som spelar no. På lærarsida og i lærarlenkjer er S ein gjest som ikkje blir lagra. */
const KEY='lundeleik',barn=x=>({tr:1,sp:'nn',st:{},rep:{},dag:null,namn:'',fig:'norsk',...x});
let ALLE={cur:0,snd:true,barn:[]},S,g=null,timer=0;
try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');
 if(Array.isArray(d.barn)&&d.barn.length)ALLE={...ALLE,...d,barn:d.barn.map(barn)};
 else{const{snd=true,...x}=d;ALLE={cur:0,snd,barn:[barn(x)]}}}catch{}
if(!ALLE.barn.length)ALLE.barn=[barn()];
const me=()=>S=ALLE.barn[ALLE.cur]??ALLE.barn[ALLE.cur=0];me();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ALLE))}catch{}};
const app=document.getElementById('app'),live=document.getElementById('live'),dlg=document.getElementById('adult'),$=q=>app.querySelector(q);

/* ---------- Lyd ---------- */
let ac;
const tone=(fs,d=.13)=>{if(!ALLE.snd)return;try{ac??=new(window.AudioContext||window.webkitAudioContext);ac.resume();fs.forEach((f,i)=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*d;o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(.16,t);v.gain.exponentialRampToValueAtTime(.001,t+d*2);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d*2)})}catch{}};
/* ---------- Skjermar ---------- */
let sets=[],lastFag='';
const swap=f=>document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&app.childElementCount&&!document.hidden?document.startViewTransition(f).ready.catch(()=>{}):f();
const young=()=>S.tr<=3,size=()=>young()?'liten':'stor';
/* Alle aktivitetane på trinnet: spela appen lagar sjølv, og oppgåvesetta frå filene */
const acts=()=>[...GAMES.filter(x=>S.tr>=x[2]&&S.tr<=x[3]).map(x=>({id:x[0],fag:x[1],ic:x[4],name:T()[x[0]]})),...sets.filter(s=>usable(s).length).map(s=>({id:s.id,fag:s.fag,ic:'',name:tx(s.tittel)}))].map(a=>({...a,st:S.st[a.id+'-'+S.tr]||0}));
const built=()=>{const a=acts();return a.length?Math.ceil(a.reduce((n,x)=>n+x.st,0)/(a.length*3)*CASTLE.length):0};
const inFag=f=>acts().filter(a=>a.fag==f);
const target=f=>{const a=inFag(f);return a.length==1?a[0].id:'fag-'+f};
const parent=f=>inFag(f).length>1?'fag-'+f:'';
const go=h=>{if(location.hash.slice(1)==h)route();else location.hash=h};
function home(){
 const all=acts(),fag=Object.keys(FAG).filter(f=>all.some(a=>a.fag==f));
 const top=`<header class="top"><button class="trb" id="tr" aria-label="${T().who} ${esc(S.namn)} ${S.tr}. trinn">${shape(S.fig,1,S.fig+' fig')}<span>${S.tr}. trinn</span>${ico('<path d="m6 9 6 6 6-6"/>')}</button><div class="sp" role="group" aria-label="${T().lang}">${[['nn','Nynorsk'],['nb','Bokmål']].map(([k,x])=>`<button id="sp${k}" aria-pressed="${k==S.sp}">${x}</button>`).join('')}</div></header>`;
 const y=young(),n=built(),p=plan();
 const dag=p?`<${p.n<3?'button':'div'} class="go" id="go"><b>${p.n<3?T().dag:T().dagDone}<small>${p.n<3?T().dagSub:T().dagBye}</small></b><span class="bl" role="img" aria-label="${T().dagN(p.n)}">${[0,1,2].map(i=>`<i class="${i<p.n?'on':''}"></i>`).join('')}</span></${p.n<3?'button':'div'}>`:'';
 const vt=f=>f==lastFag?' style="view-transition-name:fagform"':'';
 const tile=f=>{if(y)return`<button class="ft ${f}" data-f="${f}">${f=='samfunnsfag'?T().samfunn:T()[f]}${shape(f,1).replace('<svg','<svg'+vt(f))}</button>`;
  const a=inFag(f),nx=[...a].sort((p,q)=>p.st-q.st)[0],sum=a.reduce((m,x)=>m+x.st,0);
  return`<button class="ft ${f}" data-f="${f}"><b>${T()[f]}</b><small>${esc(nx.name)}</small><span class="bl" role="img" aria-label="${T().blocks(sum,a.length*3)}">${range(1,a.length*3).map(i=>`<i class="${i<=sum?'on':''}"></i>`).join('')}</span>${shape(f).replace('<svg','<svg'+vt(f))}</button>`};
 app.innerHTML=`<div class="page ${size()}"><h1 class="sr">${T().title}</h1>${top}${dag?`<div class="dagrad">${dag}</div>`:''}<main class="bento">${hero(n,n,T().yours)}${fag.map(tile).join('')}</main><button class="adult" id="ad">${T().adult}</button></div>`;
 app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{app.querySelectorAll('.shape').forEach(x=>x.style.viewTransitionName='');b.querySelector('.shape').style.viewTransitionName='fagform';lastFag=b.dataset.f;go(target(lastFag))});
 $('#tr').onclick=who;$('#ad').onclick=adult;if(p&&p.n<3)$('#go').onclick=()=>go('dagens');
 ['nn','nb'].forEach(l=>$('#sp'+l).onclick=()=>{S.sp=l;save();setLang();home();$('#sp'+l).focus()});
}
function fagPage(f){
 app.innerHTML=`<div class="page fagbg ${size()} ${f}"><header class="top"><button class="ib" id="bk" aria-label="${T().back}">${I.back}</button></header><div class="in"><div class="fh">${shape(f,young())}<h1>${T()[f]}</h1></div>
 <div class="acts">${inFag(f).map((a,i)=>`<button class="act" style="--i:${i}" id="t-${esc(a.id)}"><span class="ic" aria-hidden="true">${a.ic||pic({matematikk:'ball',norsk:'bok',engelsk:'bil',samfunnsfag:'hus',naturfag:'tre',kroppsoving:'ball'}[f])}</span><span><b>${esc(a.name)}</b>${blocks(a.st)}</span></button>`).join('')}</div></div></div>`;
 $('#bk').onclick=()=>go('');app.querySelectorAll('.act').forEach(b=>b.onclick=()=>go(b.id.slice(2)));
}
const TRF=['norsk','matematikk','engelsk','samfunnsfag','naturfag','norsk','matematikk'];
const trs=n=>`<div class="trs">${TRF.map((f,i)=>`<button type="button" class="${f}" aria-label="${i+1}. trinn" aria-pressed="${n==i+1}">${i+1}</button>`).join('')}</div>`;
/* Kven spelar, og på kva trinn */
function who(){
 dlg.innerHTML=`<h2 id="ah">${T().who}</h2><div class="kids">${ALLE.barn.map((b,i)=>`<button class="kid" data-i="${i}" aria-pressed="${i==ALLE.cur}">${shape(b.fig,1,b.fig+' fig')}<b>${esc(b.namn)||T().kid(i+1)}</b><small>${b.tr}. trinn</small></button>`).join('')}</div>
 <div class="btns"><button class="btn alt" id="ed">${T().edit}</button>${ALLE.barn.length<6?`<button class="btn alt" id="nw">${T().addKid}</button>`:''}</div><h3>${T().pickTr}</h3>${trs(S.tr)}`;
 dlg.querySelectorAll('.kid').forEach(b=>b.onclick=()=>{ALLE.cur=+b.dataset.i;save();me();setLang();dlg.close();route()});
 dlg.querySelectorAll('.trs button').forEach((b,i)=>b.onclick=()=>{S.tr=i+1;save();dlg.close();route()});
 dlg.querySelector('#ed').onclick=()=>kidForm(S);if(dlg.querySelector('#nw'))dlg.querySelector('#nw').onclick=()=>kidForm();
 if(!dlg.open)dlg.showModal();
}
function kidForm(b){
 const used=ALLE.barn.map(x=>x.fig),k=b?{...b}:barn({sp:S.sp,fig:Object.keys(FAG).find(f=>!used.includes(f))||'norsk'});
 dlg.innerHTML=`<form><h2 id="ah">${b?T().edit:T().addKid}</h2><label>${T().kidName}<input id="nm" maxlength="14" autocomplete="off" value="${esc(k.namn)}"></label><h3>${T().kidFig}</h3><div class="figs">${Object.keys(FAG).map((f,i)=>`<button type="button" data-f="${f}" aria-label="${T().fig(i+1)}" aria-pressed="${f==k.fig}">${shape(f,1,f+' fig')}</button>`).join('')}</div>
 ${b?'':`<h3>${T().pickTr}</h3>${trs(k.tr)}`}<div class="btns"><button class="btn">${T().saveKid}</button><button type="button" class="btn alt" id="cl">${T().cancel}</button>${b&&ALLE.barn.length>1?`<button type="button" class="btn alt" id="rm">${T().rmKid}</button>`:''}</div></form>`;
 const one=(q,f)=>dlg.querySelectorAll(q).forEach((x,i,all)=>x.onclick=()=>{f(x,i);all.forEach(y=>y.setAttribute('aria-pressed',y==x))});
 one('.figs button',x=>k.fig=x.dataset.f);one('.trs button',(x,i)=>k.tr=i+1);
 dlg.querySelector('form').onsubmit=e=>{e.preventDefault();k.namn=dlg.querySelector('#nm').value.trim();
  if(b)Object.assign(b,k);else ALLE.cur=ALLE.barn.push(k)-1;save();me();setLang();dlg.close();route()};
 dlg.querySelector('#cl').onclick=who;
 const rm=dlg.querySelector('#rm');if(rm)rm.onclick=()=>{if(!rm.dataset.ok){rm.dataset.ok=1;rm.textContent=T().rmSure;return}
  ALLE.barn.splice(ALLE.barn.indexOf(b),1);ALLE.cur=0;save();me();setLang();dlg.close();route()};
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const setLang=()=>document.documentElement.lang=S.sp;
function adult(){
 dlg.innerHTML=`<h2 id="ah">${T().adult}</h2>${T().adultT.map(x=>`<p>${x}</p>`).join('')}<div class="btns"><button class="btn alt" id="sn">${ALLE.snd?T().soundOn:T().soundOff}</button><button class="btn alt" id="la">${T().teach}</button><button class="btn alt" id="rs">${T().reset}</button><button class="btn" id="cl">${T().close}</button></div>`;
 dlg.querySelector('#rs').onclick=e=>{S.st={};S.rep={};S.dag=null;save();e.target.textContent=T().resetDone;home()};
 dlg.querySelector('#la').onclick=()=>{dlg.close();go('laerar')};
 dlg.querySelector('#sn').onclick=e=>{ALLE.snd=!ALLE.snd;save();e.target.textContent=ALLE.snd?T().soundOn:T().soundOff};
 dlg.querySelector('#cl').onclick=()=>dlg.close();dlg.showModal();
}
/* ---------- For lærarar: lenkje rett til eitt oppgåvesett, utan konto ---------- */
const linkTo=id=>location.href.split('#')[0]+`#o-${S.tr}-${S.sp}-${id}`;
function teacher(){
 app.innerHTML=`<div class="page laerar"><header class="top"><button class="ib" id="bk" aria-label="${T().back}">${I.back}</button><div class="sp" role="group" aria-label="${T().lang}">${[['nn','Nynorsk'],['nb','Bokmål']].map(([k,x])=>`<button data-l="${k}" aria-pressed="${k==S.sp}">${x}</button>`).join('')}</div></header>
 <main class="in"><h1>${T().teach}</h1><p>${T().teachT}</p>${trs(S.tr)}${Object.keys(FAG).filter(f=>inFag(f).length).map(f=>`<h2>${T()[f]}</h2><ul>${inFag(f).map(a=>`<li><span>${esc(a.name)}</span><button class="btn" data-id="${esc(a.id)}" aria-label="${T().link}: ${esc(a.name)}">${T().link}</button></li>`).join('')}</ul>`).join('')}</main></div>`;
 $('#bk').onclick=()=>go('');
 app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{S.sp=b.dataset.l;setLang();teacher();$(`[data-l=${S.sp}]`).focus()});
 app.querySelectorAll('.trs button').forEach((b,i)=>b.onclick=async()=>{S.tr=i+1;const s=S,d=await load(i+1);if(S!=s||S.tr!=i+1||location.hash!='#laerar')return;sets=d;teacher();app.querySelectorAll('.trs button')[i].focus()});
 app.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>share(b.dataset.id));
}
let qrLib;
const loadQr=()=>qrLib??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='qr.js';s.onload=ok;s.onerror=()=>{qrLib=null;s.remove();no()};document.head.append(s)});
function share(id){
 const a=acts().find(x=>x.id==id),u=linkTo(id);
 dlg.innerHTML=`<h2 id="ah">${esc(a.name)}</h2><p>${S.tr}. trinn · ${T()[a.fag]}</p><div class="qr" role="img" aria-label="${T().qr}"></div><input id="lk" readonly aria-label="${T().link}" value="${esc(u)}"><div class="btns"><button class="btn" id="cp">${T().copy}</button><button class="btn alt" id="cl">${T().close}</button></div>`;
 const box=dlg.querySelector('.qr'),inp=dlg.querySelector('#lk');
 loadQr().then(()=>{const q=qrcode(0,'M');q.addData(u);q.make();box.innerHTML=q.createSvgTag({scalable:true,margin:4})}).catch(()=>box.remove());
 dlg.querySelector('#cp').onclick=async e=>{const b=e.currentTarget;let ok=true;try{await navigator.clipboard.writeText(u)}catch{inp.select();ok=document.execCommand('copy')}b.textContent=ok?T().copied:T().copyNo};
 dlg.querySelector('#cl').onclick=()=>dlg.close();dlg.showModal();
}
function visual(v){
 if(v.k=='pic')return`<div class="card pic">${pic(v.p)}</div>`;
 if(v.k=='ikon')return`<div class="card ikon" aria-hidden="true">${esc(v.i)}</div>`;
 if(v.k=='items')return`<div class="card items">${range(1,v.n).map(i=>`<button class="${i>5&&i<11&&v.n>10?'ten':''}" aria-label="${i}">${pic(v.p)}</button>`).join('')}</div>`;
 if(v.k=='sum')return`<div class="sum">${v.a} ${v.op} ${v.b}</div>${v.dots?`<div class="card grp" id="help" ${v.help?'':'hidden'} aria-hidden="true">${v.op!='+'?range(1,v.a).map(i=>`<span class="${i>v.a-v.b?'gone':''}">${pic('fisk')}</span>`).join(''):pic('fisk').repeat(v.a)+'<span>+</span>'+pic('fisk').repeat(v.b)}</div>`:''}`;
 return'';
}
const HINT={ror:'hRor',rekk:'hRekk',par:'hPar'};
function play(){
 const q=g.qs[g.i],f=q.fag,btn=(x,c='')=>`<button class="opt ${c}">${esc(x)}</button>`,long=q.o?.some(x=>[...x].length>7);
 const body=q.k=='ror'?`${q.s?`<div class="klokke" role="timer"><b>${q.s}</b></div>`:''}<button class="btn" id="ror">${q.s?T().start:T().rorOk}</button>`:q.k=='tal'?`<div class="num"><output id="num"></output><span>${esc(q.e||'')}</span></div><div class="pad">${[1,2,3,4,5,6,7,8,9,0,...(/^−/.test(q.a)?['−']:[]),...(/,/.test(q.a)||q.e?[',']:[])].map(x=>`<button class="opt" data-n="${x}">${x}</button>`).join('')}<button class="opt del ${/^−/.test(q.a)||/,/.test(q.a)||q.e?'':'w'}" data-n="del" aria-label="${T().del}">${I.del}</button><button class="opt ok" data-n="ok">OK</button></div>`
  :q.k=='par'?`<div class="pairs"><div>${q.l.map(x=>btn(x,'L')).join('')}</div><div>${q.o.map(x=>btn(x,'R')).join('')}</div></div>`
  :`<div class="opts ${q.b?'let':q.k=='rekk'||long?'text':''}">${q.o.map(x=>btn(x)).join('')}</div>`;
 app.innerHTML=`<div class="page fagbg ${size()} ${f}"><header class="bar"><button class="ib" id="bk" aria-label="${T().back}">${I.back}</button><div>${young()?'':`<span>${esc(q.name)}</span>`}<div class="pbs" role="img" aria-label="${T().step(g.i+1,g.qs.length)}">${g.qs.map((_,i)=>`<i class="${i<g.i?'done':i==g.i?'now':''}"></i>`).join('')}</div></div><span class="ib gap"></span></header>
 <section class="q">${q.rep?`<p class="rep">${T().rep}</p>`:''}${visual(q.v)}<h3 tabindex="-1" class="${q.t.length>45?'lg':''}">${esc(q.t)}</h3>
 ${HINT[q.k]?`<p class="hint">${T()[HINT[q.k]]}</p>`:''}${q.b?'<div class="slots"></div>':''}<p class="msg"></p></section>
 <section class="panel">${young()?`<div class="peek">${shape(f,1)}</div>`:''}${body}</section></div>`;
 $('#bk').onclick=()=>go(g.dag||S.gjest?'':parent(g.fag));
 app.querySelectorAll('.items button').forEach(b=>b.onclick=()=>b.classList.toggle('hit'));
 app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>q.k=='tal'?key(b.dataset.n):q.k=='par'?match(b,q):answer(b,q));
 if(q.k=='ror')$('#ror').onclick=()=>q.s?count(q):right(q);
 if(q.b)slots(q);
 scrollTo(0,0);$('.q h3').focus({preventScroll:true});
}
const slots=q=>$('.slots').innerHTML=[...q.a].map((c,i)=>`<span class="${i==g.pos?'now':i<g.pos?'f':''}">${i<g.pos?c:''}</span>`).join('');
const tell=s=>{$('.msg').textContent=s;live.textContent=s};
/* Figuren reagerer, telefonen gir eit lite dunk der det går */
const react=c=>{const p=$('.peek');if(p){p.classList.remove('yay','nei');void p.offsetWidth;p.classList.add(c)}try{navigator.vibrate?.(c=='yay'?[18,40,18]:30)}catch{}};
const rain=n=>{const r=document.createElement('div');r.className='rain';r.setAttribute('aria-hidden','true');r.innerHTML=range(1,n).map(()=>`<i class="${pick(['','','o'])}" style="--x:${rnd(0,96)}%;--s:${rnd(16,34)}px;--f:${pick([B,Y,RD,PK,GR])};--t:${rnd(9,16)/10}s;--w:${rnd(0,30)/100}s;--v:${rnd(-400,400)}deg"></i>`).join('');app.append(r);setTimeout(()=>r.remove(),2200)};
addEventListener('pointerdown',e=>{for(const s of app.querySelectorAll('.eyes')){const b=s.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,d=Math.hypot(x,y)||1;s.style.setProperty('--ex',4*x/d+'px');s.style.setProperty('--ey',4*y/d+'px')}});
function wrong(b){
 if(!g.miss){g.miss=1;g.err++}
 tone([220,196]);react('nei');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
 const h=$('#help');if(h)h.hidden=false;tell(pick(T().no));
}
function right(q,x){
 learn(q.key,!g.miss);
 g.lock=1;tone([523,659,784]);tell(pick(q.k=='ror'?T().okRor:T().ok)+(q.w?' '+x+' – '+cs(W(q.w),S.tr-1):''));
 $('.pbs .now').className='done new';react('yay');rain(16);
 if(!q.f){timer=setTimeout(next,1600);return}
 const e=document.createElement('p'),n=document.createElement('button');e.className='why';e.textContent=q.f;n.className='btn';n.id='nx';n.textContent=T().next;n.onclick=next;
 $('.panel').append(e,n);n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'});
}
function answer(b,q){
 if(g.lock||b.classList.contains('no')||b.classList.contains('used')||b.classList.contains('yes'))return;
 const x=b.textContent,seq=q.b||q.k=='rekk';
 if(x!=(seq?q.a[g.pos]:q.a)){wrong(b);if(!seq)b.classList.add('no');return}
 if(seq){g.pos++;if(q.b){b.classList.add('used');slots(q)}else{b.classList.add('yes');b.dataset.i=g.pos}
  if(g.pos<q.a.length){tone([440+g.pos*60]);return}}
 else b.classList.add('yes');
 right(q,x);
}
/* Nedteljing i kroppsøving. timer blir stoppa når barnet går vidare eller ut. */
function count(q){
 const b=$('#ror'),k=$('.klokke'),end=performance.now()+q.s*1000;b.textContent=T().rorOk;b.onclick=()=>{if(!g.lock){clearTimeout(timer);right(q)}};
 const tick=()=>{const left=Math.max(0,end-performance.now());k.querySelector('b').textContent=Math.ceil(left/1000);k.style.setProperty('--p',1-left/q.s/1000);
  if(left)timer=setTimeout(tick,200);else right(q)};tick();
}
function match(b,q){
 if(g.lock||b.classList.contains('yes'))return;
 const L=b.classList.contains('L'),other=$('.sel.'+(L?'R':'L'));
 app.querySelectorAll('.sel.'+(L?'L':'R')).forEach(e=>{e.classList.remove('sel');e.removeAttribute('aria-pressed')});
 if(!other){b.classList.add('sel');b.setAttribute('aria-pressed','true');return}
 other.classList.remove('sel');other.removeAttribute('aria-pressed');
 const[l,r]=L?[b,other]:[other,b];
 if(!q.a.some(p=>p[0]==l.textContent&&p[1]==r.textContent)){wrong(b);return}
 g.pos++;for(const e of[l,r]){e.classList.add('yes');e.dataset.i=g.pos}
 if(g.pos<q.a.length)tone([440+g.pos*60]);else right(q);
}
function key(n){
 const o=$('#num'),q=g?.qs[g.i];if(!o||g.lock)return;
 if(n=='del')o.textContent=o.textContent.slice(0,-1);
 else if(n!='ok'){if(o.textContent.length<9)o.textContent+=n}
 else if(o.textContent){const v=s=>Number(s.replace(',','.').replace('−','-'));
  if(v(o.textContent)===v(q.a)){o.classList.add('yes');right(q)}else{wrong(o);setTimeout(()=>{if(!g?.lock&&$('#num')==o)o.textContent=''},500)}}
}
addEventListener('keydown',e=>{if(!document.getElementById('num')||dlg.open||e.ctrlKey||e.metaKey)return;
 const n=/^[0-9]$/.test(e.key)?e.key:{',':',','.':',','-':'−',Backspace:'del'}[e.key]||(e.key=='Enter'&&document.activeElement?.tagName!='BUTTON'?'ok':0);
 if(n){e.preventDefault();key(n)}});
function next(){
 clearTimeout(timer);g.i++;g.pos=g.miss=g.lock=0;
 if(g.i<g.qs.length)return play();
 g.done=g.err<2?3:g.err<4?2:1;const k=g.id+'-'+g.tr;g.from=built();S.st[k]=Math.max(S.st[k]||0,g.done);if(g.dag)S.dag.n=g.dag;save();end();
}
function end(){
 const n=built(),last=g.dag==3,h=last?T().dagDone:S.gjest?T().endG:n==CASTLE.length?T().endAll:T().endH;
 app.innerHTML=`<section class="page end fagbg ${size()} ${g.fag}"><h2 tabindex="-1">${h}</h2>${S.gjest?shape(g.fag,1,'stor-fig'):hero(n,g.from)}<div>${blocks(g.done)}</div><p>${last?T().dagBye:g.dag?T().dagN(g.dag):T().round(g.done)}</p><div class="btns">${last?'':`<button class="btn" id="ag">${g.dag?T().dagNext:T().again}</button>`}<button class="btn ${last?'':'alt'}" id="hm">${S.gjest?T().toApp:T().home}</button></div></section>`;
 if(!last)$('#ag').onclick=()=>g.dag?go('dagens'):start(g.id);$('#hm').onclick=()=>go(g.dag||S.gjest?'':parent(g.fag));
 scrollTo(0,0);$('.end h2').focus({preventScroll:true});tone([523,659,784,1047],.16);rain(40);
}
/* dag: kva for ein av dei tre rundane i Dagens tre dette er */
function start(id,dag=0){
 clearTimeout(timer);const a=acts().find(x=>x.id==id),qs=a?round(id,dag):[];
 if(!qs.length){go('');return}
 g={h:location.hash,id,dag,fag:a.fag,tr:S.tr,qs,i:0,pos:0,miss:0,err:0,lock:0};play()}
function daily(){const p=plan();if(!p||p.n>2){go('');return}
 const a=acts();start(a.some(x=>x.id==p.p[p.n])?p.p[p.n]:a[0]?.id,p.n+1)}
/* Set S ut frå adressa: gjest på lærarsida og i lærarlenkjer (#o-trinn-målform-sett), elles barnet som spelar */
const enter=()=>{const h=location.hash.slice(1),m=/^o-([1-7])-(nn|nb)-([a-z0-9-]+)$/.exec(h);
 if(m)S=barn({tr:+m[1],sp:m[2],gjest:1});else if(h=='laerar'){const o=me();S=barn({tr:o.tr,sp:o.sp,gjest:1})}else me();
 setLang();return m?m[3]:h};
async function route(){
 clearTimeout(timer);if(dlg.open)dlg.close();g=null;
 const h=location.hash,id=enter(),s=S,tr=S.tr,d=await load(tr);if(s!=S||tr!=S.tr||h!=location.hash)return;
 sets=d;const f=id.slice(4);
 swap(()=>{if(h!=location.hash)return;scrollTo(0,0);if(!id)home();else if(id=='dagens')daily();else if(id=='laerar')teacher();else if(id.startsWith('fag-')&&Object.hasOwn(FAG,f)&&inFag(f).length)fagPage(f);else start(id)})}
addEventListener('hashchange',route);
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({g}));
const boot=async d=>{if(d?.g?.qs&&d.g.h==location.hash){enter();sets=await load(S.tr);if(S.tr!=d.g.tr)return route();g=d.g;g.pos=0;if(g.done)end();else if(g.lock)next();else play()}else route()};
setLang();
hot?.ready?hot.ready(boot):boot(hot?.data);
if('serviceWorker'in navigator&&!window.claude&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
