interface SectionHeaderProps {
  label: string
  heading: string
}

export default function SectionHeader({
  label,
  heading,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 md:mb-10">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">
        {label}
      </p>
      <h2 className="mt-3 text-2xl font-semibold leading-tight text-foreground md:text-3xl">
        {heading}
      </h2>
    </div>
  )
}
