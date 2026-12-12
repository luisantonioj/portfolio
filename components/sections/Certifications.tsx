import Reveal from "@/components/ui/Reveal"
import SectionHeader from "@/components/ui/SectionHeader"
import { certifications, siteConfig } from "@/lib/data"

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        index={5}
        label={siteConfig.sections.certifications.label}
        heading={siteConfig.sections.certifications.heading}
      />

      <div className="divide-y divide-border border-y border-border">
        {certifications.map((certification, index) => (
          <Reveal
            as="article"
            key={certification.name}
            delay={index * 0.06}
            y={12}
            className="group flex flex-col gap-2 py-5 transition-[padding] duration-300 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:hover:pl-3"
          >
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-3 top-1.5 hidden h-3 w-px scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100 sm:block"
              />
              <h3 className="text-sm font-semibold text-foreground md:text-base">
                {certification.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{certification.issuer}</p>
            </div>
            <p className="shrink-0 font-mono text-xs text-muted">
              {certification.date}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
