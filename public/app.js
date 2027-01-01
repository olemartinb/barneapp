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
const FAG={norsk:{d:'M5 75A45 45 0 0 1 95 75z',y:56},matematikk:{d:'M10 10H90V90H10z',y:45},engelsk:{d:'M50 5A45 45 0 1 1 49.9 5z',y:46},samfunnsfag:{d:'M50 8L96 90H4z',y:66},naturfag:{d:'M10 90V45A35 35 0 0 1 45 10H90V55A35 35 0 0 1 55 90z',y:48},kroppsoving:{d:'M30 10H70L95 50L70 90H30L5 50z',y:46},
 krle:{d:'M50 90C14 64 4 50 8 32C13 10 38 8 50 28C62 8 87 10 92 32C96 50 86 64 50 90z',y:44},musikk:{d:'M50 6C76 6 80 30 82 52L95 82H5L18 52C20 30 24 6 50 6z',y:50},
 mathelse:{d:'M50 24C34 10 6 18 8 50C10 78 32 96 50 88C68 96 90 78 92 50C94 18 66 10 50 24z',y:54,x:'<path d="M50 22C48 2 62 -6 78 -4C78 12 66 22 50 22z" fill="#00976E"/>'},kunst:{d:'M50 6L63 36L95 39L71 60L78 92L50 75L22 92L29 60L5 39L37 36z',y:52}};
const FORM={...FAG,verda:{d:FAG.engelsk.d,y:44,x:'<path d="M20 30Q30 12 46 16q8 6-2 13-4 9-13 9-3 10-11 6-5-6 0-14zM60 24q14-6 24 8 8 14 4 24-10 2-13-7-12-2-16-12-4-8 1-13zM34 60q14-4 20 6 2 10-8 16-2 8-7 7-8-12-5-29z" fill="#2FBF71"/>'}};
/* Kloss med tjukn, lys ovanfrå og avrunda hjørne. #lys er definert i index.html. */
const shape=(f,eyes,c='')=>{const p=(x,y,fill)=>`<path transform="translate(5 ${y}) scale(.9)" d="${FORM[f].d}" fill="${fill}" stroke="${fill}" stroke-width="9" stroke-linejoin="round" ${x}/>`,h=f=='norsk'?'0 22 100 72':'0 0 100 110';
 return`<svg class="shape ${c}" viewBox="${h}" aria-hidden="true">${p('style="fill:color-mix(in srgb,var(--on) 68%,#000);stroke:color-mix(in srgb,var(--on) 68%,#000)"',12,'currentColor')}${p('',4,'var(--on)')}${FORM[f].x?`<g transform="translate(5 4) scale(.9)">${FORM[f].x}</g>`:''}<path transform="translate(5 4) scale(.9)" d="${FORM[f].d}" fill="url(#lys)"/>${eyes?`<g transform="translate(50 ${FORM[f].y*.9+4})"><g class="eyes" style="animation-delay:-${(Math.random()*5).toFixed(1)}s"><circle cx="-13" r="9.5" fill="#fff"/><circle cx="13" r="9.5" fill="#fff"/><g class="pu"><circle cx="-13" r="5" fill="#16161F"/><circle cx="13" r="5" fill="#16161F"/><circle cx="-11.5" cy="-1.8" r="1.6" fill="#fff"/><circle cx="14.5" cy="-1.8" r="1.6" fill="#fff"/></g></g></g>`:''}</svg>`};
/* Slottet som barnet byggjer, kloss for kloss nedanfrå */
const B='#3553FF',Y='#FFC61A',RD='#F04A2A',PK='#FFA9D0',GR='#00976E';
const CASTLE=[['M10 92h40v20H10z',B],['M150 92h40v20h-40z',B],['M50 92h32v20H50zM118 92h32v20h-32z',Y],['M10 72h40v20H10z',B],['M150 72h40v20h-40z',B],['M50 72h32v20H50zM118 72h32v20h-32z',Y],['M82 72h36v26a18 18 0 0 0-36 0z',Y],['M10 72l20-34 20 34z',RD],['M150 72l20-34 20 34z',RD],['M70 52h60v20H70z',PK],['M70 32h60v20H70z',PK],['M70 32a30 30 0 0 1 60 0z',GR]];
/* Pynt på delar som er bygde: nummeret på delen → teikning */
const flaggS=(x,y,c)=>`<path d="M${x} ${y}V${y-15}" stroke="#16161F" stroke-width="2" stroke-linecap="round"/><path d="M${x+1} ${y-15}l12 4-12 4z" fill="${c}"/>`,vindu=(x,y)=>`<path d="M${x-4.5} ${y+6}v-7a4.5 4.5 0 0 1 9 0v7z" fill="#16161F" fill-opacity=".72"/>`;
const PYNT={2:'<path d="M84 112V98a16 16 0 0 1 32 0v14z" fill="#7A4A2B"/><path d="M100 82v30" stroke="#16161F" stroke-opacity=".4" stroke-width="1.5"/>',3:vindu(30,82),4:vindu(170,82),7:flaggS(30,39,Y),8:flaggS(170,39,Y),9:vindu(86,62)+vindu(114,62),11:flaggS(100,3,RD)+'<circle cx="100" cy="19" r="5" fill="#FFF3CF"/>'};
const castle=(n,from=n)=>`<svg class="castle" viewBox="6 -14 188 127" role="img" aria-label="${T().castle(n,CASTLE.length)}">${CASTLE.map(([d,c],i)=>i<n?`<g ${i>=from?`class="np" style="animation-delay:${.3+(i-from)*.3}s"`:''}>${i==2?PYNT[2]:''}<path d="${d}" fill="${c}" stroke="#16161F" stroke-opacity=".28" stroke-width="1.5" stroke-linejoin="round"/><path d="${d}" fill="url(#lys)"/>${i==2?'':PYNT[i]||''}</g>`:`<path d="${d}" fill="#fff" fill-opacity=".3" stroke="#fff" stroke-width="1.3" stroke-dasharray="4 3" stroke-linejoin="round"/>`).join('')}</svg>`;
/* Landskapet bak slottet. Dag for dei yngste og natt for dei eldste, med fargane i stil.css. */
const LAND_BAK=`<svg class="bak" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="sky"><path transform="translate(-22 14)" d="M268 62a15 15 0 0 1 28-8 12 12 0 0 1 20 8 9 9 0 0 1-2 18h-44a9 9 0 0 1-2-18z"/><path class="lsky" d="M76 104a10 10 0 0 1 19-5 8 8 0 0 1 13 5 6 6 0 0 1-1 12H77a6 6 0 0 1-1-12z"/></g><g class="stj"><circle cx="236" cy="30" r="1.8"/><circle cx="262" cy="84" r="2.2"/><circle cx="348" cy="34" r="1.8"/><circle cx="330" cy="96" r="1.6"/><circle cx="118" cy="92" r="1.6"/><circle cx="30" cy="36" r="1.8"/></g><path class="h1" d="M0 190q60-62 132-22 60-58 140-10 66-48 128 6v136H0z"/><path class="h2" d="M0 222q110-44 214-20 104-22 186 12v86H0z"/></svg>`;
/* p er delar i alt. Når eit slott er ferdig, byrjar barnet på eit nytt. */
const slott=p=>{const nr=Math.max(0,Math.ceil(p/CASTLE.length)-1);return{nr:nr+1,n:p-nr*CASTLE.length}};
const hero=(p,from,txt)=>{const s=slott(p),f=slott(from);return`<div class="hero">${LAND_BAK}${txt||s.nr>1?`<p>${txt||''}${s.nr>1?`<small>${T().slott(s.nr)}</small>`:''}</p>`:''}${castle(s.n,f.nr==s.nr?f.n:0)}</div>`};

