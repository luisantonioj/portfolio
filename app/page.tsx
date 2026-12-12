import Certifications from "@/components/sections/Certifications"
import Contact from "@/components/sections/Contact"
import Education from "@/components/sections/Education"
import Experience from "@/components/sections/Experience"
import Hero from "@/components/sections/Hero"
import Projects from "@/components/sections/Projects"
import Skills from "@/components/sections/Skills"
import Marquee from "@/components/ui/Marquee"
import { skillGroups } from "@/lib/data"

const toolkit = skillGroups
  .flatMap((group) => group.skills)
  .filter((skill, index, all) => all.indexOf(skill) === index)

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 md:px-8">
      <Hero />
      <Marquee items={toolkit} />
      <Projects />
      <Experience />
      <Education />
      <Skills />
      <Certifications />
      <Contact />
    </main>
  )
}
