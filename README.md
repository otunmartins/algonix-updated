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

CI runs exactly this on every push and pull request, so the suite is a gate
rather than something to remember.

## CI/CD

`.github/workflows/ci.yml` has two jobs.

**`verify`** — runs on every push and every pull request:

1. `npm ci`
2. `npm run typecheck`
3. `npm run build` (images, then the static export)
4. serves `out/` on port 4178 and runs the 57 checks in `scripts/verify.mjs`

It uploads `out/` as a build artifact (7-day retention) so a failing run can
be inspected. Chromium is cached on the lockfile hash, so the browser is only
downloaded when the pinned Playwright version changes.

**`deploy`** — `needs: verify`, and runs only on a push to `main`. It builds
with the Vercel CLI and deploys to production with `--prebuilt`, so the
artifact that ships is built from the exact commit that just passed.

> ### ⚠ The gate is temporarily OFF
>
> `vercel.json` currently has `git.deploymentEnabled.main: **true**`, so
> Vercel deploys every push to `main` itself, without waiting for the verify
> suite. This was switched on deliberately to get the site live before the
> Vercel secrets existed, because Vercel's *Redeploy* button always rebuilds
> its original commit and so could never pick up the fix in `35d27e1`.
>
> **Set it back to `false` once `VERCEL_TOKEN`, `VERCEL_ORG_ID` and
> `VERCEL_PROJECT_ID` are in the repository secrets.** Until then the 57
> checks are advisory on `main` and a broken commit can reach production.

### Why deploys do not come from Vercel's Git integration

Vercel's Git integration deploys as soon as it sees a push; it does not wait
for GitHub Actions. That would make the verify suite advisory — a broken
gallery or a dead link would reach production and only fail CI afterwards.

So `vercel.json` sets:

```json
"git": { "deploymentEnabled": { "main": false } }
```

Vercel therefore ignores pushes to `main`, and the `deploy` job is the only
path to production. Every other branch still auto-deploys a preview URL the
moment it is pushed, which is what previews are for — you want to see the
broken thing.

## Deploying — Vercel

### One-time setup

1. **Create the project.** In Vercel, *Add New → Project*, import
   `otunmartins/algonix-updated`. Framework preset should detect **Next.js**;
   `vercel.json` sets everything that matters: **Framework Preset** `Other`
   (`"framework": null`), build command `npm run build`, output directory
   `out`.

   **This is deployed as a plain static site, not as a Next.js project** —
   see *Why the framework preset is "Other"* below. If the dashboard shows
   Next.js as the preset, `vercel.json` overrides it.

2. **Attach the domain.** Production is `algonix.co.uk`. Add both
   `algonix.co.uk` and `www.algonix.co.uk` under *Project Settings → Domains*.
   See **Domain and DNS** below — the DNS records already exist, so there is
   nothing to change at the registrar.

   No environment variable is required: `app/layout.tsx` already defaults
   `SITE_URL` to `https://algonix.co.uk`. Set `NEXT_PUBLIC_SITE_URL` only to
   point social previews somewhere else, such as a preview deployment —
   and if you do not need it, leave it out rather than adding it blank.

   An empty, whitespace-only or scheme-less value used to fail the build:
   `metadataBase` needs a fully qualified URL and `new URL('')` throws
   `ERR_INVALID_URL` while collecting page data. `resolveSiteUrl()` in
   `app/layout.tsx` now repairs all three and warns in the build log instead.

3. **Create a token.** Vercel → *Settings → Tokens* → create one scoped to
   this project. Copy it once; it is not shown again.

4. **Collect the two IDs.** Either from Vercel → *Project Settings → General*
   (Project ID) and *Team Settings* (Team ID), or by running `npx vercel link`
   locally and reading `.vercel/project.json`.

