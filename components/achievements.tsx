import { BadgeCheck } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { achievements, certifications } from '@/lib/data'

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading eyebrow="Achievements" title="Recognition & milestones" />

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {achievements.map((item, i) => (
          <Reveal key={item.title} delay={i * 90}>
            <div className="glass glow-none h-full rounded-2xl p-7 text-center transition-colors hover:border-primary/50">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary/15 text-primary">
                <item.icon className="size-7" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16">
        <Reveal className="mb-8 text-center">
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
            Certifications
          </p>
          <h3 className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
            Continuously learning
          </h3>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 60}>
              <div className="glass flex h-full items-start gap-3 rounded-xl p-5 transition-colors hover:border-primary/50">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="font-heading text-sm font-semibold leading-snug">{cert.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
