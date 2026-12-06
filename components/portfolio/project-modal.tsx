'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Check, X } from 'lucide-react'
import type { Project } from '@/lib/portfolio-data'
import { SocialIcon } from './social-icon'

/**
 * Project details modal built on the native <dialog> element,
 * which provides focus trapping, Escape-to-close and a backdrop for free.
 */
export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // Close when clicking the backdrop (the dialog element itself, outside the inner panel).
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="project-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border border-border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-transparent open:animate-in open:fade-in open:zoom-in-95"
    >
      {project && (
        <div className="flex max-h-[85vh] flex-col overflow-y-auto">
          <div className="relative aspect-[16/9] shrink-0 bg-muted">
            <Image
              src={project.image || '/placeholder.svg'}
              alt={`Screenshot of ${project.title}`}
              fill
              sizes="672px"
              className="object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-background/90 text-foreground backdrop-blur hover:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Close</span>
            </button>
          </div>

          <div className="flex flex-col gap-5 p-6 md:p-8">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs text-primary">{project.category}</p>
              <h3 id="project-modal-title" className="text-2xl font-semibold tracking-tight">
                {project.title}
              </h3>
            </div>

            <p className="leading-relaxed text-muted-foreground">{project.details}</p>

            {project.highlights && project.highlights.length > 0 && (
              <ul className="flex flex-col gap-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            )}

            <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.tech.map((t) => (
                <li key={t} className="rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
                  {t}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-2 border-t border-border pt-5 sm:flex-row">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  View live demo
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border px-5 text-sm font-medium hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <SocialIcon icon="github" className="size-4" />
                  Source code
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
