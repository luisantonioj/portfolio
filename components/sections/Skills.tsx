"use client"

import { motion } from "framer-motion"

import SectionHeader from "@/components/ui/SectionHeader"
import SkillBadge from "@/components/ui/SkillBadge"
import { siteConfig, skillGroups } from "@/lib/data"

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        index={4}
        label={siteConfig.sections.skills.label}
        heading={siteConfig.sections.skills.heading}
      />

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {skillGroups.map((group, groupIndex) => (
          <motion.div
            key={group.category}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.04,
                  delayChildren: groupIndex * 0.06,
                },
              },
            }}
          >
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <span
                className="font-mono text-[10px] text-accent"
                aria-hidden="true"
              >
                {String(groupIndex + 1).padStart(2, "0")}
              </span>
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <SkillBadge key={skill} name={skill} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
