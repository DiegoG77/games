// The game moved to ../gabbycedario/. This clears what the old address kept (never the progress) and steps aside.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gabicedario.')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll({type:'window'})).then(c=>Promise.all(c.map(x=>x.navigate('../gabbycedario/').catch(()=>{}))))));
