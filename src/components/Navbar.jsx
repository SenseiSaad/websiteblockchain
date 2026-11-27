import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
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
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 8))

  const closeMenu = () => setMenuOpen(false)

  // The overlay takes over the whole viewport; close it if the layout grows.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = () => query.matches && closeMenu()
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <motion.header
        initial={reduce ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${
          scrolled || menuOpen
            ? 'border-line bg-[var(--nav-bg)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="shell grid h-[72px] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative inline-flex min-h-[44px] items-center rounded-field px-3.5 text-[13px] transition-colors duration-300 ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 bottom-1 h-px bg-ink"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 38 }
                      }
                    />
                  )}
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-field border border-line text-ink transition-colors duration-300 hover:border-line-strong hover:bg-surface lg:hidden"
            >
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && <MobileMenu key="menu" onClose={closeMenu} active={active} />}
      </AnimatePresence>
    </>
  )
}