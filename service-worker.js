// cambia il numero (v1 → v2 …) a ogni aggiornamento del gioco
const CACHE_NAME='cielo-di-ferro-v3';
const FILES=['./','index.html','three.min.js','manifest.json','icon-180.png','icon-192.png','icon-512.png','icon-maskable.png','cover.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cielo-di-ferro-')&&n!==CACHE_NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(caches.open(CACHE_NAME).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))});
