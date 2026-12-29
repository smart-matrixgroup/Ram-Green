// The live preview inside /sm-admin. Does nothing on the normal website.
// - shows the owner's unpublished changes
// - click words to type over them, with a small bar for alignment, settings and remove
// - drag products, points and contact buttons to a new place (on a phone: hold, then drag)
import { getContent, setContent } from "../content/index.js";
import { moveItem } from "../content/edit.js";

export const previewing = window.parent !== window && new URLSearchParams(location.search).has("sm-preview");

const send = (msg) => window.parent.postMessage(msg, location.origin);
const all = (sel) => [...document.querySelectorAll(sel)];

// the price cards show the full or the monthly price in the same place
const monthly = () => document.querySelector(".t-btn.is-on")?.dataset.pay === "fin";
const FIELD_WHEN_MONTHLY = { buy: "month", buyNote: "monthNote" };

const CSS = `
  .sm-preview *, .sm-preview *::before, .sm-preview *::after { animation-iteration-count: 1 !important; }
  .sm-preview [data-sm] { cursor: pointer; }
  .sm-preview [data-sm]:hover { outline: 2px dashed #3DBE6E; outline-offset: 4px; }
  .sm-preview [data-edit] { cursor: text; pointer-events: auto; }
  .sm-preview [data-edit]:hover { background-color: rgba(61, 190, 110, .22); border-radius: 4px; }
  .sm-preview [contenteditable] { outline: 3px solid #1F7A4D !important; outline-offset: 3px; border-radius: 4px; background: #fff !important; color: #0A2342 !important; text-shadow: none !important; -webkit-user-select: text; user-select: text; min-width: 1ch; }
  .sm-preview [data-sm].sm-on { outline: 3px solid #3DBE6E; outline-offset: 4px; }
  .sm-preview [data-drag] { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
  .sm-dragging, .sm-dragging * { cursor: grabbing !important; }
  .sm-dragging .sm-held { opacity: .3; }
  .sm-ghost { position: fixed !important; z-index: 100000; margin: 0 !important; pointer-events: none; opacity: .95; rotate: 1.5deg; box-shadow: 0 18px 40px rgba(10, 35, 66, .45) !important; list-style: none; }
  .sm-ghost-text { background: #fff; color: #0A2342; border-radius: 8px; padding: 6px 10px !important; }
  .sm-ghost-text svg { display: none; }
  .sm-add { display: flex; align-items: center; justify-content: center; min-height: 40px; margin: 10px 0; padding: 0 14px; border: 2px dashed #3DBE6E; border-radius: 12px; background: #fff; color: #1F7A4D; font: 700 14px Manrope, sans-serif; cursor: pointer; }
  .sm-add:hover { background: #E9F5EE; }
  .sm-bar { position: fixed; z-index: 100001; display: flex; align-items: center; gap: 2px; padding: 4px; border-radius: 12px; background: #0A2342; box-shadow: 0 10px 30px rgba(10, 35, 66, .5); }
  .sm-bar button { all: unset; box-sizing: border-box; min-width: 40px; height: 40px; padding: 0 10px; display: grid; place-items: center; border-radius: 9px; color: #fff; font: 600 14px Manrope, sans-serif; cursor: pointer; white-space: nowrap; }
  .sm-bar button:hover { background: #12345E; }
  .sm-bar button[aria-pressed="true"], .sm-bar .sm-done { background: #1F7A4D; }
  .sm-bar svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }`;
const LINES = { left: "M4 6h16M4 12h10M4 18h13", center: "M4 6h16M7 12h10M5.5 18h13", right: "M4 6h16M10 12h10M7 18h13" };

// ---- typing ----
let editing = null; // { stop(save) }