/* ---------- Oppgåver ---------- */
const T=()=>TEXT[S.sp],W=id=>WORDS[id]?.[S.sp];
const N=6,rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rnd(0,a.length-1)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=(a,b)=>[...Array(b-a+1)].map((_,i)=>a+i);
const near=(a,n,min=0)=>{const c=mix([a-1,a+1,a-2,a+2,a+3].filter(x=>x>=min)).slice(0,n-1);return mix([a,...c]).map(String)};
const cs=(s,l)=>l?s:s.toLocaleUpperCase('nb');
/* ONE lagar éi oppgåve ut frå få verdiar, så ho kan byggjast opp att når ho kjem til repetisjon. GEN vel verdiane til ein ny runde. */
const calc=(a,op,b)=>op=='+'?a+b:op=='−'?a-b:op==':'?a/b:a*b;
const ONE={
 tel:(l,n)=>({t:T().qTel,v:{k:'items',n:+n,p:pick(['fisk','eple','egg','ball','sopp','sau'])},o:near(+n,3+l,1),a:String(n)}),
 sum:(l,x,op,y)=>{const a=calc(+x,op,+y);return{t:T().qSum,v:{k:'sum',a:+x,b:+y,op,help:!l,dots:l<2&&Math.max(+x,a)<=20},...(l<2?{o:near(a,3+l)}:{k:'tal'}),a:String(a)}},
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
/* l er trinnet frå 0, n er nivået til barnet, 0 (lett) til 4 (vanskeleg). n=2 er det vanlege for trinnet. */
const ordliste=(l,n,a)=>{a=mix(a).sort((x,y)=>W(x).length-W(y).length);const fra=Math.round((a.length-9)*Math.min(1,n*.18+l*.28));return mix(a.slice(Math.max(0,fra),Math.max(0,fra)+9)).slice(0,N).map(w=>[w])};
const GEN={
 tel:(l,n)=>mix(range(...[[1,6],[2,8],[2,10],[5,14],[9,20],[11,20],[13,20]][l*2+n])).slice(0,N).map(n=>[n]),
 sum:(l,n)=>many(i=>{const[a,b]=[[[2,5],[3,7],[3,10],[6,15],[8,20]],[[4,10],[6,15],[8,20],[21,50],[30,99]],[[10,40],[20,60],[20,100],[60,200],[100,500]],[[20,100],[50,300],[100,1000],[500,3000],[1000,9999]]][l][n],x=rnd(a,b),
  y=b<=20?rnd(l&&x>9?2:1,l?Math.min(9,x-1):x-1):l==1&&n<4?rnd(2,9):rnd(5,x-5);return i%2?[x,'−',y]:[x-y,'+',y]}),
 gonge:(l,n)=>many(i=>{const a=pick((l>2?[[2,3,5,10],[2,3,4,5,6,10],range(2,10),[4,6,7,8,9],range(3,9)]:[[2,10],[2,5,10],[2,3,4,5,10],[3,4,5,6],[6,7,8,9]])[n]),b=l>2&&n>3?rnd(11,15):rnd(2,10);return l>2&&i%2?[a*b,':',a]:[a,'·',b]}),
 max:(l,n)=>range(1,N).map(i=>{let o;if(l){if(n<1)o=mix(range(1,30)).slice(0,4);else if(n<3){const m=n>1?9:5,d=rnd(1,m-1),e=rnd(d+1,m);o=[d*10+e,e*10+d];while(o.length<4){const x=rnd(11,m*11);o.includes(x)||o.push(x)}}
   else{const[a,b,c]=mix(range(1,9));o=[a*100+b*10+c,a*100+c*10+b,b*100+a*10+c,n>3?a*100+b*10+(c%9+1):c*100+b*10+a]}}else o=mix(range(1,[8,12,20,50,99][n])).slice(0,3);return[i%2?'max':'min',...o]}),
 first:(l,n)=>ordliste(l,n,Object.keys(WORDS).filter(w=>!SILENT[S.sp].includes(w))),
 build:(l,n)=>ordliste(l,n,Object.keys(WORDS)),
 read:(l,n)=>ordliste(l,n,Object.keys(WORDS))
};
/* Spel som appen lagar sjølv, med kva trinn dei gjeld for */
const GAMES=[['tel','matematikk',1,2,pic('eple')],['sum','matematikk',1,4,'<span>+ −</span>'],['max','matematikk',1,2,'<span>3 &lt; 8</span>'],['gonge','matematikk',3,5,'<span>3 · 4</span>'],
 ['first','norsk',1,2,'<span>Aa</span>'],['build','norsk',1,2,'<span>s-o-l</span>'],['read','norsk',1,2,pic('bok')]];
/* ---------- Innhald frå filer: innhald/trinn-1.json til trinn-7.json ---------- */
const DATA={};
const LASTA={};
/* fag-N.json har lesetekstane og KRLE, musikk, mat og helse, kunst og handverk. Manglar éi fil, blir ho prøvd på nytt neste gong. */
const load=n=>DATA[n]??=Promise.all(['trinn','fag'].map(f=>fetch(`innhald/${f}-${n}.json`).then(r=>r.ok?r.json():Promise.reject()).then(d=>ENGELSK.registrer(d.sett||[])).catch(()=>{delete DATA[n];return[]}))).then(d=>LASTA[n]=d.flat());
const tx=x=>typeof x=='string'?x:x?.[S.sp]??x?.nn??'';
const usable=s=>s.oppgaver.filter(q=>!q.maal||q.maal==S.sp);
const fromFile=(q,l=2)=>{
 const r={t:tx(q.sporsmal),f:tx(q.forklaring),h:q.hjelp?.map(tx),v:{k:'none'}};
 if(q.type=='val'){const a=q.alternativ.map(tx),f=a[q.fasit],o=mix(a),x=l<1&&o.length>3?o.find(y=>y!=f):null;/* lettaste nivå: eitt feil svar mindre */return{...r,o:o.filter(y=>y!==x),a:f}}
 if(q.type=='tal')return{...r,k:'tal',a:String(q.fasit).replace('.',',').replace('-','−'),e:tx(q.eining)};
 if(q.type=='rekkjefolgje'){const a=q.element.map(tx);let o;do o=mix(a);while(a.length>1&&o.join('|')==a.join('|'));return{...r,k:'rekk',o,a}}
 if(q.type=='par'){const a=q.par.map(p=>p.map(tx));return{...r,k:'par',l:mix(a.map(p=>p[0])),o:mix(a.map(p=>p[1])),a}}
 if(q.type=='rorsle')return{...r,k:'ror',v:{k:'ikon',i:q.ikon},s:q.sekund||0,a:''};
 return null};

/* ---------- Verda: flagg, land og hovudstader. innhald/land.json har [kode, verdsdel, nynorsk, bokmål, hovudstad, med i hovudstadspelet] ----------
   Spela gjeld alle trinn, så nøkkelen i S.rep og S.feil har trinn 0. S.kan: landkode → 1 for flagget, 2 for hovudstaden, 3 for begge. */
let LAND=[],landL;
const landa=()=>landL??=fetch('innhald/land.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>LAND=d).catch(()=>{landL=null});
const SPEL=['v-flagg','v-land','v-by'],REG=['eu','as','af','na','sa','oc'],bit=m=>m=='v-by'?2:1;
const landNamn=x=>x[S.sp=='nn'?2:3],iReg=(r,m)=>LAND.filter(x=>(r=='alle'||x[1]==r)&&(m!='v-by'||x[5]));
const flagg=(k,alt='')=>`<img class="flagg" src="flagg/${k}.svg" alt="${alt}" width="160" height="120" loading="lazy">`;
const kanTal=(d,r,m)=>iReg(r,m).filter(x=>(d.kan?.[x[0]]||0)&bit(m)).length;
const verdQ=(m,k)=>{
 const x=LAND.find(y=>y[0]==k);if(!x||m=='v-by'&&!x[5])return null;
 const lik=['nl','lu'],o=mix([x,...mix(iReg(x[1],m).filter(y=>y!=x&&!(lik.includes(k)&&lik.includes(y[0])))).slice(0,S.tr<3||nivaa('0|'+m)<1?2:3)]),n=landNamn(x),f=n+(x[4]?`. ${T().by}: ${x[4]}.`:'.');
 return m=='v-land'?{t:T().qLand+' '+n,v:{k:'none'},img:1,o:o.map(y=>y[0]),a:k,vis:n,f}
  :m=='v-flagg'?{t:T().qFlagg,v:{k:'flagg',c:k},o:o.map(landNamn),a:n,f,h:[T().hBok(n[0])]}
  :{t:T().qBy,v:{k:'flagg',c:k,n},o:o.map(y=>y[4]),a:x[4],f,h:[T().hBok(x[4][0])]}};
/* Ein aktivitet ut frå id: eit spel om verda (v-flagg-eu), eller noko på trinnet */
const akt=id=>{const m=/^(v-(?:flagg|land|by))(?:-(alle|eu|as|af|na|sa|oc))?$/.exec(id);
 const t=leik.akt(id);if(t)return t;
 return m?{id,fag:'verda',m:m[1],r:m[2]||'alle',ic:'',st:0,name:T()[m[1]]+(m[2]?': '+T().reg[m[2]]:'')}:acts().find(x=>x.id==id)};

/* ---------- Repetisjon ----------
   S.rep: «trinn|aktivitet|verdiar» → [dag, steg]. Ei oppgåve barnet bomma på, kjem att neste dag.
   Går ho bra då, kjem ho att etter to veker, og går ho bra igjen, er ho lært. */
const day=()=>{const d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
/* Oppgåvesetta har berre seks oppgåver kvar, så dei deler nivå med resten av faget på trinnet: «5|fag-norsk» */
const nivKey=(tr,id)=>{const s=(tr==S.tr?sets:LASTA[tr])?.find(x=>x.id==id);return tr+'|'+(s?'fag-'+s.fag:id)};
const nivaa=k=>NIV.av(S.niv[k]),nivaFor=(tr,id)=>nivaa(nivKey(tr,id));
/* Passar ikkje oppgåva for nivået til barnet? Då kan ei frå eit anna sett i same fag ta plassen. */
const passar=(n,l)=>!n||Math.abs(n-NIV.midt[l])<=1;
const bytte=(id,l,har)=>{const s=sets.find(x=>x.id==id);return s.tekst?[]:mix(sets.filter(x=>x!=s&&!x.tekst&&x.fag==s.fag).flatMap(x=>usable(x).filter(q=>q.niva&&Math.abs(q.niva-NIV.midt[l])<=.5).map(q=>[x.id,q.id]))).filter(x=>!har.has([S.tr,...x].join('|')))};
const make=(id,args)=>{
 const a=akt(id);if(!a)return null;
 if(a.t)return{...leik.lag(a.t,args),key:['0',a.t,...args].join('|'),fag:a.fag,name:a.name};
 if(a.m){const q=verdQ(a.m,args[0]);return q&&{...q,key:['0',a.m,args[0]].join('|'),fag:a.fag,name:a.name}}
 const set=sets.find(s=>s.id==id),raw=set&&usable(set).find(q=>q.id==args[0]),q=set?raw&&{...fromFile({...raw,hjelp:raw.hjelp||set.hjelp},nivaFor(S.tr,id)),n:raw.niva}:{...ONE[id](S.tr-1,...args),h:HJELP.spel(S.sp,id,args,W(args[0])||'')};
 return q?{...q,les:set?.tekst&&id,key:[S.tr,id,...args].join('|'),fag:a.fag,name:a.name}:null};
const fresh=id=>{const set=sets.find(s=>s.id==id);const n=nivaFor(S.tr,id);return set?NIV.sorter(usable(set),n).map(q=>[q.id]):GEN[id]?.(S.tr-1,n)||[]};
const due=id=>Object.entries(S.rep).filter(([k,r])=>{const[t,i]=k.split('|');return r[0]<=day()&&(t==S.tr||t=='0')&&(!id||i==id)})
 .sort((a,b)=>a[1][0]-b[1][0]).map(([k])=>{const[,i,...a]=k.split('|'),q=make(i,a);return q&&{...q,rep:1}}).filter(Boolean);
/* Ein runde: opptil tre oppgåver til repetisjon, resten nye */
const verdRunde=a=>{const alle=iReg(a.r,a.m),rang=x=>LAND.findIndex(y=>y[1]==x[1]),idx=x=>LAND.indexOf(x)-rang(x);
 const d=due(a.m).filter(q=>alle.some(x=>x[0]==q.key.split('|')[2])).slice(0,3),att=alle.filter(x=>!d.some(q=>q.key.endsWith('|'+x[0]))),kan=x=>(S.kan[x[0]]||0)&bit(a.m);
 /* Dei mest kjende først. Eitt land barnet kan frå før, er alltid med. */
 const nye=mix(att.filter(x=>!kan(x)).sort((x,y)=>idx(x)-idx(y)).slice(0,9)),gamle=mix(att.filter(kan)),n=N-d.length,g1=gamle.slice(0,Math.max(1,n-nye.length));
 return mix([...d,...[...g1,...nye].slice(0,n).map(x=>make(a.m,[x[0]]))])};
/* Øv på feila: det barnet har svart feil på og ikkje klart sidan */
const ovRunde=()=>mix(Object.entries(S.feil).filter(([k,f])=>!f[1]&&(k[0]==S.tr||k[0]=='0')).sort((a,b)=>b[1][0]-a[1][0]).slice(0,12).map(([k])=>{const[,i,...a]=k.split('|');return make(i,a)}).filter(Boolean)).slice(0,N);
/* Eit sett: opptil to oppgåver som er for lette eller for vanskelege, blir bytte ut */
const settRunde=(id,nye)=>{const l=nivaFor(S.tr,id),har=new Set(nye.map(q=>q.key)),b=bytte(id,l,har);let n=0;
 return nye.map(q=>{if(n>1||!b.length||passar(q.n,l))return q;n++;const[i,...a]=b.pop();return make(i,a)||q})};
const round=(id,all)=>{if(id=='ov')return ovRunde();const a=akt(id);if(a.m)return verdRunde(a);
 if(a.t){const x=leik.runde(a,due);return mix([...x.d,...x.nye.map(y=>make(a.t,y))])}
 const d=due(all?'':id).slice(0,3),has=d.map(q=>q.key);
 const nye=fresh(id).map(a=>make(id,a)).filter(q=>q&&!has.includes(q.key)).slice(0,N-d.length);
 return mix([...d,...sets.some(s=>s.id==id)?settRunde(id,nye):nye])};
const learn=(k,ok)=>{const r=S.rep[k];
 if(!ok)S.rep[k]=[day()+1,0];else if(r&&r[0]<=day()){if(r[1])delete S.rep[k];else S.rep[k]=[day()+14,1]}};
/* ---------- Kva barnet svarar ----------
   S.feil: same nøkkel som S.rep → [gonger feil, klart etterpå (0/1), siste dag, siste feilsvar].
   S.svar: «trinn|aktivitet» → [rundar, rette på første forsøk, oppgåver]. */
const loggFeil=(k,x)=>{S.feil[k]=[(S.feil[k]?.[0]||0)+1,0,day(),String(x||'').slice(0,40)];
 const a=Object.entries(S.feil);if(a.length>300)delete S.feil[a.sort((p,q)=>q[1][1]-p[1][1]||p[1][2]-q[1][2])[0][0]];save()};
const loggSvar=(q,ok)=>{S.sist=day();if(q.k!='ror'){const k=q.key.split('|',2).join('|'),v=S.svar[k]??=[0,0,0];v[1]+=ok?1:0;v[2]++;const nk=nivKey(...q.key.split('|'));S.niv[nk]=NIV.steg(S.niv[nk],ok);leik.svar(q.key,ok)}
 if(ok&&S.feil[q.key])S.feil[q.key][1]=1;
 const[t,m,k]=q.key.split('|');if(t=='0'&&SPEL.includes(m)){const n=(S.kan[k]||0)&~bit(m)|(ok?bit(m):0);if(n)S.kan[k]=n;else delete S.kan[k]}};

/* ---------- Dagens tre: tre korte rundar i ulike fag, og så ferdig for i dag ---------- */
const plan=()=>{
 if(S.dag?.d==day()&&S.dag.tr==S.tr)return S.dag;
 const a=mix(acts()).sort((x,y)=>x.st-y.st),p=a.filter((x,i)=>a.findIndex(y=>y.fag==x.fag)==i),q=[...p,...a.filter(x=>!p.includes(x))].slice(0,3);
 return q.length<3?null:S.dag={d:day(),tr:S.tr,p:q.map(x=>x.id),n:0}};

/* ---------- Tilstand ---------- */
/* Alt ligg på eininga. ALLE er alle barna, og S er barnet som spelar no. På lærarsida og i lærarlenkjer er S ein gjest som ikkje blir lagra. */
const KEY='lundeleik',barn=x=>({tr:1,sp:'nn',st:{},rep:{},feil:{},svar:{},kan:{},sist:0,dag:null,niv:{},gt:{},tent:null,verd:[],namn:'',fig:'norsk',...x});
let ALLE={cur:0,snd:true,barn:[],kl:[]},S,g=null,timer=0,nyBrukar=false;
try{nyBrukar=!localStorage.getItem(KEY);const d=JSON.parse(localStorage.getItem(KEY)||'{}');
 if(Array.isArray(d.barn)&&d.barn.length)ALLE={...ALLE,...d,barn:d.barn.map(barn)};
 else{const{snd=true,...x}=d;ALLE={cur:0,snd,barn:[barn(x)],kl:[]}}}catch{}
if(!ALLE.barn.length)ALLE.barn=[barn()];
const me=()=>S=ALLE.barn[ALLE.cur]??ALLE.barn[ALLE.cur=0];me();
const skriv=()=>{try{localStorage.setItem(KEY,JSON.stringify(ALLE))}catch{}};
const save=()=>{if(S.nett&&!S.gjest){S.nett.d=(S.nett.d||0)+1;seinare(S)}skriv()};

/* ---------- Lagring på nett (src/worker.js) ----------
   Berre når ein vaksen har slått det på, eller læraren har gitt ein kode. b.nett: k = kode, v = versjon på nettet, d = endringar som ikkje er sende.
   Namnet blir aldri sendt. */
const api=async(m,p,k,b,keepalive)=>{const r=await fetch('api/'+p,{method:m,keepalive,headers:k?{authorization:'Bearer '+k}:{},body:b&&JSON.stringify(b)});
 if(!/json/.test(r.headers.get('content-type')))throw Error('api');return{s:r.status,...await r.json()}};
const NETT=['tr','sp','fig','st','rep','feil','svar','kan','sist','dag','niv','gt','tent','verd'];
const pakk=b=>Object.fromEntries(NETT.map(k=>[k,b[k]]));
const ta=(b,d)=>{for(const k of NETT)if(d[k]!=null)b[k]=d[k]};
/* Har barnet spela på to einingar samstundes, tek vi vare på det beste frå begge */
const flett=(b,d)=>{const m=(k,f)=>{for(const[i,x]of Object.entries(d[k]||{}))b[k][i]=b[k][i]==null?x:f(b[k][i],x)};
 m('st',Math.max);m('rep',(x,y)=>x[0]<=y[0]?x:y);m('kan',(x,y)=>x|y);m('svar',(x,y)=>x[2]>=y[2]?x:y);m('feil',(x,y)=>x[2]>y[2]||x[2]==y[2]&&x[0]>=y[0]?x:y);b.sist=Math.max(b.sist,d.sist||0);
 m('niv',(x,y)=>Math.round((x+y)/2));m('gt',Math.max);if(d.tent!=null)b.tent=Math.max(b.tent||0,d.tent);
 /* Kvar byggjeplass: den som det er mest på */
 if(d.verd?.length==3)b.verd=b.verd.length==3?b.verd.map((p,i)=>BV.brukt([d.verd[i]])>BV.brukt([p])?d.verd[i]:p):d.verd};
const iGang=new WeakSet,ventar=new Map;
const seinare=(b,ms=12e3)=>{if(!ventar.has(b))ventar.set(b,setTimeout(()=>send(b),ms))};
async function send(b,slutt){
 clearTimeout(ventar.get(b));ventar.delete(b);const n=b.nett;if(!n?.d||iGang.has(b))return;iGang.add(b);
 try{for(let i=0;i<3&&n.d;i++){const d=n.d,r=await api('PUT','brukar',n.k,{v:n.v,data:pakk(b)},slutt);
  if(r.s==200){n.v=r.v;if(n.d==d)n.d=0}else if(r.s==409){n.v=r.v;if(r.data)flett(b,r.data)}else{if(r.s==404&&b.nett==n)delete b.nett;break}}
  skriv()}catch{}iGang.delete(b);if(b.nett==n&&n.d&&!slutt)seinare(b,6e4)}
async function hent(b){
 const n=b.nett;if(!n||iGang.has(b)||Date.now()-(henta.get(b)||0)<3e4)return;henta.set(b,Date.now());iGang.add(b);let nytt=0;
 try{const r=await api('GET','brukar',n.k);
  if(r.s==404&&b.nett==n)delete b.nett;else if(r.s==200&&r.v!=n.v){n.v=r.v;if(r.data){if(n.d)flett(b,r.data);else ta(b,r.data);nytt=1}}skriv()}catch{}
 iGang.delete(b);if(n.d)send(b);if(nytt&&S==b&&!g&&!dlg.open&&!location.hash.slice(1))route()}
const henta=new WeakMap;
document.addEventListener('visibilitychange',()=>{for(const b of ALLE.barn)if(document.hidden)send(b,1);else if(b==S)hent(b)});
addEventListener('online',()=>ALLE.barn.forEach(b=>send(b)));
const KODE=s=>s.toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[^0-9A-Z]/g,''),visKode=k=>k.match(/.{1,4}/g).join('-');
const apiFeil=s=>T().apiFeil[s]||T().apiFeil[0];
/* Hent eit barn med kode. Gir feiltekst, eller tomt når det gjekk bra. */
async function medKode(kode){
 const k=KODE(kode),har=ALLE.barn.findIndex(b=>b.nett?.k==k);if(har>=0){ALLE.cur=har;skriv();me();return''}
 if(k.length!=12)return apiFeil(404);let r;try{r=await api('GET','brukar',k)}catch{return apiFeil(0)}if(r.s!=200)return apiFeil(r.s);
 const o=ALLE.barn[0],tom=ALLE.barn.length==1&&!o.namn&&!o.nett&&!o.sist&&!Object.keys(o.st).length;if(!tom&&ALLE.barn.length>5)return T().fullt;
 const b=barn(tom?o:{sp:ALLE.barn[ALLE.cur].sp});b.nett={k,v:r.v,klasse:r.klasse,d:r.data?0:1};if(r.data)ta(b,r.data);
 if(tom)ALLE.barn[0]=b;else ALLE.barn.push(b);ALLE.cur=ALLE.barn.indexOf(b);henta.set(b,Date.now());skriv();me();if(b.nett.d)seinare(b,0);return''}
const app=document.getElementById('app'),live=document.getElementById('live'),dlg=document.getElementById('adult'),$=q=>app.querySelector(q);
/* Les opp ei melding (HTML) for skjermlesaren. Meldingar som kjem tett, blir slått saman. I ein dialog må ho liggje inne i dialogen. */
const sei=(()=>{let k=[],t;return s=>{k.push(s);clearTimeout(t);const e=()=>dlg.open&&dlg.querySelector('.dsei')||live;e().textContent='';t=setTimeout(()=>{e().innerHTML=k.join(' ');k=[]},90)}})();

/* ---------- Lyd ---------- */
let ac;
const tone=(fs,d=.13)=>{if(!ALLE.snd)return;try{ac??=new(window.AudioContext||window.webkitAudioContext);ac.resume();fs.forEach((f,i)=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*d;o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(.16,t);v.gain.exponentialRampToValueAtTime(.001,t+d*2);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d*2)})}catch{}};
/* ---------- Skjermar ---------- */
let sets=[],lastFag='';
const swap=f=>document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!('roleg'in document.documentElement.dataset)&&app.childElementCount&&!document.hidden?document.startViewTransition(f).ready.catch(()=>{}):f();
const young=()=>S.tr<=3,size=()=>young()?'liten':'stor';
/* Alle aktivitetane på trinnet: spela appen lagar sjølv, og oppgåvesetta frå filene */
const acts=()=>[...GAMES.filter(x=>S.tr>=x[2]&&S.tr<=x[3]).map(x=>({id:x[0],fag:x[1],ic:x[4],name:T()[x[0]]})),...sets.filter(s=>usable(s).length).map(s=>({id:s.id,fag:s.fag,ic:s.ikon?`<span class="em">${esc(s.ikon)}</span>`:'',name:tx(s.tittel)}))].map(a=>({...a,st:S.st[a.id+'-'+S.tr]||0}));
/* Kor mange slottsdelar barnet har bygd. Nemnaren er fast for kvart trinn (spela og sju sett), så nytt innhald aldri riv noko ned. */
const built=()=>Math.ceil(acts().reduce((n,x)=>n+x.st,0)/((GAMES.filter(x=>S.tr>=x[2]&&S.tr<=x[3]).length+7)*3)*CASTLE.length);
const inFag=f=>acts().filter(a=>a.fag==f);
const target=f=>{const a=inFag(f);return a.length==1?a[0].id:'fag-'+f};
const parent=f=>inFag(f).length>1?'fag-'+f:'';
const go=h=>{if(location.hash.slice(1)==h)route();else location.hash=h};
function home(){
 const all=acts(),fag=Object.keys(FAG).filter(f=>all.some(a=>a.fag==f));
 const n=built(),p=plan(),b=slott(n),ferdig=p?.n>2;
 const topp=`<header class="hd"><button class="kven" id="tr">${shape(S.fig,1,S.fig+' fig')}<span><b>${esc(S.namn)||T().title}</b> <small>${S.tr}. trinn</small><span class="sr">. ${T().who}</span></span>${ico('<path d="m6 9 6 6 6-6"/>')}</button><button class="vaks" id="ad">${T().adult}</button></header>`;
 const dag=p?`<${ferdig?'div':'button'} class="go" id="go"><b>${ferdig?T().dagDone:T().dag}<small>${ferdig?T().dagBye:T().dagSub}</small></b><span class="bl" role="img" aria-label="${T().dagN(p.n)}">${[0,1,2].map(i=>`<i class="${i<p.n?'on':''}"></i>`).join('')}</span></${ferdig?'div':'button'}>`:'';
 const tile=f=>{const a=inFag(f),sum=a.reduce((m,x)=>m+x.st,0);
  return`<button class="ft ${f}" data-f="${f}">${shape(f,young()).replace('<svg','<svg'+(f==lastFag?' style="view-transition-name:fagform"':''))}<b>${{samfunnsfag:T().samfunn,kunst:'Kunst'}[f]||T()[f]}</b>${young()?'':`<span class="pr" role="img" aria-label="${T().blocks(sum,a.length*3)}"><i style="width:${Math.round(100*sum/(a.length*3))}%"></i></span>`}</button>`};
 app.innerHTML=`<div class="page heim ${size()}">${topp}<main><h1 class="sr">${T().title}</h1><section class="borg">${LAND_BAK}<div class="bt"><b>${T().yours}</b><small>${b.nr>1?T().slott(b.nr)+': ':''}${T().blocks(b.n,CASTLE.length)}</small></div>${castle(b.n)}${dag}</section>
 <section class="faga"><h2>${T().velFag}</h2><div class="bento">${fag.map(tile).join('')}${LAND.length?`<button class="ft verda" id="vd">${shape('verda',young())}<span><b>${T().verda}</b><small>${T().verdaT}</small></span></button>`:''}</div></section></main></div>`;
 meny('');
 app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{app.querySelectorAll('.shape').forEach(x=>x.style.viewTransitionName='');b.querySelector('.shape').style.viewTransitionName='fagform';lastFag=b.dataset.f;go(target(lastFag))});
 $('#tr').onclick=who;$('#ad').onclick=adult;if($('#vd'))$('#vd').onclick=()=>go('verda');if(p&&!ferdig)$('#go').onclick=()=>go('dagens');
}
/* Menyen nedst på sidene der barnet vel kva det vil gjere */
const MENY=[['','<path d="M4 11l8-7 8 7v9h-5.500v-5a2.500 2.500 0 0 0-5 0v5H4z"/>'],['trening','<path d="M7 4v7M3.500 7.500h7M14 7.500h6.500M4.500 15l5 5M9.500 15l-5 5M14 15.800h6.500M14 19.500h6.500"/>'],['bygg','<path d="M3 13h8v7H3zM13 13h8v7h-8zM8 4h8v7H8z"/>'],['saman','<circle cx="8" cy="8" r="3.500"/><circle cx="17" cy="9.500" r="2.800"/><path d="M2 20c0-4 2.500-6 6-6s6 2 6 6M16.500 15c3 0 5 1.800 5 5"/>']];
const meny=id=>{const p=app.querySelector('.page');p.classList.add('medm');p.insertAdjacentHTML('beforeend',`<nav class="meny" aria-label="${T().meny}">${MENY.map(([h,d],i)=>`<button data-m="${h}" ${h==id?'aria-current="page"':''}>${ico(d)}<span>${T().menyN[i]}</span></button>`).join('')}</nav>`);
 p.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>go(b.dataset.m))};
