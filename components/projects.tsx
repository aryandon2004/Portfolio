import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { projects } from '@/lib/data'

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading
        eyebrow="Featured Projects"
        title="A journey through what I've built"
        description="Selected work across computer vision, OCR, and applied machine learning."
      />

      <div className="relative mt-14">
        {/* timeline spine */}
        <div
          className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-accent to-transparent md:block"
          aria-hidden="true"
        />

        <ol className="space-y-6">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.name} delay={i * 90} className="relative md:pl-16">
              <span
                className="absolute left-[9px] top-7 hidden size-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-primary/20 md:block"
                aria-hidden="true"
              />
              <article className="glass rounded-2xl p-6 transition-colors hover:border-primary/50 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                      <project.icon className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-heading text-xl font-bold">{project.name}</h3>
                      <p className="font-mono text-xs text-muted-foreground">{project.year}</p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 leading-relaxed text-muted-foreground">{project.blurb}</p>

                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="size-4 shrink-0 text-primary" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
                    >
                      {tag}
                    </span>
                  ))}

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      View repo
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
