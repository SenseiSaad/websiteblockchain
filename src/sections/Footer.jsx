import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { Logo } from '../components/Logo'

const socials = [
  { href: profile.socials.github, label: 'GitHub', icon: Github },
  { href: profile.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
  { href: `mailto:${profile.email}`, label: 'Email', icon: Mail },
]

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell py-9 md:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Logo />

          <nav aria-label="Social links">
            <ul className="flex flex-wrap items-center gap-1">
              {socials.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-field px-3 text-[13px] text-muted transition-colors duration-200 hover:text-ink"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#top"
            className="group inline-flex min-h-[44px] items-center gap-2 self-start rounded-field border border-line px-4 text-[13px] font-medium text-ink transition-colors duration-200 hover:border-line-strong hover:bg-surface sm:self-auto"
          >
            Back to top
            <ArrowUp
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-7 flex flex-col-reverse gap-2 border-t border-line pt-5 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>Built with React, Vite and Tailwind.</p>
        </div>
      </div>
    </footer>
  )
}