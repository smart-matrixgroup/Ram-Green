// `npm run dev`: runs the admin API on this computer. Publishing writes to the project folder;
// nothing goes online. The history is kept in .cms-local/.
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { loadEnv } from "vite";
import { handle, ApiError } from "./api.js";

function folderStore(root, onSave) {
  const file = path.join(root, "src/content/site.json");
  const log = path.join(root, ".cms-local/history.json");
  const versionOf = (raw) => createHash("sha1").update(raw).digest("hex");
  const readLog = async () => (existsSync(log) ? JSON.parse(await readFile(log, "utf8")) : []);
  const read = async () => {
    const raw = await readFile(file, "utf8");
    return { content: JSON.parse(raw), version: versionOf(raw) };
  };
  return {
    read,
    hasPhoto: async (p) => existsSync(path.join(root, "public", p)),
    history: async () => (await readLog()).map(({ content, ...item }) => item),
    async readAt(id) {
      const hit = (await readLog()).find((x) => x.id === id);
      if (!hit) throw new ApiError(400, "That version was not found.");
      return hit.content;
    },
    async save({ content, photos, note, who }) {
      const items = await readLog();
      if (!items.length) items.push({ id: "start", date: new Date().toISOString(), who: "Developer", note: "The website before the first change", content: (await read()).content });
      for (const [p, data] of Object.entries(photos)) {
        const to = path.join(root, "public", p);
        await mkdir(path.dirname(to), { recursive: true });
        await writeFile(to, Buffer.from(data, "base64"));
      }
      const raw = JSON.stringify(content, null, 2) + "\n";
      const id = `v${Date.now()}`;
      await mkdir(path.dirname(log), { recursive: true });
      await writeFile(log, JSON.stringify([{ id, date: new Date().toISOString(), who, note, content }, ...items], null, 1));
      await writeFile(file, raw);
      onSave();
      return { content, version: versionOf(raw), id };
    },
    status: async () => ({ state: "live" }),
  };
}

export const adminOnThisComputer = () => ({
  name: "admin-on-this-computer",
  apply: "serve",
  // a publish must not reload the admin page itself; the website shows it on the next refresh
  config: () => ({ server: { watch: { ignored: ["**/src/content/site.json", "**/.cms-local/**"] } } }),
  configureServer(server) {
    const root = server.config.root;
    const store = folderStore(root, () => {
      // by ending, because Windows may write the drive letter as d: or D:
      for (const f of server.moduleGraph.fileToModulesMap.keys()) if (f.endsWith("/src/content/site.json")) server.moduleGraph.onFileChange(f);
    });
    server.middlewares.use(async (req, res, next) => {
      const url = new URL(req.url, "http://localhost");
      if (url.pathname === "/sm-admin") { res.writeHead(302, { Location: "/sm-admin/" }); return res.end(); }
      if (!url.pathname.startsWith("/sm-api/")) return next();
      const env = loadEnv("development", root, "CMS_");
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const headers = new Headers();
      for (const k of ["authorization", "content-type", "content-length"]) if (req.headers[k]) headers.set(k, req.headers[k]);
      const out = await handle(
        new Request(url, { method: req.method, headers, body: chunks.length ? Buffer.concat(chunks) : undefined }),
        url.pathname.slice("/sm-api/".length),
        { email: env.CMS_ADMIN_EMAIL?.toLowerCase(), passwordHash: env.CMS_PASSWORD_HASH, secret: env.CMS_SESSION_SECRET },
        store,
      );
      res.writeHead(out.status, Object.fromEntries(out.headers));
      res.end(await out.text());
    });
  },
});
