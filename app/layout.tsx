import type { Metadata, Viewport } from 'next'
import { SITE } from '@/lib/content'
import images from '@/lib/images.generated.json'
import './globals.css'
import './sections.css'

/**
 * Hero preload + social image are read from the build-time manifest rather
 * than hardcoded, so they can never point at a width the pipeline didn't emit.
 */
const HERO = images.hero
const HERO_AVIF = HERO.sources.avif
const HERO_SOCIAL = HERO.sources.webp.fallback

const DEFAULT_SITE_URL = 'https://algonix.co.uk'

/**
 * Absolute base for Open Graph / Twitter image URLs.
 *
 * Production is algonix.co.uk, which is the default, so a production deploy
 * needs no configuration. Set NEXT_PUBLIC_SITE_URL only to point social
 * previews somewhere else — a Vercel preview deployment, say.
 *
 * This is deliberately forgiving. `metadataBase` requires a fully qualified
 * URL, and `new URL('')` throws ERR_INVALID_URL during "collect page data",
 * which fails the entire build. An empty value is very easy to save in a
 * hosting dashboard, and `??` does not catch `''` — only null and undefined —
 * so a blank field would otherwise take the build down. A scheme-less value
 * like "algonix.co.uk" throws the same way. Both are repaired here instead,
 * with a warning in the build log.
 */
function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!raw) return DEFAULT_SITE_URL

  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
  try {
    return new URL(candidate).origin
  } catch {
    console.warn(
      `[metadata] NEXT_PUBLIC_SITE_URL is not a usable URL (${JSON.stringify(
        raw,
      )}); falling back to ${DEFAULT_SITE_URL}`,
    )
    return DEFAULT_SITE_URL
  }
}

const SITE_URL = resolveSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: SITE.metaTitle,
  description: SITE.metaDescription,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  keywords: [
    'drug delivery',
    'formulation science',
    'polymer design',
    'biologics',
    'molecular simulation',
    'scientific computing',
    'Biologix',
    'Algonix AI',
  ],
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: SITE.metaTitle,
    description: SITE.metaDescription,
    locale: 'en_GB',
    images: [{ url: HERO_SOCIAL, width: HERO.width, height: HERO.height, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.metaTitle,
    description: SITE.metaDescription,
    images: [HERO_SOCIAL],
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#111c46',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        {/* Self-hosted fonts: fetch both subsets with the stylesheet, not after it. */}
        <link
          rel="preload"
          href="/fonts/open-sans-var-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Largest contentful paint candidate. */}
        <link
          rel="preload"
          as="image"
          href={HERO_AVIF.fallback}
          imageSrcSet={HERO_AVIF.srcSet}
          imageSizes="(min-width: 64rem) 50vw, 100vw"
          type="image/avif"
          fetchPriority="high"
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
