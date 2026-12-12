"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

import ScrollProgress from "@/components/ui/ScrollProgress"
import ThemeToggle from "@/components/ui/ThemeToggle"
import { siteConfig } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function Header() {
  const [activeSection, setActiveSection] = useState("")
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const sections = siteConfig.navigation
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null)

    let lastScrollY = window.scrollY

    const updateActiveSection = () => {
      const currentScrollY = window.scrollY
      const delta = currentScrollY - lastScrollY
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && currentScrollY > 240)
        lastScrollY = currentScrollY
      }

      const isAtPageBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2

      if (isAtPageBottom) {
        const lastSection = sections.at(-1)
        setActiveSection(lastSection ? `#${lastSection.id}` : "")
        return
      }

      const activationLine = window.innerHeight * 0.3
      const currentSection = sections
        .filter(
          (section) => section.getBoundingClientRect().top <= activationLine,
        )
        .at(-1)

      setActiveSection(currentSection ? `#${currentSection.id}` : "")
    }

    updateActiveSection()
    window.addEventListener("scroll", updateActiveSection, { passive: true })
    window.addEventListener("resize", updateActiveSection)

    return () => {
      window.removeEventListener("scroll", updateActiveSection)
      window.removeEventListener("resize", updateActiveSection)
    }
  }, [])

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md"
      initial={{ y: -64 }}
      animate={{ y: hidden ? -64 : 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="mx-auto flex h-16 max-w-3xl items-center gap-5 px-6 md:px-8">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-md border border-border font-mono text-[11px] transition-all duration-300 group-hover:rotate-[-8deg] group-hover:border-accent group-hover:text-accent"
          >
            LJ
          </span>
          <span className="transition-colors duration-150 group-hover:text-accent">
            {siteConfig.shortName}
          </span>
        </a>

        <nav
          className="min-w-0 flex-1 overflow-x-auto"
          aria-label={siteConfig.primaryNavigationLabel}
        >
          <ul className="flex min-w-max items-center justify-end gap-1">
            {siteConfig.navigation.map((item, index) => (
              <li
                key={item.href}
                className={cn(
                  index > 0 &&
                    index < siteConfig.navigation.length - 1 &&
                    "hidden md:block",
                )}
              >
                <a
                  href={item.href}
                  className={cn(
                    "relative block rounded-md px-2 py-1.5 text-xs text-muted transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:px-2.5 md:text-sm",
                    activeSection === item.href &&
                      "text-accent hover:text-accent",
                  )}
                  aria-current={
                    activeSection === item.href ? "location" : undefined
                  }
                >
                  {activeSection === item.href && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-md bg-muted-bg"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
      <ScrollProgress />
    </motion.header>
  )
}