/* Faner øvst på ei side, så kvar del får plass utan rulling. Valet blir hugsa til appen blir lukka. */
const FANE={};
const faner=(id,namn)=>`<div class="sp faner" role="group">${namn.map((x,i)=>`<button data-fane="${i}" aria-pressed="${i==(FANE[id]||0)}">${x}</button>`).join('')}</div>`;
const fanerPaa=(id,vis)=>app.querySelectorAll('[data-fane]').forEach(b=>b.onclick=()=>{FANE[id]=+b.dataset.fane;vis();app.querySelector(`[data-fane="${FANE[id]}"]`).focus()});
function fagPage(f){
 const les=inFag(f).filter(a=>lesSett(a.id)),ov=inFag(f).filter(a=>!lesSett(a.id)),to=les.length&&ov.length;
 app.innerHTML=`<div class="page fagbg ${size()} ${f}"><header class="top"><button class="ib" id="bk" aria-label="${T().back}">${I.back}</button><div class="fh">${shape(f,young())}<h1>${T()[f]}</h1></div></header><main class="in">
 ${to?faner('fag',[T().ovingar,T().lesH]):''}<div class="acts">${(to?FANE.fag?les:ov:inFag(f)).map((a,i)=>`<button class="act" style="--i:${i}" id="t-${esc(a.id)}"><span class="ic" aria-hidden="true">${a.ic||pic({matematikk:'ball',norsk:'bok',engelsk:'bil',samfunnsfag:'hus',naturfag:'tre',kroppsoving:'ball'}[f])}</span><span><b>${mk(a.name,a.fag)}</b>${blocks(a.st)}</span></button>`).join('')}</div></main></div>`;
 meny();fanerPaa('fag',()=>fagPage(f));$('#bk').onclick=()=>go('');app.querySelectorAll('.act').forEach(b=>b.onclick=()=>go(b.id.slice(2)));
}
const TRF=['norsk','matematikk','engelsk','samfunnsfag','naturfag','norsk','matematikk'];
const trs=n=>`<div class="trs">${TRF.map((f,i)=>`<button type="button" class="${f}" aria-label="${i+1}. trinn" aria-pressed="${n==i+1}">${i+1}</button>`).join('')}</div>`;
/* Kven spelar, og på kva trinn */
function who(){
 dlg.innerHTML=`<div class="dh"><h2 id="ah">${T().who}</h2><button class="lukk" aria-label="${T().close}">${ico('<path d="M6 6l12 12M18 6 6 18"/>')}</button></div><div class="kids">${ALLE.barn.map((b,i)=>`<button class="kid" data-i="${i}" aria-pressed="${i==ALLE.cur}">${shape(b.fig,1,b.fig+' fig')}<b>${esc(b.namn)||T().kid(i+1)}</b><small>${b.tr}. trinn</small></button>`).join('')}</div>
 <h3>${T().pickTr}</h3>${trs(S.tr)}<h3>${T().lang}</h3><div class="sp" role="group" aria-label="${T().lang}">${[['nn','Nynorsk'],['nb','Bokmål']].map(([k,x])=>`<button id="sp${k}" aria-pressed="${k==S.sp}">${x}</button>`).join('')}</div>
 <div class="btns"><button class="btn alt" id="ed">${T().edit}</button>${ALLE.barn.length<6?`<button class="btn alt" id="nw">${T().addKid}</button>`:''}<button class="btn alt" id="kd">${T().harKode}</button><button class="btn alt" id="vs">${T().visH}</button></div>`;
 dlg.querySelector('.lukk').onclick=()=>dlg.close();['nn','nb'].forEach(l=>dlg.querySelector('#sp'+l).onclick=()=>{S.sp=l;save();setLang();home();who();dlg.querySelector('#sp'+l).focus()});
 dlg.querySelectorAll('.kid').forEach(b=>b.onclick=()=>{ALLE.cur=+b.dataset.i;save();me();setLang();dlg.close();route()});
 dlg.querySelectorAll('.trs button').forEach((b,i)=>b.onclick=()=>{S.tr=i+1;save();dlg.close();route()});
 dlg.querySelector('#vs').onclick=SK.visForm;dlg.querySelector('#kd').onclick=()=>kodeForm(T().harKode,T().kodeT,medKode,()=>{setLang();dlg.close();go('')});dlg.querySelector('#ed').onclick=()=>kidForm(S);if(dlg.querySelector('#nw'))dlg.querySelector('#nw').onclick=()=>kidForm();
 if(!dlg.open)dlg.showModal();
}
function kidForm(b){
 const used=ALLE.barn.map(x=>x.fig),k=b?{...b}:barn({sp:S.sp,fig:Object.keys(FAG).find(f=>!used.includes(f))||'norsk'});
 dlg.innerHTML=`<form><h2 id="ah">${b?T().edit:T().addKid}</h2><label>${T().kidName}<input id="nm" maxlength="14" autocomplete="off" value="${esc(k.namn)}"></label><h3>${T().kidFig}</h3><div class="figs">${Object.keys(FAG).map((f,i)=>`<button type="button" data-f="${f}" aria-label="${T().fig(i+1)}" aria-pressed="${f==k.fig}">${shape(f,1,f+' fig')}</button>`).join('')}</div>
 ${b?'':`<h3>${T().pickTr}</h3>${trs(k.tr)}`}<div class="btns"><button class="btn">${T().saveKid}</button><button type="button" class="btn alt" id="cl">${T().cancel}</button>${b&&ALLE.barn.length>1?`<button type="button" class="btn alt" id="rm">${T().rmKid}</button>`:''}</div></form>`;
 const one=(q,f)=>dlg.querySelectorAll(q).forEach((x,i,all)=>x.onclick=()=>{f(x,i);all.forEach(y=>y.setAttribute('aria-pressed',y==x))});
 one('.figs button',x=>k.fig=x.dataset.f);one('.trs button',(x,i)=>k.tr=i+1);
 dlg.querySelector('form').onsubmit=e=>{e.preventDefault();k.namn=dlg.querySelector('#nm').value.trim();
  if(b){b.namn=k.namn;b.fig=k.fig}else ALLE.cur=ALLE.barn.push(k)-1;save();me();setLang();dlg.close();route()};
 dlg.querySelector('#cl').onclick=who;
 const rm=dlg.querySelector('#rm');if(rm)rm.onclick=()=>{if(!rm.dataset.ok){rm.dataset.ok=1;rm.textContent=b.nett?T().rmSureNett:T().rmSure;sei(rm.textContent);return}
  send(b);
  ALLE.barn.splice(ALLE.barn.indexOf(b),1);ALLE.cur=0;save();me();setLang();dlg.close();route()};
}
/* Teksten som HTML. I engelskfaget er engelske ord merkte med lang="en" (engelsk.js). */
const mk=ENGELSK.mk;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const setLang=()=>{document.documentElement.lang=S.sp;SK.vising()};
function adult(){
 dlg.innerHTML=`<h2 id="ah">${T().adult}</h2><details class="om"><summary>${T().om}</summary>${T().adultT.map(x=>`<p>${x}</p>`).join('')}</details><div class="btns"><button class="btn" id="fr">${T().framgang}</button><button class="btn" id="la">${T().teach}</button><button class="btn alt" id="sn">${ALLE.snd?T().soundOn:T().soundOff}</button><button class="btn alt" id="rs">${T().reset}</button><button class="btn alt" id="cl">${T().close}</button></div>`;
 sikker(dlg.querySelector('#rs'),()=>{Object.assign(S,{st:{},rep:{},feil:{},svar:{},kan:{},dag:null,niv:{},gt:{},tent:null,verd:[]});save();dlg.querySelector('#rs').textContent=T().resetDone;sei(T().resetDone);home()});
 dlg.querySelector('#fr').onclick=()=>{dlg.close();go('framgang')};
 dlg.querySelector('#la').onclick=()=>{dlg.close();go('laerar')};
 dlg.querySelector('#sn').onclick=e=>{ALLE.snd=!ALLE.snd;skriv();e.target.textContent=ALLE.snd?T().soundOn:T().soundOff;sei(e.target.textContent)};
 dlg.querySelector('#cl').onclick=()=>dlg.close();SK.vaksne();dlg.showModal();
}
/* To trykk for det som ikkje kan gjerast om */
const sikker=(b,f)=>b.onclick=()=>{if(b.dataset.ok){delete b.dataset.ok;f()}else{b.dataset.ok=1;b.textContent=T().sikker;sei(T().sikker)}};
function kodeForm(h,t,f,etter){
 dlg.innerHTML=`<form><h2 id="ah">${h}</h2><p>${t}</p><label>${T().kode}<input id="kk" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" aria-describedby="kf"></label><p class="feilm" id="kf" role="alert"></p><div class="btns"><button class="btn">${T().opne}</button><button type="button" class="btn alt" id="cl">${T().cancel}</button></div></form>`;
 dlg.querySelector('#cl').onclick=()=>dlg.close();
 dlg.querySelector('form').onsubmit=async e=>{e.preventDefault();const b=e.submitter||dlg.querySelector('.btn'),m=dlg.querySelector('.feilm');b.disabled=true;m.textContent=T().ventar;const x=await f(dlg.querySelector('#kk').value);b.disabled=false;if(!m.isConnected)return;const kk=dlg.querySelector('#kk');if(x){m.textContent=x;kk.setAttribute('aria-invalid','true');kk.focus()}else etter()};
 if(!dlg.open)dlg.showModal();dlg.querySelector('#kk').focus();
}

