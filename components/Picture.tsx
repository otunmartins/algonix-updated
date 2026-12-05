import manifest from '@/lib/images.generated.json'

type ImageKey = keyof typeof manifest

type Props = {
  /** Key from the build-time image manifest (scripts/build-images.mjs). */
  name: ImageKey
  alt: string
  /** `sizes` attribute — tell the browser how wide this renders at each breakpoint. */
  sizes: string
  className?: string
  /** Set on the hero only; everything else lazy-loads. */
  priority?: boolean
  /** Decorative duplicates in the marquee are hidden from assistive tech. */
  ariaHidden?: boolean
}

/**
 * Static <picture> with AVIF → WebP sources generated at build time.
 * No runtime optimisation, so this works unchanged from a plain `out/` folder.
 * width/height come from the manifest to reserve layout space and avoid CLS.
 */
export default function Picture({
  name,
  alt,
  sizes,
  className,
  priority = false,
  ariaHidden = false,
}: Props) {
  const img = manifest[name]
  const { avif, webp } = img.sources

  return (
    <picture>
      <source type="image/avif" srcSet={avif.srcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webp.srcSet} sizes={sizes} />
      <img
        src={webp.fallback}
        srcSet={webp.srcSet}
        sizes={sizes}
        alt={ariaHidden ? '' : alt}
        aria-hidden={ariaHidden || undefined}
        width={img.width}
        height={img.height}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        {...(priority ? { fetchPriority: 'high' as const } : {})}
      />
    </picture>
  )
}

/** Preload hrefs for the hero, used by the <head> link tag in layout.tsx. */
export function heroPreload() {
  const { avif } = manifest.hero.sources
  return { srcSet: avif.srcSet, type: 'image/avif' }
}
