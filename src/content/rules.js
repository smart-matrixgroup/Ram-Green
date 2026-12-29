// What the website content may look like. Shared by the admin page (messages while editing)
// and the admin server (the real check before anything is saved).

export const KINDS = {
  panel: "Solar panel", inverter: "Inverter", battery: "Battery", combiner: "Combiner box",
  mount: "Mounting", light: "Light", other: "Other",
};
export const ACTIONS = { whatsapp: "WhatsApp chat", call: "Phone call", email: "Email", directions: "Directions", save: "Save contact", link: "Any link" };
export const ICONS = { survey: "House", install: "Solar panel", battery: "Battery", care: "Monitoring" };
export const CATS = { home: "Home", biz: "Business" };

// Single texts, by place on the website: key: [label, longest length]
export const TEXT_GROUPS = {
  banner: ["Words on the banner", {
    heroWord: ["Big name", 24], heroTitle1: ["Big line, first part", 24], heroTitle2: ["Big line, second part", 24], heroText: ["Short text", 160],
    heroLink: ["Link under the short text", 30], heroButton: ["First button", 20], heroButton2: ["Second button", 20], heroCount: ["Number on the photo card", 8], heroCountText: ["Words under that number", 24],
  }],
  numbers: ["Numbers under the banner", Object.fromEntries([1, 2, 3, 4].flatMap((n) => [[`stat${n}`, [`Number ${n}`, 12]], [`stat${n}Text`, [`Words under number ${n}`, 40]]]))],
  services: ["Services", { svcTitle: ["Services heading", 120], svcButton: ["Services button", 30] }],
  projects: ["Projects", { projTitle: ["Projects heading", 80] }],
  products: ["Products", { productsEyebrow: ["Small line above Products", 50], productsTitle: ["Products heading", 80], productsText: ["Products text", 400], productsButton: ["Products button", 30] }],
  plans: ["Prices", { plansTitle: ["Prices heading", 100] }],
  contact: ["Contact", { contactTitle: ["Contact heading", 80], contactText: ["Contact text", 300], contactButton: ["Contact form button", 30] }],
};
const TEXTS = Object.assign({}, ...Object.values(TEXT_GROUPS).map(([, fields]) => fields));
// the banner and its numbers have a fixed place in the design
const FIXED = new Set(["banner", "numbers"].flatMap((g) => Object.keys(TEXT_GROUPS[g][1])));
export const canAlignText = (key) => !FIXED.has(key);
export const onBannerPage = (key) => FIXED.has(key);

export const MAX = { products: 12, actions: 6, services: 8, projects: 12, features: 8, steps: 6, photos: 3 };
export const digits = (s) => String(s || "").replace(/\D/g, "");
export const UPLOAD_PATH = /^\/assets\/uploads\/[a-z0-9-]{1,80}\.(webp|jpg)$/;
const PHOTO_PATH = /^\/assets\/[A-Za-z0-9/_-]+\.(webp|jpe?g|png)$/;

const CONTACT = { name: 80, phone: 30, whatsapp: 30, email: 120, street: 160, city: 80, hours: 80 };
const PLAN = { name: 40, desc: 120, buy: 30, buyNote: 40, month: 30, monthNote: 40, button: 40 };
const SERVICE = { name: 50, text: 120, sub: 60 };
const PROJECT = { name: 50, loc: 60, size: 40, work: 60, badge: 60 };

const text = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const pick = (src, limits) => Object.fromEntries(Object.entries(limits).map(([k, max]) => [k, text(src?.[k], max)]));
const list = (v) => (Array.isArray(v) ? v : []);
const points = (v) => list(v).map((f) => text(f, 80)).filter(Boolean);
const one = (options, v, normal) => (Object.hasOwn(options, v ?? "") ? v : normal);
const facts = (v) => list(v).slice(0, 3).map((f) => [text(f?.[0], 24), text(f?.[1], 24)]).filter(([k, x]) => k && x);
const paths = (v) => list(v).map((p) => text(p, 200)).filter(Boolean);

// Fills in parts that did not exist yet when an older version was saved.
export const fill = (older, now) => ({ ...now, ...older, texts: { ...now.texts, ...older?.texts } });

