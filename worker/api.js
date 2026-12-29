// The admin API. It runs in two places with the same rules:
//   worker/index.js  online, on Cloudflare, saving to GitHub
//   worker/dev.js    on this computer during `npm run dev`, saving to the project folder
import { checkPassword, makeToken, readToken } from "./auth.js";
import { changes, clean, fill, photosIn, problems, UPLOAD_PATH } from "../src/content/rules.js";

export class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const MAX_BODY = 20e6;
const MAX_PHOTO = 2e6; // base64 characters
const MAX_NEW_PHOTOS = 25;
const tries = new Map(); // who -> { n, until }

function limitTries(who) {
  const t = tries.get(who);
  if (t && t.until > Date.now() && t.n >= 8) throw new ApiError(429, "Too many tries. Wait 10 minutes and try again.");
}
function countTry(who) {
  const t = tries.get(who);
  tries.set(who, { n: t && t.until > Date.now() ? t.n + 1 : 1, until: Date.now() + 6e5 });
}

async function readBody(req) {
  if (+(req.headers.get("content-length") || 0) > MAX_BODY) throw new ApiError(413, "The photos are too large. Publish fewer photos at a time.");
  try { return (await req.json()) || {}; } catch { throw new ApiError(400, "The request could not be read."); }
}

function checkPhotos(photos, content) {
  const used = new Set(photosIn(content));
  const out = {};
  for (const [path, data] of Object.entries(photos || {})) {
    if (!used.has(path)) continue;
    // WebP starts with "RIFF", JPEG with FF D8 FF
    if (!UPLOAD_PATH.test(path) || typeof data !== "string" || !/^(UklGR|\/9j\/)[A-Za-z0-9+/]+={0,2}$/.test(data)) throw new ApiError(400, "One of the photos is not a valid picture.");
    if (data.length > MAX_PHOTO) throw new ApiError(400, "One of the photos is too large.");
    out[path] = data;
  }
  // Cloudflare allows a limited number of calls to GitHub for one request
  if (Object.keys(out).length > MAX_NEW_PHOTOS) throw new ApiError(400, `Publish at most ${MAX_NEW_PHOTOS} new photos at a time.`);
  return out;
}

const note = (from, to) => {
  const list = changes(from, to);
  return list.slice(0, 20).map((c) => (c.from === undefined ? c.what : `${c.what}: ${c.from} → ${c.to}`)).join("\n") + (list.length > 20 ? `\nand ${list.length - 20} more` : "");
};

async function route(req, path, cfg, store) {
  const post = req.method === "POST";
  if (post && path === "login") {
    if (!cfg.email || !cfg.passwordHash || !cfg.secret) throw new ApiError(503, "No admin account is set up yet.");
    const who = req.headers.get("cf-connecting-ip") || "local";
    limitTries(who);
    const { email, password } = await readBody(req);
    const good = await checkPassword(String(password || ""), cfg.passwordHash);
    if (!good || String(email || "").trim().toLowerCase() !== cfg.email) { countTry(who); throw new ApiError(401, "The email or password is not right."); }
    tries.delete(who);
    return { token: await makeToken(cfg), email: cfg.email };
  }

  const user = cfg.secret && (await readToken(cfg, (req.headers.get("authorization") || "").replace(/^Bearer /, "")));
  if (!user) throw new ApiError(401, "Please sign in again.");

  if (!post && path === "content") return store.read();
  if (!post && path === "history") return { items: await store.history() };
  if (!post && path === "status") return store.status(new URL(req.url).searchParams.get("id") || "");

  if (post && (path === "publish" || path === "restore")) {
    const body = await readBody(req);
    const now = await store.read();
    if (!body.force && body.version !== now.version) throw new ApiError(409, "The website was changed on another device after you started.");
    const restoring = path === "restore";
    const next = clean(restoring ? fill(await store.readAt(String(body.id || "")), now.content) : body.content);
    const bad = problems(next);
    if (bad.length) throw new ApiError(400, bad[0].message);
    const photos = restoring ? {} : checkPhotos(body.photos, next);
    // photos are never deleted, so only ones that are new to the website need a look
    const known = new Set(photosIn(clean(now.content)));
    const missing = restoring ? [] : photosIn(next).filter((p) => UPLOAD_PATH.test(p) && !photos[p] && !known.has(p));
    for (const p of missing.slice(0, MAX_NEW_PHOTOS)) if (!(await store.hasPhoto(p))) throw new ApiError(400, "One of the new photos did not arrive. Choose it again.");
    const what = note(clean(now.content), next);
    if (!what) throw new ApiError(400, "Nothing has changed.");
    return store.save({ content: next, photos, note: restoring ? `Restored an earlier version\n${what}` : what, who: user.email });
  }
  throw new ApiError(404, "Not found.");
}

export async function handle(req, path, cfg, store) {
  const json = (status, data) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
  try {
    return json(200, await route(req, path, cfg, store));
  } catch (e) {
    if (e instanceof ApiError) return json(e.status, { error: e.message });
    console.error(e);
    return json(500, { error: "Something went wrong on the server. Nothing was changed. Try again in a minute." });
  }
}