/* ---------- Verda ---------- */
function verdPage(r){
 const i=r?SPEL.map((m,i)=>`<button class="act" style="--i:${i}" data-h="${m}-${r}"><span class="ic" aria-hidden="true">${m=='v-by'?pic('hus'):`<img src="flagg/${m=='v-land'?'jp':'no'}.svg" alt="">`}</span><span><b>${T()[m]}</b>${T().avN(kanTal(S,r,m),iReg(r,m).length)}</span></button>`)
  :['alle',...REG].map((x,i)=>`<button class="act" style="--i:${i}" data-h="verda-${x}"><span class="ic" aria-hidden="true">${iReg(x).length}</span><span><b>${T().reg[x]}</b>${T().kanN(kanTal(S,x,'v-flagg'),kanTal(S,x,'v-by'))}</span></button>`);
 app.innerHTML=`<div class="page fagbg ${size()} verda"><header class="top"><button class="ib" id="bk" aria-label="${T().back}">${I.back}</button><div class="fh">${shape('verda',young())}<h1>${r?T().reg[r]:T().verda}</h1></div></header><main class="in">${r?faner('verda',[T().spela,T().alleLand]):''}${r&&FANE.verda?'':`<div class="acts">${i.join('')}</div>`}
 ${r&&FANE.verda?`<p>${T().alleLandT}</p><div class="landa">${iReg(r).map(x=>[x,landNamn(x)]).sort((a,b)=>a[1].localeCompare(b[1],'nb')).map(([x,n])=>`<button data-k="${x[0]}">${flagg(x[0])}<b>${esc(n)}</b><small>${esc(x[4]||T().omstridd)}</small></button>`).join('')}</div>`:''}</main></div>`;
 meny();fanerPaa('verda',()=>verdPage(r));$('#bk').onclick=()=>go(r?'verda':'');app.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>go(b.dataset.h));
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const x=LAND.find(y=>y[0]==b.dataset.k);
  dlg.innerHTML=`<div class="stortflagg">${flagg(x[0])}</div><h2 id="ah">${esc(landNamn(x))}</h2><p>${T().by}: <b>${esc(x[4]||T().omstridd)}</b><br>${T().verdsdel}: <b>${T().reg[x[1]]}</b></p><div class="btns"><button class="btn" id="cl">${T().close}</button></div>`;
  dlg.querySelector('#cl').onclick=()=>dlg.close();dlg.showModal()});
}

/* ---------- Framgang: same vising for barnet sine foreldre og for læraren ---------- */
const lastFor=ds=>Promise.all([landa(),...new Set(ds.flatMap(d=>d?[...Object.keys(d.feil||{}),...Object.keys(d.svar||{})].map(k=>+k[0]):[]))].map(n=>n>0&&n<8?load(n):n));
/* Bygg oppgåva att frå nøkkelen, slik at ein vaksen kan lese henne */
const vis=key=>{const[tr,id,...a]=key.split('|'),o=S,os=sets;
 try{S=barn({tr:+tr||o.tr,sp:o.sp,gjest:1});sets=LASTA[tr]||[];const q=make(id,a);if(!q)return null;
  const v=q.v,x=v.txt?v.txt:v.k=='sum'?`${v.a} ${v.op} ${v.b}`:v.k=='pic'?`(${W(v.p)})`:v.k=='flagg'?v.n||'':id=='max'?`(${q.o.join(', ')})`:'';
  return{tr:+tr,id,fag:q.fag,name:q.name,t:(q.t+' '+x).trim(),ah:q.fag=='engelsk'?ENGELSK.del(q.a):'',flagg:v.k=='flagg'?v.c:q.img?q.a:'',a:q.vis??(Array.isArray(q.a)?q.a.map(p=>Array.isArray(p)?p.join(' – '):p).join(q.k=='par'?', ':' → '):q.a)}}catch{return null}finally{S=o;sets=os}};
