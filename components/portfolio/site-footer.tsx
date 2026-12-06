import { ArrowUp } from 'lucide-react'
import { navLinks, profile } from '@/lib/portfolio-data'

/** Simple footer with copyright, nav and back-to-top link. */
export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-mono text-sm opacity-80">
          {`© ${new Date().getFullYear()} ${profile.name}. Built with care.`}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="opacity-80 hover:opacity-100">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#top" className="inline-flex items-center gap-1.5 opacity-80 hover:opacity-100">
                Back to top
                <ArrowUp className="size-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
