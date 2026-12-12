interface MarqueeProps {
  items: string[]
}

/** Decorative, pausable ticker of tools (the Skills section is the accessible list). */
export default function Marquee({ items }: MarqueeProps) {
  const row = () => (
    <ul className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 whitespace-nowrap">
          <span>{item}</span>
          <span className="text-accent">✦</span>
        </li>
      ))}
    </ul>
  )

  return (
    <div
      aria-hidden="true"
      className="marquee relative left-1/2 w-screen -translate-x-1/2 overflow-hidden border-y border-border py-4 font-mono text-xs uppercase tracking-wider text-muted"
    >
      <div className="marquee-track flex w-max">
        {row()}
        {row()}
      </div>
    </div>
  )
}
