import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { projects } from '../data/projects'
import { sections } from '../data/profile'
import { FilterTabs } from '../components/FilterTabs'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { SectionHeading } from '../components/SectionHeading'

export function Work() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter)

  return (
    <section id="work" aria-labelledby="work-title" className="section-pad">
      <div className="shell">
        <SectionHeading
          title={sections.work.title}
          description={sections.work.description}
          id="work-title"
        />

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between md:mt-12">
          <FilterTabs active={filter} onChange={setFilter} />
          <p aria-live="polite" className="text-[13px] text-muted">
            {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            key={selected.id}
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}