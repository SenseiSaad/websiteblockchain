import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile, sections } from '../data/profile'
import { Mark } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const socials = [
  { href: profile.socials.github, label: 'GitHub', icon: Github },
  { href: profile.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
  { href: `mailto:${profile.email}`, label: 'Email', icon: Mail },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad">
      <div className="shell">
        <SectionHeading
          index={sections.about.index}
          eyebrow={sections.about.eyebrow}
          title={sections.about.title}
          id="about-title"
        />

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-line bg-elevated">
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover grayscale"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`Portrait placeholder for ${profile.name}`}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-5"
                  >
                    <div className="hero-grid absolute inset-0 opacity-70" aria-hidden="true" />
                    <Mark className="relative h-12 w-12 text-line-strong" />
                    <span className="relative font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                      Portrait — add photo
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[14px] border border-line"
                />
                <span className="absolute bottom-5 left-5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  {profile.name} · 2026
                </span>
              </div>

              <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                <span>{profile.location}</span>
                <span className="inline-flex items-center gap-2">
                  <span className="relative h-1.5 w-1.5 rounded-full bg-ink text-ink status-dot" />
                  Open to work
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <div className="space-y-5">
                {profile.bio.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`measure text-[15px] leading-[1.7] ${
                      index === 0 ? 'text-ink' : 'text-muted'
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="mt-10 grid border-t border-line sm:grid-cols-2">
                {profile.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-b border-line py-4 sm:pr-4"
                  >
                    <dt className="eyebrow">{fact.label}</dt>
                    <dd className="mt-1.5 text-[13px] text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {socials.map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-[13px] text-muted transition-colors hover:text-ink"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {label}
                    <ArrowUpRight
                      className="h-3 w-3 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}