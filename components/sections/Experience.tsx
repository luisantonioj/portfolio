"use client"

import { motion } from "framer-motion"

import SectionHeader from "@/components/ui/SectionHeader"
import { experiences, siteConfig } from "@/lib/data"

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        label={siteConfig.sections.experience.label}
        heading={siteConfig.sections.experience.heading}
      />

      <div className="relative space-y-10 md:pl-8">
        <div
          className="absolute bottom-2 left-1 top-2 hidden w-px bg-border md:block"
          aria-hidden="true"
        />

        {experiences.map((experience) => (
          <motion.article
            key={`${experience.role}-${experience.org}`}
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <span
              className="absolute -left-[2.125rem] top-2 hidden size-2 rounded-full border border-accent bg-background md:block"
              aria-hidden="true"
            />

            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {experience.role}
                </h3>
                <p className="mt-1 text-sm text-muted">{experience.org}</p>
              </div>
              <p className="shrink-0 font-mono text-xs text-muted sm:text-right">
                {experience.period}
              </p>
            </div>

            <p className="mt-2 text-xs text-muted">{experience.location}</p>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground md:text-base">
              {experience.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span className="text-muted" aria-hidden="true">
                    —
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
