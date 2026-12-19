/* School site update-safe service worker. */
const CACHE_PREFIX = "salahaldin-shell-";
const CACHE_NAME = CACHE_PREFIX + "v89";
const CORE_FILES = [
  "./","./index.html","./styles.css","./modern-theme.css",
  "./homepage-channel-effects.css","./channel-interface.css","./homepage-order.css",
  "./channel-platform.css","./smooth-motion.css","./visual-upgrades.css","./weather-live-scene.css",
  "./backend-config.js","./app.js","./install-app.js","./weather.js","./visual-enhancements.js",
  "./intro.css","./intro.js","./manifest.webmanifest",
  "./assets/iraq-provinces.svg",
  "./public/images/identity/school-logo-optimized.webp",
  "./public/images/identity/school-channel-badge.jpg"
];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE_FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
 const request=event.request;if(request.method!=="GET")return;
 const url=new URL(request.url);if(url.origin!==self.location.origin||url.pathname.endsWith("/sw.js"))return;
 const isPageOrAppAsset=request.mode==="navigate"||/\.(?:html|css|js|webmanifest|svg|webp|jpe?g|png)$/i.test(url.pathname);
 if(isPageOrAppAsset){
  event.respondWith(fetch(request).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>{cache.put(request,copy);if(request.mode==="navigate")cache.put("./index.html",response.clone());});}
   return response;
  }).catch(()=>caches.match(request,{ignoreSearch:true}).then(hit=>hit||caches.match("./index.html"))));return;
 }
 event.respondWith(caches.match(request).then(hit=>hit||fetch(request).then(response=>{
  if(response&&response.ok)caches.open(CACHE_NAME).then(cache=>cache.put(request,response.clone()));return response;
 })));
});
