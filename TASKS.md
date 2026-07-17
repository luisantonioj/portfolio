# TASKS.md — Build Checklist

Work through phases in order. Do not start Phase N+1 until Phase N is complete. Mark tasks `[x]` as you finish them.

---

## Phase 0 — Project Setup

- [x] Initialize Next.js 14 project with TypeScript and Tailwind CSS
  ```bash
  npx create-next-app@latest portfolio --typescript --tailwind --app --src-dir --import-alias "@/*"
  ```
- [x] Install dependencies:
  ```bash
  npm install framer-motion next-themes
  ```
- [x] Configure `tailwind.config.ts`:
  - Enable dark mode via `class` strategy
  - Extend theme with Inter and Geist Mono font variables
- [x] Set up `globals.css` with CSS custom properties for light and dark themes (see DESIGN.md)
- [x] Set up `lib/utils.ts` with `cn()` helper using `clsx` + `tailwind-merge`
  ```bash
  npm install clsx tailwind-merge
  ```
- [x] Configure `next/font/google` for Inter in `app/layout.tsx`
- [x] Create folder structure:
  ```
  components/sections/
  components/ui/
  components/layout/
  lib/
  public/assets/
  ```
- [x] Set up `next-themes` ThemeProvider in `app/layout.tsx`
- [x] Commit: `chore: project setup and configuration`

---

## Phase 1 — Data Layer

- [x] Create `lib/data.ts` with all static content and typed interfaces:
  - `Project[]` — title, description, stack, liveUrl, githubUrl, year
  - `Experience[]` — role, org, location, period, bullets[]
  - `SkillGroup[]` — category, skills[]
  - `Certification[]` — name, issuer, date
  - `SiteConfig` — name, tagline, email, github, linkedin
- [x] Populate all arrays with real data from CONTEXT.md
- [x] Commit: `feat: add static data layer`

---

## Phase 2 — Layout & Navigation

- [x] Build `components/layout/Header.tsx`:
  - Fixed top navigation
  - Blur background effect
  - Nav links: Projects, Experience, Skills, Certifications, Contact
  - Smooth scroll to section anchors
  - Active link highlight based on scroll position
- [x] Build `components/ui/ThemeToggle.tsx`:
  - Sun / Moon icon toggle
  - Integrates with `next-themes`
- [x] Build `components/layout/Footer.tsx`:
  - Simple: name + year + links
- [x] Build `app/layout.tsx`:
  - Font setup
  - ThemeProvider wrapping
  - Header and Footer included
  - `suppressHydrationWarning` on `<html>`
- [x] Commit: `feat: add layout, header, and theme toggle`

---

## Phase 3 — Hero Section

- [x] Build `components/sections/Hero.tsx`:
  - Name (large, bold)
  - Tagline (muted)
  - Two CTA buttons: "View Projects" (accent) + "Contact Me" (ghost)
  - Staggered Framer Motion entrance animation
- [x] Wire into `app/page.tsx`
- [x] Verify mobile layout at 375px
- [x] Commit: `feat: hero section`

---

## Phase 4 — Projects Section

- [x] Build `components/ui/ProjectCard.tsx`:
  - Title, description, stack tags (mono font), live link, GitHub link
  - Hover lift effect
  - Responsive card layout
- [x] Build `components/sections/Projects.tsx`:
  - Section heading + label
  - Map over `projects` from `lib/data.ts`
  - `whileInView` entrance animation
  - Section anchor `id="projects"`
- [x] Wire into `app/page.tsx`
- [x] Commit: `feat: projects section`

---

## Phase 5 — Experience Section

- [x] Build `components/sections/Experience.tsx`:
  - Timeline layout (vertical line left)
  - Role, org, location, date, bullets
  - `whileInView` entrance per item
  - Section anchor `id="experience"`
- [x] Wire into `app/page.tsx`
- [x] Commit: `feat: experience section`

---

## Phase 6 — Skills Section

- [x] Build `components/ui/SkillBadge.tsx`:
  - Pill/badge style with mono font
  - Hover: accent color border or text
- [x] Build `components/sections/Skills.tsx`:
  - Grouped by category with category label
  - Wrap of badges per group
  - Section anchor `id="skills"`
- [x] Wire into `app/page.tsx`
- [x] Commit: `feat: skills section`

---

## Phase 7 — Certifications Section

- [x] Build `components/sections/Certifications.tsx`:
  - Simple list layout
  - Name, issuer, date per row
  - Subtle dividers between items
  - Section anchor `id="certifications"`
- [x] Wire into `app/page.tsx`
- [x] Commit: `feat: certifications section`

---

## Phase 8 — Contact Section

- [x] Build `components/sections/Contact.tsx`:
  - Heading + short closing line
  - Email link (opens mailto)
  - GitHub and LinkedIn icon links
  - Section anchor `id="contact"`
- [x] Wire into `app/page.tsx`
- [x] Commit: `feat: contact section`

---

## Phase 9 — Polish & Responsive QA

- [x] Review every section on mobile (375px) and desktop (1280px)
- [x] Check dark mode on all sections — ensure no hardcoded colors
- [x] Check all external links open in `_blank` with `rel="noopener noreferrer"`
- [x] Smooth scroll behavior: `html { scroll-behavior: smooth }` in globals
- [x] Verify all nav links scroll to correct section anchors
- [x] Check for layout shift on theme toggle
- [x] Run `npm run build` — zero errors, zero warnings
- [x] Commit: `style: responsive and dark mode polish`

