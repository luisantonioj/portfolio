import SpotlightCard from "@/components/ui/SpotlightCard"
import type { Project } from "@/lib/data"
import { siteConfig } from "@/lib/data"

interface ProjectCardProps extends Project {
  index: number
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

function CodeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="size-4"
    >
      <path d="m9 18-6-6 6-6M15 6l6 6-6 6" />
    </svg>
  )
}

export default function ProjectCard({
  title,
  description,
  stack,
  liveUrl,
  githubUrl,
  year,
  highlights,
  index,
}: ProjectCardProps) {
  return (
    <SpotlightCard>
      <article className="relative flex h-full flex-col rounded-xl border border-border bg-card-bg p-5 transition-transform duration-300 group-hover/card:-translate-y-0.5 md:p-6 dark:shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-muted transition-colors duration-300 group-hover/card:text-accent">
              {String(index).padStart(2, "0")}
            </span>
            <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          </div>
          <span className="font-mono text-xs text-muted">{year}</span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
          {description}
        </p>

        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground">
          {highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span className="text-muted" aria-hidden="true">
                —
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2">
          {stack.map((technology) => (
            <li
              key={technology}
              className="rounded-full bg-muted-bg px-2.5 py-1 font-mono text-xs text-muted transition-colors duration-300 group-hover/card:text-foreground"
            >
              {technology}
            </li>
          ))}
        </ul>

        {(liveUrl || githubUrl) && (
          <div className="mt-auto flex flex-wrap gap-4 pt-6 text-sm font-medium">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link relative z-[2] inline-flex items-center gap-1.5 text-foreground transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {siteConfig.projectLinks.live}
                <span className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
                  <ArrowUpRightIcon />
                </span>
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link relative z-[2] inline-flex items-center gap-1.5 text-foreground transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <CodeIcon />
                {siteConfig.projectLinks.source}
              </a>
            )}
          </div>
        )}
      </article>
    </SpotlightCard>
  )
}
