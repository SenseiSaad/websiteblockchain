import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, Github, X } from 'lucide-react'
import { categoryLabels } from '../data/projects'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { Preview } from './ProjectPreview'

/** Placeholder links are inert until replaced — see src/data/projects.js. */
function linkProps(url) {
  if (!url || url.startsWith('[')) {
    return {
      href: '#',
      onClick: (event) => event.preventDefault(),
      title: `Replace ${url || 'this link'} in src/data/projects.js`,
    }
  }
  return { href: url, target: '_blank', rel: 'noreferrer' }
}

export function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null)
  const reduce = useReducedMotion()
  useBodyScrollLock(true)
  useFocusTrap(panelRef, true, onClose)

  return (
    <motion.div
      className="fixed inset-0 z-[80] overflow-y-auto"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div aria-hidden="true" className="fixed inset-0 bg-[var(--overlay)]" />

      <div
        className="relative flex min-h-full items-center justify-center p-0 md:p-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: 6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex max-h-[100dvh] w-full max-w-3xl flex-col overflow-hidden bg-surface md:max-h-[90dvh] md:rounded-card md:border md:border-line"
        >
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-5 py-3 md:px-7">
            <p className="eyebrow">
              {categoryLabels[project.category]} · {project.year}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-field text-ink transition-colors duration-200 hover:bg-elevated"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="min-h-0 overflow-y-auto overscroll-contain">
            <div className="px-5 pb-10 pt-6 md:px-7 md:pt-7">
              <h2
                id="project-modal-title"
                className="font-display text-[2.3rem] leading-none tracking-[-0.02em] text-ink md:text-[2.8rem]"
              >
                {project.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {project.tagline}
              </p>

              <div className="mt-6 aspect-[16/10] overflow-hidden rounded-field border border-line bg-elevated md:aspect-[16/9]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} interface`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Preview variant={project.preview} />
                )}
              </div>

              <p className="measure mt-7 text-[15px] leading-relaxed text-ink">
                {project.overview}
              </p>

              <dl className="mt-9 grid gap-7 sm:grid-cols-3">
                {[
                  ['Problem', project.problem],
                  ['Solution', project.solution],
                  ['Outcome', project.outcome],
                ].map(([label, text]) => (
                  <div key={label} className="border-t border-line pt-4">
                    <dt className="eyebrow">{label}</dt>
                    <dd className="mt-2 text-[13px] leading-relaxed text-muted">{text}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-9 grid gap-6 border-t border-line pt-5 sm:grid-cols-2">
                <div>
                  <p className="eyebrow">Stack</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink">
                    {project.stack.join(' / ')}
                  </p>
                </div>
                <div>
                  <p className="eyebrow">Focus</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink">
                    {project.tags.join(' / ')}
                  </p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  {...linkProps(project.links.live)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-field bg-ink px-5 text-[13px] font-medium text-bg transition-colors duration-200 hover:bg-elevated hover:text-ink"
                >
                  Live site
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  {...linkProps(project.links.github)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-field border border-line px-5 text-[13px] font-medium text-ink transition-colors duration-200 hover:border-line-strong hover:bg-elevated"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Source
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}