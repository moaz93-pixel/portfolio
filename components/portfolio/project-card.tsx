import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/portfolio-data'
import { SocialIcon } from './social-icon'

/** A single project card. Shows image, title, description, tech tags and links. */
export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
        <Image
          src={project.image || '/placeholder.svg'}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-md bg-background/90 px-2 py-1 font-mono text-xs text-foreground backdrop-blur">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        </div>

        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex h-9 items-center rounded-lg bg-foreground px-3.5 text-sm font-medium text-background transition-colors hover:bg-foreground/85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Details
            <span className="sr-only">{` about ${project.title}`}</span>
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1 rounded-lg px-3 text-sm font-medium text-primary hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Live demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">{` of ${project.title} (opens in new tab)`}</span>
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="ml-auto flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <SocialIcon icon="github" className="size-4" />
              <span className="sr-only">{`Source code for ${project.title} (opens in new tab)`}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
