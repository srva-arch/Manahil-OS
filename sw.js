const CACHE="manahil-os-perf-v1";
const SHELL=[
  "./control_PERFORMANCE_PWA.html",
  "./manahil_PERFORMANCE_PWA.html",
  "./control.webmanifest",
  "./manahil.webmanifest",
  "./control-192.png","./control-512.png",
  "./manahil-192.png","./manahil-512.png"
];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener("activate",e=>e.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(u.hostname.includes("supabase.co") || u.pathname.includes("/rest/v1/") || u.pathname.includes("/storage/v1/")) return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{
    const copy=resp.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); return resp;
  }).catch(()=>caches.match("./manahil_PERFORMANCE_PWA.html"))));
});
