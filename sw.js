// Rete prima, copia salvata se manca la connessione
const C='scavo';
const FISSI=/\/f\/[0-9a-f]+\.bin$/;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(FISSI.test(u.pathname))return e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{if(x.ok){const k=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return x})));
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.type==='basic'&&!r.redirected){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):null)).then(r=>r||Response.error())))});