function typeHere(el) {
  editing?.stop(true);
  const item = el.closest("[data-sm]");
  const key = item.dataset.sm;
  const held = el.closest("[data-drag]");
  const before = el.textContent;
  const field = (monthly() && FIELD_WHEN_MONTHLY[el.dataset.edit]) || el.dataset.edit;

  const bar = document.createElement("div");
  bar.className = "sm-bar";
  const button = (label, html, act) => {
    const b = document.createElement("button");
    b.type = "button"; b.innerHTML = html; b.title = label; b.setAttribute("aria-label", label);
    b.onclick = act;
    bar.append(b);
    return b;
  };
  const place = () => {
    const r = el.getBoundingClientRect(), w = bar.offsetWidth, h = bar.offsetHeight;
    bar.style.left = `${Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2))}px`;
    bar.style.top = `${r.top - h - 12 > 6 ? r.top - h - 12 : Math.min(innerHeight - h - 6, r.bottom + 12)}px`;
  };
  if (el.dataset.align) {
    const sides = Object.keys(LINES).map((side) => {
      const b = button(`Align ${side}`, `<svg viewBox="0 0 24 24"><path d="${LINES[side]}"/></svg>`, () => {
        const off = b.getAttribute("aria-pressed") === "true"; // a second click goes back to the normal design
        send({ rg: "align", key: el.dataset.align, side: off ? "" : side });
        sides.forEach((x) => x.setAttribute("aria-pressed", !off && x === b));
        setTimeout(place, 120);
      });
      b.setAttribute("aria-pressed", getContent().align[el.dataset.align] === side);
      return b;
    });
  }
  if (!key.startsWith("texts")) button("Open the full form", "Settings", () => { stop(true); send({ rg: "form", key }); });
  if (held) button("Remove", "Remove", () => { stop(false); send({ rg: "remove", group: held.dataset.drag, id: held.dataset.id }); });
  button("Done", "Done", () => stop(true)).className = "sm-done";
  bar.addEventListener("pointerdown", (e) => e.preventDefault()); // keep the cursor in the text
  bar.addEventListener("mousedown", (e) => e.preventDefault());

  const keys = (e) => {
    e.stopPropagation();
    if (e.key === "Enter") { e.preventDefault(); stop(true); }
    if (e.key === "Escape") stop(false);
  };
  const leave = () => stop(true);
  function stop(save) {
    if (editing?.stop !== stop) return;
    editing = null;
    const value = el.textContent.replace(/\s+/g, " ").trim();
    el.removeEventListener("keydown", keys);
    el.removeEventListener("blur", leave);
    removeEventListener("scroll", place, true);
    el.removeAttribute("contenteditable");
    el.blur();
    bar.remove();
    el.textContent = before; // React puts the new text in when the admin sends it back
    if (save && value !== before) send({ rg: "type", key, field, value });
  }
  editing = { stop };
  el.contentEditable = "plaintext-only";
  el.addEventListener("keydown", keys);
  el.addEventListener("blur", leave);
  addEventListener("scroll", place, true);
  document.body.append(bar);
  el.focus({ preventScroll: true });
  getSelection().selectAllChildren(el);
  place();
}

// ---- dragging ----
let justDragged = false;

