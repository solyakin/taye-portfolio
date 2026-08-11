export type Project = {
  name: string
  description: string
  stack: string[]
  href: string
  year: string
}

export type Experience = {
  role: string
  company: string
  period: string
  summary: string
}

export type SocialLink = {
  label: string
  href: string
}

export const profile = {
  name: 'Alex Rivera',
  role: 'Software Engineer',
  location: 'Berlin, Germany',
  email: 'hello@example.com',
  tagline:
    'I design and build web products with a bias for clarity, speed, and details that hold up under use.',
  about: [
    'I am a software engineer focused on the front end and the systems that sit just behind it. Most of my work involves turning fuzzy product ideas into interfaces that feel obvious to use.',
    'Outside of client work I write about interface design, maintain a few small open-source libraries, and spend more time than I should refining typography.',
  ],
}

export const skills: string[] = [
  'TypeScript',
  'React',
  'Node.js',
  'PostgreSQL',
  'Tailwind CSS',
  'Testing & CI',
]

export const projects: Project[] = [
  {
    name: 'Ledger',
    description:
      'A double-entry accounting interface for small teams, built around keyboard-first data entry and instant reconciliation.',
    stack: ['React', 'TypeScript', 'PostgreSQL'],
    href: '#',
    year: '2025',
  },
  {
    name: 'Northwind Analytics',
    description:
      'Self-serve dashboards over a streaming event pipeline, with query results rendered in under a second at p95.',
    stack: ['Next.js', 'ClickHouse', 'Go'],
    href: '#',
    year: '2024',
  },
  {
    name: 'Kern UI',
    description:
      'An accessible component library with zero runtime styling cost, used across three internal product teams.',
    stack: ['React', 'Radix', 'Tailwind'],
    href: '#',
    year: '2024',
  },
  {
    name: 'Fieldnote',
    description:
      'An offline-first note-taking app for researchers, with conflict-free sync across devices.',
    stack: ['React Native', 'CRDTs', 'SQLite'],
    href: '#',
    year: '2023',
  },
]

export const experience: Experience[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Aperture Labs',
    period: '2023 — Present',
    summary:
      'Lead front-end work on the core product surface. Rebuilt the design system and cut median page load time by half.',
  },
  {
    role: 'Software Engineer',
    company: 'Meridian',
    period: '2021 — 2023',
    summary:
      'Built customer-facing dashboards and the internal tooling that supports them. Owned the migration to TypeScript.',
  },
  {
    role: 'Frontend Developer',
    company: 'Freelance',
    period: '2019 — 2021',
    summary:
      'Shipped websites and web apps for early-stage startups and independent studios.',
  },
]

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'X', href: 'https://x.com' },
]
