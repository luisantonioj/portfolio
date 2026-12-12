# DESIGN.md — Visual Design System

This file defines the visual language of Luis's portfolio. Every UI decision should trace back to a rule here. When in doubt: add less, not more.

---

## Design Philosophy

**Minimalist. Deliberate. Builder-coded.**

The portfolio reflects the identity of someone who builds software for real people — not a visual designer, but a developer with taste. The design should feel:

- **Quiet confidence** — the work speaks; the design doesn't shout
- **Human, not corporate** — approachable but professional
- **Focused** — every element earns its place; no decoration for decoration's sake
- **Fast** — no layout shift, no heavy animations blocking content

Reference aesthetic: Linear.app, Vercel.com, Rauno.me — clean, spacious, type-driven.

---

## Color System

### Strategy
Neutral base (black/white/gray) with a single blue accent used sparingly — only for interactive elements and key highlights. The accent should feel like a signal, not a pattern.

### CSS Variables (`globals.css`)

```css
:root {
  --background: #ffffff;
  --foreground: #0a0a0a;
  --muted: #6b7280;          /* gray-500 — secondary text */
  --muted-bg: #f4f4f5;       /* gray-100 — subtle backgrounds */
  --border: #e4e4e7;          /* gray-200 — dividers */
  --accent: #2563eb;          /* blue-600 — links, hover, highlights */
  --accent-hover: #1d4ed8;   /* blue-700 — hover state of accent */
  --card-bg: #fafafa;         /* near-white card surface */
}

.dark {
  --background: #0a0a0a;
  --foreground: #fafafa;
  --muted: #a1a1aa;           /* zinc-400 */
  --muted-bg: #18181b;        /* zinc-900 — subtle backgrounds */
  --border: #27272a;          /* zinc-800 — dividers */
  --accent: #3b82f6;          /* blue-500 — slightly lighter in dark mode */
  --accent-hover: #60a5fa;   /* blue-400 */
  --card-bg: #111111;         /* dark card surface */
}
```

### Usage Rules
- `--background` / `--foreground`: page background and primary text
- `--muted`: secondary/supporting text (dates, labels, captions)
- `--muted-bg`: section backgrounds, tags, badges — never primary surfaces
- `--border`: dividers, card outlines, separators
- `--accent`: links, active nav item, CTA button, hovered skill badge
- `--card-bg`: project cards and experience cards

### Accent restraint rule
The blue accent appears on: nav active state, CTA buttons, links on hover, and possibly one decorative element in the hero. It should not appear on more than 2–3 elements visible at once.

---

## Typography

### Fonts
- **Primary:** `Inter` (via `next/font/google`) — all body, UI, and headings
- **Mono:** `Geist Mono` (via `next/font/google`) — used only for tech stack tags and code-adjacent labels

> **Implementation note:** Next.js 14 does not export Geist Mono from
> `next/font/google`. The `--font-geist-mono` token therefore uses the native
> system monospace stack, avoiding an additional font dependency while
> preserving the intended code-adjacent character.

The social-sharing image uses the dark theme palette as a fixed brand surface.
It is a static PNG so social crawlers receive a portable, exact rendering.

### Type Scale (Tailwind)

| Role | Class | Size |
|---|---|---|
| Hero name | `text-4xl md:text-6xl font-bold` | 36–60px |
| Hero tagline | `text-lg md:text-xl font-normal` | 18–20px |
| Section heading | `text-2xl md:text-3xl font-semibold` | 24–30px |
| Card title | `text-lg font-semibold` | 18px |
| Body text | `text-sm md:text-base` | 14–16px |
| Muted label | `text-xs md:text-sm` | 12–14px |
| Mono tag | `text-xs font-mono` | 12px |

### Rules
- No italic text in UI (only for blockquotes if added later)
- Font weight range: 400 (normal) → 600 (semibold) → 700 (bold). Never 800+.
- Line height: Tailwind `leading-relaxed` for body, `leading-tight` for headings
- Letter spacing: `tracking-tight` on large headings only

---

## Spacing & Layout

### Page Layout
- Max content width: `max-w-3xl` (768px) — centered, single-column
- Page padding: `px-6 md:px-8` on the container
- Section vertical spacing: `py-16 md:py-24` between sections

### Section Structure
Each section follows this pattern:
```
Section label (muted, small, uppercase, tracked)
Section heading (large, semibold)
[content]
```

### Grid
- Projects: single column on mobile, up to 2 columns on `md:` if cards are used
- Skills: 2–3 column grid of grouped categories
- Certifications: single column list

### Spacing tokens to use
- Between sections: `gap-16` or `space-y-16`
- Inside cards: `p-5` or `p-6`
- Between card elements: `gap-3` or `gap-4`
- Stack tag gap: `gap-2`

