# Algonix AI — homepage

One public, static, scrolling homepage. No dashboard, login, database or backend.

Built with Next.js (App Router) + TypeScript + plain CSS, exported to static HTML.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload on <http://localhost:3000> |
| `npm run build` | Generates responsive images, then exports the site to `out/` |
| `npm run preview` | Serves the built `out/` folder on <http://localhost:3000> |
| `npm run verify` | Playwright checks against a served `out/` (see below) |
| `npm run typecheck` | TypeScript, no emit |

`npm run build` runs `scripts/build-images.mjs` first, then `next build`.

To preview exactly what deploys:

```
npm run build
npm run preview
```

## How it is put together

```
app/            layout, page, globals.css (tokens + primitives), sections.css (layout)
components/     Header (mobile menu), MissionGallery (marquee), CopyButton, sections.tsx, Picture, Logo
lib/content.ts  every string and URL on the page
scripts/        build-images.mjs (image pipeline), verify.mjs (post-build checks)
public/         generated images, self-hosted fonts, favicon
algonix-design/ source kit — reference PNGs, PDF, video, original assets
```

`algonix-design/` is excluded from the build: nothing under it is copied into
`out/`, so the mockups, the PDF and the reference video never ship.

### Static export

`next.config.ts` sets `output: 'export'`, so `npm run build` writes a complete
site to `out/`. There is no SSR, no API route, no Server Action and no runtime
image optimisation — `out/` works served as plain files from any static host.

### Images

`scripts/build-images.mjs` reads `algonix-design/assets/` and emits AVIF + WebP
at a width ladder sized to how each image is actually used, writing
`lib/images.generated.json`. Components render a plain `<picture>` with
`srcset`/`sizes` from that manifest, so intrinsic dimensions are always
correct and nothing is resized at request time. The hero is eager and
preloaded; everything else is lazy. Re-running the script only re-encodes
images whose source changed.

To change a crop or add an image, edit `SPECS` in that script and rebuild.

### Fonts

Open Sans is self-hosted from `public/fonts/`. Version 44 ships as a variable
font, so one file per subset (latin, latin-ext) covers weights 300–600 — two
requests and 83 KB, rather than six static cuts.

### Mission gallery

Two rows of four images, each duplicated once, translated with
`transform: translate3d()`. The upper row runs left, the lower row runs right.

Pace is held constant in pixels per second rather than by a fixed duration:
`--item`, `--gap` and `--speed` are unitless numbers in `.mission`, and the
animation duration is derived from them in CSS, so the drift looks the same at
360px as at 1440px. The desktop cycle is ~50.8s, matching the reference video.

Each item carries a right margin instead of using the flex `gap`, which makes
the track exactly `8 × (item + gap)` wide, so translating by `-50%` lands on an
identical frame and the loop has no visible seam.

Duplicated images are `aria-hidden` with empty `alt`. When
`prefers-reduced-motion: reduce` is set, the marquee is not rendered at all —
the rows become a static, swipeable gallery with no duplicates and no pause
button — and a global CSS guard stops every other transition on the page.

## Verification

With the site built and served on port 4178:

```
npm run build
npx serve out -l 4178
npm run verify
```

`scripts/verify.mjs` drives a real browser and checks the mobile menu
(open/close, Escape, focus return, 44px targets), the copy button (clipboard
contents verbatim), gallery direction, cycle length, real movement,
pause/resume, the reduced-motion fallback, every external and in-page link,
heading order and image alt text. It exits non-zero on any failure.

## Deploying — DigitalOcean App Platform

Create a **Static Site** resource (not a Web Service — there is no server).

| Setting | Value |
| --- | --- |
| Resource type | Static Site |
| Build command | `npm run build` |
| Output directory | `out` |
| Index document | `index.html` |
| Error document | `404.html` |
| Node version | 20 or newer (built on 24) |
| Environment variable | `NEXT_PUBLIC_SITE_URL` — the final public URL |

`NEXT_PUBLIC_SITE_URL` only sets the absolute base for the Open Graph and
Twitter image URLs. It defaults to `https://algonix.co.uk`; set it to the real
hostname (including the temporary `*.ondigitalocean.app` one, if the domain is
not pointed yet) so social previews resolve.

The build needs `algonix-design/assets/` present in the repo, since images are
generated at build time. If those stay out of version control, run
`npm run build` locally and deploy `out/` instead.
