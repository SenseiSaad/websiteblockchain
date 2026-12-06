import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { site } from '../data/site'
import { useBodyScrollLock, useFocusTrap } from '../hooks/useOverlay'
import { Button } from './Button'
import { Logo } from './Logo'

const sectionIds = site.nav.map((item) => item.id)

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        setActive(visible ? visible.target.id : '')
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.2, 0.5] }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = () => query.matches && setOpen(false)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b bg-paper transition-colors duration-200 ${
          scrolled ? 'border-line' : 'border-transparent'
        }`}
      >
        <div className="shell flex h-[76px] items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {site.nav.map((item) => {
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative inline-flex min-h-[44px] items-center rounded-control px-3 text-[14px] transition-colors duration-200 ${
                    isActive
                      ? 'text-ink after:absolute after:inset-x-3 after:bottom-2 after:h-px after:bg-ink'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              href="#consultation"
              size="sm"
              withArrow={false}
              className="inline-flex"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book a call</span>
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-line text-ink transition-colors hover:border-line-strong hover:bg-surface lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open && <MobileMenu active={active} onClose={() => setOpen(false)} />}
    </>
  )
}

function MobileMenu({ active, onClose }) {
  const panelRef = useRef()
  useBodyScrollLock(true)
  useFocusTrap(panelRef, true, onClose)

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="menu-in fixed inset-0 z-[60] bg-paper"
    >
      <div ref={panelRef} className="flex h-[100dvh] flex-col">
        <div className="shell flex h-[76px] shrink-0 items-center justify-between border-b border-line">
          <Logo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-line text-ink transition-colors hover:border-line-strong hover:bg-surface"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile"
          className="shell flex flex-1 flex-col justify-center overflow-y-auto py-8"
        >
          <ul className="flex flex-col">
            {site.nav.map((item) => (
              <li key={item.id} className="border-b border-line first:border-t">
                <a
                  href={`#${item.id}`}
                  onClick={onClose}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`flex min-h-[64px] items-center justify-between py-3 font-display text-[clamp(2rem,7vw,2.6rem)] leading-none tracking-[-0.02em] ${
                    active === item.id ? 'text-ink' : 'text-muted'
                  }`}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-2xl text-muted">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-4">
            <Button href="#consultation" onClick={onClose}>
              Book a 20-minute call
            </Button>
            <a
              href={`mailto:${site.email}`}
              className="text-[14px] text-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
            >
              {site.email}
            </a>
          </div>
        </nav>
      </div>
    </div>
  )
}