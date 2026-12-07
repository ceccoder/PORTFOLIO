import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  GitPullRequest,
  Github,
  Layers,
  Linkedin,
  Terminal,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  OPEN_SOURCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCategory,
} from './data/portfolio';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Systems & Hardware',
  'Full-Stack',
  'Automation & AI',
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 bg-grid-subtle">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#top"
            className="flex items-center gap-2 font-mono text-sm font-medium tracking-tight text-zinc-100"
          >
            <Terminal className="h-4 w-4 text-sky-400" />
            <span>{PROFILE.handle}</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-zinc-400 sm:flex">
            <a href="#projects" className="transition hover:text-zinc-100">
              Projects
            </a>
            <a href="#open-source" className="transition hover:text-zinc-100">
              Open Source
            </a>
            <a href="#achievements" className="transition hover:text-zinc-100">
              Achievements
            </a>
            <a href="#stack" className="transition hover:text-zinc-100">
              Stack
            </a>
            <a href="#contact" className="transition hover:text-zinc-100">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-2 text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-2 text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative overflow-hidden">
        <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[520px]" />

        <div className="relative mx-auto max-w-5xl px-6">
        {/* Hero Section */}
        <section className="py-16 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left: Identity & CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 font-mono text-xs text-sky-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
                </span>
                {PROFILE.availability}
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                  {PROFILE.name}
                </span>
              </h1>

              <p className="mt-4 font-mono text-sm text-zinc-300 sm:text-base">
                {PROFILE.role}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
                {PROFILE.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
                >
                  Explore Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
                >
                  <Github className="h-4 w-4" />
                  github.com/{PROFILE.handle}
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Right: Live Engineering Status Terminal */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/80 shadow-2xl shadow-black/50 backdrop-blur">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/70 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-400">
                    ~/ceccoder — overview
                  </span>
                </div>

                <div className="space-y-4 p-5 font-mono text-xs leading-relaxed">
                  <div>
                    <p className="text-zinc-500">$ whoami</p>
                    <p className="mt-0.5 text-zinc-200">
                      Muzammil Raza · BTech CSE (2nd Year)
                    </p>
                  </div>

                  <div>
                    <p className="text-zinc-500">$ pytest --portfolio</p>
                    <p className="mt-0.5 text-emerald-400">
                      ✓ 95 passed, 0 failed across 4 flagship repos
                    </p>
                  </div>

                  <div>
                    <p className="text-zinc-500">$ cat flagship.txt</p>
                    <p className="mt-0.5 text-sky-300">
                      NAVIA · Vishwakarma Award Phase 3 (IIT Indore)
                    </p>
                    <p className="text-zinc-400">
                      FastAPI · NetworkX · Flutter · ESP32-C3 BLE
                    </p>
                  </div>

                  <div>
                    <p className="text-zinc-500">$ git log --oss -1</p>
                    <p className="mt-0.5 text-zinc-200">
                      CNCF Meshery ·{' '}
                      <a
                        href={OPEN_SOURCE.prUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-400 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-300"
                      >
                        PR {OPEN_SOURCE.prNumber}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Engineering Signals Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-zinc-800/80 pt-8 sm:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-semibold text-white">95/95</p>
              <p className="mt-1 text-xs text-zinc-400">Automated pytest checks passing</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white">Phase 3</p>
              <p className="mt-1 text-xs text-zinc-400">Vishwakarma Award (IIT Indore)</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white">CNCF</p>
              <p className="mt-1 text-xs text-zinc-400">Meshery OSS contributor (#25100)</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white">4</p>
              <p className="mt-1 text-xs text-zinc-400">Production-grade flagship repos</p>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="border-t border-zinc-800/80 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                Engineering Work
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                      active
                        ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40'
                        : 'border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-xl border border-zinc-800/90 bg-zinc-900/45 p-6 transition hover:border-zinc-700 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-semibold text-white">
                        {project.title}
                      </h3>
                      <span className="rounded-md border border-zinc-700/80 bg-zinc-800/80 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                        {project.status}
                      </span>
                      {project.testsPassed && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          {project.testsPassed}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-sky-300/90">
                      {project.tagline}
                    </p>
                    {project.highlight && (
                      <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-amber-300">
                        <Award className="h-3.5 w-3.5" />
                        {project.highlight}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/15 px-3.5 py-2 text-xs font-medium text-sky-300 ring-1 ring-sky-500/30 transition hover:bg-sky-500/25"
                      >
                        {project.liveLabel ?? 'Live Demo'}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-600 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                    </a>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  <span className="font-medium text-zinc-200">Problem: </span>
                  {project.problem}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                  {project.engineering.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300 ring-1 ring-zinc-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Open Source Section */}
        <section id="open-source" className="border-t border-zinc-800/80 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Community Contributions
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Open Source
          </h2>

          <div className="mt-6 rounded-xl border border-zinc-800/90 bg-zinc-900/45 p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <div className="rounded-lg border border-sky-500/25 bg-sky-500/10 p-2.5 text-sky-400">
                  <GitPullRequest className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-white">
                      {OPEN_SOURCE.project}
                    </h3>
                    <span className="font-mono text-xs text-sky-300">
                      PR {OPEN_SOURCE.prNumber}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-zinc-300">
                    {OPEN_SOURCE.prTitle}
                  </p>
                  <p className="mt-2 text-sm text-zinc-400">{OPEN_SOURCE.summary}</p>
                </div>
              </div>

              <a
                href={OPEN_SOURCE.prUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-600 hover:text-white"
              >
                View PR
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements" className="border-t border-zinc-800/80 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Recognition & Credentials
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Achievements
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-zinc-900/45 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                      {item.tag}
                    </span>
                    <span className="text-xs text-zinc-500">{item.organization}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.detail}
                  </p>
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-sky-400 hover:text-sky-300"
                  >
                    Inspect project
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Technical Stack */}
        <section id="stack" className="border-t border-zinc-800/80 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Tools & Technologies
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Technical Stack
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => {
              const Icon = idx === 0 ? Code2 : idx === 1 ? Layers : idx === 2 ? Terminal : Cpu;
              return (
                <div
                  key={group.label}
                  className="rounded-xl border border-zinc-800/90 bg-zinc-900/45 p-5"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Icon className="h-4 w-4 text-sky-400" />
                    <h3>{group.label}</h3>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300 ring-1 ring-zinc-800"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-zinc-800/80 py-16">
          <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/60 p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Get in Touch
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Let&apos;s build something real.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              I&apos;m actively looking for software engineering internships, research
              opportunities, and open-source collaborations (GSoC, LFX, eSoC). Reach out
              directly on LinkedIn or inspect my code on GitHub.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-sky-400"
              >
                <Linkedin className="h-4 w-4" />
                Connect on LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-950 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-600 hover:text-white"
              >
                <Github className="h-4 w-4" />
                View GitHub Profile
              </a>
            </div>
          </div>
        </section>
        </div>
      </main>

      <footer className="border-t border-zinc-800/80 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {PROFILE.name} ({PROFILE.handle})</p>
          <p className="font-mono">Built with React · TypeScript · Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
