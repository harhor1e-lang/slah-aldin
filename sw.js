/* School site update-safe service worker.
   Versioned cache + network-first for page and application files. */
const CACHE_PREFIX = "salahaldin-shell-";
const CACHE_NAME = CACHE_PREFIX + "v49";
const CORE_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./christmas.css",
  "./christmas.js",
  "./install-app.js",
  "./assets/christmas/santa-sleigh-mobile.json",
  "./app.js",
  "./student-identity.js",
  "./weather.js",
  "./manifest.webmanifest",
  "./public/images/identity/school-logo-optimized.webp"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.endsWith("/sw.js")) return;

  // Always check the published server first for HTML and app assets.
  // This prevents a previous cached release from masking new commits.
  const isPageOrAppAsset =
    request.mode === "navigate" ||
    /\.(?:html|css|js|webmanifest)$/i.test(url.pathname);

  if (isPageOrAppAsset) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(request, copy);
              if (request.mode === "navigate") cache.put("./index.html", response.clone());
            });
          }
          return response;
        })
        .catch(() => caches.match(request).then(hit => hit || caches.match("./index.html")))
    );
    return;
  }

  // Other images and resources may use cache-first for efficient repeat visits.
  event.respondWith(
    caches.match(request).then(hit => {
      if (hit) return hit;
      return fetch(request).then(response => {
        if (response && response.ok) {
          caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
        }
        return response;
      });
    })
  );
});
