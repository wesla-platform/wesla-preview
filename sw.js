const C="wesla-v2";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./index.html","./manifest.webmanifest"]))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.url.includes("supabase"))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
