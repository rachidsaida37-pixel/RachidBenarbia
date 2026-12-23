/* Detective Files PWA — paths are resolved from the deployed project folder,
   so this worker also works on GitHub Pages project sites (/repository/). */
const CACHE_PREFIX = "detective-files-";
const CACHE_NAME = `${CACHE_PREFIX}v8`;
const APP_BASE = self.registration.scope;

const CORE_FILES = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "solutions.js",
  "manifest.webmanifest",
  "assets/icons/icon.svg",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png",
  "assets/cases/case-01.svg",
  "assets/cases/case-02.svg",
  "assets/cases/case-03.svg",
  ...Array.from({ length: 12 }, (_, i) =>
    `assets/suspects/portrait-${String(i + 1).padStart(2, "0")}.jpg`
  )
];

const appUrl = (path) => new URL(path, APP_BASE).href;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Install only succeeds when every required offline asset is available.
    await cache.addAll(CORE_FILES.map(appUrl));
    // Do not activate over an open game automatically; the page asks first.
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const base = new URL(APP_BASE);
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(appUrl("index.html"), response.clone());
        }
        return response;
      } catch (_) {
        return (await caches.match(appUrl("index.html"))) ||
          (await caches.match(appUrl("./")));
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request, { ignoreSearch: true });
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === "basic") {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return new Response("هذا الملف غير متاح دون اتصال بالإنترنت.", {
        status: 503,
        statusText: "Offline",
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
