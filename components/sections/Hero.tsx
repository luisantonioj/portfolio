"use client"

import { motion } from "framer-motion"

import AsciiPortrait from "@/components/ui/AsciiPortrait"
import CountUp from "@/components/ui/CountUp"
import InteractiveGrid from "@/components/ui/InteractiveGrid"
import LocalTime from "@/components/ui/LocalTime"
import Magnetic from "@/components/ui/Magnetic"
import RotatingText from "@/components/ui/RotatingText"
import { siteConfig } from "@/lib/data"

const ease = [0.22, 1, 0.36, 1] as const

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
}

const letter = {
  hidden: { opacity: 0, y: "0.6em", rotate: 6 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.6, ease },
  },
}

/** Splits the tagline so the word "people" can carry a hand-drawn underline. */
function Tagline({ text }: { text: string }) {
  const highlight = "people"
  const index = text.indexOf(highlight)
  if (index === -1) return <>{text}</>

  return (
    <>
      {text.slice(0, index)}
      <span className="relative inline-block text-foreground">
        {highlight}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 12"
          preserveAspectRatio="none"
          className="absolute -bottom-1.5 left-0 h-2.5 w-full overflow-visible text-accent"
        >
          <motion.path
            d="M2 8.5C25 3.5 55 2.5 118 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 1.1, ease: "easeInOut" }}
          />
        </svg>
      </span>
      {text.slice(index + highlight.length)}
    </>
  )
}

export default function Hero() {
  const nameWords = siteConfig.name.split(" ")

  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] scroll-mt-16 flex-col justify-center pb-16 pt-28 md:pb-20 md:pt-36"
    >
      <InteractiveGrid />

      <motion.div
        className="w-full"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-8">
          <div className="min-w-0">
            <motion.div
              className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted"
              variants={item}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 backdrop-blur-sm">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-accent" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {siteConfig.hero.location} ·{" "}
                <LocalTime timeZone={siteConfig.hero.timeZone} />
              </span>
              <span>{siteConfig.hero.eyebrow}</span>
            </motion.div>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-5xl">
              <span className="sr-only">{siteConfig.name}</span>
              <motion.span
                aria-hidden="true"
                className="block"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.025 } },
                }}
              >
                {nameWords.map((word, wordIndex) => (
                  <span
                    key={`${word}-${wordIndex}`}
                    className="inline-block whitespace-nowrap"
                  >
                    {word.split("").map((char, charIndex) => (
                      <motion.span
                        key={`${char}-${charIndex}`}
                        className="inline-block origin-bottom-left"
                        variants={letter}
                      >
                        {char}
                      </motion.span>
                    ))}
                    {wordIndex < nameWords.length - 1 && (
                      <span className="inline-block">&nbsp;</span>
                    )}
                  </span>
                ))}
              </motion.span>
            </h1>

            <motion.p
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
              variants={item}
            >
              <Tagline text={siteConfig.tagline} />
            </motion.p>

            <motion.p
              className="mt-5 font-mono text-sm text-muted"
              variants={item}
            >
              <span className="text-accent">~</span> $ whoami{" "}
              <span className="text-muted">→</span>{" "}
              <RotatingText words={siteConfig.hero.roles} />
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-3"
              variants={item}
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-background transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {siteConfig.hero.primaryCta}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  >
                    <path d="M12 5v14M6 13l6 6 6-6" />
                  </svg>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex rounded-lg border border-border bg-background/70 px-5 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {siteConfig.hero.secondaryCta}
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            className="mx-auto w-full max-w-[20rem] md:max-w-none"
            initial={{ opacity: 0, scale: 0.96, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
          >
            <AsciiPortrait alt={siteConfig.hero.portraitAlt} />
          </motion.div>
        </div>

        <motion.dl
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-8 sm:grid-cols-4"
          variants={item}
        >
          {siteConfig.hero.stats.map((stat, index) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                <CountUp
                  value={stat.value}
                  suffix={stat.suffix}
                  delay={0.6 + index * 0.1}
                />
              </dd>
              <dd
                aria-hidden="true"
                className="mt-1 text-xs leading-snug text-muted"
              >
                {stat.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  )
}
