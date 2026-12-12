import BackToTop from "@/components/ui/BackToTop"
import LocalTime from "@/components/ui/LocalTime"
import { siteConfig, socialLinks } from "@/lib/data"

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-10 text-sm text-muted md:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            Designed &amp; built by hand in {siteConfig.hero.location} ·{" "}
            <LocalTime timeZone={siteConfig.hero.timeZone} /> local
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  )
}
