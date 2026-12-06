const PREFIX='iterevsky-portal-shell:';
const CACHE=PREFIX+'v1';
const ASSETS=new Set(["/index.html", "/style.css", "/app.js", "/theme.js", "/portal-pwa.js", "/portal.webmanifest", "/assets/favicon.svg", "/assets/wordmark.svg", "/assets/yo.svg", "/assets/river.svg", "/assets/social.png", "/assets/portal-icon-192.png", "/assets/portal-icon-512.png", "/assets/portal-maskable-512.png", "/assets/portal-apple-touch.png"]);
const ROOT=new Set(['/','/index.html']);
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{const cache=await caches.open(CACHE);try{await cache.addAll([...ASSETS].map(path=>new Request(path,{cache:'reload'})));}catch(error){await caches.delete(CACHE);throw error;}})());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);}})());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  if(req.mode==='navigate'){
    if(!ROOT.has(url.pathname))return;
    event.respondWith(fetch(req).catch(async()=>{const cache=await caches.open(CACHE);return await cache.match('/index.html')||Response.error();}));
    return;
  }
  if(url.search||!ASSETS.has(url.pathname))return;
  event.respondWith((async()=>{
    const client=event.clientId?await self.clients.get(event.clientId):null;
    if(!client||!ROOT.has(new URL(client.url).pathname))return fetch(req);
    try{return await fetch(req);}catch{const cache=await caches.open(CACHE);return await cache.match(url.pathname)||Response.error();}
  })());
});