---

## Phase 10 — Deployment

- [x] Push to GitHub: `github.com/luisantonioj/portfolio`
- [x] Deploy to Vercel — connect repo, auto-deploy on `main`
- [x] Set custom domain if available — no custom domain provided; using the Vercel production URL
- [x] Add `og:image` and meta tags in `app/layout.tsx` for social sharing
- [x] Test live URL on mobile and desktop
- [x] Update `README.md` with live demo link
- [x] Commit: `chore: deploy and meta tags`

---

## Phase 11 — Scroll-Driven Visual Storytelling

### 11.1 — Creative Direction & Content Contract

- [ ] Finalize the interaction direction before implementation:
  - Desktop: pair the active text item with a sticky visual stage inside each section
  - Mobile: use a compact sticky visual stage bounded to its section so text remains readable
  - Change visuals at meaningful content boundaries; do not use continuous parallax or decorative looping motion
  - Highlight the active text item using restrained emphasis (foreground, border, or opacity), with no more than one accent treatment at a time
- [ ] Update the Motion & Animation section in `DESIGN.md` with the approved scroll-story behavior before changing UI code
- [ ] Define an image manifest in `lib/data.ts` so components contain no image paths or alt-text strings:
  - Export a typed `PortfolioImage` interface with `src`, `alt`, `width`, `height`, and optional focal-position metadata
  - Associate media with the hero, projects, experience, education, skills, and certifications data
  - Allow an item to have one primary image and optional supporting images without requiring every item to use a gallery
- [ ] Prepare the asset handoff and naming convention in `public/assets/portfolio/`:
  - `portrait/portrait-primary.*`
  - `projects/{project-slug}-01.*`
  - `experience/{experience-slug}-01.*`
  - `education/{education-slug}-01.*`
  - `skills/{skill-group-slug}-01.*`
  - `certifications/{certification-slug}-01.*`
- [ ] Create an image inventory that maps every uploaded filename to its section/item, display order, alt text, and preferred crop; flag missing, duplicate, low-resolution, or sensitive images before implementation

### 11.2 — Reusable Scroll-Story Foundation

- [ ] Build a typed reusable scroll-story UI component rather than duplicating observer and animation logic across sections
- [ ] Use `IntersectionObserver` or Framer Motion viewport hooks to determine the active content item without attaching an unthrottled scroll listener
- [ ] Build the visual stage with `next/image`:
  - Reserve aspect ratio and dimensions to prevent layout shift
  - Use responsive `sizes`, lazy loading below the fold, and `priority` only for the hero portrait
  - Use consistent section-specific crops with deliberate focal points
- [ ] Animate image changes with a restrained opacity + small directional transition (300–400ms, maximum 500ms)
- [ ] Keep active content and its image synchronized when scrolling in either direction
- [ ] Add resilient states for missing images, image-load failures, single-image sections, and content with no assigned media
- [ ] Add a `prefers-reduced-motion` mode that removes directional movement and uses an instant change or short crossfade

### 11.3 — Section Integration

- [ ] Add the portrait to the Hero as a deliberate identity element; keep the name, tagline, and CTAs dominant
- [ ] Convert Projects into a scroll story where each active project highlights its corresponding product screenshot or device mockup
- [ ] Add documentary images to Experience and Education, prioritizing people, events, leadership, and meaningful milestones over decorative stock imagery
- [ ] Add curated Skills imagery only where it demonstrates the work (hardware builds, code in context, prototypes); keep skill names readable and avoid a logo wall
- [ ] Add Certification previews carefully:
  - Use cropped or redacted images when credentials contain private identifiers
  - Keep credential name, issuer, and date available as text rather than embedding essential information only in an image
- [ ] Ensure every section remains complete and understandable when images are unavailable or motion is disabled
- [ ] Update `README.md` if new components or folders are introduced

### 11.4 — Responsive, Accessibility & Performance QA

- [ ] Test the bounded sticky behavior at 375px, 768px, and 1280px; verify it never covers navigation, active text, links, or section boundaries
- [ ] Test touch scrolling on mobile for smoothness, accidental taps, orientation changes, and short viewport heights
- [ ] Verify keyboard navigation and screen-reader reading order remain content-first and independent of the visual stage
- [ ] Verify all meaningful images have specific alt text and decorative/supporting images use empty alt text
- [ ] Check light and dark themes, high text zoom, and reduced-motion mode
- [ ] Confirm there is no cumulative layout shift and no noticeable scroll jank on a mid-range mobile device
- [ ] Optimize uploaded assets to WebP or AVIF where appropriate while retaining originals only when needed
- [ ] Run `npm run build` with zero errors and perform a final live mobile/desktop review
- [ ] Commit: `feat: add scroll-driven portfolio imagery`

---

## Backlog (Post-Launch, Optional)

- [ ] Add a blog section (MDX-based)
- [ ] Add a "Now" page (what I'm currently working on)
- [ ] Add resume PDF download button in hero
- [ ] Add smooth page transition animations
- [x] Add an education section
- [ ] Add GitHub activity or contribution stats widget
- [ ] Internationalize (EN / Filipino)
