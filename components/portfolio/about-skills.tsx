import { Download } from 'lucide-react'
import { profile, skillGroups } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

/**
 * About + Skills.
 * Bio comes from `profile.bio`; skill groups from `skillGroups` in lib/portfolio-data.ts.
 */
export function AboutSkills() {
  return (
    <>
      {/* ---------- About ---------- */}
      <section id="about" aria-labelledby="about-title" className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
          <div className="md:col-span-5">
            <SectionHeading id="about-title" eyebrow="About" title="Design-minded, detail-obsessed." />
          </div>

          <div className="flex flex-col gap-5 md:col-span-7">
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-pretty text-lg leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <Download className="size-4" aria-hidden="true" />
                Download résumé
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section id="skills" aria-labelledby="skills-title" className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            id="skills-title"
            eyebrow="Skills"
            title="What I work with"
            description="Grouped by how I use them day to day."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.category}
                className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <header className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-semibold">{group.category}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                </header>

                <ul className="flex flex-col divide-y divide-border">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="flex items-center justify-between gap-3 py-3">
                      <span className="text-sm font-medium">{skill.name}</span>
                      {skill.level && (
                        <span
                          className={
                            skill.level === 'Learning'
                              ? 'rounded-md bg-accent px-2 py-0.5 font-mono text-xs text-accent-foreground'
                              : 'font-mono text-xs text-muted-foreground'
                          }
                        >
                          {skill.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
