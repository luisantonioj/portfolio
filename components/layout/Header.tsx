"use client"

import { useEffect, useState } from "react"

import ThemeToggle from "@/components/ui/ThemeToggle"
import { siteConfig } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function Header() {
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const sections = siteConfig.navigation
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null)

    const updateActiveSection = () => {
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
        .filter((section) => section.getBoundingClientRect().top <= activationLine)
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-3xl items-center gap-5 px-6 md:px-8">
        <a
          href="#top"
          className="shrink-0 text-sm font-semibold tracking-tight text-foreground transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {siteConfig.shortName}
        </a>

        <nav
          className="min-w-0 flex-1 overflow-x-auto"
          aria-label={siteConfig.primaryNavigationLabel}
        >
          <ul className="flex min-w-max items-center justify-end gap-4 md:gap-5">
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
                    "text-xs text-muted transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:text-sm",
                    activeSection === item.href && "text-accent",
                  )}
                  aria-current={
                    activeSection === item.href ? "location" : undefined
                  }
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  )
}
