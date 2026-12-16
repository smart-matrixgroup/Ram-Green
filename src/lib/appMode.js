// Phone app behaviour for the website. Desktop is left exactly as it was.
// - Remembers the browser's "install app" offer so the InstallApp card can show it.
// - The phone Back button closes an open service panel or project view instead of leaving the page.

const isPhone = () => window.matchMedia("(max-width: 980px)").matches;

export const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

// ---- install offer ----
let deferred = window.__rgInstall || null; // an offer that arrived before this file loaded (see src/main.jsx)
const listeners = new Set();
export const installOffer = () => deferred;
export const onInstallOffer = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const tell = () => listeners.forEach((fn) => fn(deferred));

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault(); // we show our own card instead of the browser's mini bar
  deferred = e;
  tell();
});
window.addEventListener("appinstalled", () => { deferred = null; tell(); });

export async function askInstall() {
  if (!deferred) return false;
  deferred.prompt();
  const { outcome } = await deferred.userChoice;
  deferred = null;
  tell();
  return outcome === "accepted";
}

// ---- Back button closes panels ----
// Watches the two full-screen panels that site.js opens. When one opens on a phone, a history
// entry is added; pressing Back removes it and closes the panel. Closing with the X removes the entry.
const LAYERS = [
  { panel: "#drawer", close: "#drawerClose" },
  { panel: "#spread", close: "#spClose" },
];

export function backClosesPanels() {
  let pushed = false;
  let goTo = null; // a #section link tapped inside a panel: scroll there once the panel entry is gone

  // links inside a panel ("Book a survey" and the like): do not add a second history entry
  document.addEventListener("click", (e) => {
    const a = e.target.closest("#drawer a[href^=\"#\"], #spread a[href^=\"#\"]");
    if (a && pushed) { e.preventDefault(); goTo = a.getAttribute("href"); }
  }, true);

  const openLayer = () => LAYERS.find((l) => document.querySelector(l.panel)?.classList.contains("open"));

  const sync = () => {
    const open = openLayer();
    if (open && !pushed && isPhone()) {
      history.pushState({ rgPanel: true }, "");
      pushed = true;
    } else if (!open && pushed) {
      pushed = false;
      if (history.state && history.state.rgPanel) history.back();
    }
  };

  window.addEventListener("popstate", () => {
    if (!pushed) {
      if (goTo) {
        const t = document.querySelector(goTo);
        goTo = null;
        // wait for the browser to finish restoring the old scroll position, then go to the section
        if (t) setTimeout(() => t.scrollIntoView({ behavior: "smooth" }), 80);
      }
      return;
    }
    const open = openLayer();
    pushed = false; // set first, so the close below does not call history.back() again
    if (open) {
      document.querySelector(open.close)?.click();
    }
  });

  const mo = new MutationObserver(sync);
  LAYERS.forEach((l) => {
    const el = document.querySelector(l.panel);
    if (el) mo.observe(el, { attributes: true, attributeFilter: ["class"] });
  });
}
