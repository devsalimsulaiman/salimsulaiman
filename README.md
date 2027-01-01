# Salim Sulaiman Liman — "Working Papers" portfolio

A plain static site. No framework, no build step, no dependencies.
The design treats the portfolio like a research journal: a masthead, numbered
sections (§), marginalia, figures and tables. It fits someone who both ships
software and does academic research, and it looks nothing like a template.

## Run it locally

**Easiest:** unzip and double-click `index.html`. All paths are relative, so it
works straight from disk (links between pages, styles, fonts and scripts included).

For the closest match to production (clean URLs like `/about/`), serve the folder:

```bash
npx serve .                   # → http://localhost:3000   (or: npm start)
python3 -m http.server 8080   # → http://localhost:8080
```

## Deploy

The site itself is static, but the Instagram feed uses a small Netlify Function, and
**drag-and-drop deploys don't include functions**. Use one of these:

- **Git (recommended):** push this folder to a GitHub repo, then in Netlify choose
  *Add new site → Import an existing project*. No build command is needed: `netlify.toml` already
  sets the publish folder and functions folder.
- **CLI:** `npx netlify-cli deploy --prod` from this folder.

`netlify.toml` also sets cache and security headers (including a Content-Security-Policy that
allows Instagram's image CDN). Netlify serves `404.html` automatically.

## Instagram feed (optional, free)

**The short version:** Instagram no longer has a free "public" API that works without logging in.
The free official route is the *Instagram API with Instagram Login*. It needs your account to be a
**Professional** account (Creator or Business, free to switch) and an **access token**. The token is
like a password, so it must never go in the browser. It lives in Netlify, and a tiny function
(`netlify/functions/instagram.mjs`) fetches your latest 9 posts on the server and passes only the
images, captions and links to the page. Responses are cached for an hour.

By default the section shows the 4 curated posts from `data.js`. After the token is set, change
`instagram.useLiveFeed` to `true` and it will show your 4 newest posts instead, falling back to the
curated ones if Instagram can't be reached. The link to your full profile is always there.

**Setup (about 10 minutes, once):**

1. In the Instagram app: *Settings → Account type and tools → Switch to professional account*
   (Creator is fine).
2. Go to <https://developers.facebook.com/apps>, then *Create app*. Pick the use case
   **"Manage messaging & content on Instagram"** (the Instagram API with Instagram Login).
3. In the app, open *Instagram → API setup with Instagram login*, click **Add account** under
   "Generate access tokens", log in as @salimsulaiman.el, then click **Generate token**. Copy it.
   This is a long-lived token, valid for 60 days.
4. In Netlify: *Site configuration → Environment variables → Add a variable*.
   Key `IG_ACCESS_TOKEN`, value: the token. Then redeploy.
5. Done. A scheduled function (`instagram-refresh.mjs`) refreshes the token every week and saves the
   new one in Netlify Blobs, so it never expires as long as the site stays deployed.

To test it locally: run `npm install`, put `IG_ACCESS_TOKEN=...` in a `.env` file (never commit it),
then run `npm run dev` (Netlify Dev) and open the URL it prints.

## Editing content

Everything lives in `assets/js/data.js` (same structure as the original site's data file):
projects, core tech, courses and teaching hours, research and manuscripts, writing,
photography and contact details. Save the file and refresh; no build step.

- **Projects:** 15, newest first (My Rabbits replaces the earlier Rabbit Farm Management System entry). They now live on the Tech Portfolio page (section 3.4, `/tech/#projects`); the old `/projects/` URL redirects there. Screenshots are in `assets/img/projects/` (converted to WebP, ~40 KB each instead of ~1 MB).
  Filters use the `categories` slugs: `product`, `platform`, `ai`, `frontend`, `mobile`.
- **My Rabbits on Google Play:** the card shows "Google Play: to be available" because its `url` in
  `data.js` is empty. Once the app is live, set `url` to
  `https://play.google.com/store/apps/details?id=com.metrolabx.myrabbits` and the text becomes a
  "Get it on Google Play" link. `pendingLabel` works the same way for any project without a `url`.
- **Teaching hours** are the sum of `hours` across `academic.courses` (currently 191).
  "Ready for your courses" shows while every course has `placeholder: true`, exactly like the
  original. Remove that flag from real courses and it switches to "3 courses".
- **Photography:** 7 portrait frames, currently all the same placeholder still
  (`assets/img/photos/placeholder-portrait.webp`). For each real photo, drop the file in
  `assets/img/photos/` and edit its `src`, `alt` (what's in the picture, for screen readers),
  `title` and `caption` in `photography`. Portrait 4:5 works best. Captions show under each image on
  phones and tablets, and on hover or keyboard focus on desktop.
- **Latest on Instagram:** the 4 posts in `instagram.posts` (images in `assets/img/instagram/`).
  Their `alt` holds the full poem text so screen-reader users can read them too. The
  "Visit @salimsulaiman.el" button always opens the full profile.
- **Viewer:** clicking any photo or Instagram post opens a full-screen, Lightroom-style viewer with a
  filmstrip. It loops both ways: use the arrow buttons, ← / → keys, swipe or drag, or click a thumbnail.
  Esc or × closes it.
- **Writing (7 poems)** in `writing` are still the original placeholders, so they're marked
  `placeholder: true` and hidden. Replace them and delete the flag.

The project, tech, course and publication markup is also pre-rendered into the HTML for search
engines and no-JS visitors. When you edit `data.js`, the JavaScript re-renders those lists from it, so
the page always shows your latest data.

## Structure

```
index.html            Home
about/ tech/ academics/ free-time/ contact/   one index.html each (clean URLs)
projects/index.html   redirect stub: the archive now lives at /tech/#projects (Netlify also 301s it)
404.html
assets/css/main.css   all styles (tokens at the top: colours, type scale)
assets/js/data.js     ← edit your content here
assets/js/main.js     behaviour: nav, filters, gallery, Instagram, counters, motion
assets/fonts/         self-hosted Instrument Serif + IBM Plex (OFL)
assets/img/           signature logo (header, footer, hero watermark, favicons), portrait, UTP logo, project screenshots, gallery, icons, OG image
netlify/functions/     instagram.mjs (GET /api/instagram), instagram-refresh.mjs (weekly token refresh)
netlify/lib/token.mjs  token helper (Netlify Blobs, falling back to the env var)
assets/js/icons.js     tech, social and UI icons (Simple Icons, CC0 · Lucide, ISC)
sitemap.xml robots.txt site.webmanifest netlify.toml package.json
```

## Accessibility

- Mobile menu slides in from the side: body scroll is locked, focus is trapped inside it, the page behind is `inert`, and Esc, the × button or tapping outside closes it
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, logical heading order
- Skip link, visible `:focus-visible` rings, 44px minimum touch targets
- `aria-current` on the active nav item; mobile menu is a real `button` with `aria-expanded` and closes on Esc
- Project filters are toggle buttons (`aria-pressed`) with a polite live region announcing results
- Expandable courses use native `<details>`/`<summary>`
- Photo viewer is a native `<dialog>`: focus is trapped and restored, Esc closes it, arrow keys and swipe navigate, and position is announced
- Animated headline: screen readers get the real sentence, only an `aria-hidden` copy animates
- New-tab links say so to screen readers
- Colour contrast meets WCAG AA in light and dark mode (checked with axe-core: 0 violations on every page)
- `prefers-reduced-motion`: parallax, tilt, magnetic buttons, word reveals, counters and smooth scroll are all switched off
- `forced-colors` (Windows High Contrast) and print styles included
- Works without JavaScript: content, navigation and links are all in the HTML

## Motion

- The header scrolls away as you read down and slides back in as soon as you scroll up (it stays put while you're tabbing through it)
- Arrows and other symbols are inline SVG icons, never emoji or font glyphs, so they look identical on iOS, Android and desktop

All motion is progressive and runs only when the visitor hasn't asked for reduced motion:
- Scroll parallax and pointer tilt on each page's § glyph, page number and accent ring
- Headlines rise in word by word
- Rules draw themselves, lists stagger in, marginalia slide out from the margin
- The highlighter sweeps across the jokes as they scroll into view
- Cursor-following spotlight on cards and project rows; magnetic buttons
- Reading-progress hairline at the top; animated counters
- Pointer effects only run on devices with a mouse or trackpad

## SEO

- Unique `<title>`, description and canonical URL per page
- Open Graph and Twitter cards with a 1200×630 image (`assets/img/og-image.png`)
- JSON-LD `@graph`: `Person`, `WebSite`, `WebPage`, `BreadcrumbList`, plus `ProfilePage`, `CollectionPage`/`ItemList` and `ContactPage` where they apply
- `sitemap.xml`, `robots.txt`, web manifest, and favicons (ICO, PNG, Apple touch) made from your signature logo
- Self-hosted fonts with preload: no third-party requests and no layout-shifting font swaps
