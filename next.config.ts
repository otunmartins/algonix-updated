import type { NextConfig } from 'next'

/**
 * Static export: `npm run build` emits a fully static site into `out/`.
 * No SSR, no API routes, no Server Actions, no runtime image optimisation.
 * Responsive WebP/AVIF are generated ahead of the build by scripts/build-images.mjs
 * and served as plain <picture>/<img> with srcset.
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  productionBrowserSourceMaps: false,
}

export default nextConfig
