importScripts("https://cdn.jsdelivr.net/npm/@mercuryworkshop/scramjet-controller@0.1.0/dist/controller.sw.js");

self.addEventListener("fetch", event => {
  if (globalThis.$scramjetController?.shouldRoute(event)) {
    event.respondWith(globalThis.$scramjetController.route(event));
  }
});

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
