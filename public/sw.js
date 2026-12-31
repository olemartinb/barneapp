/* Nettet først, og lagra kopi når eininga er utan nett */
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open('lundeleik').then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