// Keeps only the known fields, trimmed.
export function clean(c) {
  const plans = list(c?.plans);
  const canAlign = new Set([...Object.keys(TEXTS).filter(canAlignText).map((k) => `texts.${k}`), ...plans.flatMap((p) => ["name", "desc", "buy", "buyNote", "features", "button"].map((f) => `plans:${p?.id}.${f}`))]);
  return {
    banner: { photos: paths(c?.banner?.photos).slice(0, MAX.photos) },
    texts: Object.fromEntries(Object.entries(TEXTS).map(([k, [, max]]) => [k, text(c?.texts?.[k], max)])),
    align: Object.fromEntries(Object.entries(c?.align || {}).filter(([k, v]) => canAlign.has(k) && ["left", "center", "right"].includes(v)).sort(([a], [b]) => (a < b ? -1 : 1))),
    services: list(c?.services).map((s) => ({
      id: text(s?.id, 40), ...pick(s, SERVICE), icon: one(ICONS, s?.icon, "survey"), photo: text(s?.photo, 200), features: points(s?.features), facts: facts(s?.facts),
      steps: list(s?.steps).map((x) => [text(x?.[0], 40), text(x?.[1], 90), text(x?.[2], 20)]).filter(([title]) => title), show: s?.show !== false,
    })),
    projects: list(c?.projects).map((p) => ({
      id: text(p?.id, 40), ...pick(p, PROJECT), cat: one(CATS, p?.cat, "home"), photos: paths(p?.photos), features: points(p?.features), facts: facts(p?.facts), show: p?.show !== false,
    })),
    products: list(c?.products).map((p) => ({
      id: text(p?.id, 40), name: text(p?.name, 60), kind: one(KINDS, p?.kind, "other"), price: text(p?.price, 30), photo: text(p?.photo, 200), show: p?.show !== false,
    })),
    plans: plans.map((p) => ({ id: text(p?.id, 40), ...pick(p, PLAN), features: points(p?.features) })),
    contact: pick(c?.contact, CONTACT),
    actions: list(c?.actions).map((a) => ({ id: text(a?.id, 40), type: one(ACTIONS, a?.type, "link"), label: text(a?.label, 24), url: text(a?.url, 300), show: a?.show !== false })),
  };
}

export const photosIn = (c) => [...c.banner.photos, ...c.services.map((s) => s.photo), ...c.projects.flatMap((p) => p.photos), ...c.products.map((p) => p.photo)];

