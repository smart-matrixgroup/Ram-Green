// The admin server online (Cloudflare Worker). Settings: worker/wrangler.toml; secrets: see README.
import { handle } from "./api.js";
import { githubStore } from "./github.js";

export default {
  async fetch(req, env) {
    const origin = req.headers.get("origin");
    const allowed = env.ALLOWED_ORIGINS.split(",").map((s) => s.trim());
    const cors = allowed.includes(origin)
      ? { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Headers": "authorization, content-type", "Access-Control-Max-Age": "86400", Vary: "Origin" }
      : { Vary: "Origin" };
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const cfg = { email: env.CMS_ADMIN_EMAIL?.trim().toLowerCase(), passwordHash: env.CMS_PASSWORD_HASH, secret: env.CMS_SESSION_SECRET };
    const store = githubStore({ token: env.GITHUB_TOKEN, repo: env.GITHUB_REPO, branch: env.GITHUB_BRANCH });
    const res = await handle(req, new URL(req.url).pathname.replace(/^\/sm-api\//, ""), cfg, store);
    for (const [k, v] of Object.entries(cors)) res.headers.set(k, v);
    return res;
  },
};
