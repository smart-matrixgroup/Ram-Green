// Ram Green service worker: lets the installed app open without a connection.
// - Pages: network first, falling back to the last saved copy.
// - Built JS/CSS (hashed names) and photos: saved the first time they load.
// - Fonts and project photos from other sites: saved copy first, refreshed in the background.
// - Never touches form posts or anything that is not a GET.
const VERSION = "v2";
// works at the site root and under a sub-path (e.g. GitHub Pages /Ram-Green/)
const BASE = new URL(self.registration.scope).pathname;
const SHELL = `rg-site-shell-${VERSION}`;
const RUNTIME = `rg-site-runtime-${VERSION}`;
const PRECACHE = ["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "assets/hero.png", "assets/mascot.png"];
const HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com", "images.unsplash.com"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL && k !== RUNTIME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const save = (req, res) => caches.open(RUNTIME).then((c) => c.put(req, res)).catch(() => {});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin !== location.origin) {
    if (!HOSTS.includes(url.hostname)) return; // maps and the rest go straight to the network
    e.respondWith(caches.match(req).then((hit) => {
      const fresh = fetch(req).then((res) => { if (res.ok || res.type === "opaque") save(req, res.clone()); return res; }).catch(() => hit);
      return hit || fresh;
    }));
    return;
  }

  // the admin and its preview always come fresh, and are never saved as the offline home page
  if (url.pathname.startsWith(BASE + "sm-admin") || url.searchParams.has("sm-preview")) return;

  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) caches.open(SHELL).then((c) => c.put(BASE, res.clone()));
      return res;
    }).catch(() => caches.match(BASE)));
    return;
  }

  if (url.pathname.startsWith(BASE + "assets/") || url.pathname.startsWith(BASE + "icons/")) {
    // videos are large and streamed in ranges: leave them to the network
    if (/\.(mp4|webm)$/.test(url.pathname)) return;
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok) save(req, res.clone()); return res; })));
  }
});
