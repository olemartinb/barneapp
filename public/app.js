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
const I={back:ico('<path d="M14 5 7 12l7 7"/>'),ear:ico('<path d="M4 9.5v5h4l5 4v-13l-5 4zM16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),off:ico('<path d="M4 9.5v5h4l5 4v-13l-5 4zM17 9.5l5 5M22 9.5l-5 5"/>')};
const star=on=>`<svg viewBox="0 0 24 24" class="${on?'on':''}"><path d="m12 2 3 6.6 7.200.8-5.400 4.800 1.500 7.100L12 17.700l-6.300 3.600 1.500-7.100L1.800 9.400 9 8.600z"/></svg>`;
const stars=n=>`<span class="stars" role="img" aria-label="${T().stars(n)}">${[1,2,3].map(i=>star(i<=n)).join('')}</span>`;

/* Lunden, med n fiskar i nebbet */
const birdG=(n=0,fresh)=>`<ellipse cx="96" cy="232" rx="62" ry="7" fill="#0003"/>
<path d="M76 214v14M112 214v14" stroke="#ff6a2b" stroke-width="9"/><path d="M58 232q18-14 34 0zM94 232q18-14 36 0z" fill="#ff6a2b"/>
<path d="M94 62c52 0 62 60 56 104-5 38-28 56-56 56-34 0-62-24-62-66C32 104 50 62 94 62z" fill="#1c2529"/>
<path d="M118 92c26 8 34 44 28 78-5 32-24 48-46 48-16 0-28-26-26-58 2-36 16-74 44-68z" fill="#fffaf0"/>
<path d="M100 218c22 0 41-16 46-48 2-12 2-23 1-34-10 40-30 66-58 74 3 5 7 8 11 8z" fill="#dcd6c6"/>
<path d="M34 128c14-26 36-28 48-12 8 34-8 72-46 88-10-22-12-52-2-76z" fill="#2f3c42"/>
<circle cx="112" cy="56" r="42" fill="#1c2529"/>
<path d="M92 58c0-22 18-31 34-28 14 3 24 14 24 30 0 20-14 32-30 32S92 78 92 58z" fill="#fffaf0"/>
<path d="M126 45l12 12h-24z" fill="#54707a"/><circle cx="126" cy="54" r="7" fill="#10292e"/><circle cx="128.500" cy="51.500" r="2.300" fill="#fff"/><circle cx="104" cy="74" r="7" fill="#ffb59a"/>
<path d="M144 36c26 2 44 18 50 42-16 8-34 10-50 8-6-14-6-36 0-50z" fill="#ff6a2b"/><path d="M144 36l12 2c-5 16-5 34 0 49l-12-1c-6-14-6-36 0-50z" fill="#54707a"/><path d="M156 38l7 2c-5 15-5 32 0 46l-7 1c-5-15-5-33 0-49z" fill="#ffd166"/><path d="M144 72q28 6 50 6-16 8-34 9l-16-1z" fill="#c9441a"/>
${[...Array(n)].map((_,i)=>`<g class="fish ${fresh&&i==n-1?'new':''}"><g transform="translate(${148+i*8} ${84-i*.8}) rotate(${98-i*7})"><path d="M-4 0C6-9 26-8 36 0 26 8 6 9-4 0z" fill="${i%2?'#48a9c9':'#8fd0e0'}" stroke="#0b5560" stroke-width="1.500"/><path d="m34 0 11-7v14z" fill="#2b7fa3"/><circle cx="4" cy="-1" r="1.700" fill="#10292e"/></g></g>`).join('')}`;
const kidG='<ellipse cx="60" cy="122" rx="40" ry="5" fill="#0003"/><path d="M40 120q8-9 16 0zM64 120q8-9 16 0z" fill="#54707a"/><path d="M60 14c24 0 28 20 32 44 5 34-8 60-32 60S23 92 28 58c4-24 8-44 32-44z" fill="#6c7f87"/><path d="M66 56c18 4 22 58-6 60-24-2-22-60 6-60z" fill="#fffaf0"/><path d="M50 40c2-14 28-16 32 0 1 14-8 20-17 20S49 52 50 40z" fill="#b9c6ca"/><circle cx="66" cy="37" r="5" fill="#10292e"/><circle cx="68" cy="35" r="1.700" fill="#fff"/><path d="M80 32q18 4 22 13l-21 2z" fill="#33424a"/><path d="M81 49l17 2q-8 7-17 4z" fill="#54707a"/>';
const bird=(n,f)=>`<svg viewBox="22 6 184 234" aria-hidden="true">${birdG(n,f)}</svg>`;
const kid=`<svg viewBox="16 8 92 120" aria-hidden="true">${kidG}</svg>`;
const SCENE=`<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a93a0"/><stop offset="1" stop-color="#0b5560"/></linearGradient></defs>
<circle cx="800" cy="318" r="74" fill="#fff1c4" opacity=".5"/><circle cx="800" cy="318" r="52" fill="#fff6d8"/>
<path d="M0 340 90 250l70 50 120-120 110 110 80-50 130 100 170-10 120-96 90 60 110-80 110 90v80H0z" fill="#f08f7d"/>
<path d="M0 370c80-70 130-60 190-110 60 40 100 80 180 100l250 10 260-6c60-60 120-70 170-90 60 30 100 50 150 40v60H0z" fill="#b8667a"/>
<path d="M0 362h1200v158H0z" fill="url(#s)"/><g stroke="#ffe6b0" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M752 376h96M770 394h84M744 414h60M790 434h70M768 458h40"/></g>
<g fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"><path d="M690 200q12-14 22 0 12-14 24 0M880 170q9-11 17 0 9-11 18 0M640 260q8-9 14 0 8-9 15 0"/></g>
<path d="M0 520V392c120-30 210-6 330 0 110-6 210-10 290 14 34 12 36 40 60 58 20 18 20 40 26 56z" fill="#33505a"/><path d="M0 520v-60c160 30 380 0 600 10 40 10 70 30 80 50z" fill="#243c45"/>
<path d="M0 420V372c130-34 220-8 330-4 110-8 210-10 296 28 14 12 4 26-14 24-30-6-46 14-74 6-40-10-60 14-104 4-50-10-80 12-130 2C200 420 90 440 0 420z" fill="#5f9e4a"/><path d="M0 420v-20c200 20 420-6 634 10-2 8-10 12-22 10-30-6-46 14-74 6-40-10-60 14-104 4-50-10-80 12-130 2C200 420 90 440 0 420z" fill="#447a34"/>
<g fill="#ffd9e2"><circle cx="330" cy="384" r="6"/><circle cx="346" cy="392" r="6"/><circle cx="592" cy="398" r="6"/><circle cx="578" cy="404" r="5"/><circle cx="240" cy="380" r="6"/></g>
<g transform="translate(436 178) scale(.95)">${birdG(3)}</g><g transform="translate(350 290) scale(.85)">${kidG}</g></svg>`;

/* ---------- Oppgåver ---------- */
const T=()=>TEXT[S.sp],W=id=>WORDS[id][S.sp];
const N=6,rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rnd(0,a.length-1)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=(a,b)=>[...Array(b-a+1)].map((_,i)=>a+i);
const near=(a,n,min=0)=>{const c=mix([a-1,a+1,a-2,a+2,a+3].filter(x=>x>=min)).slice(0,n-1);return mix([a,...c]).map(String)};
const cs=(s,l)=>l?s:s.toLocaleUpperCase('nb');
const MAKE={
 tel:l=>mix(l?range(9,20):range(2,10)).slice(0,N).map(n=>({t:T().qTel,v:{k:'items',n,p:pick(['fisk','eple','egg','ball','sopp','sau'])},o:near(n,3+l,1),a:String(n)})),
 sum:l=>{const seen=new Set,r=[];while(r.length<N){const m=r.length%2,x=[rnd(3,10),rnd(8,20),rnd(20,100),rnd(100,1000)][l],y=l==0?rnd(1,x-1):l==1?rnd(2,Math.min(9,x-1)):rnd(5,x-5);
  const q=m?[x,y]:[x-y,y],k=q+'|'+m;if(seen.has(k))continue;seen.add(k);const a=m?x-y:x;
  r.push({t:T().qSum,s:`${q[0]} ${m?T().minus:T().plus} ${q[1]}`,v:{k:'sum',a:q[0],b:q[1],op:m?'−':'+',help:!l,dots:l<2},...(l<2?{o:near(a,3+l)}:{k:'tal'}),a:String(a)})}return r},
 gonge:l=>{const seen=new Set,r=[];while(r.length<N){const d=l>2&&r.length%2,a=l>2?rnd(2,10):pick([2,3,4,5,10]),b=rnd(2,10),k=[a,b,d]+'';if(seen.has(k))continue;seen.add(k);
  r.push({t:T().qSum,s:d?`${a*b} ${T().delt} ${a}`:`${a} ${T().gong} ${b}`,v:{k:'sum',a:d?a*b:a,b:d?a:b,op:d?':':'·'},k:'tal',a:String(d?b:a*b)})}return r},
 max:l=>range(1,N).map(i=>{let o;if(l){const d=rnd(1,8),e=rnd(d+1,9);o=[d*10+e,e*10+d];while(o.length<4){const x=rnd(11,99);o.includes(x)||o.push(x)}}else o=mix(range(1,20)).slice(0,3);
  const lo=i%2==0;return{t:lo?T().qMin:T().qMax,v:{k:'none'},o:mix(o).map(String),a:String(Math[lo?'min':'max'](...o))}}),
 first:l=>mix(Object.keys(WORDS).filter(w=>!SILENT[S.sp].includes(w))).slice(0,N).map(w=>{const a=W(w)[0];
  return{t:T().qFirst,s:W(w),w,v:{k:'pic',p:w},o:mix([a,...mix([...'abefhikmnoprstå'].filter(x=>x!=a)).slice(0,2+l)]).map(x=>cs(x,l)),a:cs(a,l)}}),
 build:l=>mix(Object.keys(WORDS).filter(w=>l?W(w).length>3:W(w).length<5)).slice(0,N).map(w=>{const a=cs(W(w),l),x=l?[pick([...'aeimnorst'].filter(c=>!a.includes(c)))]:[];
  let o;do o=mix([...a,...x]);while(o.join('').startsWith(a));return{t:T().qBuild,s:W(w),v:{k:'pic',p:w},b:1,o,a}}),
 read:l=>mix(Object.keys(WORDS)).slice(0,N).map(w=>{const a=W(w),sc=x=>(x[0]==a[0]?-2:0)+Math.abs(x.length-a.length)+Math.random()*2.500;
  const c=Object.keys(WORDS).filter(x=>x!=w).map(x=>[sc(W(x)),W(x)]).sort((p,q)=>p[0]-q[0]).slice(0,2+l).map(x=>x[1]);
  return{t:T().qRead,v:{k:'pic',p:w},o:mix([a,...c]).map(x=>cs(x,l)),a:cs(a,l)}})
};
/* Spel som appen lagar sjølv, med kva trinn dei gjeld for */
const GAMES=[['tel','matematikk',1,2,pic('eple')],['sum','matematikk',1,4,'<span>+ −</span>'],['max','matematikk',1,2,'<span>3 &lt; 8</span>'],['gonge','matematikk',3,5,'<span>3 · 4</span>'],
 ['first','norsk',1,2,'<span>Aa</span>'],['build','norsk',1,2,'<span>s-o-l</span>'],['read','norsk',1,2,pic('bok')]];
const FAG=['matematikk','norsk','engelsk','samfunnsfag','naturfag'],FAGPIC={matematikk:'eple',norsk:'bok',engelsk:'ball',samfunnsfag:'hus',naturfag:'tre'};

/* ---------- Innhald frå filer: innhald/trinn-1.json til trinn-7.json ---------- */
const DATA={};
const load=n=>DATA[n]??=fetch(`innhald/trinn-${n}.json`).then(r=>r.ok?r.json():Promise.reject()).then(d=>d.sett||[]).catch(()=>{delete DATA[n];return[]});
const tx=x=>typeof x=='string'?x:x?.[S.sp]??x?.nn??'';
const usable=s=>s.oppgaver.filter(q=>!q.maal||q.maal==S.sp);
const fromSet=s=>mix(usable(s)).slice(0,N).map(q=>{
 const r={t:tx(q.sporsmal),les:q.les,f:tx(q.forklaring),v:{k:'none'}};
 if(q.type=='val'){const a=q.alternativ.map(tx);return{...r,o:mix(a),a:a[q.fasit]}}
 if(q.type=='tal')return{...r,k:'tal',a:String(q.fasit).replace('.',',').replace('-','−'),e:tx(q.eining)};
 if(q.type=='rekkjefolgje'){const a=q.element.map(tx);let o;do o=mix(a);while(a.length>1&&o.join('|')==a.join('|'));return{...r,k:'rekk',o,a}}
 if(q.type=='par'){const a=q.par.map(p=>p.map(tx));return{...r,k:'par',l:mix(a.map(p=>p[0])),o:mix(a.map(p=>p[1])),a}}
 return null}).filter(Boolean);

/* ---------- Tilstand ---------- */
const KEY='lundeleik';let S={tr:1,sp:'nn',st:{},snd:true},g=null,timer=0;
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const app=document.getElementById('app'),live=document.getElementById('live'),dlg=document.getElementById('adult'),$=q=>app.querySelector(q);

/* ---------- Lyd ---------- */
const syn=window.speechSynthesis;let ac;
const voiceFor=l=>{const v=syn?.getVoices()||[],f=r=>v.find(x=>r.test(x.lang));return l=='en'?f(/^en.GB/i)||f(/^en/i):l=='nn'?f(/^nn/i)||f(/^(nb|no)/i):f(/^(nb|no)/i)||f(/^nn/i)};
const canSay=()=>{const q=g?.qs[g.i];return!!voiceFor(q?.les?.sprak||S.sp)};
syn?.addEventListener?.('voiceschanged',()=>{const b=document.getElementById('say');if(b&&g)b.hidden=!canSay();const l=document.getElementById('lesT');if(l&&g)l.hidden=canSay()});
const speak=(s,l=S.sp)=>{const v=voiceFor(l);if(!v)return;syn.cancel();const u=new SpeechSynthesisUtterance(s);u.voice=v;u.lang=v.lang;u.rate=.85;syn.speak(u)};
const hush=()=>syn?.cancel();
const tone=(fs,d=.13)=>{if(!S.snd)return;try{ac??=new(window.AudioContext||window.webkitAudioContext);ac.resume();fs.forEach((f,i)=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*d;o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(.16,t);v.gain.exponentialRampToValueAtTime(.001,t+d*2);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d*2)})}catch{}};
const sayQ=()=>{const q=g.qs[g.i];if(q.les)speak(q.les.tekst,q.les.sprak);else speak(q.t+(q.s?' … '+q.s:''))};
const sndBtn=()=>`<button class="round" id="snd" aria-label="${S.snd?T().soundOn:T().soundOff}">${S.snd?I.ear:I.off}</button>`;
const bindSnd=()=>$('#snd').onclick=()=>{S.snd=!S.snd;save();if(!S.snd)hush();$('#snd').outerHTML=sndBtn();bindSnd();$('#snd').focus()};