function watchDrag() {
  let d = null; // { group, id, el, x, y, touch, timer, on, ghost, over, moves }
  const itemAt = (x, y) => all(`[data-drag="${d.group}"]`).find((el) => {
    const r = el.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  });
  const mark = () => all(`[data-drag="${d.group}"]`).forEach((el) => el.classList.toggle("sm-held", el.dataset.id === d.id));
  const begin = () => {
    editing?.stop(true);
    const r = d.el.getBoundingClientRect();
    d.on = true;
    d.ghost = d.el.cloneNode(true);
    d.ghost.classList.add("sm-ghost");
    if (d.el.tagName === "LI") d.ghost.classList.add("sm-ghost-text");
    d.ghost.removeAttribute("data-drag");
    Object.assign(d.ghost.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px` });
    d.dx = d.x - r.left; d.dy = d.y - r.top;
    // kept beside the original so it gets the same styles
    document.body.append(d.ghost);
    document.documentElement.classList.add("sm-dragging");
    getSelection().removeAllRanges();
    mark();
    if (d.touch) navigator.vibrate?.(15);
  };
  const end = (keep) => {
    if (!d) return;
    clearTimeout(d.timer);
    if (d.on) {
      d.ghost.remove();
      document.documentElement.classList.remove("sm-dragging");
      all(".sm-held").forEach((el) => el.classList.remove("sm-held"));
      justDragged = true;
      setTimeout(() => { justDragged = false; }, 60);
      if (keep && d.moves.length) send({ rg: "move", group: d.group, moves: d.moves });
      else if (d.moves.length) setContent(d.before);
    }
    d = null;
  };
  addEventListener("pointerdown", (e) => {
    const el = e.target.closest("[data-drag]");
    if (!el || e.button || !e.isPrimary || e.target.isContentEditable) return;
    d = { group: el.dataset.drag, id: el.dataset.id, el, x: e.clientX, y: e.clientY, touch: e.pointerType !== "mouse", moves: [], over: null, before: getContent() };
    if (d.touch) d.timer = setTimeout(begin, 300);
  }, true);
  addEventListener("pointermove", (e) => {
    if (!d) return;
    const far = Math.hypot(e.clientX - d.x, e.clientY - d.y);
    if (!d.on) {
      if (d.touch) { if (far > 10) end(false); return; } // a normal swipe scrolls the page
      if (far < 6) return;
      begin();
    }
    d.ghost.style.left = `${e.clientX - d.dx}px`;
    d.ghost.style.top = `${e.clientY - d.dy}px`;
    if (e.clientY < 60) scrollBy(0, -12); else if (e.clientY > innerHeight - 60) scrollBy(0, 12);
    const over = itemAt(e.clientX, e.clientY)?.dataset.id ?? null;
    if (over === d.over) return; // wait until the pointer leaves, so items do not jump back and forth
    d.over = over;
    if (over === null || over === d.id) return;
    d.moves.push([d.id, over]);
    setContent(moveItem(getContent(), d.group, d.id, over));
    if (d.group.endsWith(".features")) d.id = over; // points are known by their position
    requestAnimationFrame(() => d && (mark(), d.over = itemAt(e.clientX, e.clientY)?.dataset.id ?? null));
  }, true);
  addEventListener("pointerup", () => end(true), true);
  addEventListener("pointercancel", () => end(false), true);
  addEventListener("keydown", (e) => { if (e.key === "Escape") end(false); }, true);
  addEventListener("touchmove", (e) => { if (d?.on) e.preventDefault(); }, { passive: false, capture: true });
  addEventListener("dragstart", (e) => e.preventDefault(), true); // links and photos have their own drag
  addEventListener("contextmenu", (e) => { if (e.target.closest("[data-drag]")) e.preventDefault(); }, true);
}

export function startPreview() {
  if (!previewing) return;
  document.documentElement.classList.add("sm-preview");
  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.append(style);
  // the preview stays open for hours, so films and endless effects are switched off to keep the computer fast
  HTMLMediaElement.prototype.play = () => Promise.resolve();
  all("video").forEach((v) => { v.autoplay = false; v.pause(); });
  all("svg").forEach((s) => s.pauseAnimations());

  addEventListener("message", (e) => {
    if (e.origin !== location.origin || e.source !== window.parent) return;
    const m = e.data;
    if (m?.rg === "content") {
      setContent(m.content);
      setTimeout(() => dispatchEvent(new Event("rg:content"))); // once React has drawn it
      requestAnimationFrame(() => all("[data-buy]").forEach((el) => { if (!el.isContentEditable) el.textContent = monthly() ? el.dataset.fin : el.dataset.buy; }));
    }
    if (m?.rg === "typeLast") {
      setTimeout(() => {
        const words = all(`[data-drag="${m.group}"]`).at(-1);
        if (words?.dataset.edit) typeHere(words);
      }, 80);
    }
    if (m?.rg === "show") {
      all(".sm-on").forEach((el) => el.classList.remove("sm-on"));
      const found = all("[data-sm]").filter((el) => el.dataset.sm === m.key);
      found.forEach((el) => el.classList.add("sm-on"));
      const [part, id] = m.key.split(":");
      // after the redraw above, so an item that was just added is already there
      setTimeout(() => dispatchEvent(new CustomEvent("rg:show", { detail: { part, id, details: m.details } })));
      if (m.still) return;
      const target = (part !== "projects" && found[0]) || document.getElementById({ products: "about", plans: "pricing", services: "services", projects: "projects", banner: "top" }[part]);
      target?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  });
  addEventListener("click", (e) => {
    if (e.target.closest(".sm-bar")) return;
    const link = e.target.closest("a");
    const pass = e.target.closest("[data-pass]"); // the website itself answers this click: next photo, open details
    const add = e.target.closest("[data-add]");
    const item = e.target.closest("[data-sm]");
    if (pass && !justDragged) {
      if (link) e.preventDefault();
      if (item && !link && item.dataset.sm !== "banner" && (item.dataset.pos ?? "0") === "0") send({ rg: "edit", key: item.dataset.sm });
      return;
    }
    if (justDragged || add || item) { e.preventDefault(); e.stopPropagation(); }
    if (justDragged) return;
    if (add) { editing?.stop(true); send({ rg: "add", group: add.dataset.add }); return; }
    if (item) {
      const words = e.target.closest("[data-edit]") || (item.dataset.drag === "actions" && item.querySelector("[data-edit]"));
      if (words?.isContentEditable) return;
      send({ rg: "edit", key: item.dataset.sm, typing: !!words });
      if (words) typeHere(words);
    } else if (link) {
      e.preventDefault(); // links move inside the preview only
      const to = link.getAttribute("href");
      if (to?.length > 1 && to.startsWith("#")) document.getElementById(to.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }
  }, true);
  addEventListener("submit", (e) => { e.preventDefault(); e.stopPropagation(); }, true);
  watchDrag();
  send({ rg: "ready" });
}
