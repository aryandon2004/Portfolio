import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { profile } from '@/lib/data'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="ai-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="animate-float-slow pointer-events-none absolute -right-24 top-24 size-72 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="animate-float-slow pointer-events-none absolute -left-24 bottom-10 size-72 rounded-full bg-accent/20 blur-3xl"
        aria-hidden="true"
        style={{ animationDelay: '1.5s' }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-medium text-muted-foreground">
          <span className="relative flex size-2">
            <span className="animate-pulse-ring absolute inline-flex size-2 rounded-full bg-primary" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Open to AI/ML &amp; Research Internships
        </div>

        <h1 className="mt-6 max-w-4xl text-balance font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 font-heading text-2xl font-semibold text-gradient sm:text-3xl">
          {profile.title}
        </p>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {profile.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="glow inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            View Projects <ArrowUpRight className="size-4" />
          </a>
          <a
            href={profile.resumeUrl}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/40 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            <Download className="size-4" /> Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            Contact
          </a>
        </div>

        <div className="mt-10 flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid size-11 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <GithubIcon className="size-5" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid size-11 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <LinkedinIcon className="size-5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="grid size-11 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Mail className="size-5" />
          </a>
          <span className="ml-2 h-px flex-1 bg-border" />
          <span className="font-mono text-sm text-muted-foreground">
            CGPA <span className="font-semibold text-primary">{profile.cgpa}</span>
          </span>
        </div>
      </div>
    </section>
  )
}
