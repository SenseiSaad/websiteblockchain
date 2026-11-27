import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Menu } from 'lucide-react'
import { navLinks } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { Button } from './Button'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'

const SECTION_IDS = navLinks.map((link) => link.id)

export function Navbar() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = () => query.matches && closeMenu()
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
          scrolled || menuOpen
            ? 'border-line bg-bg'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="shell grid h-[72px] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative inline-flex min-h-[44px] items-center rounded-field px-3 text-[13px] transition-colors duration-200 ${
                    isActive
                      ? 'text-ink after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:bg-ink'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center justify-self-end gap-2">
            <ThemeToggle />
            <Button
              href="#contact"
              size="sm"
              withArrow={false}
              className="hidden md:inline-flex"
            >
              Let&rsquo;s talk
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-field border border-line text-ink transition-colors duration-200 hover:border-line-strong hover:bg-surface lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <MobileMenu key="menu" onClose={closeMenu} active={active} />}
      </AnimatePresence>
    </>
  )
}