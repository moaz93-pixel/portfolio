import { ArrowDown, ArrowRight, MapPin } from 'lucide-react'
import { profile, socialLinks } from '@/lib/portfolio-data'
import { InspectedHeading } from './inspected-heading'
import { SocialIcon } from './social-icon'

/** Hero: introduction, role, value proposition, and primary CTAs. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="canvas-grid absolute inset-0 -z-10" />

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pt-20 pb-24 md:px-8 md:pt-32 md:pb-32">
        <div className="flex flex-wrap items-center gap-3 font-mono text-sm text-muted-foreground animate-in fade-in duration-700">
          {profile.available && (
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-foreground">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              Available for work
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden="true" />
            {profile.location}
          </span>
        </div>

        <div id="hero-title" className="mt-4">
          <p className="mb-14 font-mono text-sm tracking-wide text-primary uppercase">
            {'Hi, I’m '}
            {profile.name}
            {' — '}
            {profile.role}
          </p>
          <InspectedHeading>
            Interfaces built with <span className="bg-accent px-1">care</span>, down to the pixel.
          </InspectedHeading>
        </div>

        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground animate-in fade-in slide-in-from-bottom-2 delay-200 duration-700 fill-mode-both">
          {profile.tagline}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center animate-in fade-in slide-in-from-bottom-2 delay-300 duration-700 fill-mode-both">
          <a
            href="#projects"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            View Projects
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-card px-6 font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Contact Me
          </a>

          <ul className="flex items-center gap-1 sm:ml-4" aria-label="Social profiles">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <SocialIcon icon={link.icon} className="size-5" />
                  <span className="sr-only">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#about"
          className="mt-6 hidden w-fit items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground md:inline-flex"
        >
          <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
          Scroll to learn more
        </a>
      </div>
    </section>
  )
}