// Everything that must be fixed before publishing: [{ key, message }], key = the item to open.
export function problems(c) {
  const out = [];
  const add = (key, message) => out.push({ key, message });
  const { contact: k } = c;
  if (!k.name) add("contact", "Add the company name.");
  if (digits(k.phone).length < 9) add("contact", "The phone number looks too short.");
  if (digits(k.whatsapp).length < 11 || digits(k.whatsapp).startsWith("0")) add("contact", "Write the WhatsApp number with the country code, like +94 70 500 5200.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(k.email)) add("contact", "The email address is not complete.");
  if (!k.street || !k.city) add("contact", "Add the street and the city.");

  for (const [key, [label]] of Object.entries(TEXTS)) if (!c.texts[key]) add(`texts:${key}`, `${label} is empty.`);
  if (!c.banner.photos.length) add("banner", "The banner needs at least one photo.");
  for (const a of c.actions) {
    if (!a.label) add(`actions:${a.id}`, "A contact button has no text.");
    if (a.type === "link" && !/^https?:\/\/[^\s"<>]+\.[^\s"<>]+$/i.test(a.url)) add(`actions:${a.id}`, `Add the link for the ${a.label || "new"} button. It starts with https://`);
  }

  const ids = new Set();
  for (const part of ["services", "projects", "products", "plans", "actions"]) {
    for (const p of c[part]) {
      if (!/^[a-z0-9-]+$/.test(p.id) || ids.has(p.id)) add(part === "actions" ? "contact" : part, "An item could not be saved. Remove it and add it again.");
      ids.add(p.id);
    }
    const page = part === "actions" ? "contact" : part;
    if (MAX[part] && c[part].length > MAX[part]) add(page, `The website fits at most ${MAX[part]} ${part === "actions" ? "contact buttons" : part}.`);
    if (["services", "projects", "products"].includes(part)) {
      if (!c[part].some((p) => p.show)) add(part, `Show at least one of the ${part} on the website.`);
      for (const p of c[part]) {
        const key = `${part}:${p.id}`, what = part.slice(0, -1);
        if (!p.name) add(key, `A ${what} has no name.`);
        const photos = p.photos || [p.photo];
        if (!photos.length || !photos.every((x) => PHOTO_PATH.test(x))) add(key, `Add a photo for ${p.name || `the new ${what}`}.`);
        if (p.features?.length > MAX.features) add(key, `${p.name} fits at most ${MAX.features} points.`);
      }
    }
  }
  if (!c.banner.photos.every((x) => PHOTO_PATH.test(x))) add("banner", "One of the banner photos could not be saved. Choose it again.");
  for (const s of c.services) {
    if (!s.text) add(`services:${s.id}`, `Add a short text for ${s.name || "the new service"}.`);
    if (s.steps.length > MAX.steps) add(`services:${s.id}`, `${s.name} fits at most ${MAX.steps} steps.`);
  }
  for (const p of c.projects) {
    if (!p.loc) add(`projects:${p.id}`, `Add the place for ${p.name || "the new project"}.`);
    if (p.photos.length > MAX.photos) add(`projects:${p.id}`, `${p.name} fits at most ${MAX.photos} photos.`);
  }
  if (c.plans.length !== 3) add("plans", "The website needs exactly 3 price plans.");
  for (const p of c.plans) {
    if (!p.name || !p.buy || !p.month || !p.button) add(`plans:${p.id}`, `${p.name || "A price plan"} has an empty name, price or button.`);
    if (!p.features.length || p.features.length > MAX.features) add(`plans:${p.id}`, `${p.name} needs 1 to ${MAX.features} points.`);
  }
  return out;
}

const LABELS = {
  name: "name", phone: "phone number", whatsapp: "WhatsApp number", email: "email", street: "street", city: "city", hours: "opening hours",
  label: "text", type: "what it does", url: "link", kind: "type", text: "short text", sub: "small line", icon: "icon", cat: "group", loc: "place", size: "system size",
  work: "kind of work", badge: "system label", price: "price", photo: "photo", photos: "photos", desc: "description", buy: "full price", buyNote: "note beside full price",
  month: "monthly price", monthNote: "note beside monthly price", button: "button text", features: "points", facts: "facts", steps: "steps",
};
const OPTIONS = { type: ACTIONS, kind: KINDS, icon: ICONS, cat: CATS };
const asWords = (k, v) => (OPTIONS[k] ? OPTIONS[k][v] : Array.isArray(v) ? v.map((x) => (Array.isArray(x) ? x.filter(Boolean).join(": ") : x)).join(", ") : v) || "(empty)";
const ORDER = { actions: "the contact buttons" };

// The differences in plain words: [{ what, from, to }]
export function changes(a, b) {
  const out = [];
  const fields = (who, x, y) => {
    for (const k of Object.keys(LABELS)) {
      if (!(k in y) || JSON.stringify(x[k]) === JSON.stringify(y[k])) continue;
      if (k === "photo") out.push({ what: `${who}: new photo` });
      else if (k === "photos") out.push({ what: `${who}: photos changed` });
      else out.push({ what: `${who}: ${LABELS[k]}`, from: asWords(k, x[k]), to: asWords(k, y[k]) });
    }
  };
  fields("Banner", a.banner, b.banner);
  fields("Contact", a.contact, b.contact);
  for (const [k, [label]] of Object.entries(TEXTS)) if (a.texts[k] !== b.texts[k]) out.push({ what: label, from: a.texts[k] || "(empty)", to: b.texts[k] || "(empty)" });
  for (const k of new Set([...Object.keys(a.align), ...Object.keys(b.align)])) {
    if (a.align[k] === b.align[k]) continue;
    const [item, field] = k.split(".");
    const plan = b.plans.find((p) => `plans:${p.id}` === item);
    out.push({ what: `${plan ? `${plan.name}: ${LABELS[field]}` : TEXTS[field][0]}, position`, from: a.align[k] || "normal", to: b.align[k] || "normal" });
  }
  const title = (p) => p.name ?? `${p.label || "New"} button`;
  for (const part of ["services", "projects", "products", "plans", "actions"]) {
    const before = new Map(a[part].map((p) => [p.id, p]));
    const after = new Map(b[part].map((p) => [p.id, p]));
    for (const p of b[part]) {
      const old = before.get(p.id);
      if (!old) { out.push({ what: `Added ${title(p)}` }); continue; }
      fields(title(old), old, p);
      if ("show" in p && old.show !== p.show) out.push({ what: `${title(p)}: ${p.show ? "shown again" : "hidden"}` });
    }
    for (const p of a[part]) if (!after.has(p.id)) out.push({ what: `Removed ${title(p)}` });
    const order = (items, other) => items.filter((p) => other.has(p.id)).map((p) => p.id).join();
    if (order(a[part], after) !== order(b[part], before)) out.push({ what: `Changed the order of ${ORDER[part] || part}` });
  }
  return out;
}
