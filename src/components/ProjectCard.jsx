import { ArrowUpRight } from 'lucide-react'
import { categoryLabels } from '../data/projects'
import { Preview } from './ProjectPreview'

/**
 * Bento card. The title lives in a real heading and the whole card is made
 * clickable by an overlay button with an accessible label.
 */
export function ProjectCard({ project, onOpen }) {
  const wide = project.layout === 'wide'

  return (
    <article className="group relative h-full overflow-hidden rounded-card border border-line bg-surface transition-[border-color,box-shadow,transform] duration-500 ease-out hover:border-line-strong hover:shadow-[var(--shadow-card)] focus-within:border-line-strong motion-safe:hover:-translate-y-1">
      <div className={wide ? 'flex h-full flex-col md:grid md:grid-cols-12' : 'flex h-full flex-col'}>
        <div
          className={`relative overflow-hidden bg-elevated ${
            wide
              ? 'order-1 min-h-[220px] border-b border-line md:order-2 md:col-span-7 md:border-b-0 md:border-l'
              : 'aspect-[16/9] border-b border-line'
          }`}
        >
          <div className="absolute inset-0 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025]">
            {project.image ? (
              <img
                src={project.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <Preview variant={project.preview} />
            )}
          </div>
        </div>

        <div
          className={
            wide
              ? 'flex flex-1 flex-col p-6 md:col-span-5 md:p-8'
              : 'flex flex-1 flex-col p-5 md:p-6'
          }
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">
                {categoryLabels[project.category]} — {project.year}
              </p>
              <h3
                className={`mt-3 font-display leading-none tracking-[-0.02em] text-ink ${
                  wide ? 'text-[2rem] md:text-[2.35rem]' : 'text-[1.7rem]'
                }`}
              >
                {project.title}
              </h3>
            </div>
            <ArrowUpRight
              className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
              aria-hidden="true"
            />
          </div>

          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
            {project.tagline}
          </p>

          {wide && (
            <p className="mt-4 hidden text-[13.5px] leading-relaxed text-muted md:block">
              {project.summary}
            </p>
          )}

          <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-haspopup="dialog"
        className="absolute inset-0 z-10 rounded-card focus-visible:outline-offset-[-2px]"
      >
        <span className="sr-only">
          View case study: {project.title} — {project.tagline}
        </span>
      </button>
    </article>
  )
}