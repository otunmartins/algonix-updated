import L from '@/lib/logo-paths.json'

/**
 * The real Algonix AI logo, rebuilt from algonix-design/brand/algonix-stacked.svg.
 *
 * The supplied artwork is a *stacked* lockup (mark above wordmark) on a 300×300
 * canvas, which is far too tall for a site header. This reprocesses it into a
 * horizontal lockup by reusing the exact source geometry — the bracket mark,
 * the connector, both nodes, the superscript "n" and all nine wordmark
 * glyphs — and only changing the arrangement, never the letterforms.
 *
 * Colour is driven by two CSS custom properties so one component serves the
 * light header and the dark footer:
 *   --logo-ink     brackets, connector, hollow node, "Algonix"   (currentColor)
 *   --logo-accent  filled node, superscript "n", "AI"
 *
 * The original brand colours are ink #14140F, accent #0F6E6E and node #2ECED4.
 * Those teals clash with the approved navy/blue/lime palette, so the site maps
 * the accent onto brand blue (light backgrounds) and lime (dark backgrounds),
 * keeping the logo's two-tone structure. To restore the literal brand colours,
 * set --logo-ink and --logo-accent in app/sections.css.
 */

const { markBox: M, wordBox: W } = L

// Lay the mark and the wordmark out side by side in a 344 × 56 viewBox.
const H = 56 // mark height
const MARK_S = H / M.h // 0.5761
const MARK_W = M.w * MARK_S // 102.05
const WORD_H = 22 // wordmark height, ~39% of the mark
const WORD_S = WORD_H / W.h // 0.8864
const WORD_W = W.w * WORD_S // 223.71
const GAP = 18
const VB_W = MARK_W + GAP + WORD_W

const markTransform = `scale(${MARK_S}) translate(${-M.x},${-M.y})`
const wordTransform = `translate(${MARK_W + GAP},${(H - WORD_H) / 2}) scale(${WORD_S}) translate(${-W.x},${-W.y})`

/** The bracket mark on its own — used for the favicon and tight spaces. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${MARK_W.toFixed(2)} ${H}`}
      className={className}
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <g transform={markTransform}>
        <MarkGeometry />
      </g>
    </svg>
  )
}

function MarkGeometry() {
  return (
    <>
      {L.mark.strokePaths.map((p) => (
        <path
          key={p.d}
          d={p.d}
          fill="none"
          stroke="var(--logo-ink, currentColor)"
          strokeWidth={p.w}
        />
      ))}
      {L.mark.line.map((l) => (
        <line
          key={`${l.x1}-${l.y1}`}
          x1={l.x1}
          y1={l.y1}
          x2={l.x2}
          y2={l.y2}
          stroke="var(--logo-ink, currentColor)"
          strokeWidth={l.w}
        />
      ))}
      {L.mark.circles.map((c) =>
        c.stroke ? (
          <circle
            key={c.cx}
            cx={c.cx}
            cy={c.cy}
            r={c.r}
            fill="none"
            stroke="var(--logo-ink, currentColor)"
            strokeWidth={c.stroke}
          />
        ) : (
          <circle
            key={c.cx}
            cx={c.cx}
            cy={c.cy}
            r={c.r}
            fill="var(--logo-accent, currentColor)"
          />
        ),
      )}
      {L.superscript.map((d) => (
        <path key={d} d={d} fill="var(--logo-accent, currentColor)" />
      ))}
    </>
  )
}

/** Full horizontal lockup: mark + "Algonix AI". */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${VB_W.toFixed(2)} ${H}`}
      className={className}
      role="img"
      aria-label="Algonix AI"
    >
      <g transform={markTransform}>
        <MarkGeometry />
      </g>
      <g transform={wordTransform}>
        {L.wordmarkInk.map((d) => (
          <path key={d} d={d} fill="var(--logo-ink, currentColor)" />
        ))}
        {L.wordmarkAccent.map((d) => (
          <path key={d} d={d} fill="var(--logo-accent, currentColor)" />
        ))}
      </g>
    </svg>
  )
}

export default LogoMark
