"use client"

import type { PointerEvent, ReactNode } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion"

interface SpotlightCardProps {
  children: ReactNode
  className?: string
}

/** Card with a pointer-following accent glow and a very slight 3D tilt. */
export default function SpotlightCard({
  children,
  className,
}: SpotlightCardProps) {
  const reduceMotion = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [2, -2]), {
    stiffness: 200,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(px, [0, 1], [-2, 2]), {
    stiffness: 200,
    damping: 20,
  })

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    event.currentTarget.style.setProperty("--card-x", `${x}px`)
    event.currentTarget.style.setProperty("--card-y", `${y}px`)
    if (!reduceMotion && event.pointerType === "mouse") {
      px.set(x / rect.width)
      py.set(y / rect.height)
    }
  }

  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      className={`spotlight-card group/card relative h-full rounded-xl ${className ?? ""}`}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  )
}
