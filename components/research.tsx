import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { researchInterests } from '@/lib/data'

export function Research() {
  return (
    <section id="research" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Research Interests"
          title="Where I want to push further"
          description="Areas I actively explore and hope to contribute to during research internships."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {researchInterests.map((interest, i) => (
            <Reveal key={interest.label} delay={i * 70}>
              <div className="group glass relative flex items-center gap-4 overflow-hidden rounded-2xl p-6 transition-colors hover:border-primary/50">
                <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary transition-transform group-hover:scale-110">
                  <interest.icon className="size-5" />
                </span>
                <p className="font-heading text-base font-semibold">{interest.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
