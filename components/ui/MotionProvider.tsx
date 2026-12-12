"use client"

import type { ReactNode } from "react"
import { MotionConfig } from "framer-motion"

interface MotionProviderProps {
  children: ReactNode
}

/** Respects the visitor's `prefers-reduced-motion` setting site-wide. */
export default function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
