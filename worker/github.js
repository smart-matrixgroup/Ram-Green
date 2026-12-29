// Saves content as commits in the website's GitHub repository. Every publish is one commit,
// so the history is the repository's own history.
import { ApiError } from "./api.js";

const FILE = "src/content/site.json";
const decode = (b64) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), (c) => c.charCodeAt(0))));

export function githubStore({ token, repo, branch }) {
  const gh = async (path, opts = {}) => {
    const res = await fetch(`https://api.github.com/repos/${repo}/${path}`, {
      method: opts.body ? opts.method || "POST" : "GET",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "website-admin" },
      body: opts.body && JSON.stringify(opts.body),
    });
    if (opts.maybe && res.status === 404) return null;
    if (res.status === 422 && opts.method === "PATCH") throw new ApiError(409, "The website was changed at the same moment. Try again.");
    if (!res.ok) throw new Error(`GitHub ${res.status} for ${path}`);
    return res.json();
  };
  const fileAt = (ref) => gh(`contents/${FILE}?ref=${encodeURIComponent(ref)}`);
  const commits = () => gh(`commits?path=${FILE}&sha=${encodeURIComponent(branch)}&per_page=40`);

  return {
    async read() {
      const f = await fileAt(branch);
      return { content: decode(f.content), version: f.sha };
    },
    async readAt(id) {
      if (!/^[0-9a-f]{40}$/.test(id)) throw new ApiError(400, "That version was not found.");
      return decode((await fileAt(id)).content);
    },
    hasPhoto: async (path) => !!(await gh(`contents/public${path}?ref=${encodeURIComponent(branch)}`, { maybe: true })),
    async history() {
      return (await commits()).map((c) => {
        const [title, , ...rest] = c.commit.message.split("\n");
        const byAdmin = title.startsWith("Website: ");
        return { id: c.sha, date: c.commit.committer.date, who: byAdmin ? "Admin" : "Developer", note: byAdmin ? rest.join("\n") : title };
      });
    },
    async save({ content, photos, note }) {
      const head = (await gh(`git/ref/heads/${branch}`)).object.sha;
      const base = (await gh(`git/commits/${head}`)).tree.sha;
      const tree = [];
      for (const [path, data] of Object.entries(photos)) {
        const blob = await gh("git/blobs", { body: { content: data, encoding: "base64" } });
        tree.push({ path: `public${path}`, mode: "100644", type: "blob", sha: blob.sha });
      }
      const file = await gh("git/blobs", { body: { content: JSON.stringify(content, null, 2) + "\n", encoding: "utf-8" } });
      tree.push({ path: FILE, mode: "100644", type: "blob", sha: file.sha });
      const made = await gh("git/trees", { body: { base_tree: base, tree } });
      const commit = await gh("git/commits", { body: { message: `Website: content update\n\n${note}`, tree: made.sha, parents: [head] } });
      await gh(`git/refs/heads/${branch}`, { method: "PATCH", body: { sha: commit.sha, force: false } });
      return { content, version: file.sha, id: commit.sha };
    },
    async status(id) {
      if (!/^[0-9a-f]{40}$/.test(id)) throw new ApiError(400, "That version was not found.");
      const run = (await gh(`actions/runs?head_sha=${id}&per_page=1`)).workflow_runs[0];
      return { state: run?.status !== "completed" ? "building" : run.conclusion === "success" ? "live" : "failed" };
    },
  };
}
