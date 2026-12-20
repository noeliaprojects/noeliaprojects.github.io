// Al cambiar la app, sube el número de versión.
const V='galletas-v4';
const F=['./','index.html','app.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','fonts/gabarito-600.woff2','fonts/gabarito-800.woff2','fonts/figtree-400.woff2','fonts/figtree-600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('galletas-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))});
