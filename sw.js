const C='agenda-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const LIBS=["https://cdn.tailwindcss.com/3.4.17", "https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js", "https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js", "https://cdn.jsdelivr.net/npm/htm@3.1.1/dist/htm.umd.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES);
 await Promise.all(LIBS.map(async u=>c.put(u,await fetch(u,{mode:'no-cors'}))));await self.skipWaiting();})));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const k=n.clone();caches.open(C).then(c=>c.put(e.request,k));return n;})));});
