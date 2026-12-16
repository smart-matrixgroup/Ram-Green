// One website for every screen: the same sections, animations and flow on desktop and phone.
// On phones it also behaves like an app (bottom tabs, Back closes panels, can be installed).

// The browser can offer "install app" before the page has loaded: keep the offer for later.
window.__rgInstall = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); window.__rgInstall = e; });

import("./boot-site.jsx");

// Offline support (production build only, over https or on localhost).
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {}));
}
