import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile, sections } from '../data/profile'
import { Mark } from '../components/Logo'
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
        <SectionHeading title={sections.about.title} id="about-title" />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <figure className="lg:col-span-5">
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
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4"
                >
                  <Mark className="h-10 w-10 text-line-strong" />
                  <span className="font-mono text-[12px] text-muted">Portrait</span>
                </div>
              )}
            </div>

            <figcaption className="mt-3 flex items-center justify-between gap-4 text-[12px] text-muted">
              <span>{profile.location}</span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink" />
                {profile.availability}
              </span>
            </figcaption>
          </figure>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-5">
              {profile.bio.map((paragraph) => (
                <p
                  key={paragraph}
                  className="measure text-[16px] leading-[1.7] text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-9 grid border-t border-line sm:grid-cols-2">
              {profile.facts.map((fact) => (
                <div key={fact.label} className="border-b border-line py-4 sm:pr-4">
                  <dt className="text-[12px] text-muted">{fact.label}</dt>
                  <dd className="mt-1 text-[14px] text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-1">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-[14px] text-muted transition-colors duration-200 hover:text-ink"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}