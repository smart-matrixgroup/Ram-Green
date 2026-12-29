// Talks to the admin server. In `npm run dev` that is this computer; online it is the address in VITE_CMS_API.
const API = import.meta.env.DEV ? "/sm-api/" : import.meta.env.VITE_CMS_API;
const KEY = "rg-admin-session";

export const isLocal = import.meta.env.DEV;
export const session = {
  get: () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } },
  set: (s) => localStorage.setItem(KEY, JSON.stringify(s)),
  clear: () => localStorage.removeItem(KEY),
};

export async function api(path, body) {
  if (!API) throw new Error("The admin is not connected to its server yet. Ask your developer to finish the setup.");
  const s = session.get();
  let res;
  try {
    res = await fetch(API + path, {
      method: body ? "POST" : "GET",
      headers: { ...(body && { "Content-Type": "application/json" }), ...(s && { Authorization: `Bearer ${s.token}` }) },
      body: body && JSON.stringify(body),
    });
  } catch { throw new Error("No connection. Check the internet and try again."); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || "The server did not answer properly. Try again."), { status: res.status });
  return data;
}
