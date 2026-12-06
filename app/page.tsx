import { SiteHeader } from '@/components/portfolio/site-header'
import { Hero } from '@/components/portfolio/hero'
import { AboutSkills } from '@/components/portfolio/about-skills'
import { ProjectsSection } from '@/components/portfolio/projects-section'
import { ContactSection } from '@/components/portfolio/contact-section'
import { SiteFooter } from '@/components/portfolio/site-footer'

/**
 * Portfolio home page. Each section lives in components/portfolio/,
 * and all content comes from lib/portfolio-data.ts.
 */
export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <AboutSkills />
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
