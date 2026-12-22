// Offline-Cache für Coin Run. Bei Änderungen am Spiel VERSION hochzählen.
const VERSION='coinrun-v3';
const SHELL=['./','index.html','gemini/','gemini/art.js','gemini/rajdhani-700.woff2','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==VERSION)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  if(req.mode==='navigate'){ // Netz zuerst, damit Updates ankommen; offline aus dem Cache
    e.respondWith(fetch(req).then(r=>{if(r.ok){const cp=r.clone();e.waitUntil(caches.open(VERSION).then(c=>c.put(req.url,cp)))}return r}).catch(()=>caches.match(req.url).then(h=>h||caches.match('index.html'))));return;}
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(VERSION).then(c=>c.put(req,cp))}return r})));
});
