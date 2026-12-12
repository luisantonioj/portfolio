"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

import { portraitAscii } from "@/lib/portrait-ascii"

// Density ramp, lightest to densest. Code-ish glyphs give it a "compiled" feel.
const RAMP = " .,:;-~=+<>/{}*#%&@"
const GLITCH = "01{}<>/\\;:=+*#$&"
const LENS_RADIUS = 58
const PHOTO_SRC = "/assets/portfolio/portrait/portrait-primary.webp"
const FONT = "ui-monospace, SFMono-Regular, Menlo, monospace"

interface Palette {
  fg: string
  accent: string
  dark: boolean
}

function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement)
  return {
    fg: styles.getPropertyValue("--foreground").trim() || "#0a0a0a",
    accent: styles.getPropertyValue("--accent").trim() || "#2563eb",
    dark: document.documentElement.classList.contains("dark"),
  }
}

function hexToRgb(hex: string) {
  const value = hex.replace("#", "")
  const full =
    value.length === 3
      ? value
          .split("")
          .map((c) => c + c)
          .join("")
      : value
  const int = parseInt(full, 16)
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255] as const
}

interface PortraitProps {
  alt: string
}

/**
 * Luis's portrait rendered as live ASCII on a canvas. Characters "compile" in
 * on load, an x-ray lens reveals the real photo under the pointer, and a scanline sweeps past
 * now and then. A toggle reveals the real photo.
 */
