// Network first. Saved pages are used only when there is no internet.
// Alerts come from another address and are never saved here.
const CACHE = "nayviko-v1";

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (const page of ["./", "./guides/", "./sahayak/"]) {
      try {
        const res = await fetch(page);
        if (!res.ok) continue;
        const html = await res.clone().text();
        await cache.put(page, res);
        const files = html.match(/[^"' ]*_next[/]static[/][^"' \\]+[.](css|js|woff2)/g) || [];
        await Promise.all([...new Set(files)].map((f) => cache.add(f).catch(() => {})));
      } catch (e) {}
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (e) {
      return (await cache.match(req, { ignoreSearch: true })) || Response.error();
    }
  })());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow("./dashboard/"));
});

self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(self.registration.showNotification(data.title || "JAN NAYVIKO",
    { body: data.body || "", icon: "./icon-192.png" }));
});
