import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { adminOnThisComputer } from "./worker/dev.js";

// Normal builds serve the site from "/". For GitHub Pages it lives under /Ram-Green/:
//   npm run build:pages   (vite build --mode pages)
const PAGES_BASE = "/Ram-Green/";

// Photos and icons are written as "/assets/..." and "/icons/..." in the code.
// When the site is served under a sub-path, add that path in front of them at build time.
const prefixPublicPaths = (base) => ({
  name: "prefix-public-paths",
  enforce: "pre",
  transform(code, id) {
    if (base === "/" || !/[\\/]src[\\/].*\.(jsx?|tsx?)$/.test(id)) return null;
    return code.replace(/(["'`(])\/(assets|icons)\//g, `$1${base}$2/`);
  },
});

// /api goes to the Ram Green backend (ramgreen-app/server, port 5175) in dev and preview.
const proxy = { "/api": { target: "http://localhost:5175", changeOrigin: true } };

export default defineConfig(({ mode }) => {
  const base = mode === "pages" ? PAGES_BASE : "/";
  return {
    base,
    plugins: [prefixPublicPaths(base), react(), adminOnThisComputer()],
    // two pages: the website and the admin (/sm-admin/)
    build: { rollupOptions: { input: ["index.html", "sm-admin/index.html"] } },
    server: { proxy },
    preview: { proxy },
  };
});
