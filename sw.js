const CACHE="badminton-b44f7bda";
const FILES=["./","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>
  Promise.all(keys.filter(k=>k.startsWith("badminton-")&&k!==CACHE).map(k=>caches.delete(k))))));
/* show the saved copy at once, then refresh it when there is internet */
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const saved=await c.match(e.request,{ignoreSearch:true});
    const fresh=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(saved){e.waitUntil(fresh.catch(()=>{}));return saved}
    return fresh;
  }));
});