---

## Components

### Navigation / Header
- Fixed top, full width
- Blur background: `backdrop-blur-sm bg-background/80`
- Nav links: text-sm, muted color, transitions to foreground on hover
- Active link: accent color
- Theme toggle: icon button, right-aligned
- Mobile: collapsible or simplified links

### Hero Section
- Full viewport height optional, but at least `min-h-[60vh]`
- Name in large bold type
- Tagline below in muted, lighter weight
- Two CTAs: primary (solid accent) + secondary (ghost/outlined)
- Subtle entrance animation via Framer Motion (fade + slide up, 0.4s)

### Project Cards
- Border: `1px solid var(--border)`, rounded `rounded-xl`
- Background: `var(--card-bg)`
- Hover: subtle border color shift or slight `translateY(-2px)` lift
- No box shadows in light mode — use border only
- Dark mode: can use a faint shadow `shadow-sm`
- Stack tags: mono font, muted background pill, small
- Links (live + GitHub): icon + text, appear on hover or always visible

### Experience Items
- Timeline-style: vertical line on the left (desktop), stacked on mobile
- Role in semibold, org in muted, date in small muted
- Impact bullets kept to 2 max per role (most important only)

### Skill Badges
- Grouped by category with a label above each group
- Each badge: small, mono or sans, muted background, slight border
- On hover: accent border or text color shift

### Certifications
- Simple list — name, issuer, date
- No cards needed — text rows with a subtle divider

### Education
- Place after Experience so the page moves from applied leadership to academic foundation, then technical skills
- Use compact divided rows with program, school, location, dates, and no more than three high-signal distinctions
- Keep current degree first; include prior education only when it carries meaningful honors or awards

### Contact Section
- Simple: heading, one-liner, then icon links (email, GitHub, LinkedIn)
- No contact form — direct links only

---

## Motion & Animation

### Principles
- Motion gives the site its personality, but it never hides or delays content
- Entrances: 300–600ms with a soft `cubic-bezier(0.22, 1, 0.36, 1)` ease-out
- Hover micro-interactions: springs or 150–300ms transitions
- Everything respects `prefers-reduced-motion` (site-wide `MotionConfig reducedMotion="user"` plus CSS fallbacks)
- The single blue accent still carries every highlight; motion never introduces new colors

### Approved animations
- **Hero:** per-letter name reveal, hand-drawn underline under "people", terminal-style `whoami` typewriter, count-up stats, live local-time badge
- **Hero portrait:** live ASCII canvas in a small window frame (`luis.ascii` / `luis.jpg` toggle); glyphs compile in top-down, an x-ray lens reveals the real photo under the cursor and an occasional scanline adds motion; the photo view shows the original full-color photo
- **Hero background:** faded dot grid with an accent spotlight that follows the pointer and one slow, blurred accent orb
- **Header:** hides on scroll down and returns on scroll up, sliding active-link pill, accent scroll-progress line
- **Section headers:** numbered label with a drawn rule and word-by-word heading reveal
- **Toolkit marquee:** slow, decorative, pauses on hover
- **Project cards:** pointer-following accent border glow and a ≤2° tilt
- **Experience:** timeline line draws as you scroll, dots fill when reached
- **Magnetic CTAs and social links**, copy-email feedback, animated theme-toggle icon swap

### What to avoid
- Parallax on content or text
- Animations longer than ~1.5s (count-ups are the ceiling)
- Motion that moves text while someone is reading it
- Page transitions (keep it a single, fast page)

## Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| Mobile (`< md`) | Single column, reduced font sizes, stacked nav |
| Tablet (`md`) | Slight layout expansion, 2-col projects optional |
| Desktop (`lg+`) | Max-width container centered, full layout |

Mobile-first: write base styles for mobile, layer `md:` and `lg:` overrides.

---

## Dark / Light Mode

- Default: system preference (`prefers-color-scheme`)
- Manual toggle stored in `localStorage` via `next-themes`
- No flash on load — use `suppressHydrationWarning` on `<html>`
- All colors via CSS variables — never hardcode `text-black` or `bg-white`
- Dark mode should feel intentional: deep zinc/near-black background, not pure `#000000`

---

## UI Personality Checklist

Before shipping any UI:
- [ ] Does it look good with content removed? (structure check)
- [ ] Is there any color used just for decoration? (remove it)
- [ ] Is every font size intentional? (no random `text-sm` on headings)
- [ ] Does it work on a 375px mobile screen?
- [ ] Does dark mode feel equally polished — not just inverted?
- [ ] Is the accent color used fewer than 3 times in view?
