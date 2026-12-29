# Ram Green: React version

This is the Ram Green solar landing page, built with React and Vite.

## Run it

```
npm install
npm run dev        # local site at http://localhost:5173 (reloads as you edit)
npm run build      # production files go into dist/
npm run preview    # serve the built dist/ folder to check it
```

To publish, upload the contents of `dist/`.

## Where things are

- `src/App.jsx` puts the sections together in page order.
- `src/components/` has one file per section:
  - Loader
  - SideRail
  - Hero
  - Trust
  - Solutions
  - Services
  - Calculator
  - Projects
  - About
  - Pricing
  - Reviews
  - Contact
  - Footer
  - Overlays (the project view and the service drawer)
- `src/lib/site.js` holds all the interactions:
  - scroll reveals and the side rail
  - the calculator and the projects coverflow
  - the reviews carousel and the contact map
  - the form
- `site.js` starts once, after the page first renders.
- `src/styles.css` holds every style.
- `public/assets/` holds the images. Paths like `/assets/hero.png` point here.

## Still to add

- About videos: put `about-1.mp4` to `about-6.mp4` in `public/assets/videos/`. They play in the diamond grid.

## Phone view

- Phones get the same website as desktop: the same sections, content, animations and flow (`src/App.jsx`, `src/styles.css`).
- Phone-only layout lives in the `max-width` blocks of `src/styles.css`; desktop rules are not changed by them.
- On phones it also behaves like an app: bottom tab bar, Back closes open panels, and it can be added to the home screen.

## Admin (/sm-admin/)

The owner changes products, prices and contact details at `/sm-admin/`. Those words live in `src/content/site.json`.

- `src/admin/` is the admin page. Visitors never load it.
- `src/content/rules.js` holds the checks and the "what changed" texts, used by the page and the server.
- `worker/` is the admin server: sign-in, publish, history, restore.

### On this computer

```
npm run admin:account -- you@example.com "a password of 10+ characters"
npm run dev        # then open http://localhost:5173/sm-admin/
```

Publishing here writes to this folder only. Commit `src/content/site.json` and `public/assets/uploads/` to keep test changes, or `git checkout src/content/site.json` to drop them.

### Online (not set up yet)

Each publish is a commit to the GitHub repository, and GitHub Pages must then rebuild the website.

1. GitHub: make a fine-grained token for the `Ram-Green` repository only, with Contents (read and write) and Actions (read).
2. Check `worker/wrangler.toml`, then from the `worker` folder run `npx wrangler deploy`.
3. Add the secrets with `npx wrangler secret put NAME`: `GITHUB_TOKEN`, and `CMS_ADMIN_EMAIL`, `CMS_PASSWORD_HASH`, `CMS_SESSION_SECRET` (`npm run admin:account` writes these three to `.env.local`).
4. Build the website with `VITE_CMS_API=https://<worker address>/sm-api/`, in a GitHub Actions workflow that runs `npm run build:pages` and publishes `dist/` on every push to `main`.
5. Limit sign-in tries with a Cloudflare rate limiting rule on `/sm-api/login`. The built-in limit resets when the Worker restarts.

### Changing things on the preview

`src/content/Editable.jsx` marks what can be changed: `heading()` and `words()` for text and alignment, `draggable()` for lists, `AddHere` for the "+ Add" buttons. `src/lib/previewMode.js` does the typing and dragging, and only runs inside the admin.