const settNamn=(tr,id)=>{if(tr=='0'){const a=leik.akt(id);return SPEL.includes(id)?{fag:'verda',name:T()[id]}:a&&{fag:a.fag,name:T()[id]}}const m=GAMES.find(x=>x[0]==id);if(m)return{fag:m[1],name:T()[id]};const s=LASTA[tr]?.find(x=>x.id==id);return s&&{fag:s.fag,name:tx(s.tittel)}};
const pst=(a,b)=>Math.round(100*a/b);
const perFag=d=>{const r={};for(const[k,v]of Object.entries(d?.svar||{})){const[tr,id]=k.split('|'),n=settNamn(tr,id);if(!n||!v[2])continue;const f=r[n.fag]??={ok:0,n:0,s:[]};f.ok+=+v[1];f.n+=+v[2];f.s.push([mk(n.name,n.fag),tr,+v[0],pst(v[1],v[2]),d.niv?.[nivKey(tr,id)]==null||id=='g'||+v[2]<6?'':T().nivaa[NIV.av(+d.niv[nivKey(tr,id)])]])}return Object.keys(FORM).filter(f=>r[f]).map(f=>[f,r[f]])};
const naar=d=>{const n=day()-d;return!d?T().aldri:n<=0?T().iDag:n==1?T().iGaar:T().dagar(n)};
const oppg=(x,ekstra='')=>`<li>${x.flagg?flagg(x.flagg):''}<div><small>${T()[x.fag]} · ${mk(x.name,x.fag)}${x.tr?` · ${x.tr}. trinn`:''}</small><b>${mk(x.t,x.fag)}</b><span>${T().rett}: <b>${x.ah||esc(x.a)}</b>${ekstra}</span></div></li>`;
function syn(d){
 const f=perFag(d),e=Object.entries(d?.feil||{}).map(([k,v])=>[vis(k),v]).filter(x=>x[0]),att=e.filter(x=>!x[1][1]).sort((a,b)=>b[1][0]-a[1][0]||b[1][2]-a[1][2]),klart=e.length-att.length;
 if(!f.length&&!e.length)return`<p>${T().ingenting}</p>`;
 return`<h2>${T().forste}</h2>${f.map(([k,v])=>`<details class="fr ${k}"><summary><b>${T()[k]}</b><span class="strek" aria-hidden="true"><i style="width:${pst(v.ok,v.n)}%"></i></span><span>${pst(v.ok,v.n)} %</span></summary><ul>${v.s.map(s=>`<li><span>${s[0]}${+s[1]?` (${+s[1]}. trinn)`:''}${s[4]?`<small class="niv">${T().nivN(s[4])}</small>`:''}</span><span>${s[3]} %</span></li>`).join('')}</ul></details>`).join('')}
 ${Object.keys(d.kan||{}).length?`<p>${T().verda}: ${T().kanN(kanTal(d,'alle','v-flagg'),kanTal(d,'alle','v-by'))}.</p>`:''}
 <h2>${T().ovMeir}</h2>${klart?`<p>${T().klartN(klart)}</p>`:''}${att.length?`<ul class="feil">${att.slice(0,30).map(([x,v])=>oppg(x,`${v[3]?`<br>${T().svarte}: ${x.fag=='engelsk'?ENGELSK.del(v[3]):esc(v[3])}`:''}<br>${T().gonger(+v[0]||1)}`)).join('')}</ul>`:`<p>${T().ingenFeil}</p>`}`;
}
const kort=(l,h,x)=>`<div class="page laerar"><header class="top"><button class="ib" id="bk" aria-label="${T().back}">${I.back}</button>${l?`<div class="sp" role="group" aria-label="${T().lang}">${[['nn','Nynorsk'],['nb','Bokmål']].map(([k,x])=>`<button data-l="${k}" aria-pressed="${k==S.sp}">${x}</button>`).join('')}</div>`:''}</header><main class="in"><h1>${h}</h1>${x}</main></div>`;
const kodeLenkje=k=>location.href.split('#')[0]+'#k-'+k;
const qrInn=(box,u)=>loadQr().then(()=>{const q=qrcode(0,'M');q.addData(u);q.make();box.innerHTML=q.createSvgTag({scalable:true,margin:4});box.firstChild.setAttribute('aria-hidden','true');box.setAttribute('role','img');box.setAttribute('aria-label',box.getAttribute('aria-label')||'QR')}).catch(()=>box.remove());
function framgang(){
 const n=S.nett,ov=ovRunde().length;
 app.innerHTML=kort(0,`${T().framgang}${S.namn?': '+esc(S.namn):''}`,`${ov?`<div class="btns v"><button class="btn" id="ov">${T().ov}</button></div>`:''}${syn(S)}
 <h2>${T().nettH}</h2>${n?`<p>${n.klasse?T().nettKlasse:T().nettPaa}</p><p class="kode">${visKode(n.k)}</p><p id="ns">${n.d?T().nettVent:T().nettOk}</p><div class="btns v"><button class="btn alt" id="nq">${T().nettQr}</button>${n.klasse?'':`<button class="btn alt" id="nd">${T().nettSlett}</button>`}</div>`
  :`${T().nettT.map(x=>`<p>${x}</p>`).join('')}<div class="btns v"><button class="btn" id="np">${T().nettLagre}</button><button class="btn alt" id="nk">${T().harKode}</button></div>`}<p class="feilm" role="alert"></p>`);
 const m=t=>{const e=$('.feilm');if(e)e.textContent=t},b=S,paa=(i,f)=>{const e=$('#'+i);if(e)f(e)};
 $('#bk').onclick=()=>go('');paa('ov',e=>e.onclick=()=>go('ov'));
 paa('np',e=>e.onclick=async()=>{e.disabled=true;m(T().ventar);try{const r=await api('POST','brukar',0,{data:pakk(b)});if(r.s!=201)throw r.s;b.nett={k:r.k,v:r.v,d:0};skriv();if(S==b&&location.hash=='#framgang')framgang()}catch(s){m(apiFeil(s));e.disabled=false}});
 paa('nk',e=>e.onclick=()=>kodeForm(T().harKode,T().kodeT,medKode,()=>{setLang();dlg.close();route()}));
 paa('nq',e=>e.onclick=()=>delKode(T().nettQr,kodeLenkje(n.k)));
 paa('nd',e=>sikker(e,async()=>{try{const r=await api('DELETE','brukar',n.k);if(r.s!=200&&r.s!=404)throw r.s;delete b.nett;skriv();if(S==b&&location.hash=='#framgang')framgang()}catch(s){m(apiFeil(s))}}));
 if(n?.d)send(b).then(()=>{if(S==b&&$('#ns'))$('#ns').textContent=b.nett?.d?T().nettVent:T().nettOk});
}

/* ---------- Klassar ----------
   ALLE.kl: klassane på denne eininga, {k: lærarkode, namn, e: {nr: namn}}. Namna blir aldri sende. */
let klD=null,lsp,ltr;
async function hentKlasse(i){
 if(i=='dome')return klD=klD?.dome&&klD.tr==S.tr?klD:dome();
 const c=ALLE.kl[i];if(!c)return null;if(klD?.c==c&&Date.now()-klD.t<3e4)return klD;
 try{const r=await api('GET','klasse',c.k);return klD=r.s==200?{c,t:Date.now(),elevar:r.elevar}:{c,t:0,s:r.s}}catch{return klD={c,t:0,s:0}}}
/* Ein oppdikta klasse, så ein lærar kan sjå korleis det ser ut */
function dome(){
 const a=acts().filter(x=>sets.find(s=>s.id==x.id)?.oppgaver[0].type!='rorsle'),q=a.flatMap(x=>mix(fresh(x.id)).slice(0,3).map(y=>make(x.id,y))),lett=q.slice(3),vond=mix(q).slice(0,3);
 return{dome:1,tr:S.tr,c:{namn:T().domeNamn,e:{}},elevar:range(1,12).map(nr=>{if(nr==11)return{nr,data:null};const svar={},feil={},ev=.5+nr%5*.1;
  for(const x of a){const n=rnd(1,4)*6;svar[S.tr+'|'+x.id]=[n/6,Math.min(n,Math.round(n*(ev+Math.random()*.25))),n]}
  for(const x of[...vond.filter(()=>Math.random()<.6),...mix(lett).slice(0,3)])feil[x.key]=[rnd(1,3),0,day()-rnd(0,6),x.o&&!Array.isArray(x.a)&&!x.b?x.o.find(o=>o!=x.a):x.k=='tal'&&/^\d+$/.test(x.a)?+x.a+1:''];
  return{nr,data:{tr:S.tr,sist:day()-(nr%4),svar,feil,kan:{}}}})}}
