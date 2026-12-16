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
- Contact details: change the `data-*` values on the `<section id="quote">` in `src/components/Contact.jsx`. These are the name, phone, WhatsApp, email and address. Also update the same details in `src/components/Footer.jsx`.

## Phone view

- Phones get the same website as desktop: the same sections, content, animations and flow (`src/App.jsx`, `src/styles.css`).
- Phone-only layout lives in the `max-width` blocks of `src/styles.css`; desktop rules are not changed by them.
- On phones it also behaves like an app: bottom tab bar, Back closes open panels, and it can be added to the home screen.
