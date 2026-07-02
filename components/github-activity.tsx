import { Star } from 'lucide-react'
import { GithubIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { profile, repos } from '@/lib/data'

// Deterministic pseudo-random contribution levels (avoids hydration mismatch).
const WEEKS = 52
const DAYS = 7
function contributionLevel(week: number, day: number) {
  const seed = (week * 7 + day) * 2654435761
  const v = ((seed >>> 0) % 100) / 100
  if (v > 0.86) return 4
  if (v > 0.68) return 3
  if (v > 0.45) return 2
  if (v > 0.22) return 1
  return 0
}

const levelClass = [
  'bg-secondary/50',
  'bg-primary/25',
  'bg-primary/45',
  'bg-primary/70',
  'bg-primary',
]

const languageColor: Record<string, string> = {
  Python: 'bg-chart-1',
  TypeScript: 'bg-accent',
  Jupyter: 'bg-chart-4',
}

export function GithubActivity() {
  return (
    <section className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading
        eyebrow="GitHub Activity"
        title="Building in the open"
        description="A snapshot of recent contributions and repositories."
      />

      <Reveal className="mt-12">
        <div className="glass rounded-2xl p-6 sm:p-8">
          <div className="mb-5 flex items-center justify-between">
            <span className="flex items-center gap-2 font-heading font-semibold">
              <GithubIcon className="size-5 text-primary" /> Contribution graph
            </span>
            <span className="hidden font-mono text-xs text-muted-foreground sm:block">
              last 12 months
            </span>
          </div>

          <div className="overflow-x-auto pb-2">
            <div
              className="grid w-max grid-flow-col gap-1"
              style={{ gridTemplateRows: `repeat(${DAYS}, minmax(0, 1fr))` }}
              role="img"
              aria-label="GitHub contribution graph placeholder"
            >
              {Array.from({ length: WEEKS }).map((_, week) =>
                Array.from({ length: DAYS }).map((__, day) => (
                  <span
                    key={`${week}-${day}`}
                    className={`size-2.5 rounded-[3px] ${levelClass[contributionLevel(week, day)]}`}
                  />
                )),
              )}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-end gap-2 font-mono text-xs text-muted-foreground">
            Less
            {levelClass.map((c, i) => (
              <span key={i} className={`size-2.5 rounded-[3px] ${c}`} />
            ))}
            More
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {repos.map((repo, i) => (
          <Reveal key={repo.name} delay={i * 70}>
            <a
              href={repo.repoUrl ?? profile.github}
              target="_blank"
              rel="noreferrer"
              className="glass block h-full rounded-2xl p-6 transition-colors hover:border-primary/50"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-heading font-semibold text-primary">
                  <GithubIcon className="size-4" />
                  {repo.name}
                </span>
                <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                  <Star className="size-3.5" />
                  {repo.stars}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {repo.description}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span className={`size-3 rounded-full ${languageColor[repo.language] ?? 'bg-muted-foreground'}`} />
                {repo.language}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
