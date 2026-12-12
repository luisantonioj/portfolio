"use client"

import { useEffect, useState } from "react"

interface LocalTimeProps {
  timeZone: string
}

export default function LocalTime({ timeZone }: LocalTimeProps) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone,
    })
    const update = () => setTime(formatter.format(new Date()))
    update()
    const interval = setInterval(update, 15_000)
    return () => clearInterval(interval)
  }, [timeZone])

  return (
    <time className="tabular-nums" suppressHydrationWarning>
      {time ?? "--:--"}
    </time>
  )
}
