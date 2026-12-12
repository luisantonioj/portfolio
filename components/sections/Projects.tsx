import ProjectCard from "@/components/ui/ProjectCard"
import Reveal from "@/components/ui/Reveal"
import SectionHeader from "@/components/ui/SectionHeader"
import { projects, siteConfig } from "@/lib/data"

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        index={1}
        label={siteConfig.sections.projects.label}
        heading={siteConfig.sections.projects.heading}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            className={index === projects.length - 1 ? "md:col-span-2" : ""}
            delay={(index % 2) * 0.08}
          >
            <ProjectCard {...project} index={index + 1} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
