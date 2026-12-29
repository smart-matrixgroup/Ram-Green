// Unpublished changes stay in this browser (IndexedDB, because photos are too big for localStorage).
const open = () => new Promise((ok, no) => {
  const r = indexedDB.open("rg-admin", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("draft");
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
async function run(mode, fn) {
  const db = await open();
  try {
    return await new Promise((ok, no) => {
      const r = fn(db.transaction("draft", mode).objectStore("draft"));
      r.onsuccess = () => ok(r.result);
      r.onerror = () => no(r.error);
    });
  } finally { db.close(); }
}
export const loadDraft = () => run("readonly", (s) => s.get("now")).catch(() => null);
export const saveDraft = (d) => run("readwrite", (s) => s.put(d, "now")).catch(() => {});
export const clearDraft = () => run("readwrite", (s) => s.delete("now")).catch(() => {});
