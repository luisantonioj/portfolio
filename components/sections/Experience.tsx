"use client"

import { useRef } from "react"
import { motion, useScroll, useSpring } from "framer-motion"

import Reveal from "@/components/ui/Reveal"
import SectionHeader from "@/components/ui/SectionHeader"
import { experiences, siteConfig } from "@/lib/data"

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  })
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  return (
    <section id="experience" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        index={2}
        label={siteConfig.sections.experience.label}
        heading={siteConfig.sections.experience.heading}
      />

      <div ref={timelineRef} className="relative space-y-10 md:pl-8">
        <div
          className="absolute bottom-2 left-1 top-2 hidden w-px bg-border md:block"
          aria-hidden="true"
        >
          <motion.div
            className="absolute inset-0 origin-top bg-accent"
            style={{ scaleY: lineScale }}
          />
        </div>

        {experiences.map((experience) => (
          <Reveal
            as="article"
            key={`${experience.role}-${experience.org}`}
            className="group relative"
          >
            <span
              className="absolute -left-[2.125rem] top-2 hidden size-2 rounded-full border border-accent bg-background md:block"
              aria-hidden="true"
            >
              <motion.span
                className="absolute inset-0 rounded-full bg-accent"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -45% 0px" }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              />
            </span>

            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground transition-colors duration-200 group-hover:text-accent">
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
                  <span
                    className="text-muted transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    —
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
