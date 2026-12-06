/**
 * ============================================================
 *  PORTFOLIO CONTENT
 *  Everything you see on the site is driven by this file.
 *  Edit the objects/arrays below to make the portfolio yours —
 *  no component code needs to change.
 * ============================================================
 */

/* ---------- 1. Profile / personal info ---------- */
export const profile = {
  name: 'MOAZ WALEED',
  initials: 'AM',
  role: 'Frontend Developer',
  location: 'EAT / SLEEP / CODE / REPEAT',
  // Short value proposition shown in the hero.
  tagline:
    'I build fast, accessible interfaces that turn complex ideas into clean, usable products.',
  // Longer bio shown in the About section. Each string = one paragraph.
  bio: [
    'I’m a frontend developer focused on the space where design meets engineering. I care about semantic markup, resilient layouts, and interfaces that feel effortless on any screen.',
    'My approach to problem-solving is simple: understand the user first, break the problem into small testable pieces, then ship iteratively. I’d rather write clear code that a teammate can extend than clever code nobody wants to touch.',
  ],
  email: 'zyadalkomy93@gmail.com',
  // Set to a path in /public (e.g. '/resume.pdf') or leave empty to hide the button.
  resumeUrl: '',
  available: true,
}

/* ---------- 2. Social / contact links ---------- */
export type SocialLink = {
  label: string
  href: string
  // Must match a key in the icon map inside components/portfolio/social-icon.tsx
  icon: 'github' | 'linkedin' | 'mail' | 'twitter' | 'globe'
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/moaz93-pixel', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/your-username', icon: 'linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
]

/* ---------- 3. Skills (grouped by category) ---------- */
/**
 * Add, remove, or rename groups and skills freely.
 * `level` is optional and only used for a subtle label.
 */
export type SkillGroup = {
  category: string
  description: string
  skills: { name: string; level?: 'Advanced' | 'Proficient' | 'Learning' }[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Core Web',
    description: 'The foundation every interface is built on.',
    skills: [
      { name: 'HTML5', level: 'Advanced' },
      { name: 'CSS3', level: 'Advanced' },
      { name: 'JavaScript ', level: 'Learning' },
    ],
  },
  {
    category: 'Blocks coding',
    description: 'A form of coding by uding blocks instead of code.',
    skills: [
      { name: 'MIT App inventor', level: 'Advanced' },
      { name: 'Mblock', level: 'Advanced' },
      { name: 'Pctiblocks', level: 'Learning' },
    ],
  },
  {
    category: 'Tools & Workflow',
    description: 'How I ship and collaborate.',
    skills: [
      { name: 'Git & GitHub', level: 'Advanced' },
      { name: 'Responsive Design', level: 'Advanced' },
      { name: 'UI Implementation (Figma)', level: 'Advanced' },
      { name: 'Chrome DevTools', level: 'Proficient' },
    ],
  },
]

/* ---------- 4. Projects ---------- */
/**
 * Categories power the filter buttons. The first item ('All') is special
 * and shows every project — keep it first.
 */
export const projectCategories = ['All', 'Web Apps', 'UI / Landing Pages'] as const
export type ProjectCategory = Exclude<(typeof projectCategories)[number], 'All'>

export type Project = {
  id: string
  title: string
  // One-line summary shown on the card.
  description: string
  // Longer write-up shown in the details modal.
  details: string
  category: ProjectCategory
  tech: string[]
  image: string // path inside /public
  liveUrl?: string // leave empty to hide the "Live demo" link
  sourceUrl?: string // leave empty to hide the "Source" link
  highlights?: string[]
}

export const projects: Project[] = [
  {
    id: 'taskboard',
    title: 'Taskpro',
    description: 'for manage your time in your day.',
    details:
      'Task Pro is a simple and smart task management app designed to help you organize your daily to-do lists, manage projects, and boost your productivity effortlessly..',
    category: 'Web Apps',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'react'],
    image: '/lib/Screenshot 2026-12-06 211750.png',
    liveUrl: 'https://task-ok0uh6zqi-moaz-waleed.vercel.app/',
    highlights: [
      'Keyboard-accessible drag and drop',
      'Zero-dependency vanilla JS architecture',
      'Fully responsive from 320px up',
    ],
  },
  {
    id: 'weather',
    title: 'Skycast',
    description: 'A weather dashboard with hourly forecasts and location search.',
    details:
      'Skycast consumes a public weather API and presents current conditions, hourly forecasts and a 7-day outlook. Search results are debounced and recent locations are remembered.',
    category: 'Web Apps',
    tech: ['JavaScript', 'Fetch API', 'Bootstrap', 'Chart.js'],
    image: '/projects/weather.png',
    liveUrl: 'https://example.com',
    sourceUrl: 'https://github.com/your-username/skycast',
    highlights: ['Debounced search', 'Graceful error and loading states', 'Unit toggle (°C / °F)'],
  },
  {
    id: 'recipes',
    title: 'Pantry',
    description: 'Find recipes from the ingredients you already have at home.',
    details:
      'Pantry lets users add ingredients and returns matching recipes, ranked by how many ingredients they already own. Includes filters for diet type and cooking time.',
    category: 'Web Apps',
    tech: ['HTML5', 'Sass', 'JavaScript', 'REST API'],
    image: '/projects/recipes.png',
    liveUrl: 'https://example.com',
    sourceUrl: 'https://github.com/your-username/pantry',
  },
  {
    id: 'coffee-landing',
    title: 'Ember Roasters',
    description: 'A product landing page for a specialty coffee roastery.',
    details:
      'A conversion-focused landing page built from a Figma design. Features a product showcase, subscription pricing, and a lightweight scroll-reveal animation system.',
    category: 'UI / Landing Pages',
    tech: ['HTML5', 'CSS3', 'Bootstrap'],
    image: '/projects/coffee-landing.png',
    liveUrl: 'https://example.com',
    sourceUrl: 'https://github.com/your-username/ember-roasters',
    highlights: ['Pixel-accurate Figma implementation', '95+ Lighthouse performance score'],
  },
  {
    id: 'saas-landing',
    title: 'Ledgerly',
    description: 'Marketing site for a fictional invoicing SaaS with pricing tiers.',
    details:
      'Ledgerly is a multi-section marketing site including feature grid, testimonial carousel, monthly/yearly pricing toggle and an FAQ accordion — all built with semantic, accessible markup.',
    category: 'UI / Landing Pages',
    tech: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    image: '/projects/saas-landing.png',
    liveUrl: 'https://example.com',
    sourceUrl: 'https://github.com/your-username/ledgerly',
  },
  {
    id: 'components',
    title: 'Atoms UI',
    description: 'A small, documented library of reusable UI components.',
    details:
      'Atoms UI is a personal component library — buttons, inputs, toggles, cards and modals — each documented with usage examples and accessibility notes.',
    category: 'UI / Landing Pages',
    tech: ['CSS3', 'Sass', 'Accessibility'],
    image: 'lib/Screenshot 2026-12-06 211750.png',
    liveUrl: 'https://example.com',
    sourceUrl: 'https://github.com/your-username/atoms-ui',
  },
]

/* ---------- 5. Navigation ---------- */
// `href` must match the `id` of a section on the page.
export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]
