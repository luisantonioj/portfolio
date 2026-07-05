import Experience from "@/components/sections/Experience"
import Hero from "@/components/sections/Hero"
import Projects from "@/components/sections/Projects"

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 md:px-8">
      <Hero />
      <Projects />
      <Experience />
    </main>
  )
}
