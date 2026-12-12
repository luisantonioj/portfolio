"use client"

import Magnetic from "@/components/ui/Magnetic"

export default function BackToTop() {
  return (
    <Magnetic strength={0.35}>
      <a
        href="#top"
        className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        Back to top
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="size-4 transition-transform duration-300 group-hover:-translate-y-1"
        >
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </a>
    </Magnetic>
  )
}
