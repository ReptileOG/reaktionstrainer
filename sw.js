// Macht die App offline nutzbar: mit Netz immer die neueste Fassung, ohne Netz die gespeicherte.
const CACHE='reaktionstrainer';
const FILES=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url),own=u.origin===location.origin;
  if(r.method!=='GET'||!own&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  const page=r.mode==='navigate';
  e.respondWith((async()=>{
    const c=await caches.open(CACHE),key=page?'./':r;
    // Schriftdateien ändern sich nie, die kommen direkt aus dem Speicher.
    if(u.hostname==='fonts.gstatic.com'){const hit=await c.match(key);if(hit)return hit}
    try{const res=await fetch(r);if(res.ok||res.type==='opaque')e.waitUntil(c.put(key,res.clone()));return res}
    catch(err){const hit=await c.match(key);if(hit)return hit;throw err}
  })());
});
