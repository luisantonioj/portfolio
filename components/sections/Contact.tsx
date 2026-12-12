import CopyEmail from "@/components/ui/CopyEmail"
import Magnetic from "@/components/ui/Magnetic"
import Reveal from "@/components/ui/Reveal"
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
      className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        index={6}
        label={siteConfig.sections.contact.label}
        heading={siteConfig.sections.contact.heading}
      />

      <Reveal>
        <p className="max-w-xl text-sm leading-relaxed text-muted md:text-base">
          {siteConfig.sections.contact.closing}
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-8 rounded-xl border border-border bg-card-bg p-5 md:p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Say hello
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group inline-flex items-center gap-2 break-all text-base font-semibold text-foreground transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:text-lg"
            >
              <MailIcon />
              <span className="bg-gradient-to-r from-accent to-accent bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                {siteConfig.email}
              </span>
            </a>
            <CopyEmail email={siteConfig.email} />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
            {socialLinks.map((link) => (
              <Magnetic key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {link.label}
                  <ArrowUpRightIcon />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
