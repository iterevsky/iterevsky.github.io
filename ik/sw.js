const PREFIX='iterevsky-ik-shell:';
const CACHE=PREFIX+'v11';
const ASSETS=new Set([
  '/ik/index.html', '/ik/home.css', '/app.js', '/theme.js', '/portal-pwa.js', '/portal.webmanifest',
  '/assets/favicon.svg', '/assets/wordmark.svg', '/assets/baza-maintenance.webp', '/assets/echo.svg', '/assets/zettel.svg',
  '/assets/portal-icon-192.png', '/assets/portal-icon-512.png',
  '/assets/portal-maskable-512.png', '/assets/portal-apple-touch.png'
]);
const ROOT=new Set(['/ik/','/ik/index.html']);
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try{await cache.addAll([...ASSETS].map(path=>new Request(path,{cache:'reload'})));}catch(error){await caches.delete(CACHE);throw error;}
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==self.location.origin)return;
  if(req.mode==='navigate'){
    if(!ROOT.has(url.pathname))return;
    event.respondWith(fetch(req).catch(async()=>await (await caches.open(CACHE)).match('/ik/index.html')||Response.error()));return;
  }
  if(url.search||!ASSETS.has(url.pathname))return;
  event.respondWith((async()=>{try{return await fetch(req);}catch{return await (await caches.open(CACHE)).match(url.pathname)||Response.error();}})());
});
