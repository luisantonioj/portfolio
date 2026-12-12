"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"

interface RotatingTextProps {
  words: string[]
  typeSpeed?: number
  holdTime?: number
}

/** Terminal-style typewriter that cycles through a list of phrases. */
export default function RotatingText({
  words,
  typeSpeed = 55,
  holdTime = 1800,
}: RotatingTextProps) {
  const reduceMotion = useReducedMotion()
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduceMotion) return
    const word = words[wordIndex]

    if (!deleting && text === word) {
      const timeout = setTimeout(() => setDeleting(true), holdTime)
      return () => clearTimeout(timeout)
    }

    if (deleting && text === "") {
      setDeleting(false)
      setWordIndex((index) => (index + 1) % words.length)
      return
    }

    const timeout = setTimeout(
      () =>
        setText(
          deleting
            ? word.slice(0, text.length - 1)
            : word.slice(0, text.length + 1),
        ),
      deleting ? typeSpeed / 2 : typeSpeed,
    )
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, typeSpeed, holdTime, reduceMotion])

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        <span className="text-foreground">
          {reduceMotion ? words[0] : text}
        </span>
        <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-caret bg-accent" />
      </span>
    </>
  )
}
