/* Bump CACHE on releases that change app assets. Never cache user input or URL queries. */
const CACHE = 'qr-studio-v3.0.0';
const ASSETS = ['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const appURL = new URL('./index.html', self.location.href).href;
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache = await caches.open(CACHE); await cache.addAll(ASSETS); await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('qr-studio-v') && key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url), scope=new URL(self.registration.scope);
  if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  if(req.mode==='navigate' && (url.pathname===scope.pathname||url.pathname===new URL(appURL).pathname)){
    event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(new Request(appURL,{cache:'no-cache'}));if(res.ok){await cache.put(appURL,res.clone());return res;}}catch{}return (await cache.match(appURL))||Response.error();})());return;
  }
  if(ASSETS.some(asset=>new URL(asset,scope).href===url.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());
});
