"use client"

import { motion } from "framer-motion"

interface SectionHeaderProps {
  index: number
  label: string
  heading: string
}

const ease = [0.22, 1, 0.36, 1] as const

export default function SectionHeader({
  index,
  label,
  heading,
}: SectionHeaderProps) {
  const words = heading.split(" ")

  return (
    <motion.div
      className="mb-8 md:mb-10"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
    >
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted">
        <span className="text-accent">{String(index).padStart(2, "0")}</span>
        <motion.span
          aria-hidden="true"
          className="h-px w-8 origin-left bg-border"
          variants={{
            hidden: { scaleX: 0 },
            visible: { scaleX: 1, transition: { duration: 0.6, ease } },
          }}
        />
        <span>{label}</span>
      </div>
      <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-foreground md:text-3xl">
        <span className="sr-only">{heading}</span>
        <span aria-hidden="true">
          {words.map((word, wordIndex) => (
            <span
              key={`${word}-${wordIndex}`}
              className="inline-block overflow-hidden pb-1 align-bottom"
            >
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "110%" },
                  visible: {
                    y: 0,
                    transition: {
                      duration: 0.55,
                      delay: 0.08 + wordIndex * 0.05,
                      ease,
                    },
                  },
                }}
              >
                {word}
                {wordIndex < words.length - 1 && " "}
              </motion.span>
            </span>
          ))}
        </span>
      </h2>
    </motion.div>
  )
}
