import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, X } from 'lucide-react'
import { navLinks, profile } from '../data/profile'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

const socialLinks = [
  { href: profile.socials.github, label: 'GitHub', icon: Github },
  { href: profile.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
  { href: `mailto:${profile.email}`, label: 'Email', icon: Mail },
]

export function MobileMenu({ onClose, active }) {
  const panelRef = useRef(null)
  const reduce = useReducedMotion()
  useBodyScrollLock(true)
  useFocusTrap(panelRef, true, onClose)

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[70] bg-bg"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div ref={panelRef} className="flex h-[100dvh] flex-col">
        <div className="shell flex h-[72px] shrink-0 items-center justify-between border-b border-line">
          <Logo onClick={onClose} />

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-field border border-line text-ink transition-colors duration-300 hover:border-line-strong hover:bg-surface"
            >
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav
          aria-label="Mobile"
          className="shell flex flex-1 flex-col justify-center overflow-y-auto py-8"
        >
          <ul className="flex flex-col">
            {navLinks.map((link, index) => (
              <motion.li
                key={link.id}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: reduce ? 0 : 0.06 + index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-b border-line first:border-t"
              >
                <a
                  href={`#${link.id}`}
                  onClick={onClose}
                  aria-current={active === link.id ? 'true' : undefined}
                  className="group flex min-h-[68px] items-center justify-between gap-4 py-4"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-muted">
                      0{index + 1}
                    </span>
                    <span
                      className={`font-display text-[clamp(2rem,7vw,2.75rem)] leading-none tracking-[-0.02em] transition-colors ${
                        active === link.id ? 'text-ink' : 'text-muted group-hover:text-ink'
                      }`}
                    >
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-muted transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    aria-hidden="true"
                  />
                </a>
              </motion.li>
            ))}
          </ul>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-ink"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {profile.email}
          </a>
        </nav>

        <div className="shell shrink-0 border-t border-line py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              <span className="relative h-1.5 w-1.5 rounded-full bg-ink status-dot" />
              {profile.availability}
            </span>
            <div className="flex items-center gap-1">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-field text-muted transition-colors hover:text-ink"
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}