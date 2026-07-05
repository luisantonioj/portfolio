import SectionHeader from "@/components/ui/SectionHeader"
import SkillBadge from "@/components/ui/SkillBadge"
import { siteConfig, skillGroups } from "@/lib/data"

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-16 md:py-24">
      <SectionHeader
        label={siteConfig.sections.skills.label}
        heading={siteConfig.sections.skills.heading}
      />

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <h3 className="text-sm font-semibold text-foreground">
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <SkillBadge key={skill} name={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
