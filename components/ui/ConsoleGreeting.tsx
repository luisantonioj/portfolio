"use client"

import { useEffect } from "react"

/** A small hello for the curious developers who open DevTools. */
export default function ConsoleGreeting() {
  useEffect(() => {
    console.log(
      "%cHey, fellow builder 👋%c\nThanks for peeking under the hood. Source: https://github.com/luisantonioj/portfolio",
      "font: 600 14px system-ui; color: #3b82f6;",
      "font: 12px system-ui; color: inherit;",
    )
  }, [])

  return null
}