const elevNamn=(c,nr)=>c.e?.[nr]||T().elev(nr);
const spraak=f=>app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{S.sp=lsp=b.dataset.l;setLang();f();$(`[data-l=${S.sp}]`)?.focus()});
function klassePage(i,del){
 const D=klD,c=D?.c;if(!D){go('laerar');return}
 const att=()=>{klD=null;route()},igjen=()=>klassePage(i,del);
 if(D.s!=null){app.innerHTML=kort(1,esc(c.namn),`<p>${apiFeil(D.s)}</p><div class="btns v"><button class="btn" id="pr">${T().provIgjen}</button><button class="btn alt" id="gl">${T().gloym}</button></div>`);
  $('#bk').onclick=()=>go('laerar');spraak(igjen);$('#pr').onclick=att;sikker($('#gl'),()=>{ALLE.kl.splice(ALLE.kl.indexOf(c),1);klD=null;skriv();go('laerar')});return}
 if(del=='kodar'&&!D.dome){
  app.innerHTML=kort(1,T().kodar,`<p class="noprint">${T().kodarT}</p><div class="btns v noprint"><button class="btn" id="pr">${T().skrivUt}</button></div><div class="ark">${D.elevar.map(e=>`<div><b>${esc(elevNamn(c,e.nr))}</b><div class="qr"></div><span class="kode">${visKode(e.k)}</span></div>`).join('')}</div>`);
  app.querySelectorAll('.ark .qr').forEach((b,j)=>qrInn(b,kodeLenkje(D.elevar[j].k)));$('#bk').onclick=()=>go('klasse-'+i);spraak(igjen);$('#pr').onclick=()=>print();return}
 if(del){const e=D.elevar.find(x=>x.nr==del);if(!e){go('klasse-'+i);return}
  app.innerHTML=kort(1,esc(elevNamn(c,e.nr)),`<p>${T().sist}: ${naar(+e.data?.sist)}${e.data?` · ${+e.data.tr}. trinn`:''}</p>${syn(e.data)}${D.dome?'':`<h2>${T().innst}</h2><label class="felt">${T().elevNamn}<input id="en" maxlength="30" autocomplete="off" value="${esc(c.e[e.nr]||'')}"></label><p>${T().kode}: <span class="kode">${visKode(e.k)}</span></p><div class="btns v"><button class="btn alt" id="nq">${T().nettQr}</button><button class="btn alt" id="sl">${T().slettElev}</button></div><p class="feilm" role="alert"></p>`}`);
  $('#bk').onclick=()=>go('klasse-'+i);spraak(igjen);if(D.dome)return;
  $('#en').onchange=x=>{c.e[e.nr]=x.target.value.trim();skriv();$('h1').textContent=elevNamn(c,e.nr)};$('#nq').onclick=()=>delKode(elevNamn(c,e.nr),kodeLenkje(e.k));
  sikker($('#sl'),async()=>{try{const r=await api('DELETE','klasse?elev='+e.nr,c.k);if(r.s!=200)throw r.s;delete c.e[e.nr];skriv();klD=null;go('klasse-'+i)}catch(s){$('.feilm').textContent=apiFeil(s)}});return}
 const tal={};for(const e of D.elevar)for(const[k,v]of Object.entries(e.data?.feil||{}))if(!v[1])tal[k]=(tal[k]||0)+1;
 const vond=Object.entries(tal).filter(x=>x[1]>1).sort((a,b)=>b[1]-a[1]).map(([k,n])=>[vis(k),n]).filter(x=>x[0]).slice(0,5),akt7=D.elevar.filter(e=>e.data?.sist>day()-7).length;
 app.innerHTML=kort(1,esc(c.namn),`${D.dome?`<p class="merk">${T().domeT}</p>`:''}<p>${T().aktive(akt7,D.elevar.length)}</p>
 ${D.dome?'':`<div class="btns v"><button class="btn" id="kd">${T().kodar}</button><button class="btn alt" id="op">${T().oppdater}</button></div>`}
 <h2>${T().vanskeleg}</h2>${vond.length?`<ul class="feil">${vond.map(([x,n],j)=>oppg(x,`<br>${T().elevarFeil(n)}`).replace('</li>',`<button class="btn" data-v="${j}">${T().link}</button></li>`)).join('')}</ul>`:`<p>${T().ingenVanskeleg}</p>`}
 <h2>${T().elevar}</h2><p>${T().elevarT}</p><div class="elevar">${D.elevar.map(e=>`<button data-e="${e.nr}"><b>${esc(elevNamn(c,e.nr))}</b><small>${naar(+e.data?.sist)}</small><span>${perFag(e.data).map(([f,v])=>`<i class="${pst(v.ok,v.n)<60?'laag':''}">${T()[f]} ${pst(v.ok,v.n)} %</i>`).join('')}</span></button>`).join('')}</div>
 ${D.dome?'':`<h2>${T().innst}</h2><p>${T().laerarkode}: <span class="kode">${visKode(c.k)}</span><br>${T().laerarkodeT}</p><div class="btns v"><button class="btn alt" id="le">${T().fleire}</button><button class="btn alt" id="sk">${T().slettKlasse}</button></div><p class="feilm" role="alert"></p>`}`);
 $('#bk').onclick=()=>go('laerar');spraak(igjen);
 app.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>go(`klasse-${i}-${b.dataset.e}`));
 app.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const x=vond[b.dataset.v][0];share(x.id,x.tr||S.tr,x)});
 if(D.dome)return;const gjer=async(...a)=>{try{const r=await api(...a);if(r.s!=200)throw r.s;return 1}catch(s){$('.feilm').textContent=s==400?T().maks40:apiFeil(s)}};
 $('#kd').onclick=()=>go(`klasse-${i}-kodar`);$('#op').onclick=att;$('#le').onclick=async()=>{if(await gjer('PUT','klasse',c.k,{til:1}))att()};
 sikker($('#sk'),async()=>{if(await gjer('DELETE','klasse',c.k)){ALLE.kl.splice(ALLE.kl.indexOf(c),1);klD=null;skriv();go('laerar')}});
}
function nyKlasse(){
 dlg.innerHTML=`<form><h2 id="ah">${T().nyKlasse}</h2><p>${T().nyKlasseT}</p><label>${T().klasseNamn}<input id="kn" maxlength="20" autocomplete="off" required></label><label>${T().talElevar}<input id="ke" type="number" min="1" max="40" value="20" required></label><p class="feilm" role="alert"></p><div class="btns"><button class="btn">${T().lag}</button><button type="button" class="btn alt" id="cl">${T().cancel}</button></div></form>`;
 dlg.querySelector('#cl').onclick=()=>dlg.close();
 dlg.querySelector('form').onsubmit=async e=>{e.preventDefault();const b=dlg.querySelector('.btn'),m=dlg.querySelector('.feilm'),namn=dlg.querySelector('#kn').value.trim()||T().nyKlasse;b.disabled=true;m.textContent=T().ventar;
  try{const r=await api('POST','klasse',0,{n:+dlg.querySelector('#ke').value});if(r.s!=201)throw r.s;ALLE.kl.push({k:r.k,namn,e:{}});skriv();dlg.close();go('klasse-'+(ALLE.kl.length-1))}catch(s){m.textContent=apiFeil(s);b.disabled=false}};
 dlg.showModal();
}
async function klasseKode(s){const k=KODE(s);if(ALLE.kl.some(c=>c.k==k))return'';if(k.length!=16)return apiFeil(404);
 try{const r=await api('GET','klasse',k);if(r.s!=200)return apiFeil(r.s);ALLE.kl.push({k,namn:T().klasse+' '+(ALLE.kl.length+1),e:{}});skriv();return''}catch{return apiFeil(0)}}
/* ---------- Kompetansemål ----------
   innhald/maal.json og maal-fag.json har måla i kvar læreplan; kvart sett har koden til måla det øver på i kompetansemaal.km */
let MAAL=null,maalL;
const maala=()=>maalL??=Promise.all(['maal','maal-fag'].map(f=>fetch(`innhald/${f}.json`).then(r=>r.ok?r.json():Promise.reject()))).then(([a,b])=>MAAL={...a,sett:[...a.sett,...b.sett]}).catch(()=>{maalL=null});
const maalSteg=f=>MAAL?.sett.filter(x=>x.fag==f&&x.etter>=S.tr).sort((a,b)=>a.etter-b.etter)[0];
const kmFor=a=>sets.find(s=>s.id==a.id)?.kompetansemaal?.km||MAAL?.spel[a.id]?.[maalSteg(a.fag)?.etter]||[];
const maalFor=a=>maalSteg(a.fag)?.maal.filter(m=>kmFor(a).includes(m.km))||[];
const maalVis=a=>{const m=maalFor(a);return m.length?`<details><summary>${T().maalN(m.length)}</summary><ul>${m.map(x=>`<li>${esc(tx(x))}</li>`).join('')}</ul></details>`:''};
function maalPage(){
 const ut=Object.keys(FAG).map(f=>{const p=maalSteg(f);if(!p)return'';const as=inFag(f).map(a=>[a,kmFor(a)]),med=[],utan=[];
  for(const m of p.maal){const x=as.filter(a=>a[1].includes(m.km)).map(a=>a[0]);x.length?med.push([m,x]):utan.push(m)}
  return`<h2>${T()[f]}</h2><p>${T().maalEtter(p.plan,p.etter)} <a href="https://www.udir.no/lk20/${p.plan.toLowerCase()}/kompetansemaal-og-vurdering/${p.kv.toLowerCase()}" target="_blank" rel="noopener">${T().maalUdir}</a></p>
  <ul class="maal">${med.map(([m,x])=>`<li><b>${esc(tx(m))}</b><span class="btns">${x.map(a=>`<button class="btn" data-id="${esc(a.id)}" aria-label="${T().link}: ${esc(a.name)}">${mk(a.name,a.fag)}</button>`).join('')}</span></li>`).join('')}</ul>
  ${utan.length?`<details><summary>${T().maalUtan(utan.length)}</summary><ul>${utan.map(m=>`<li>${esc(tx(m))}</li>`).join('')}</ul></details>`:''}`}).join('');
 app.innerHTML=kort(1,T().maalH,MAAL?`<p>${T().maalT}</p>${trs(S.tr)}${ut}`:`<p>${T().maalFeil}</p>`);
 $('#bk').onclick=()=>go('laerar');spraak(maalPage);
 app.querySelectorAll('.trs button').forEach((b,i)=>b.onclick=async()=>{S.tr=ltr=i+1;const s=S,d=await load(i+1);if(S!=s||S.tr!=i+1||location.hash!='#maal')return;sets=d;maalPage();app.querySelectorAll('.trs button')[i].focus()});
 app.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>share(b.dataset.id));
}
/* ---------- For lærarar: lenkje rett til eitt oppgåvesett, utan konto ---------- */
const linkTo=(id,tr)=>location.href.split('#')[0]+`#o-${tr}-${S.sp}-${id}`;
function teacher(){
 const knapp=(id,n,x=n)=>`<button class="btn" data-id="${esc(id)}" aria-label="${T().link}: ${esc(n)}">${x==n?T().link:x}</button>`;
 app.innerHTML=kort(1,T().teach,`<h2>${T().klassar}</h2><p>${T().klassarT}</p><div class="btns v">${ALLE.kl.map((c,i)=>`<button class="btn" data-k="${i}">${esc(c.namn)}</button>`).join('')}<button class="btn ${ALLE.kl.length?'alt':''}" id="nk">${T().nyKlasse}</button><button class="btn alt" id="hk">${T().harLaerarkode}</button><button class="btn alt" id="do">${T().dome}</button></div>
 <h2>${T().ark}</h2><p>${T().arkT}</p><div class="btns v"><button class="btn alt" id="ak">${T().ark}</button></div>
 <h2>${T().lenkjer}</h2><p>${T().teachT}</p><div class="btns v"><button class="btn alt" id="ma">${T().maalH}</button></div>${trs(S.tr)}${Object.keys(FAG).filter(f=>inFag(f).length).map(f=>`<h3>${T()[f]}</h3><ul>${inFag(f).map(a=>`<li><div><span>${mk(a.name,a.fag)}</span>${maalVis(a)}</div>${knapp(a.id,a.name)}</li>`).join('')}</ul>`).join('')}
 <h3>${T().verda}</h3><ul>${['alle',...REG].map(r=>`<li class="tre"><span>${T().reg[r]}</span><span class="btns">${SPEL.map(m=>knapp(m+'-'+r,T()[m]+', '+T().reg[r],T()[m])).join('')}</span></li>`).join('')}</ul>
 <h3>${T().trening}</h3><ul>${[...['bl',2,3,4,5,6,7,8,9,10].map(x=>'g-'+x),...HR.typar].map(x=>{const a=akt(x),n=x=='g-bl'?T().g:a.name;return`<li><span>${n}</span>${knapp(x,n)}</li>`}).join('')}</ul>`);
 $('#bk').onclick=()=>go('');$('#ak').onclick=()=>go('ark');$('#ma').onclick=()=>go('maal');spraak(teacher);
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>go('klasse-'+b.dataset.k));$('#nk').onclick=nyKlasse;$('#do').onclick=()=>go('klasse-dome');
 $('#hk').onclick=()=>kodeForm(T().harLaerarkode,T().laerarkodeInn,klasseKode,()=>{dlg.close();teacher()});
 app.querySelectorAll('.trs button').forEach((b,i)=>b.onclick=async()=>{if(!await bytTrinn(i+1,'#laerar'))return;teacher();app.querySelectorAll('.trs button')[i].focus()});
 app.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>share(b.dataset.id));
}
/* Byt trinn på ei lærarside. Usant om brukaren har gått vidare medan oppgåvene lasta. */
const bytTrinn=async(n,h)=>{S.tr=ltr=n;const s=S,d=await load(n);if(S!=s||S.tr!=n||location.hash!=h)return false;sets=d;return true};
let qrLib;
const loadQr=()=>qrLib??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='qr.js';s.onload=ok;s.onerror=()=>{qrLib=null;s.remove();no()};document.head.append(s)});
const share=(id,tr=S.tr,a=akt(id))=>delKode(a.name,linkTo(id,tr),`${a.fag=='verda'?'':tr+'. trinn · '}${T()[a.fag]}`);
function delKode(h,u,t=''){
 dlg.innerHTML=`<h2 id="ah">${esc(h)}</h2><p>${t}</p><div class="qr" role="img" aria-label="${T().qr}"></div><input id="lk" readonly aria-label="${T().link}" value="${esc(u)}"><div class="btns"><button class="btn" id="cp">${T().copy}</button><button class="btn alt" id="cl">${T().close}</button></div>`;
 const inp=dlg.querySelector('#lk');qrInn(dlg.querySelector('.qr'),u);
 dlg.querySelector('#cp').onclick=async e=>{const b=e.currentTarget;let ok=true;try{await navigator.clipboard.writeText(u)}catch{inp.select();ok=document.execCommand('copy')}b.textContent=ok?T().copied:T().copyNo;sei(b.textContent)};
 dlg.querySelector('#cl').onclick=()=>dlg.close();dlg.showModal();
}
function visual(v){
 if(v.k=='rekn')return leik.visual(v);
 if(v.k=='pic')return`<div class="card pic" role="img" aria-label="${esc(W(v.p))}">${pic(v.p)}</div>`;
 if(v.k=='ikon')return`<div class="card ikon" aria-hidden="true">${esc(v.i)}</div>`;
 if(v.k=='flagg')return`<div class="flaggk">${flagg(v.c,T().flaggAlt)}${v.n?`<b>${esc(v.n)}</b>`:''}</div>`;
 if(v.k=='items')return`<div class="card items">${range(1,v.n).map(i=>`<button class="${i>5&&i<11&&v.n>10?'ten':''}" aria-label="${esc(W(v.p))} ${i}" aria-pressed="false">${pic(v.p)}</button>`).join('')}</div>`;
 if(v.k=='sum')return`<div class="sum">${v.a} ${v.op} ${v.b}</div>${v.dots?`<div class="card grp" id="help" ${v.help?'':'hidden'} aria-hidden="true">${v.op!='+'?range(1,v.a).map(i=>`<span class="${i>v.a-v.b?'gone':''}">${pic('fisk')}</span>`).join(''):pic('fisk').repeat(v.a)+'<span>+</span>'+pic('fisk').repeat(v.b)}</div>`:''}`;
 return'';
}
/* ---------- Lesetekstar: sett med feltet «tekst» ----------
   Barnet les teksten først, og kan opne han att frå kvart spørsmål, også når spørsmålet kjem til repetisjon ein annan dag. */
