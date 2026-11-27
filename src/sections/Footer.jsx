import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { profile, sections } from '../data/profile'
import { Logo } from '../components/Logo'

const socials = [
  { href: profile.socials.github, label: 'GitHub', icon: Github },
  { href: profile.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
  { href: `mailto:${profile.email}`, label: 'Email', icon: Mail },
]

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell py-10 md:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo />

          <nav aria-label="Social links">
            <ul className="flex flex-wrap items-center gap-1">
              {socials.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-field px-3 text-[12px] text-muted transition-colors hover:text-ink"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#top"
            className="group inline-flex min-h-[44px] items-center gap-2 self-start rounded-field border border-line px-4 text-[12px] font-medium text-ink transition-colors duration-300 hover:border-line-strong hover:bg-surface sm:self-auto"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
            {sections.footer.note}
          </p>
        </div>
      </div>
    </footer>
  )
}