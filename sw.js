/* Sensitivity Generator Pro - GitHub Pages offline worker */
const CACHE_NAME = "sensitivity-generator-pro-v4";
const SCOPE_URL = new URL(self.registration.scope);
const APP_ROOT = new URL("./", SCOPE_URL).href;
const INDEX_URL = new URL("index.html", SCOPE_URL).href;
const PRECACHE_URLS = [
  APP_ROOT,
  INDEX_URL,
  new URL("images/hero-warrior.webp", SCOPE_URL).href,
  new URL("images/community-squad.webp", SCOPE_URL).href,
  new URL("images/weapon-m416.webp", SCOPE_URL).href,
  new URL("images/scope-calibration.webp", SCOPE_URL).href,
  new URL("images/player-codes.webp", SCOPE_URL).href,
  new URL("images/unicode-emblem.webp", SCOPE_URL).href
];

async function storeSuccessful(cache, request, response) {
  if (response && response.ok && response.type === "basic") {
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache each file independently so one unavailable file cannot block installation.
    await Promise.all(PRECACHE_URLS.map(async (url) => {
      try {
        const response = await fetch(url, { cache: "reload" });
        await storeSuccessful(cache, url, response);
      } catch (error) {
        // A later online visit can cache any file that was unavailable during install.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith("sensitivity-generator-pro-") && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestURL = new URL(request.url);
  if (requestURL.origin !== self.location.origin) return;
  if (!requestURL.pathname.startsWith(SCOPE_URL.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    // Navigation: prefer the newest page, then fall back to the saved site.
    if (request.mode === "navigate") {
      try {
        const response = await fetch(request);
        await storeSuccessful(cache, request, response);
        await storeSuccessful(cache, APP_ROOT, response);
        await storeSuccessful(cache, INDEX_URL, response);
        return response;
      } catch (error) {
        const savedPage = await cache.match(request)
          || await cache.match(APP_ROOT)
          || await cache.match(INDEX_URL);
        if (savedPage) return savedPage;
        return new Response(
          "<!doctype html><html lang='ar' dir='rtl'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>غير متصل</title><body style='font-family:Arial,sans-serif;padding:24px;text-align:center'><h2>لا يوجد اتصال بالإنترنت</h2><p>افتح الموقع مرة واحدة مع اتصال بالإنترنت حتى تُحفظ صفحته وملفاته.</p></body></html>",
          { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      }
    }

    // Images and same-origin files: use saved copies first, then fetch and save.
    const savedFile = await cache.match(request);
    if (savedFile) return savedFile;

    try {
      const response = await fetch(request);
      return await storeSuccessful(cache, request, response);
    } catch (error) {
      const savedByURL = await cache.match(requestURL.href);
      if (savedByURL) return savedByURL;
      throw error;
    }
  })());
});
