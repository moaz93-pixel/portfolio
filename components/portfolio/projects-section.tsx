'use client'

import { useState } from 'react'
import { projectCategories, projects, type Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { ProjectCard } from './project-card'
import { ProjectModal } from './project-modal'
import { SectionHeading } from './section-heading'

type Filter = (typeof projectCategories)[number]

/**
 * Projects showcase: filter buttons + responsive card grid + details modal.
 * Projects and categories are defined in lib/portfolio-data.ts.
 */
export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>('All')
  const [selected, setSelected] = useState<Project | null>(null)

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="projects-title"
            eyebrow="Projects"
            title="Selected work"
            description="A mix of web apps and hand-crafted interfaces."
          />

          {/* Filter buttons */}
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {projectCategories.map((category) => {
              const active = filter === category
              const count =
                category === 'All' ? projects.length : projects.filter((p) => p.category === category).length
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category)}
                  className={cn(
                    'inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                    active
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border bg-background text-muted-foreground hover:text-foreground',
                  )}
                >
                  {category}
                  <span className="font-mono text-xs opacity-70">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {`Showing ${visible.length} project${visible.length === 1 ? '' : 's'}`}
        </p>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <li key={project.id} className="animate-in fade-in zoom-in-95 duration-300">
              <ProjectCard project={project} onOpen={() => setSelected(project)} />
            </li>
          ))}
        </ul>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
