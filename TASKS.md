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

## Backlog (Post-Launch, Optional)

- [ ] Add a blog section (MDX-based)
- [ ] Add a "Now" page (what I'm currently working on)
- [ ] Add resume PDF download button in hero
- [ ] Add smooth page transition animations
- [x] Add an education section
- [ ] Add GitHub activity or contribution stats widget
- [ ] Internationalize (EN / Filipino)
