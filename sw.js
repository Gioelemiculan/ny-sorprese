const C="nyregalo-v5";
const F=["./","index.html","data.bin","manifest.json","icon.png","lib/mindar-image.prod.js","lib/controller-mGt1s8dJ.js","lib/ui-fBadYuor.js","lib/starry.mind"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  const fresh=u.pathname.endsWith("/")||u.pathname.endsWith("index.html")||u.pathname.endsWith("data.bin")||u.pathname.endsWith("sw.js");
  if(fresh){ /* prima la rete (contenuti aggiornati), se offline la copia salvata */
    e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
  }else{
    e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
  }
});
