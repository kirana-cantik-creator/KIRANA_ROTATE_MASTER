const C='krm-1.5.0',F=['./','index.html','style.css','levels.js','game.js','manifest.json','assets/images/splash.png','assets/images/logo.png','assets/icons/icon-192.png','assets/icons/icon-512.png'];
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))};
self.onfetch=e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))};
