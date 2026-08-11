import {
  experience,
  profile,
  projects,
  skills,
  socials,
} from './content'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

function SectionHeading({
  index,
  title,
  note,
}: {
  index: string
  title: string
  note: string
}) {
  return (
    <div className="mb-12 flex items-baseline gap-4 border-b border-line pb-4">
      <span className="font-mono text-sm text-accent">[{index}]</span>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <span className="ml-auto hidden text-sm text-faint sm:block">{note}</span>
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-void/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-sm font-medium tracking-tight">
          <span className="text-accent">~/</span>
          {profile.name.toLowerCase().replace(/\s+/g, '-')}
        </a>
        <ul className="hidden gap-1 md:flex">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="px-3 py-1.5 font-mono text-sm text-muted transition-colors hover:text-ink"
              >
                <span className="text-accent">0{sections.indexOf(section) + 1}.</span> {section.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${profile.email}`}
          className="rounded border border-accent/50 px-3 py-1.5 font-mono text-sm text-accent transition-colors hover:bg-accent hover:text-void"
        >
          Hire me
        </a>
      </nav>
    </header>
  )
}

function Marquee() {
  const items = [
    ...skills,
    'open to work',
    'remote friendly',
    'design systems',
    'performance',
  ]
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-line py-3">
      <div className="animate-marquee flex w-max gap-8">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 font-mono text-sm text-muted">
            {item}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="animate-rise px-6 pt-20 pb-16 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm text-muted">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-accent shadow-[0_0_12px] shadow-accent" />
            available for work
          </span>
          <span className="text-faint">{profile.location}</span>
          <span className="text-faint">CET +1</span>
        </div>

        <h1 className="mt-10 text-[clamp(3rem,10vw,8rem)] leading-[0.95] font-bold tracking-tight">
          <span className="block">Software</span>
          <span className="block text-muted">Engineer.</span>
          <span className="block text-accent">Detail-obsessed.</span>
        </h1>

        <div className="mt-12 grid gap-8 border-t border-line pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted">
            {profile.name} — {profile.tagline}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="bg-accent px-6 py-3 font-mono text-sm font-medium text-void transition-transform hover:-translate-y-0.5"
            >
              get in touch ↗
            </a>
            <a
              href="#work"
              className="border border-line px-6 py-3 font-mono text-sm transition-colors hover:border-ink"
            >
              view work
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" title="About" note="who I am" />
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {profile.about.map((paragraph, i) => (
              <p key={i} className="text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="lg:justify-self-end">
            <p className="mb-4 font-mono text-xs tracking-widest text-faint uppercase">stack</p>
            <div className="flex max-w-sm flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-line px-3 py-1 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section id="work" className="scroll-mt-20 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" title="Work" note="selected projects" />
        <ul className="divide-y divide-line border-b border-line">
          {projects.map((project, i) => (
            <li key={project.name}>
              <a
                href={project.href}
                className="group grid items-baseline gap-x-8 gap-y-3 py-8 transition-colors sm:grid-cols-[3rem_1fr_auto]"
              >
                <span className="font-mono text-sm text-faint transition-colors group-hover:text-accent">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <p className="mt-3 font-mono text-xs text-faint">
                    {project.stack.join('  /  ')}
                  </p>
                </div>
                <div className="flex items-baseline gap-6 sm:flex-col sm:items-end sm:gap-1">
                  <span className="font-mono text-sm text-faint tabular-nums">{project.year}</span>
                  <span className="font-mono text-xl text-faint transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent">
                    ↗
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" title="Experience" note="where I've been" />
        <ul className="space-y-10">
          {experience.map((item, i) => (
            <li
              key={`${item.company}-${item.period}`}
              className="grid gap-3 border-l-2 border-line pl-6 transition-colors hover:border-accent sm:grid-cols-[8rem_1fr]"
            >
              <div>
                <p className="font-mono text-sm text-faint tabular-nums">{item.period}</p>
                <p className="font-mono text-xs text-faint">/0{i + 1}</p>
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight">
                  {item.role}{' '}
                  <span className="text-muted">
                    @ <span className="text-accent">{item.company}</span>
                  </span>
                </h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted">{item.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-line px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-baseline gap-4">
          <span className="font-mono text-sm text-accent">[04]</span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact</h2>
        </div>
        <p className="max-w-2xl text-xl leading-relaxed text-muted">
          Have a project in mind, a role to fill, or just want to talk shop? My inbox is always
          open.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 font-mono text-xl text-ink transition-colors hover:text-accent sm:text-2xl"
          >
            <span className="underline decoration-line underline-offset-8">{profile.email}</span>
            <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
          </a>
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 font-mono text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          <span className="text-accent">✦</span> built with react + tailwind
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="backdrop-grid min-h-screen">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
