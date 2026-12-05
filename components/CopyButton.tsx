'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Copies the Cursor setup commands. Falls back to a hidden textarea +
 * execCommand where the async clipboard API is unavailable (non-secure
 * origins, older Safari), so it still works when `out/` is opened over plain
 * HTTP during review.
 */
export default function CopyButton({
  text,
  label = 'Copy commands',
}: {
  text: string
  label?: string
}) {
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  async function copy() {
    let ok = false
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
        ok = true
      } else {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.setAttribute('readonly', '')
        ta.style.cssText = 'position:fixed;top:-9999px;opacity:0'
        document.body.appendChild(ta)
        ta.select()
        ok = document.execCommand('copy')
        document.body.removeChild(ta)
      }
    } catch {
      ok = false
    }
    setState(ok ? 'copied' : 'error')
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2400)
  }

  return (
    <>
      <button type="button" className="copy-btn" onClick={copy}>
        <span className="copy-btn__icon" aria-hidden="true">
          {state === 'copied' ? (
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13.5 4.5 6.5 12 2.5 8" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="5.75" y="5.75" width="8.5" height="8.5" rx="1.5" />
              <path d="M11 3.75A1.75 1.75 0 0 0 9.25 2h-5.5A1.75 1.75 0 0 0 2 3.75v5.5c0 .87.63 1.6 1.5 1.73" />
            </svg>
          )}
        </span>
        {state === 'copied' ? 'Copied' : state === 'error' ? 'Copy failed' : label}
      </button>
      {/* Announced to screen readers without moving focus. */}
      <span role="status" aria-live="polite" className="visually-hidden">
        {state === 'copied'
          ? 'Commands copied to clipboard'
          : state === 'error'
            ? 'Could not copy. Select the commands and copy manually.'
            : ''}
      </span>
    </>
  )
}
