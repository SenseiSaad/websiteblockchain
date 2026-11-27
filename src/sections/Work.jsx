import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { projects } from '../data/projects'
import { sections } from '../data/profile'
import { FilterTabs } from '../components/FilterTabs'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const EASE = [0.22, 1, 0.36, 1]

export function Work() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const reduce = useReducedMotion()

  const filtered =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter)

  return (
    <section id="work" aria-labelledby="work-title" className="section-pad">
      <div className="shell">
        <SectionHeading
          index={sections.work.index}
          eyebrow={sections.work.eyebrow}
          title={sections.work.title}
          description={sections.work.description}
          id="work-title"
        />

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between md:mt-14">
            <FilterTabs active={filter} onChange={setFilter} />
            <p
              aria-live="polite"
              className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted"
            >
              {String(filtered.length).padStart(2, '0')}{' '}
              {filtered.length === 1 ? 'project' : 'projects'}
            </p>
          </div>
        </Reveal>

        <motion.div
          layout={!reduce}
          className="mt-6 grid grid-cols-1 gap-4 md:mt-8 md:grid-cols-12 md:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout={!reduce}
                className={project.span}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                exit={
                  reduce
                    ? undefined
                    : { opacity: 0, scale: 0.985, transition: { duration: 0.2 } }
                }
                viewport={{ once: true, amount: 0.1, margin: '0px 0px -40px 0px' }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { duration: 0.65, ease: EASE, layout: { duration: 0.5, ease: EASE } }
                }
              >
                <ProjectCard project={project} onOpen={setSelected} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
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