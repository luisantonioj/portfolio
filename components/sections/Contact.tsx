import SectionHeader from "@/components/ui/SectionHeader"
import { siteConfig, socialLinks } from "@/lib/data"

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="size-4"
    >
      <path d="M3.5 6.5h17v12h-17zM4 7l8 6 8-6" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="size-4"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        label={siteConfig.sections.contact.label}
        heading={siteConfig.sections.contact.heading}
      />

      <p className="max-w-xl text-sm leading-relaxed text-muted md:text-base">
        {siteConfig.sections.contact.closing}
      </p>

      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <MailIcon />
          {siteConfig.email}
        </a>

        {socialLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {link.label}
            <ArrowUpRightIcon />
          </a>
        ))}
      </div>
    </section>
  )
}