const lesSett=id=>sets.find(s=>s.id==id&&s.tekst);
const lesTekst=s=>`<div class="lt">${s.tekst.map(a=>`<p>${esc(tx(a))}</p>`).join('')}</div>`;
function lesSide(){
 const s=lesSett(g.id);
 app.innerHTML=`<main class="page fagbg ${size()} ${g.fag}"><header class="bar"><button class="ib" id="bk" aria-label="${T().back}">${I.back}</button></header><article class="in les"><h1 tabindex="-1"><span aria-hidden="true">${esc(s.ikon||'')}</span> ${esc(tx(s.tittel))}</h1>${lesTekst(s)}<button class="btn" id="tl">${T().lesFerdig}</button></article></main>`;
 $('#bk').onclick=()=>go(ut());$('#tl').onclick=play;scrollTo(0,0);$('h1').focus({preventScroll:true});
}
function lesDlg(id){
 const s=lesSett(id);if(!s)return;
 dlg.innerHTML=`<h2 id="ah">${esc(tx(s.tittel))}</h2>${lesTekst(s)}<div class="btns"><button class="btn" id="cl">${T().lesLukk}</button></div>`;
 dlg.querySelector('#cl').onclick=()=>dlg.close();dlg.showModal();dlg.scrollTop=0;
}
const HINT={ror:'hRor',rekk:'hRekk',par:'hPar'};
const ut=()=>g.dag||S.gjest?'':g.id=='ov'?'framgang':akt(g.id)?.t?'trening':g.fag=='verda'?'verda-'+akt(g.id).r:parent(g.fag);
function play(){
 const q=g.qs[g.i],f=q.fag,btn=(x,c='')=>`<button class="opt ${c}">${mk(x,f)}</button>`,long=q.o?.some(x=>[...x].length>7);
 const body=q.k=='ror'?`${q.s?`<div class="klokke" role="timer"><b>${q.s}</b></div>`:''}<button class="btn" id="ror">${q.s?T().start:T().rorOk}</button>`:q.k=='tal'?`<div class="num"><output id="num" aria-label="${T().svaret}"></output><span>${esc(q.e||'')}</span></div><div class="pad e${(/^−/.test(q.a)?1:0)+(/,/.test(q.a)||q.e?1:0)}">${[1,2,3,4,5,6,7,8,9,0,...(/^−/.test(q.a)?['−']:[]),...(/,/.test(q.a)||q.e?[',']:[])].map(x=>`<button class="opt" data-n="${x}">${x}</button>`).join('')}<button class="opt del ${/^−/.test(q.a)||/,/.test(q.a)||q.e?'':'w'}" data-n="del" aria-label="${T().del}">${I.del}</button><button class="opt ok" data-n="ok">OK</button></div>`
  :q.k=='par'?`<div class="pairs"><div role="group" aria-label="${T().kol[0]}">${q.l.map(x=>btn(x,'L')).join('')}</div><div role="group" aria-label="${T().kol[1]}">${q.o.map(x=>btn(x,'R')).join('')}</div></div>`
  :q.img?`<div class="opts flaggv">${q.o.map((x,i)=>`<button class="opt" data-v="${x}" aria-label="${T().flaggN(i+1)}">${flagg(x)}</button>`).join('')}</div>`
  :`<div class="opts ${q.b?'let':q.k=='rekk'||long?'text':q.o.some(x=>x.length>4)?'ord':''}">${q.o.map(x=>btn(x)).join('')}</div>`;
 app.innerHTML=`<main class="page fagbg ${size()} ${f}"><header class="bar"><button class="ib" id="bk" aria-label="${T().back}">${I.back}</button><div>${young()?'':`<span>${mk(q.name,f)}</span>`}<div class="pbs" role="img" aria-label="${T().step(g.i+1,g.qs.length)}">${g.qs.map((_,i)=>`<i class="${i<g.i?'done':i==g.i?'now':''}"></i>`).join('')}</div></div><span class="ib gap"></span></header>
 <section class="q">${q.rep?`<p class="rep">${T().rep}</p>`:''}${visual(q.v)}${q.les?`<button class="hb" id="lt"><span aria-hidden="true">📖</span> ${T().lesSjaa}</button>`:''}<h3 role="heading" aria-level="1" tabindex="-1" class="${q.t.length>45?'lg':''}">${mk(q.t,f)}</h3>
 ${HINT[q.k]?`<p class="hint">${T()[HINT[q.k]]}</p>`:''}${q.b?'<div class="slots"></div>':''}<p class="msg"></p>${q.k=='ror'?'':`<div class="hjelp"><ol hidden></ol><button class="hb" id="hj"><span aria-hidden="true">💡</span> ${T().hjelp}</button></div>`}</section>
 <section class="panel">${young()?`<div class="peek">${shape(f,1)}</div>`:''}${body}</section></main>`;
 $('#bk').onclick=()=>go(ut());
 app.querySelectorAll('.items button').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.classList.toggle('hit')));
 app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>q.k=='tal'?key(b.dataset.n):q.k=='par'?match(b,q):answer(b,q));
 if(q.les)$('#lt').onclick=()=>lesDlg(q.les);
 if(q.k=='ror')$('#ror').onclick=()=>q.s?count(q):right(q);
 if(q.k!='ror')$('#hj').onclick=()=>hjelp(q);
 if(q.b)slots(q);
 live.textContent='';scrollTo(0,0);$('.q h3').focus({preventScroll:true});
}
const slots=q=>{const e=$('.slots');e.setAttribute('role','img');e.setAttribute('aria-label',T().bokst(g.pos,q.a.length,q.a.slice(0,g.pos)));e.innerHTML=[...q.a].map((c,i)=>`<span class="${i==g.pos?'now':i<g.pos?'f':''}">${i<g.pos?c:''}</span>`).join('')};
const tell=s=>{$('.msg').textContent=s;sei(s)};
/* ---------- Hjelp steg for steg ----------
   Først stega i q.h. Så blir oppgåva gjort lettare: eitt feil svar bort, eitt par eller det neste i rekkja. Til slutt svaret.
   Stega er gratis. Viser vi svaret, tel det som feil på første forsøk, så oppgåva kjem att neste dag.
   g.hj: kor mange steg som er viste. g.lett: oppgåva er gjort lettare. g.vist: svaret er vist. */
/* Set svar inn i ei hjelpesetning, med språkmerke på svara */
const sett=(f,...a)=>{const q=g.qs[g.i];return esc(f(...a.map((_,i)=>`\u0001${i}\u0002`))).replace(/\u0001(\d)\u0002/g,(_,i)=>mk(a[i],q.fag))};
const tipsAtt=q=>g.hj<(q.h?.length||0);
const feilAtt=q=>[...app.querySelectorAll('.opts .opt:not(.no):not(.yes)')].filter(b=>(b.dataset.v||b.textContent)!=q.a);
/* s er tekst, og h er det same som HTML når noko av det er på engelsk */
const steg=(s,x='',h=mk(s,g.qs[g.i].fag))=>{const o=$('.hjelp ol');o.hidden=false;o.insertAdjacentHTML('beforeend',`<li>${h}${x}</li>`);sei(h+x);o.lastChild.scrollIntoView({block:'nearest'})};
const knapp=q=>{const b=$('#hj');if(!b)return;const seq=Array.isArray(q.a)||q.b,lett=!g.lett&&(q.k=='par'||seq?q.a.length-g.pos>1:q.k!='tal'&&feilAtt(q).length>1);
 b.hidden=!!(g.vist||g.lock);if(b.hidden&&!app.contains(document.activeElement)||b.hidden&&document.activeElement==b)$('.q h3').focus({preventScroll:true});b.lastChild.textContent=' '+(!g.hj&&!g.lett&&(tipsAtt(q)||lett)?T().hjelp:tipsAtt(q)||lett?T().hjelpMeir:T().hjelpSvar);return lett};
function hjelp(q){
 if(g.lock||g.vist)return;const lett=knapp(q),seq=q.b||q.k=='rekk';
 if(tipsAtt(q))steg(q.h[g.hj++]);
 else if(lett){g.lett=1;
  if(q.k=='par'){const p=q.a.find(p=>[...app.querySelectorAll('.pairs .L:not(.yes)')].some(b=>b.textContent==p[0]));steg('','',sett(T().hPer,...p))}
  else if(seq)steg('','',sett(T().hNeste,q.a[g.pos]));
  else{const b=pick(feilAtt(q));b.classList.add('no');b.disabled=true;steg(T().hBort)}}
 else{g.vist=1;if(!g.miss){g.miss=1;g.err++;loggFeil(q.key,'')}
  if(q.k=='par')steg(T().hSvarP,`<ul>${q.a.map(p=>`<li>${p.map(x=>mk(x,q.fag)).join(' – ')}</li>`).join('')}</ul>`);
  else if(q.k=='rekk')steg(T().hSvarR,`<ul>${q.a.map((x,i)=>`<li>${i+1}. ${mk(x,q.fag)}</li>`).join('')}</ul>`);
  else{for(const b of app.querySelectorAll('.opts .opt'))if(!q.b&&(b.dataset.v||b.textContent)==q.a)b.classList.add('vis');if(q.img)steg(T().hFlagg);else steg('','',sett(T().hSvar,q.a+(q.e?' '+q.e:'')))}}
 knapp(q);
}
/* Figuren reagerer, telefonen gir eit lite dunk der det går */
const react=c=>{const p=$('.peek');if(p){p.classList.remove('yay','nei');void p.offsetWidth;p.classList.add(c)}try{if(!('roleg'in document.documentElement.dataset))navigator.vibrate?.(c=='yay'?[18,40,18]:30)}catch{}};
const rain=n=>{const r=document.createElement('div');r.className='rain';r.setAttribute('aria-hidden','true');r.innerHTML=range(1,n).map(()=>`<i class="${pick(['','','o'])}" style="--x:${rnd(0,96)}%;--s:${rnd(16,34)}px;--f:${pick([B,Y,RD,PK,GR])};--t:${rnd(9,16)/10}s;--w:${rnd(0,30)/100}s;--v:${rnd(-400,400)}deg"></i>`).join('');app.append(r);setTimeout(()=>r.remove(),2200)};
addEventListener('pointerdown',e=>{for(const s of app.querySelectorAll('.eyes')){const b=s.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,d=Math.hypot(x,y)||1;s.style.setProperty('--ex',4*x/d+'px');s.style.setProperty('--ey',4*y/d+'px')}});
function wrong(b,x){
 if(!g.miss){g.miss=1;g.err++;loggFeil(g.qs[g.i].key,x)}
 tone([220,196]);react('nei');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
 const h=$('#help'),q=g.qs[g.i];if(h)h.hidden=false;tell(pick(T().no));if(tipsAtt(q))steg(q.h[g.hj++]);setTimeout(()=>{if(g?.qs[g.i]==q&&$('#hj'))knapp(q)});
}
function right(q,x){
 if(g.lock)return;/* to raske trykk skal telje éin gong */
 learn(q.key,!g.miss);loggSvar(q,!g.miss);save();
 g.lock=1;knapp(q);tone([523,659,784]);tell(pick(q.k=='ror'?T().okRor:T().ok)+(q.w?' '+x+' – '+cs(W(q.w),S.tr-1):''));
 $('.pbs .now').className='done new';react('yay');const rask=akt(g.id)?.t;rain(rask?6:16);
 if(!q.f){timer=setTimeout(next,rask?900:1600);return}
 const e=document.createElement('p'),n=document.createElement('button');e.className='why';e.innerHTML=mk(q.f,q.fag);sei(mk(q.f,q.fag));n.className='btn';n.id='nx';n.textContent=T().next;n.onclick=next;
 $('.panel').append(e,n);n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'});
}
/* Knapp som er brukt rett: han kan ikkje trykkjast meir */
const ferdigKnapp=(b,i)=>{b.classList.add('yes');b.setAttribute('aria-disabled','true');b.removeAttribute('aria-pressed');if(i)b.dataset.i=i};
function answer(b,q){
 if(g.lock||b.classList.contains('no')||b.classList.contains('used')||b.classList.contains('yes'))return;
 const x=b.dataset.v||b.textContent,seq=q.b||q.k=='rekk';
 if(x!=(seq?q.a[g.pos]:q.a)){wrong(b,q.img?landNamn(LAND.find(y=>y[0]==x)):x);if(!seq){b.classList.add('no');b.setAttribute('aria-disabled','true')}return}
 if(seq){g.pos++;const her=document.activeElement==b;if(q.b){b.classList.add('used');slots(q);/* Bokstaven blir borte, så fokus går til den neste */if(her)($('.opt:not(.used)')||$('.q h3')).focus({preventScroll:true})}else ferdigKnapp(b,g.pos)
  if(g.pos<q.a.length){tone([440+g.pos*60]);sei(q.b?T().bokst(g.pos,q.a.length,q.a.slice(0,g.pos)):`${g.pos}. ${mk(x,q.fag)}`);return}}
 else ferdigKnapp(b);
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
 if(!q.a.some(p=>p[0]==l.textContent&&p[1]==r.textContent)){wrong(b,l.textContent+' – '+r.textContent);return}
 g.pos++;for(const e of[l,r])ferdigKnapp(e,g.pos);
 if(g.pos<q.a.length){tone([440+g.pos*60]);sei(T().par(g.pos,q.a.length)+': '+[l,r].map(e=>mk(e.textContent,q.fag)).join(' – '))}else right(q);
}
function key(n){
 const o=$('#num'),q=g?.qs[g.i];if(!o||g.lock)return;
 if(n=='del')o.textContent=o.textContent.slice(0,-1);
 else if(n!='ok'){if(o.textContent.length<9)o.textContent+=n}
 else if(o.textContent){const v=s=>Number(s.replace(',','.').replace('−','-'));
  if(v(o.textContent)===v(q.a)){o.classList.add('yes');right(q)}else{wrong(o,o.textContent);setTimeout(()=>{if(!g?.lock&&$('#num')==o)o.textContent=''},500)}}
}
addEventListener('keydown',e=>{if(!document.getElementById('num')||dlg.open||e.ctrlKey||e.metaKey)return;
 const n=/^[0-9]$/.test(e.key)?e.key:{',':',','.':',','-':'−',Backspace:'del'}[e.key]||(e.key=='Enter'&&document.activeElement?.tagName!='BUTTON'?'ok':0);
 if(n){e.preventDefault();key(n)}});
