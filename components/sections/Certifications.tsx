import SectionHeader from "@/components/ui/SectionHeader"
import { certifications, siteConfig } from "@/lib/data"

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        label={siteConfig.sections.certifications.label}
        heading={siteConfig.sections.certifications.heading}
      />

      <div className="divide-y divide-border border-y border-border">
        {certifications.map((certification) => (
          <article
            key={certification.name}
            className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
          >
            <div>
              <h3 className="text-sm font-semibold text-foreground md:text-base">
                {certification.name}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {certification.issuer}
              </p>
            </div>
            <p className="shrink-0 font-mono text-xs text-muted">
              {certification.date}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
