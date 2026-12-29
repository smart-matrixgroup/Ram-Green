// Which service or project is open in its detail view (Overlays.jsx draws it, site.js opens and closes it).
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

let open = { services: null, projects: null };
const listeners = new Set();
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

export const useDetail = () => useSyncExternalStore(subscribe, () => open);
// drawn at once, so the caller can use the new elements right away
export const showDetail = (part, id) => { open = { ...open, [part]: id }; flushSync(() => listeners.forEach((fn) => fn())); };
