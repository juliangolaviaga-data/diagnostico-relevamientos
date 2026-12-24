const V='diag-v5';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','jszip.min.js','exifr.full.umd.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(c=>{
  const n=fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(x=>x.put(e.request,cp))}return r}).catch(()=>c||(e.request.mode==='navigate'?caches.match('index.html'):undefined));
  return c||n}))});
