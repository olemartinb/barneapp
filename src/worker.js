/* Lagring på nett. Statiske filer blir sende rett frå public/, og berre /api/ kjem hit.
   Ingen kontoar: ein tilfeldig kode er nøkkelen, og databasen har berre SHA-256 av koden.
   Vi lagrar aldri namn, e-post eller IP-adresse. Sjå README.md. */
const ABC='0123456789ABCDEFGHJKMNPQRSTVWXYZ',BRUKAR=12,KLASSE=16,MAKS=6e4,MAKS_ELEVAR=40,GLOYM=400;
const enc=new TextEncoder,dag=()=>Math.floor(Date.now()/864e5);
const kode=(b,n)=>[...b.slice(0,n)].map(x=>ABC[x&31]).join('');
const ny=n=>kode(crypto.getRandomValues(new Uint8Array(n)),n);
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
/* Elevkoden blir rekna ut frå lærarkoden, så læraren kan skrive ut kodane på nytt utan at vi lagrar dei */
const elevkode=async(k,nr)=>{const n=await crypto.subtle.importKey('raw',enc.encode(k),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 return kode(new Uint8Array(await crypto.subtle.sign('HMAC',n,enc.encode('elev-'+nr))),BRUKAR)};
const svar=(s,o)=>new Response(typeof o=='string'?o:JSON.stringify(o),{status:s,headers:{'content-type':'application/json;charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
const nei=(s,feil)=>svar(s,{feil});

/* Berre felt vi kjenner, slepp gjennom. Alt anna, også eit namn, blir kasta. */
const heil=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b,OPPG=/^[0-7]\|[a-z0-9-]{1,40}(\|[^|<>"\n]{1,20}){0,8}$/u,SETT=/^[0-7]\|[a-z0-9-]{1,40}$/,KLOSS=/^[a-z0-9-]{1,40}-[1-7]$/;
const kart=(o,re,f,n)=>{const r={};let i=0;if(o&&typeof o=='object')for(const[k,v]of Object.entries(o)){if(i>=n)break;const x=re.test(k)?f(v):null;if(x!=null){r[k]=x;i++}}return r};
const tal=(...g)=>v=>Array.isArray(v)&&g.every(([a,b],i)=>heil(v[i],a,b))?v.slice(0,g.length):null,DAG=[0,1e5],MANGE=[0,1e6];
export const vask=d=>{
 if(!d||typeof d!='object'||!heil(d.tr,1,7)||!['nn','nb'].includes(d.sp))return null;
 const f=tal(MANGE,[0,1],DAG),p=d.dag;
 return{tr:d.tr,sp:d.sp,fig:/^[a-z]{1,20}$/.test(d.fig)?d.fig:'norsk',sist:heil(d.sist,...DAG)?d.sist:0,
  st:kart(d.st,KLOSS,v=>heil(v,1,3)?v:null,400),rep:kart(d.rep,OPPG,tal(DAG,[0,1]),400),
  kan:kart(d.kan,/^[a-z]{2}$/,v=>heil(v,1,3)?v:null,250),
  svar:kart(d.svar,SETT,tal(MANGE,MANGE,MANGE),400),
  feil:kart(d.feil,OPPG,v=>{const x=f(v);return x&&[...x,typeof v[3]=='string'?v[3].slice(0,40):'']},300),
  dag:p&&heil(p.d,...DAG)&&heil(p.tr,1,7)&&heil(p.n,0,3)&&Array.isArray(p.p)&&p.p.length==3&&p.p.every(x=>/^[a-z0-9-]{1,40}$/.test(x))?{d:p.d,tr:p.tr,p:p.p,n:p.n}:null,
  niv:kart(d.niv,SETT,v=>heil(v,0,19)?v:null,400),gt:kart(d.gt,/^(?:[1-9]|10)x(?:[1-9]|10)$/,v=>heil(v,1,3)?v:null,55),tent:heil(d.tent,0,1e6)?d.tent:null,
  verd:Array.isArray(d.verd)&&d.verd.length==3&&d.verd.every(x=>typeof x=='string'&&/^(?:[ktvhsbwraogf][0-7]|\.\.){72}$/.test(x))?d.verd:[]}};

/* Tabellane blir laga første gongen, så Cloudflare-oppsettet ikkje treng noko eige steg */
let klar;
const tabellar=db=>klar??=db.batch(['CREATE TABLE IF NOT EXISTS klasse(id TEXT PRIMARY KEY,n INTEGER NOT NULL,sist INTEGER NOT NULL) WITHOUT ROWID',
 'CREATE TABLE IF NOT EXISTS brukar(id TEXT PRIMARY KEY,klasse TEXT,nr INTEGER,v INTEGER NOT NULL,sist INTEGER NOT NULL,data TEXT) WITHOUT ROWID',
 'CREATE INDEX IF NOT EXISTS brukar_klasse ON brukar(klasse) WHERE klasse IS NOT NULL'].map(s=>db.prepare(s))).catch(e=>{klar=null;throw e});

/* Slett det ingen har brukt på 400 dagar. Går éin gong om dagen når nokon brukar lagringa, utan eigen cron (gratiskontoar har berre fem). */
let reinsa=0;
const reins=async db=>{const d=dag();if(reinsa==d)return;reinsa=d;
 await db.batch([db.prepare('DELETE FROM brukar WHERE sist<?').bind(d-GLOYM),
  db.prepare('DELETE FROM klasse WHERE sist<? AND id NOT IN(SELECT klasse FROM brukar WHERE klasse IS NOT NULL)').bind(d-GLOYM)]).catch(e=>{reinsa=0;console.error(e.message)})};

async function brukar(m,k,inn,db){
 const id=k&&await hash(k),d=dag();
 if(m=='POST'){const data=vask(inn?.data);if(!data)return nei(400,'data');
  const k=ny(BRUKAR);await db.prepare('INSERT INTO brukar(id,v,sist,data) VALUES(?,1,?,?)').bind(await hash(k),d,JSON.stringify(data)).run();return svar(201,{k,v:1})}
 if(!id)return nei(401,'kode');
 const finn=()=>db.prepare('SELECT v,sist,data,klasse FROM brukar WHERE id=?').bind(id).first();
 const ut=(s,r)=>svar(s,`{"v":${r.v},"klasse":${!!r.klasse},"data":${r.data||'null'}}`);
 if(m=='GET'){const r=await finn();if(!r)return nei(404,'kode');
  if(r.sist<d)await db.prepare('UPDATE brukar SET sist=? WHERE id=?').bind(d,id).run();return ut(200,r)}
 if(m=='PUT'){const data=vask(inn?.data);if(!data||!heil(inn.v,0,1e9))return nei(400,'data');
  const r=await db.prepare('UPDATE brukar SET data=?,sist=?,v=v+1 WHERE id=? AND v=?').bind(JSON.stringify(data),d,id,inn.v).run();
  if(r.meta.changes)return svar(200,{v:inn.v+1});
  const no=await finn();return no?ut(409,no):nei(404,'kode')}
 if(m=='DELETE'){/* Elevkodar er det læraren som slettar */
  const r=await db.prepare('DELETE FROM brukar WHERE id=? AND klasse IS NULL').bind(id).run();
  return r.meta.changes?svar(200,{ok:1}):await finn()?nei(403,'klasse'):nei(404,'kode')}
 return nei(405,'metode')}

async function klasse(m,k,inn,db,elev){
 const d=dag(),nye=async(k,id,a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push(db.prepare('INSERT INTO brukar(id,klasse,nr,v,sist) VALUES(?,?,?,0,?)').bind(await hash(await elevkode(k,i)),id,i,d));return r};
 if(m=='POST'){if(!heil(inn?.n,1,MAKS_ELEVAR))return nei(400,'n');
  const k=ny(KLASSE),id=await hash(k);await db.batch([db.prepare('INSERT INTO klasse(id,n,sist) VALUES(?,?,?)').bind(id,inn.n,d),...await nye(k,id,1,inn.n)]);return svar(201,{k})}
 const id=k&&await hash(k),r=id&&await db.prepare('SELECT n,sist FROM klasse WHERE id=?').bind(id).first();
 if(!r)return nei(id?404:401,'kode');
 if(m=='GET'){if(r.sist<d)await db.prepare('UPDATE klasse SET sist=? WHERE id=?').bind(d,id).run();
  const e=await db.prepare('SELECT nr,data FROM brukar WHERE klasse=? ORDER BY nr').bind(id).all();
  return svar(200,`{"elevar":[${(await Promise.all(e.results.map(async x=>`{"nr":${x.nr},"k":"${await elevkode(k,x.nr)}","data":${x.data||'null'}}`))).join()}]}`)}
 if(m=='PUT'){/* legg til elevar */
  const har=(await db.prepare('SELECT COUNT(*) c FROM brukar WHERE klasse=?').bind(id).first()).c;if(!heil(inn?.til,1,MAKS_ELEVAR-har))return nei(400,'n');
  await db.batch([db.prepare('UPDATE klasse SET n=? WHERE id=?').bind(r.n+inn.til,id),...await nye(k,id,r.n+1,r.n+inn.til)]);return svar(200,{ok:1})}
 if(m=='DELETE'){if(elev!=null)await db.prepare('DELETE FROM brukar WHERE klasse=? AND nr=?').bind(id,+elev||0).run();
  else await db.batch([db.prepare('DELETE FROM brukar WHERE klasse=?').bind(id),db.prepare('DELETE FROM klasse WHERE id=?').bind(id)]);
  return svar(200,{ok:1})}
 return nei(405,'metode')}

export default{
 async fetch(q,env,ctx){
  const u=new URL(q.url),m=q.method,f={'/api/brukar':brukar,'/api/klasse':klasse}[u.pathname];
  if(!f)return u.pathname.startsWith('/api/')?nei(404,'adresse'):env.ASSETS.fetch(q);
  try{
   /* IP-adressa er berre teljenøkkel hjå Cloudflare det siste minuttet */
   const ip=q.headers.get('cf-connecting-ip')||'',g=m=='POST'?env.NYE:env.ALLE;
   if(g&&!(await g.limit({key:ip})).success)return nei(429,'vent');
   let inn;if(m=='POST'||m=='PUT'){if(+q.headers.get('content-length')>MAKS)return nei(413,'stor');
    const t=await q.text();if(t.length>MAKS)return nei(413,'stor');try{inn=JSON.parse(t)}catch{return nei(400,'json')}}
   const k=/^Bearer ([0-9A-HJKMNP-TV-Z]{12,16})$/.exec(q.headers.get('authorization')||'')?.[1];
   await tabellar(env.DB);ctx.waitUntil(reins(env.DB));return await f(m,k,inn,env.DB,u.searchParams.get('elev'))
  }catch(e){console.error(e.message);return nei(500,'feil')}}
};
