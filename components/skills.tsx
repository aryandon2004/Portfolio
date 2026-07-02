import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { skillCategories } from '@/lib/data'

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading
        eyebrow="Skills"
        title="A full-stack AI toolkit"
        description="From training models to shipping the dashboards around them."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, i) => (
          <Reveal key={category.title} delay={i * 80}>
            <div className="glass h-full rounded-2xl p-6 transition-colors hover:border-primary/50">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-primary/15 text-primary">
                  <category.icon className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-semibold">{category.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-border bg-secondary/40 px-3 py-1.5 text-sm text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
