import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The phone app (src/phone) calls the Ram Green backend as /api: in dev and preview that goes to
// ramgreen-app/server on port 5175. If the backend is off, the app uses its built-in content.
const proxy = { "/api": { target: "http://localhost:5175", changeOrigin: true } };

export default defineConfig({
  plugins: [react()],
  server: { proxy },
  preview: { proxy },
});