export default function AsciiPortrait({ alt }: PortraitProps) {
  const reduceMotion = useReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mode, setMode] = useState<"ascii" | "photo">("ascii")

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const { cols, rows, cells } = portraitAscii
    const levels = cells.map((row) =>
      row.split("").map((ch) => (ch === " " ? -1 : parseInt(ch, 16))),
    )
    const total = cols * rows
    // Per-cell intro settle time (seconds): top-to-bottom with jitter.
    const settle = new Float32Array(total)
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        settle[y * cols + x] = (y / rows) * 0.9 + Math.random() * 0.5
      }
    }
    const glitchUntil = new Float32Array(total)
    const glitchChar = new Uint8Array(total)

    let palette = readPalette()
    let fgRgb = hexToRgb(palette.fg)
    let accentRgb = hexToRgb(palette.accent)
    let width = 0
    let cellW = 0
    let cellH = 0
    let dpr = 1
    let pointer: { x: number; y: number } | null = null
    let lensCenter: { x: number; y: number } | null = null
    let lensRadius = 0
    const photo = new window.Image()
    photo.src = PHOTO_SRC
    photo.onload = () => kick()
    let visible = true
    let frame = 0
    const start = performance.now()
    let lastGlitch = 0

    const resize = () => {
      width = wrap.clientWidth
      cellW = width / cols
      cellH = cellW * 2
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(cellH * rows * dpr)
      canvas.style.height = `${cellH * rows}px`
    }

    const draw = (now: number) => {
      const t = (now - start) / 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, cellH * rows)
      const fontBase = cellW / 0.6
      const gap = Math.min(0.6, cellW * 0.12)
      let lastScale = -1
      ctx.textBaseline = "middle"
      ctx.textAlign = "center"

      // Idle glitch: a few random cells flicker to code glyphs.
      if (!reduceMotion && now - lastGlitch > 90) {
        lastGlitch = now
        for (let i = 0; i < 3; i++) {
          const index = Math.floor(Math.random() * total)
          glitchUntil[index] = t + 0.25
          glitchChar[index] = Math.floor(Math.random() * GLITCH.length)
        }
      }

      const scanY = reduceMotion ? -1 : ((t % 7) / 2.2) * rows

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const level = levels[y][x]
          if (level < 0) continue
          const index = y * cols + x
          const cx = x * cellW + cellW / 2
          const cy = y * cellH + cellH / 2

          // Dark mode: bright pixels get dense glyphs. Light mode: inverse.
          const density = palette.dark ? level : 15 - level
          const rampIndex = 1 + Math.round((density / 15) * (RAMP.length - 2))
          let char = RAMP[rampIndex]
          // Tone drives opacity strongly so the glyphs read as a photo.
          const tone = density / 15
          let alpha = 0.04 + Math.pow(tone, palette.dark ? 0.8 : 0.85) * 0.96
          // Glyph size also follows tone, like a halftone made of code.
          const scale = 0.85 + tone * 0.3
          let mix = 0 // 0 = foreground, 1 = accent

          if (!reduceMotion && t < settle[index]) {
            if (t < settle[index] - 0.45) continue
            char = GLITCH[(index + Math.floor(t * 30)) % GLITCH.length]
            mix = 1
            alpha = 0.8
          } else if (glitchUntil[index] > t) {
            char = GLITCH[glitchChar[index]]
            mix = 0.6
          }

          if (scanY >= 0 && Math.abs(y - scanY) < 1.2) {
            mix = Math.max(mix, 0.85)
            alpha = Math.max(alpha, 0.85)
          }

          const r = fgRgb[0] + (accentRgb[0] - fgRgb[0]) * mix
          const g = fgRgb[1] + (accentRgb[1] - fgRgb[1]) * mix
          const b = fgRgb[2] + (accentRgb[2] - fgRgb[2]) * mix
          const rgb = `${r | 0},${g | 0},${b | 0}`
          // Pixel layer: a tone-filled cell keeps the face recognizable.
          ctx.fillStyle = `rgba(${rgb},${alpha * 0.62})`
          ctx.fillRect(x * cellW, y * cellH + gap, cellW - gap, cellH - gap * 2)
          // Code layer: the glyph engraved on top of each pixel.
          ctx.fillStyle = `rgba(${rgb},${Math.min(1, alpha + 0.22)})`
          if (scale !== lastScale) {
            ctx.font = `600 ${(fontBase * scale).toFixed(2)}px ${FONT}`
            lastScale = scale
          }
          ctx.fillText(char, cx, cy)
        }
      }

      // X-ray lens: the real photo shows through a circle under the cursor.
      const lensTarget = pointer ? LENS_RADIUS : 0
      lensRadius = reduceMotion
        ? lensTarget
        : lensRadius + (lensTarget - lensRadius) * 0.2
      if (
        lensRadius > 0.5 &&
        lensCenter &&
        photo.complete &&
        photo.naturalWidth
      ) {
        const { x: lx, y: ly } = lensCenter
        ctx.save()
        ctx.beginPath()
        ctx.arc(lx, ly, lensRadius, 0, Math.PI * 2)
        ctx.clip()
        ctx.clearRect(
          lx - lensRadius,
          ly - lensRadius,
          lensRadius * 2,
          lensRadius * 2,
        )
        ctx.drawImage(photo, 0, 0, width, cellH * rows)
        ctx.restore()

        ctx.beginPath()
        ctx.arc(lx, ly, lensRadius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgb(${accentRgb[0]},${accentRgb[1]},${accentRgb[2]})`
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Crosshair ticks + label, like an inspector tool.
        ctx.beginPath()
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          ctx.moveTo(lx + dx * (lensRadius - 5), ly + dy * (lensRadius - 5))
          ctx.lineTo(lx + dx * (lensRadius + 5), ly + dy * (lensRadius + 5))
        }
        ctx.stroke()
        if (lensRadius > LENS_RADIUS * 0.8) {
          ctx.font = `600 10px ${FONT}`
          ctx.textAlign = "left"
          ctx.fillStyle = `rgb(${accentRgb[0]},${accentRgb[1]},${accentRgb[2]})`
          ctx.fillText(
            "<img src>",
            lx + lensRadius * 0.72,
            ly - lensRadius * 0.78,
          )
        }
      }
    }

    const loop = (now: number) => {
      draw(now)
      if (visible && !reduceMotion) frame = requestAnimationFrame(loop)
    }

    const kick = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(loop)
    }

    resize()
    kick()

    const resizeObserver = new ResizeObserver(() => {
      resize()
      kick()
    })
    resizeObserver.observe(wrap)

    const themeObserver = new MutationObserver(() => {
      palette = readPalette()
      fgRgb = hexToRgb(palette.fg)
      accentRgb = hexToRgb(palette.accent)
      kick()
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) kick()
    })
    intersection.observe(canvas)

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      lensCenter = pointer
      if (reduceMotion) kick()
    }
    const onLeave = () => {
      pointer = null
      if (reduceMotion) kick()
    }
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerleave", onLeave)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      themeObserver.disconnect()
      intersection.disconnect()
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
    }
  }, [reduceMotion])

  const options = [
    { value: "ascii", label: "luis.ascii" },
    { value: "photo", label: "luis.jpg" },
  ] as const

  return (
    <figure className="relative w-full">
      <div className="overflow-hidden rounded-xl border border-border bg-card-bg/80 shadow-sm backdrop-blur-sm">
        <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-accent" />
          </div>
          <div
            role="radiogroup"
            aria-label="Portrait view"
            className="flex rounded-md bg-muted-bg p-0.5 font-mono text-[10px]"
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={mode === option.value}
                onClick={() => setMode(option.value)}
                className="relative rounded px-2 py-0.5 text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent aria-checked:text-foreground"
              >
                {mode === option.value && (
                  <motion.span
                    layoutId="portrait-mode"
                    className="absolute inset-0 rounded bg-background shadow-sm"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div ref={wrapRef} className="relative cursor-crosshair select-none">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={alt}
            className="block w-full transition-opacity duration-300"
            style={{ opacity: mode === "ascii" ? 1 : 0 }}
          />
          <AnimatePresence>
            {mode === "photo" && (
              <motion.div
                className="absolute inset-0"
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{ clipPath: "inset(0 0 0% 0)" }}
                exit={{ clipPath: "inset(100% 0 0 0)" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={PHOTO_SRC}
                  alt={alt}
                  fill
                  sizes="(min-width: 768px) 260px, 80vw"
                  className="object-cover object-top"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between border-t border-border px-3 py-1.5 font-mono text-[10px] text-muted">
          <span>
            {portraitAscii.cols}×{portraitAscii.rows} · utf-8
          </span>
          <span className="hidden sm:inline">hover to x-ray</span>
        </div>
      </div>
    </figure>
  )
}
