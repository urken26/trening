// Nettet først, slik at ny plan kjem fram. Lagra kopi når dekninga er dårleg.
const LAGER = "trening-kryptert-1";
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(LAGER).then((c) => c.addAll(["./", "manifest.webmanifest", "ikon.png"])));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const nett = fetch(e.request, { cache: "no-cache" }).then((r) => {
    if (r.ok) { const kopi = r.clone(); caches.open(LAGER).then((c) => c.put(e.request, kopi)); }
    return r;
  });
  const vent = new Promise((_, nei) => setTimeout(nei, 3000));
  e.respondWith(Promise.race([nett, vent]).catch(() => caches.match(e.request).then((r) => r || nett)));
});
