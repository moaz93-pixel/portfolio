'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'
import { profile, socialLinks } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'
import { SocialIcon } from './social-icon'

/**
 * Contact section: direct links + a simple form.
 * The form opens the visitor's email client with a pre-filled message (no backend needed).
 * To use a form service (Formspree, Resend, etc.), replace `handleSubmit`.
 */
export function ContactSection() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const inputClass =
    'w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none'

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let’s build something together."
            description="Have a project, a role, or just a question? My inbox is always open — I usually reply within a day or two."
          />

          <a
            href={`mailto:${profile.email}`}
            className="w-fit text-xl font-medium text-foreground underline decoration-primary decoration-2 underline-offset-8 hover:text-primary md:text-2xl"
          >
            {profile.email}
          </a>

          <ul className="flex flex-col gap-2" aria-label="Contact links">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-md py-1.5 text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <SocialIcon icon={link.icon} className="size-5" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input id="name" name="name" required autoComplete="name" placeholder="Jane Doe" className={inputClass} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="jane@company.com"
                className={inputClass}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell me a little about your project…"
              className={`${inputClass} resize-y leading-relaxed`}
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Send message
            <Send className="size-4" aria-hidden="true" />
          </button>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {sent ? 'Your email app should open with the message ready to send.' : 'Opens your email app with the message pre-filled.'}
          </p>
        </form>
      </div>
    </section>
  )
}
