// Fluent Ops çevrimdışı önbellek
const VERSION="fo-gh-v10";
const CORE=["./", "./index.html", "./dersler.html", "./manifest.json", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./french-content.js", "./genel-content.js", "./kurs-content.js", "./reading-content.js", "./trend-content.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  const big=u.pathname.includes("/data/")||u.pathname.endsWith("-content.js");
  if(big){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(VERSION).then(x=>x.put(e.request,c));return n})));return}
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./"))))});
