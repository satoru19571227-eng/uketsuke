// 歩く案内: ページ・地図・声をスマホに保存し、電波がなくても使えるようにする
const CACHE="nagai-walk-v1";
const PAGE=["./","index.html","nagai-data.js","manifest.json","map.jpg","../robohon-icon-192.png"];
const VOICE=["start","tsubaki","lifegarden","rose","dahlia","manyo","shakunage","muhly","hanashobu","hanamizuki","ooike"].map(k=>`audio/${k}.mp3`);
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...PAGE,...VOICE].map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("nagai-walk-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin) return;
  const hit=()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}));
  if(/\.(mp3|jpg|png)$/.test(new URL(e.request.url).pathname)) e.respondWith(hit().then(r=>r||fetch(e.request)));
  else e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,k)))} return r}).catch(()=>hit()));
});
