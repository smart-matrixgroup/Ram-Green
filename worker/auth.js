// Sign-in for the single admin account. The password itself is never stored, only a salted hash of it.
const enc = new TextEncoder();
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const ROUNDS = 100000; // the most Cloudflare Workers allow
const HOURS = 12;

async function derive(password, salt, rounds) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: rounds }, key, 256);
}
const same = (a, b) => {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
};

export async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return `${ROUNDS}:${b64(salt)}:${b64(await derive(password, salt, ROUNDS))}`;
}
export async function checkPassword(password, stored) {
  const [rounds, salt, hash] = stored.split(":");
  return same(new Uint8Array(await derive(password, unb64(salt), +rounds)), unb64(hash));
}

// The password hash is part of the key, so a new password signs every device out.
const signKey = (cfg) => crypto.subtle.importKey("raw", enc.encode(`${cfg.secret}|${cfg.passwordHash}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

export async function makeToken(cfg) {
  const body = b64(enc.encode(JSON.stringify({ email: cfg.email, exp: Date.now() + HOURS * 36e5 })));
  return `${body}.${b64(await crypto.subtle.sign("HMAC", await signKey(cfg), enc.encode(body)))}`;
}
export async function readToken(cfg, token) {
  try {
    const [body, sig] = token.split(".");
    if (!(await crypto.subtle.verify("HMAC", await signKey(cfg), unb64(sig), enc.encode(body)))) return null;
    const data = JSON.parse(new TextDecoder().decode(unb64(body)));
    return data.email === cfg.email && data.exp > Date.now() ? data : null;
  } catch { return null; }
}
