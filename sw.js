const CACHE='saborella-v29-tecnico';
const CORE=['./','index.html','style.css?v=tech29','app.js?v=tech29','install-app.js?v=tech29','banner.js?v=tech29','clickfood.webp','manifest.webmanifest?v=pro4','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('saborella-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||url.pathname.includes('/api/')||request.headers.has('range')||request.destination==='video')return;
 const isAsset=['style','script','image','font','manifest'].includes(request.destination);
 if(!isAsset&&request.mode!=='navigate')return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(isAsset){const saved=await cache.match(request);if(saved)return saved}
  try{const response=await fetch(request);if(response.ok&&response.type==='basic')await cache.put(request,response.clone());return response}
  catch{const saved=await cache.match(request);if(saved)return saved;if(request.mode==='navigate')return (await cache.match('./'))||Response.error();return Response.error()}
 })());
});
