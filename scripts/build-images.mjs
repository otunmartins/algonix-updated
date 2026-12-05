/**
 * Build-time responsive image pipeline.
 *
 * Reads the approved crops from algonix-design/assets/ and emits AVIF + WebP
 * at a width ladder sized to how each image is actually used on the page.
 * Nothing is optimised at runtime: the page ships plain <picture>/<img srcset>.
 *
 * Output:  public/img/<key>-<width>.<avif|webp>
 * Manifest: lib/images.generated.json  (intrinsic size + srcset entries)
 *
 * Run via `npm run build` (prebuild step) or directly: node scripts/build-images.mjs
 */
import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'algonix-design', 'assets')
const OUT = path.join(ROOT, 'public', 'img')
const MANIFEST = path.join(ROOT, 'lib', 'images.generated.json')

/**
 * Width ladders are based on the largest CSS width each image reaches at
 * 1440px, doubled for 2x displays and capped at the source width.
 */
const SPECS = {
  // Hero — above the fold, preloaded, never lazy.
  // Source is 1254px square, so 1254 is the top of the ladder (widths above
  // the source width are dropped below rather than upscaled).
  hero: { file: 'hero6.jpg', widths: [480, 720, 960, 1254] },

  // Flagship Biologix section
  poly: { file: 'poly.jpg', widths: [400, 610, 820, 1220] },
  vax: { file: 'vax.jpg', widths: [390, 640, 900, 1200] },

  // Engineering full-bleed banner
  desk: { file: 'desk.jpg', widths: [640, 960, 1280, 1920, 2172] },

  // Platform cards
  strata: { file: 'strata.jpg', widths: [320, 640, 960, 1280] },
  linker: { file: 'linker.jpg', widths: [320, 640, 960, 1280] },
  insulin: { file: 'insulin.jpg', widths: [320, 640, 960, 1280] },
  pk: { file: 'pk.jpg', widths: [320, 640, 960, 1280] },

  // Mission gallery — eight images, two moving rows. Each is duplicated in the
  // DOM for the seamless loop, so keep the ladder tight.
  assay: { file: 'assay.jpg', widths: [240, 400, 560, 800] },
  team: { file: 'team.jpg', widths: [240, 400, 560, 800] },
  ribbon: { file: 'ribbon.jpg', widths: [240, 400, 560, 800] },
  scope: { file: 'scope.jpg', widths: [240, 400, 560, 800] },
  home: { file: 'home.jpg', widths: [240, 400, 560, 800] },
  pharmacy: { file: 'pharmacy.jpg', widths: [240, 400, 560, 800] },
  mesh: { file: 'mesh.jpg', widths: [240, 400, 560, 800] },
  family: { file: 'family.jpg', widths: [240, 400, 560, 800] },

  // Newsroom + collaborations
  edin: { file: 'edin.jpg', widths: [640, 960, 1280, 1536] },
  partners: { file: 'partners.jpg', widths: [420, 680, 1000, 1340] },
}

const FORMATS = [
  { ext: 'avif', type: 'image/avif', opts: { quality: 52, effort: 6 } },
  { ext: 'webp', type: 'image/webp', opts: { quality: 76, effort: 5 } },
]

async function changed(srcPath, outPath) {
  try {
    const [s, o] = await Promise.all([fs.stat(srcPath), fs.stat(outPath)])
    return s.mtimeMs > o.mtimeMs
  } catch {
    return true
  }
}

async function main() {
  await fs.mkdir(OUT, { recursive: true })
  await fs.mkdir(path.dirname(MANIFEST), { recursive: true })

  const manifest = {}
  let written = 0
  let skipped = 0
  let bytes = 0

  for (const [key, spec] of Object.entries(SPECS)) {
    const srcPath = path.join(SRC, spec.file)
    const image = sharp(srcPath)
    const meta = await image.metadata()
    const widths = [...new Set(spec.widths.filter((w) => w <= meta.width))].sort(
      (a, b) => a - b,
    )
    if (!widths.includes(meta.width) && widths.length === 0) widths.push(meta.width)

    const entry = {
      width: meta.width,
      height: meta.height,
      aspectRatio: +(meta.width / meta.height).toFixed(4),
      sources: {},
    }

    for (const fmt of FORMATS) {
      const set = []
      for (const w of widths) {
        const name = `${key}-${w}.${fmt.ext}`
        const outPath = path.join(OUT, name)
        if (await changed(srcPath, outPath)) {
          await sharp(srcPath)
            .resize({ width: w, withoutEnlargement: true })
            [fmt.ext](fmt.opts)
            .toFile(outPath)
          written++
        } else {
          skipped++
        }
        bytes += (await fs.stat(outPath)).size
        set.push({ w, src: `/img/${name}` })
      }
      entry.sources[fmt.ext] = {
        type: fmt.type,
        srcSet: set.map((s) => `${s.src} ${s.w}w`).join(', '),
        fallback: set[set.length - 1].src,
      }
    }

    manifest[key] = entry
  }

  await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
  console.log(
    `images: ${written} written, ${skipped} up to date, ` +
      `${(bytes / 1024 / 1024).toFixed(2)} MB total across ${Object.keys(SPECS).length} assets`,
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
