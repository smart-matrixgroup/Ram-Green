// The words, prices and photos the owner can change (site.json). Published from /sm-admin.
import { useSyncExternalStore } from "react";
import published from "./site.json";
import { digits } from "./rules.js";

let content = published;
const listeners = new Set();
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

export const useContent = () => useSyncExternalStore(subscribe, () => content);
export const getContent = () => content;
// only the admin's live preview calls this (lib/previewMode.js)
export const setContent = (next) => { content = next; listeners.forEach((fn) => fn()); };

export const asset = (path) => (path.startsWith("/") ? import.meta.env.BASE_URL + path.slice(1) : path);
export const waLink = (contact, text) => `https://wa.me/${digits(contact.whatsapp)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const telLink = (contact) => `tel:${contact.phone.replace(/[^\d+]/g, "")}`;
