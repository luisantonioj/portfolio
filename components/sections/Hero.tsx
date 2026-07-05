"use client"

import { motion } from "framer-motion"

import { siteConfig } from "@/lib/data"

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
}

export default function Hero() {
  return (
    <section
      id="top"
      className="flex min-h-[60vh] scroll-mt-16 items-center py-24 md:py-32"
    >
      <motion.div
        className="w-full"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          className="mb-5 font-mono text-xs text-muted"
          variants={item}
        >
          {siteConfig.hero.eyebrow}
        </motion.p>
        <motion.h1
          className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl"
          variants={item}
        >
          {siteConfig.name}
        </motion.h1>
        <motion.p
          className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
          variants={item}
        >
          {siteConfig.tagline}
        </motion.p>
        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          variants={item}
        >
          <a
            href="#projects"
            className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-background transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {siteConfig.hero.primaryCta}
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {siteConfig.hero.secondaryCta}
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
