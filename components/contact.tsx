import { ArrowUpRight, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { profile } from '@/lib/data'

const channels = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: GithubIcon, label: 'GitHub', value: 'github.com/aryandongare', href: profile.github },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/aryandongare',
    href: profile.linkedin,
  },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-24">
      <Reveal className="mx-auto max-w-4xl">
        <div className="glass glow relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
          <div
            className="ai-grid pointer-events-none absolute inset-0 opacity-60"
            aria-hidden="true"
          />
          <div className="relative">
            <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
              Contact
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Let&apos;s build intelligent systems together
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              I&apos;m currently looking for AI/ML and Research internship opportunities. Reach out
              and I&apos;ll get back to you quickly.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              <Mail className="size-4" /> Say hello
            </a>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-secondary/30 p-4 text-left transition-colors hover:border-primary/50"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                      <c.icon className="size-4" />
                    </span>
                    <span>
                      <span className="block text-xs text-muted-foreground">{c.label}</span>
                      <span className="block text-sm font-medium">{c.value}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