/* ---------- Skjermar ---------- */
const seg=(id,label,a,on)=>`<div class="lv ${id}" role="group" aria-label="${label}">${a.map(([k,x])=>`<button id="${id}${k}" aria-pressed="${k==on}">${x}</button>`).join('')}</div>`;
let sets=[];
async function home(){
 const tr=S.tr;draw();const d=await load(tr);
 if(!g&&tr==S.tr&&d!==sets){sets=d;draw()}
}
function draw(){
 const f=document.activeElement?.id,tile=(id,ic,cls)=>`<button class="tile ${cls}" id="t-${esc(id)}"><span class="ic" aria-hidden="true">${ic}</span><b></b>${stars(S.st[id+'-'+S.tr]||0)}</button>`;
 const here=sets.filter(s=>usable(s).length);
 const secs=FAG.map(fag=>[fag,GAMES.filter(x=>x[1]==fag&&S.tr>=x[2]&&S.tr<=x[3]),here.filter(s=>s.fag==fag)]).filter(x=>x[1].length+x[2].length);
 app.innerHTML=`<header class="scene">${SCENE}<div class="top"><div><h1>${T().title}</h1><p>${T().tag}</p></div>${sndBtn()}</div></header>
 <div class="home"><div class="picks"><div class="pk"><span>${T().level}</span>${seg('tr',T().level,[1,2,3,4,5,6,7].map(x=>[x,x]),S.tr)}</div>${seg('sp',T().lang,[['nn','Nynorsk'],['nb','Bokmål']],S.sp)}</div>
 <div class="subj">${secs.map(([fag,a,b])=>`<section class="${a.length?'wide':''}"><h2>${T()[fag]}</h2><div class="tiles">${a.map(x=>tile(x[0],x[4],'')).join('')}${b.map(s=>tile(s.id,pic(FAGPIC[fag]),'set')).join('')}</div></section>`).join('')}</div>
 ${here.length?'':`<p class="soon">${T().soon}</p>`}
 <button class="adult" id="ad">${T().adult}</button></div>`;
 app.querySelectorAll('.tile').forEach(b=>{const id=b.id.slice(2);b.querySelector('b').textContent=GAMES.some(x=>x[0]==id)?T()[id]:tx(here.find(s=>s.id==id).tittel);b.onclick=()=>location.hash=id});
 [1,2,3,4,5,6,7].forEach(i=>$('#tr'+i).onclick=()=>{S.tr=i;sets=[];save();home()});
 ['nn','nb'].forEach(l=>$('#sp'+l).onclick=()=>{S.sp=l;save();setLang();draw()});
 $('#ad').onclick=adult;bindSnd();if(f)document.getElementById(f)?.focus({preventScroll:true});
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const setLang=()=>document.documentElement.lang=S.sp;
function adult(){
 dlg.innerHTML=`<h2 id="ah">${T().adult}</h2>${T().adultT.map(x=>`<p>${x}</p>`).join('')}${voiceFor(S.sp)?'':`<p>${T().noVoice}</p>`}<div class="row"><button class="btn" id="rs">${T().reset}</button><button class="btn main" id="cl">${T().close}</button></div>`;
 dlg.querySelector('#rs').onclick=e=>{S.st={};save();e.target.textContent=T().resetDone;home()};
 dlg.querySelector('#cl').onclick=()=>dlg.close();dlg.showModal();
}
function visual(v){
 if(v.k=='pic')return`<div class="pic">${pic(v.p)}</div>`;
 if(v.k=='items')return`<div class="items">${range(1,v.n).map(i=>`<button class="${i>5&&i<11&&v.n>10?'ten':''}" aria-label="${i}">${pic(v.p)}</button>`).join('')}</div>`;
 if(v.k=='sum')return`<div class="sum">${v.a} ${v.op} ${v.b}</div>${v.dots?`<div class="grp" id="help" ${v.help?'':'hidden'} aria-hidden="true">${v.op!='+'?range(1,v.a).map(i=>`<span class="${i>v.a-v.b?'gone':''}">${pic('fisk')}</span>`).join(''):pic('fisk').repeat(v.a)+'<span>+</span>'+pic('fisk').repeat(v.b)}</div>`:''}`;
 return'';
}
const HINT={rekk:'hRekk',par:'hPar'};
function play(){
 const q=g.qs[g.i],btn=(x,c='')=>`<button class="opt ${c}">${esc(x)}</button>`,long=q.o?.some(x=>[...x].length>7);
 const body=q.k=='tal'?`<div class="num"><output id="num"></output><span>${esc(q.e||'')}</span></div><div class="pad">${[1,2,3,4,5,6,7,8,9,/^−/.test(q.a)?'−':'',0,/,/.test(q.a)||q.e!=null?',':''].map(x=>x===''?'<i></i>':`<button class="opt" data-n="${x}">${x}</button>`).join('')}<button class="opt del" data-n="del" aria-label="${T().del}">⌫</button><button class="opt ok" data-n="ok">OK</button></div>`
  :q.k=='par'?`<div class="pairs"><div>${q.l.map(x=>btn(x,'L')).join('')}</div><div>${q.o.map(x=>btn(x,'R')).join('')}</div></div>`
  :`${q.b?'<div class="slots"></div>':''}<div class="opts ${q.b?'build':q.k=='rekk'||long?'text':''}">${q.o.map(x=>btn(x)).join('')}</div>`;
 app.innerHTML=`<div class="game"><div class="bar"><button class="round" id="bk" aria-label="${T().back}">${I.back}</button><h2>${esc(g.name)}</h2>${sndBtn()}</div>
 <section class="play"><div class="ask"><h3 tabindex="-1" class="${q.t.length>45?'lg':''}">${esc(q.t)}</h3><button class="round" id="say" aria-label="${T().listen}" ${canSay()?'':'hidden'}>${I.ear}</button></div>
 ${q.les?`<p id="lesT" class="hint" lang="${esc(q.les.sprak)}" ${canSay()?'hidden':''}>${esc(q.les.tekst)}</p>`:''}${HINT[q.k]?`<p class="hint">${T()[HINT[q.k]]}</p>`:''}
 ${visual(q.v)}${body}<p class="msg"></p></section>
 <div class="perch"><svg class="rock" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60V26Q100 2 210 12t190 10v38z" fill="#5f9e4a"/><path d="M0 60V44q200-20 400-4v20z" fill="#447a34"/></svg><div class="bird">${bird(g.i)}</div></div></div>`;
 $('#bk').onclick=()=>location.hash='';$('#say').onclick=sayQ;bindSnd();
 app.querySelectorAll('.items button').forEach(b=>b.onclick=()=>b.classList.toggle('hit'));
 app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>q.k=='tal'?key(b.dataset.n):q.k=='par'?match(b,q):answer(b,q));
 if(q.b)slots(q);
 scrollTo(0,0);$('.ask h3').focus({preventScroll:true});if(S.snd)sayQ();
}
const slots=q=>$('.slots').innerHTML=[...q.a].map((c,i)=>`<span class="${i==g.pos?'now':''}">${i<g.pos?c:''}</span>`).join('');
const tell=s=>{$('.msg').textContent=s;live.textContent=s};
function wrong(b){
 if(!g.miss){g.miss=1;g.err++}
 tone([220,196]);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
 const h=$('#help');if(h)h.hidden=false;tell(pick(T().no));
}
function right(q,x){
 g.lock=1;hush();tone([523,659,784]);tell(pick(T().ok)+(q.w?' '+x+' – '+cs(W(q.w),S.tr-1):''));
 const p=$('.bird');p.innerHTML=bird(g.i+1,1);p.classList.add('hop');
 if(!q.f){timer=setTimeout(next,1600);return}
 const e=document.createElement('p'),n=document.createElement('button');e.className='why';e.textContent=q.f;n.className='btn main';n.id='nx';n.textContent=T().next;n.onclick=next;
 $('.play').append(e,n);n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'});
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
 g.done=g.err<2?3:g.err<4?2:1;const k=g.id+'-'+g.tr;S.st[k]=Math.max(S.st[k]||0,g.done);save();end();
}
function end(){
 app.innerHTML=`<section class="end"><h2 tabindex="-1">${T().endH}</h2><div class="fam"><div class="kid">${kid}</div><div class="hop">${bird(6)}</div></div>${stars(g.done)}<p>${T().endP}</p><div class="row"><button class="btn main" id="ag">${T().again}</button><button class="btn" id="hm">${T().home}</button></div></section>`;
 $('#ag').onclick=()=>start(g.id);$('#hm').onclick=()=>location.hash='';
 scrollTo(0,0);$('.end h2').focus({preventScroll:true});tone([523,659,784,1047],.16);if(S.snd)speak(T().endH+' '+T().endP);
}
async function start(id){
 clearTimeout(timer);const game=GAMES.some(x=>x[0]==id&&S.tr>=x[2]&&S.tr<=x[3]),set=game?null:(await load(S.tr)).find(s=>s.id==id);
 if(location.hash.slice(1)!=id)return;
 const qs=game?MAKE[id](S.tr-1):set?fromSet(set):[];
 if(!qs.length){location.hash='';g=null;home();return}
 g={id,tr:S.tr,sp:S.sp,name:game?T()[id]:tx(set.tittel),qs,i:0,pos:0,miss:0,err:0,lock:0};play()}
function route(){clearTimeout(timer);hush();if(dlg.open)dlg.close();const id=location.hash.slice(1);if(id)start(id);else{g=null;home();scrollTo(0,0)}}
addEventListener('hashchange',route);
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({g}));
const boot=d=>{if(d?.g?.qs&&d.g.id==location.hash.slice(1)){g=d.g;S.tr=g.tr;S.sp=g.sp;g.pos=0;if(g.done)end();else if(g.lock)next();else play()}else route()};
setLang();
hot?.ready?hot.ready(boot):boot(hot?.data);
if('serviceWorker'in navigator&&!window.claude&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
