import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Projects } from '@/components/projects'
import { Achievements } from '@/components/achievements'
import { Research } from '@/components/research'
import { GithubActivity } from '@/components/github-activity'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Research />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
