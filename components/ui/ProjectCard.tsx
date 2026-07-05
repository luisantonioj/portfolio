import type { Project } from "@/lib/data"
import { siteConfig } from "@/lib/data"

interface ProjectCardProps extends Project {}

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
}: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-border bg-card-bg p-5 transition duration-300 hover:-translate-y-0.5 hover:border-accent md:p-6 dark:shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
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
            className="rounded-full bg-muted-bg px-2.5 py-1 font-mono text-xs text-muted"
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
              className="inline-flex items-center gap-1.5 text-foreground transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {siteConfig.projectLinks.live}
              <ArrowUpRightIcon />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <CodeIcon />
              {siteConfig.projectLinks.source}
            </a>
          )}
        </div>
      )}
    </article>
  )
}
