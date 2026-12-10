# Qiap landing page

Next.js (App Router, static export) + Tailwind v4. Design system comes from `../design.md`.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npx serve out      # preview the build
```

## Structure
- `app/globals.css` — all design tokens (`@theme`), pills, glass, sky wash, marquee, reveal.
- `components/Screens.tsx` — the in-app screens (Home, Ringing, Workout, Library, History, Editor) drawn in HTML/CSS so the page needs no screenshots. Same tokens as the Android app.
- `components/Phone.tsx` — device frame; content is authored at 280×580 and scaled.
- `components/Skeleton.tsx` — pose-landmark figure (also used for exercise tiles).
- `components/Brand.tsx` — logo glyph and the 醒 seal.
- Sections: `Nav`, `Hero`, `FeatureMarquee`, `Statement`, `PhoneCarousel`, `Bento`, `Modes`, `HowItWorks`, `Exercises`, `Faq`, `CtaBanner`, `Footer`.

## TODO before launch
- [ ] **Wire the waitlist** in `components/Waitlist.tsx` (it currently validates the email and says early access isn't open; nothing is sent anywhere).
- [ ] Replace `hello@qiap.app`, the social links and the privacy / terms links in `Footer.tsx` and `Faq.tsx` with real ones.
- [x] 醒 seal is now a vector path (`SEAL_PATH` in `Brand.tsx`, from Noto Serif CJK SC Bold, OFL). Reuse it for the Android app icon and stamp.
- [ ] Add real Play Store link when it exists; add real testimonials only once real users exist (none are faked here).
- [x] Favicon (`app/icon.svg`), share image (`app/opengraph-image.png`), `robots` and `sitemap` added. Change `https://qiap.app` in `app/robots.ts` and `app/sitemap.ts` if your domain differs.
- [ ] Run Lighthouse on a mid-range phone profile. Targets are in `../design.md` §9.

## Deploy (Pxxl, or any Node host)
By default `npm run build` makes a normal Next.js server build and `npm start` runs `next start`
(it honours `PORT`). Every page is still prerendered at build time, so visitors get static HTML.

We do **not** use `output: "export"` by default: Pxxl detects it and swaps in its own static server
(`pxxl-node-static-server.js`), which crashed with a SyntaxError on Node 26 before ever reading the
site, and it ignored our own start script. Without the export flag it runs `npm start` like any Node app.

| Setting | Value |
|---|---|
| Base directory | `web` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Start command | `npm start` (the default) |
| Port | `3000` (or whatever `PORT` is) |

The exercise pages are generated from `../app/.../ExerciseCatalog.kt` during `npm run build`, so the
host must clone the whole repository, not only `web/`.

### Static export (CI, or a plain file host)
`QIAP_STATIC=1 npm run build` writes `./out`; `npm run start:static` serves it with
`scripts/serve.mjs` (no dependencies).