5. **Add three repository secrets** under *Settings → Secrets and variables →
   Actions* on GitHub:

   | Secret | Value |
   | --- | --- |
   | `VERCEL_TOKEN` | the token from step 3 |
   | `VERCEL_ORG_ID` | `orgId` — the team ID |
   | `VERCEL_PROJECT_ID` | `projectId` |

   Or from the CLI:

   ```
   gh secret set VERCEL_TOKEN --repo otunmartins/algonix-updated
   gh secret set VERCEL_ORG_ID --repo otunmartins/algonix-updated
   gh secret set VERCEL_PROJECT_ID --repo otunmartins/algonix-updated
   ```

`.vercel/` is gitignored — it is local CLI state, and CI gets the same
information from the secrets above.

### After that

Push to `main`. CI typechecks, builds, runs the browser suite, and only then
deploys. Push any other branch for a preview URL.

### Caching

`vercel.json` sets long-lived caching on `/_next/static/` (content-hashed, so
`immutable` is safe) and a week with `stale-while-revalidate` on `/img/`.
Generated images are named `name-width.avif`, *not* content-hashed, so
re-cropping reuses the filename — `immutable` there would pin stale images in
browsers for as long as it was set.

`next.config.ts` stays the single source of truth for routing: it sets
`trailingSlash: true`, so `vercel.json` deliberately does not set `cleanUrls`
or `trailingSlash`, which would fight the export.

### Domain and DNS

Production is **algonix.co.uk**. The DNS is already pointed at Vercel, so no
registrar changes are needed — as observed on 2026-12-05:

| Record | Value | Meaning |
| --- | --- | --- |
| `NS` | `ns09`/`ns10.domaincontrol.com` | DNS is hosted at GoDaddy |
| `A` (apex) | `216.198.79.1` | Vercel's anycast address |
| `CNAME` `www` | `ce643175aa8fadcf.vercel-dns-017.com` | Vercel per-domain target |
| `MX` | `algonix-co-uk.mail.protection.outlook.com` | email is on Microsoft 365 |

`https://algonix.co.uk` currently returns Vercel's `DEPLOYMENT_NOT_FOUND`
404: the records point at Vercel and the domain is already claimed by a Vercel
project, but nothing is deployed behind it. Attaching it to this project and
shipping a production deployment is what makes it serve the site.

If Vercel reports the domain is already in use by another project, remove it
from that project first — a domain can only be attached to one at a time.

> **Do not switch to Vercel's nameservers.** The `MX` record above routes
> `martins@algonix.co.uk` to Microsoft 365, and its `SPF`/`DKIM` records live
> at GoDaddy alongside it. Moving the nameservers to Vercel without
> recreating all of them first would silently stop mail to that address —
> which is the address every enquiry link on the site points to. The apex
> `A` + `www` `CNAME` setup already in place is the correct approach and
> leaves email untouched.

### Why the framework preset is "Other"

`vercel.json` sets `"framework": null` and `"outputDirectory": "out"`, so
Vercel runs `npm run build` and then serves `out/` as plain files. It does
*not* use Vercel's Next.js builder.

That builder expects a Next.js *application*: it reads `distDir` (`.next`)
and requires `routes-manifest.json` to wire up routing, middleware,
server-rendered pages and ISR. This site has none of those —
`next.config.ts` sets `output: 'export'`, so the build result is a directory
of HTML, CSS, JS and images. Routing is "serve the file at that path".

With the Next.js preset, every deploy failed at packaging, after an
otherwise successful build:

```
Error: [NEXT_NO_ROUTES_MANIFEST] The file
"/vercel/path0/out/routes-manifest.json" couldn't be found.
```

The preset was looking for an application manifest inside a static export.
Pointing it at `.next` instead would have satisfied it, but that only works
while nothing overrides the output directory — and a value typed into the
dashboard beats an omitted key in `vercel.json`. Declaring the project as
what it actually is removes the whole class of problem: `out` becomes the
correct output directory from both sources, and no manifest is ever needed.

This costs nothing, because the export depends on no Vercel-specific
behaviour. `npm run verify` already proves it: all 57 checks run against
`npx serve out`, a plain static file server, which is exactly what Vercel
now does. `404.html` is served for unmatched paths, and the caching and
security headers in `vercel.json` apply either way.
