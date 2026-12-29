// Small changes to the content, used by the admin and its live preview.
// A group is a list that can be dragged: "products", "services", "actions" or "plans:essential.features".
const inGroup = (content, group, fn) => {
  const [part, id] = group.replace(".features", "").split(":");
  return id
    ? { ...content, [part]: content[part].map((p) => (p.id === id ? { ...p, features: fn(p.features) } : p)) }
    : { ...content, [part]: fn(content[part]) };
};
const indexOf = (list, id) => (typeof list[0] === "string" ? +id : list.findIndex((x) => x.id === id));

// Puts one item where another one is now. Points have no id, so their position is used.
export const moveItem = (content, group, id, overId) => inGroup(content, group, (list) => {
  const from = indexOf(list, id), to = indexOf(list, overId);
  if (from < 0 || to < 0 || from === to) return list;
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
});
export const removeItem = (content, group, id) => inGroup(content, group, (list) => list.filter((_, i) => i !== indexOf(list, id)));
export const addItem = (content, group, item) => inGroup(content, group, (list) => [...list, item]);

// Sets one value inside an item: setIn(service, "facts.1.0", "Cost")
export function setIn(item, path, value) {
  const [key, ...rest] = String(path).split(".");
  const copy = Array.isArray(item) ? [...item] : { ...item };
  copy[key] = rest.length ? setIn(item[key], rest.join("."), value) : value;
  return copy;
}

// The same content with every photo path replaced (the preview shows photos that are not published yet).
export const mapPhotos = (c, fn) => ({
  ...c,
  banner: { photos: c.banner.photos.map(fn) },
  services: c.services.map((s) => ({ ...s, photo: fn(s.photo) })),
  projects: c.projects.map((p) => ({ ...p, photos: p.photos.length ? p.photos.map(fn) : [fn("")] })),
  products: c.products.map((p) => ({ ...p, photo: fn(p.photo) })),
});
