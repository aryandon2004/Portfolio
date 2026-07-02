import { Brain, Eye, ScanText, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { profile } from '@/lib/data'

const focus = [
  { icon: Brain, label: 'Machine Learning' },
  { icon: Eye, label: 'Computer Vision' },
  { icon: ScanText, label: 'OCR Systems' },
  { icon: Sparkles, label: 'Generative AI' },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading eyebrow="About Me" title="Turning AI research into real products" />

      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <Reveal className="glass rounded-2xl p-7 lg:col-span-3">
          <div className="space-y-4">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="grid grid-cols-2 gap-4 lg:col-span-2">
          {focus.map((item) => (
            <div
              key={item.label}
              className="glass flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-primary/50"
            >
              <span className="grid size-10 place-items-center rounded-lg bg-primary/15 text-primary">
                <item.icon className="size-5" />
              </span>
              <p className="mt-6 font-heading text-sm font-semibold">{item.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
