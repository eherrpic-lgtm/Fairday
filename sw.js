// Network first, so updates show up; the cache is the offline fallback.
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open("fairday").then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
