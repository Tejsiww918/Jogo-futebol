const C="futebol3d-v1",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
// abre na hora pela cópia salva e atualiza em segundo plano
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
const net=fetch(r,{cache:"no-cache"}).then(async x=>{if(x.status===200)await(await caches.open(C)).put(r,x.clone());return x});
e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||net))});
