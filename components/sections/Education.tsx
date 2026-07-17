"use client"

import { motion } from "framer-motion"

import SectionHeader from "@/components/ui/SectionHeader"
import { education, siteConfig } from "@/lib/data"

export default function Education() {
  return (
    <section id="education" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        label={siteConfig.sections.education.label}
        heading={siteConfig.sections.education.heading}
      />

      <div className="divide-y divide-border border-y border-border">
        {education.map((entry) => (
          <motion.article
            key={`${entry.program}-${entry.period}`}
            className="py-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {entry.program}
                </h3>
                <p className="mt-1 text-sm text-muted">{entry.school}</p>
              </div>
              <p className="shrink-0 font-mono text-xs text-muted sm:text-right">
                {entry.period}
              </p>
            </div>

            <p className="mt-2 text-xs text-muted">{entry.location}</p>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground md:text-base">
              {entry.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="text-muted" aria-hidden="true">
                    —
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
