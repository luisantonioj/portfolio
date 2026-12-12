"use client"

import { useEffect, useRef } from "react"

/**
 * Full-bleed dot grid behind the hero. A soft accent spotlight follows the
 * pointer; the grid fades out toward the edges so it never competes with text.
 */
export default function InteractiveGrid() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    let frame = 0

    const handleMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect()
        element.style.setProperty("--spot-x", `${event.clientX - rect.left}px`)
        element.style.setProperty("--spot-y", `${event.clientY - rect.top}px`)
        element.style.setProperty("--spot-o", "1")
      })
    }

    window.addEventListener("pointermove", handleMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", handleMove)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="hero-grid pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden"
    >
      <div className="hero-grid-dots absolute inset-0" />
      <div className="hero-grid-spot absolute inset-0" />
      <div className="hero-grid-orb absolute right-[8%] top-[18%] size-56 rounded-full md:size-80" />
    </div>
  )
}
