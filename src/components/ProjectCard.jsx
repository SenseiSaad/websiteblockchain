import { ArrowUpRight } from 'lucide-react'
import { categoryLabels } from '../data/projects'
import { Preview } from './ProjectPreview'

/** One project. The overlay button makes the whole card clickable. */
export function ProjectCard({ project, onOpen }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors duration-200 hover:border-line-strong focus-within:border-line-strong">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-elevated lg:aspect-[16/10]">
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

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <p className="eyebrow">
            {categoryLabels[project.category]} · {project.year}
          </p>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-2 font-display text-[1.8rem] leading-tight tracking-[-0.01em] text-ink">
          {project.title}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.tagline}</p>

        <p className="mt-5 flex items-center gap-2 font-mono text-[12px] text-ink">
          <span aria-hidden="true" className="h-px w-3 bg-line-strong" />
          {project.result}
        </p>

        <p className="mt-auto pt-6 font-mono text-[12px] text-muted">
          {project.stack.slice(0, 3).join(' / ')}
        </p>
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