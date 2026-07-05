"use client"

import { motion } from "framer-motion"

import ProjectCard from "@/components/ui/ProjectCard"
import SectionHeader from "@/components/ui/SectionHeader"
import { projects, siteConfig } from "@/lib/data"

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        label={siteConfig.sections.projects.label}
        heading={siteConfig.sections.projects.heading}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className={index === projects.length - 1 ? "md:col-span-2" : ""}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