/* Byt ut neste oppgåve når nivået har endra seg undervegs i runden. Repetisjon blir aldri bytt. */
function tilpass(){
 const q=g.qs[g.i],a=akt(g.id);if(!a||a.m||a.t=='g'||q.rep||q.les)return;
 const set=sets.some(s=>s.id==g.id),l=a.t?nivaa('0|'+a.t):nivaFor(g.tr,g.id),har=new Set(g.qs.map(x=>x.key));if(set?passar(q.n,l):l==g.niv)return;
 const ny=set?bytte(g.id,l,har):(a.t?leik.runde(a,()=>[]).nye:fresh(g.id)).map(x=>[a.t||g.id,...x]),best=ny.map(([i,...x])=>make(i,x)).find(x=>x&&!har.has(x.key));
 if(best)g.qs[g.i]=best;
}
function next(){
 clearTimeout(timer);g.i++;g.pos=g.miss=g.lock=g.hj=g.lett=g.vist=0;
 if(g.i<g.qs.length){tilpass();return play()}
 g.done=g.err<2?3:g.err<4?2:1;g.from=built();const a=akt(g.id);
 if(a&&!a.m&&!a.t){const k=g.id+'-'+g.tr;S.st[k]=Math.max(S.st[k]||0,g.done)}
 if(a){const v=S.svar[a.m||a.t?'0|'+(a.m||a.t):g.tr+'|'+g.id]??=[0,0,0];v[0]++}leik.gi(g.qs.length);if(g.dag)S.dag.n=g.dag;save();send(S);end();
}
function end(){
 const n=built(),last=g.dag==3,a=akt(g.id),fri=S.gjest||!a||a.m||a.t,h=last?T().dagDone:fri?T().endG:n>g.from&&n%CASTLE.length==0?T().endAll:T().endH;
 app.innerHTML=`<main class="page end fagbg ${size()} ${g.fag}"><h2 role="heading" aria-level="1" tabindex="-1">${h}</h2>${fri&&!g.dag?shape(g.fag,1,'stor-fig'):hero(n,g.from)}<div>${blocks(g.done)}</div><p>${last?T().dagBye:g.dag?T().dagN(g.dag):a?.m&&!S.gjest?T().avKan(kanTal(S,a.r,a.m),iReg(a.r,a.m).length,T()[a.m],T().reg[a.r]):S.gjest?T().round(g.done):''}${S.gjest?'':` ${T().fekk(g.qs.length)}`}</p><div class="btns">${last?'':`<button class="btn" id="ag">${g.dag?T().dagNext:T().again}</button>`}<button class="btn ${last?'':'alt'}" id="hm">${S.gjest?T().toApp:T().home}</button>${S.gjest?'':`<button class="btn alt" id="tb">${T().tilBygg}</button>`}</div></main>`;
 if(!last)$('#ag').onclick=()=>g.dag?go('dagens'):g.id=='ov'&&!ovRunde().length?go('framgang'):start(g.id);$('#hm').onclick=()=>go(ut());if($('#tb'))$('#tb').onclick=()=>go('bygg');
 scrollTo(0,0);$('.end h2').focus({preventScroll:true});tone([523,659,784,1047],.16);rain(40);
}
/* dag: kva for ein av dei tre rundane i Dagens tre dette er */
function start(id,dag=0){
 clearTimeout(timer);const a=akt(id),qs=a||id=='ov'?round(id,dag):[];
 if(!qs.length){go('');return}
 g={h:location.hash,id,dag,fag:a?.fag||qs[0].fag,tr:S.tr,qs,i:0,pos:0,miss:0,err:0,lock:0,hj:0,lett:0,vist:0,niv:a?.t?nivaa('0|'+a.t):nivaFor(S.tr,id)};
 /* Spørsmåla til ein tekst kjem i same rekkjefølgje som i teksten, etter det som skal repeterast */
 if(lesSett(id)){const nr=q=>q.les==id&&!q.rep?+q.key.split('-').at(-1):0;qs.sort((a,b)=>nr(a)-nr(b));lesSide()}else play()}
function daily(){const p=plan();if(!p||p.n>2){go('');return}
 const a=acts();start(a.some(x=>x.id==p.p[p.n])?p.p[p.n]:a[0]?.id,p.n+1)}
/* Set S ut frå adressa: gjest på lærarsida og i lærarlenkjer (#o-trinn-målform-sett), elles barnet som spelar */
const enter=()=>{const h=location.hash.slice(1),m=/^o-([1-7])-(nn|nb)-([a-z0-9-]+)$/.exec(h);
 if(m)S=barn({tr:+m[1],sp:m[2],gjest:1});else if(/^(laerar$|maal$|klasse-|ark$|personvern$|tilgjenge$)/.test(h)){const o=me();S=barn({tr:ltr||o.tr,sp:lsp||o.sp,gjest:1})}else{me();ltr=lsp=0}
 setLang();return m?m[3]:h};
async function route(){
 clearTimeout(timer);if(dlg.open)dlg.close();g=null;
 /* Kode frå QR: ta han ut av adressa med ein gong, så han ikkje blir liggjande i loggen */
 const kode=/^#k-([0-9A-Za-z-]{12,24})$/.exec(location.hash);if(kode){history.replaceState(null,'',location.pathname+location.search);const x=await medKode(kode[1]);await route();
  if(x){dlg.innerHTML=`<h2 id="ah">${T().harKode}</h2><p>${x}</p><div class="btns"><button class="btn" id="cl">${T().close}</button></div>`;dlg.querySelector('#cl').onclick=()=>dlg.close();dlg.showModal()}else if(!S.sist)who();return}
 const h=location.hash,id=enter(),s=S,tr=S.tr,[d]=await Promise.all([load(tr),landa()]);if(s!=S||tr!=S.tr||h!=location.hash)return;
 sets=d;const f=id.slice(4),kl=/^klasse-(\d+|dome)(?:-(\d+|kodar))?$/.exec(id);
 if(id=='laerar'||id=='maal')await maala();if(kl)await hentKlasse(kl[1]);if(kl||id=='framgang')await lastFor(kl?klD?.elevar?.map(e=>e.data)||[]:[S]);if(s!=S||h!=location.hash)return;if(!S.gjest)hent(S);
 swap(()=>{if(h!=location.hash)return;scrollTo(0,0);if(!id){home();/* Første gong: spør om trinn og målform */if(nyBrukar){nyBrukar=false;skriv();who()}}else if(id=='dagens')daily();else if(id=='laerar')teacher();else if(id=='maal')maalPage();else if(Object.hasOwn(leik.sider,id))leik.sider[id]();else if(Object.hasOwn(SK.sider,id))SK.sider[id]();else if(kl)klassePage(kl[1],kl[2]);else if(id=='framgang')framgang();else if(id=='verda'||/^verda-(alle|eu|as|af|na|sa|oc)$/.test(id)&&LAND.length)verdPage(id.slice(6));else if(id.startsWith('fag-')&&Object.hasOwn(FAG,f)&&inFag(f).length)fagPage(f);else start(id);
  /* Ny side: eigen tittel, og fokus på overskrifta for skjermlesar og tastatur */
  const o=app.querySelector('h1,h2,h3'),n=g&&akt(g.id)?.name||o?.textContent;document.title=id&&o?n+' – '+T().title:T().title;if(forrige!=null&&!app.contains(document.activeElement)){o.tabIndex=-1;o.focus({preventScroll:true})}forrige=h})}
let forrige=null;
addEventListener('hashchange',route);
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({g}));
const boot=async d=>{if(d?.g?.qs&&d.g.h==location.hash){enter();[sets]=await Promise.all([load(S.tr),landa()]);if(S.tr!=d.g.tr)return route();g=d.g;g.pos=g.hj=g.lett=g.vist=0;if(g.done)end();else if(g.lock)next();else play()}else route()};
/* Oppgåveark, personvern, tilgjenge og skjermval ligg i skule.js */
const SK=skule({T,mk,get S(){return S},get ALLE(){return ALLE},app,dlg,esc,go,kort,spraak,trs,bytTrinn,skriv,make,fresh,akt,inFag,iReg,mix,pic,flagg,FAG,SPEL,REG,lesSett,lesTekst});
const leik=LEIK({S:()=>S,T,tx,app,dlg,sei,$,go,esc,I,shape,pic,rain,tone,save,sikker,meny,faner,fanerPaa,FANE,size,young,mix,day,mine:h=>location.hash.slice(1)==h});
new MutationObserver(()=>{const p=app.querySelector('.page');if(p)document.body.style.background=document.querySelector('[name=theme-color]').content=getComputedStyle(p).backgroundColor}).observe(app,{childList:true});
/* Får ikkje sida plass på skjermen, blir innhaldet litt mindre, steg for steg. Går det ikkje likevel, rullar sida som vanleg.
   Gjeld ikkje når barnet har valt større tekst, eller når vindauget er svært lågt, til dømes med forstørring i nettlesaren. */
const tett=()=>{const p=app.querySelector('.page'),d=document.documentElement;if(!p)return;const set=z=>p.style.setProperty('--tett',z);set(1);
 if(p.matches('.laerar,.bygg,.heim')||+d.dataset.tekst||d.clientHeight<480||p.querySelector('.les,.landa'))return;
 for(const z of d.clientWidth<700?[1,.94,.88]:[1,.94,.88,.82]){set(z);if(d.scrollHeight<=d.clientHeight)return}set(.94)};
new MutationObserver(tett).observe(app,{childList:true,subtree:true,characterData:true});addEventListener('resize',tett);document.fonts?.ready.then(tett);
/* Når innhaldet i dialogen blir bytt ut, skal fokus bli verande i han, og det må finnast ein stad å lese opp meldingar */
new MutationObserver(()=>{if(!dlg.querySelector('.dsei'))dlg.insertAdjacentHTML('beforeend','<div class="sr dsei" role="status"></div>');
 if(dlg.open&&(!dlg.contains(document.activeElement)||document.activeElement==dlg)){const h=dlg.querySelector('#ah');if(h){h.tabIndex=-1;h.focus()}}}).observe(dlg,{childList:true});
dlg.addEventListener('click',e=>{if(e.target==dlg&&!dlg.querySelector('form'))dlg.close()});
setLang();
hot?.ready?hot.ready(boot):boot(hot?.data);
if('serviceWorker'in navigator&&!window.claude&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
