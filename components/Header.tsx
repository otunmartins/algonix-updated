'use client'

import { useEffect, useRef, useState } from 'react'
import { NAV, SITE } from '@/lib/content'
import { Wordmark } from './Logo'

export default function Header() {
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close on Escape and return focus to the toggle.
  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // Stop the page scrolling behind the open panel.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close when the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 60rem)')
    function onChange(e: MediaQueryListEvent) {
      if (e.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="header">
      <div className="header__bar container">
        <a href="#top" className="header__brand" aria-label={`${SITE.name} — home`}>
          <Wordmark className="logo" />
        </a>

        <nav className="header__nav" aria-label="Primary">
          <ul className="header__list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="header__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="btn btn--navy header__cta">
          Contact us
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">
            {open ? 'Close main menu' : 'Open main menu'}
          </span>
          <span className={`burger${open ? ' burger--open' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* Rendered always so the panel can transition; inert and untabbable when shut. */}
      <div
        id="mobile-menu"
        ref={panelRef}
        className={`mobile-menu${open ? ' mobile-menu--open' : ''}`}
        hidden={!open}
      >
        <nav aria-label="Mobile">
          <ul className="mobile-menu__list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-menu__link"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="btn btn--navy mobile-menu__cta"
                onClick={() => setOpen(false)}
              >
                Contact us
              </a>
            </li>
          </ul>
        </nav>
      </div>

      {open && (
        <button
          type="button"
          className="mobile-menu__scrim"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  )
}
