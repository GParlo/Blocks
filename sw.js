const C='blocks-v18';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json','./apple-touch-icon.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// network first; skip the HTTP cache for our own files so a new version shows up on the next launch
self.addEventListener('fetch',e=>{const same=new URL(e.request.url).origin===location.origin;
  e.respondWith(fetch(same?new Request(e.request,{cache:'no-store'}):e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
