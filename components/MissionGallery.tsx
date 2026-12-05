'use client'

import { useEffect, useState } from 'react'
import { MISSION } from '@/lib/content'
import Picture from './Picture'

const SIZES = '(min-width: 64rem) 25vw, (min-width: 48rem) 34vw, 52vw'

/** Widened from the `as const` tuples so both rows share one type. */
type GalleryItem = {
  key: (typeof MISSION.rowTop)[number]['key'] | (typeof MISSION.rowBottom)[number]['key']
  alt: string
  size?: 'wide' | 'narrow'
}
type Row = readonly GalleryItem[]

/**
 * One seamless marquee row.
 *
 * The track holds the four images twice. Each item carries its own right
 * margin (rather than the flex `gap`) so the track width is exactly
 * 8 × (item + gap) and translating by -50% lands on an identical frame —
 * no jump at the loop point.
 *
 * Pace is constant in px/s, not a fixed duration: `--item`/`--gap` change at
 * each breakpoint and the duration is derived from them in CSS, so the images
 * drift at the same speed on a phone as on a desktop.
 */
function MarqueeRow({
  items,
  direction,
  paused,
  label,
  variant = 'even',
}: {
  items: Row
  direction: 'left' | 'right'
  paused: boolean
  label: string
  /** 'even' = uniform strip; 'stagger' = alternating sizes and offsets. */
  variant?: 'even' | 'stagger'
}) {
  const tile = (item: GalleryItem, dup: boolean) => (
    <li
      key={dup ? `${item.key}-dup` : item.key}
      className="marquee__item"
      data-size={item.size}
      aria-hidden={dup || undefined}
    >
      <Picture
        name={item.key}
        alt={item.alt}
        ariaHidden={dup}
        sizes={SIZES}
        className="cover"
      />
    </li>
  )

  return (
    <div className={`marquee marquee--${variant}`} role="group" aria-label={label}>
      <ul
        className={`marquee__track marquee__track--${direction}`}
        data-paused={paused ? 'true' : 'false'}
      >
        {items.map((i) => tile(i, false))}
        {/* Duplicate set: purely visual, so it is hidden from assistive tech. */}
        {items.map((i) => tile(i, true))}
      </ul>
    </div>
  )
}

/** Static, horizontally swipeable row used when reduced motion is preferred. */
function StaticRow({
  items,
  label,
  variant = 'even',
}: {
  items: Row
  label: string
  variant?: 'even' | 'stagger'
}) {
  return (
    <div
      className={`swipe-row swipe-row--${variant}`}
      role="group"
      aria-label={label}
      tabIndex={0}
    >
      <ul className="swipe-row__track">
        {items.map((item) => (
          <li key={item.key} className="swipe-row__item" data-size={item.size}>
            <Picture name={item.key} alt={item.alt} sizes={SIZES} className="cover" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function MissionGallery() {
  const [reduced, setReduced] = useState(false)
  const [paused, setPaused] = useState(false)
  // Rendered only after mount so the static export's HTML stays motion-neutral
  // and the control never appears without working JavaScript.
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const animated = mounted && !reduced

  return (
    <section id="company" className="mission" aria-labelledby="mission-title">
      {animated ? (
        <MarqueeRow
          items={MISSION.rowTop}
          direction="left"
          paused={paused}
          label="Research and laboratory images, upper row"
        />
      ) : (
        <StaticRow
          items={MISSION.rowTop}
          label="Research and laboratory images, upper row"
        />
      )}

      <div className="mission__body">
        <div className="container">
          <h2 id="mission-title" className="h2 mission__title">
            {MISSION.titleLead}{' '}
            <span className="accent">{MISSION.titleAccent}</span>
          </h2>

          <div className="mission__split">
            <div>
              <p className="eyebrow">{MISSION.mission.eyebrow}</p>
              <p className="lead">{MISSION.mission.body}</p>
            </div>
            <div>
              <p className="eyebrow">{MISSION.vision.eyebrow}</p>
              <p className="lead">{MISSION.vision.body}</p>
            </div>
          </div>

          {animated && (
            <div className="mission__controls">
              <button
                type="button"
                className="pause-btn"
                aria-pressed={paused}
                onClick={() => setPaused((v) => !v)}
              >
                <span className="pause-btn__icon" aria-hidden="true">
                  {paused ? (
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                      <path d="M4 2.5v11l9-5.5z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                      <rect x="3.5" y="2.5" width="3.5" height="11" rx="1" />
                      <rect x="9" y="2.5" width="3.5" height="11" rx="1" />
                    </svg>
                  )}
                </span>
                {paused ? 'Resume image motion' : 'Pause image motion'}
              </button>
            </div>
          )}
        </div>
      </div>

      {animated ? (
        <MarqueeRow
          items={MISSION.rowBottom}
          direction="right"
          variant="stagger"
          paused={paused}
          label="Patient and materials images, lower band"
        />
      ) : (
        <StaticRow
          items={MISSION.rowBottom}
          variant="stagger"
          label="Patient and materials images, lower band"
        />
      )}
    </section>
  )
}
