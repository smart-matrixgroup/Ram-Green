// Makes the admin account for this computer:  npm run admin:account -- owner@example.com "the password"
// Writes .env.local (never uploaded to GitHub). Online, the same three values are Cloudflare secrets.
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { hashPassword } from "../worker/auth.js";

const [email, password] = process.argv.slice(2);
if (!email?.includes("@") || !password || password.length < 10) {
  console.error('Use: npm run admin:account -- owner@example.com "a password of 10 or more characters"');
  process.exit(1);
}
const old = existsSync(".env.local") ? readFileSync(".env.local", "utf8").split(/\r?\n/).filter((l) => l && !/^CMS_(ADMIN_EMAIL|PASSWORD_HASH|SESSION_SECRET)=/.test(l)) : [];
writeFileSync(".env.local", [...old, `CMS_ADMIN_EMAIL=${email.trim().toLowerCase()}`, `CMS_PASSWORD_HASH=${await hashPassword(password)}`, `CMS_SESSION_SECRET=${randomBytes(32).toString("base64url")}`, ""].join("\n"));
console.log(`Admin account ready for ${email}. Sign in at http://localhost:5173/sm-admin/`);
