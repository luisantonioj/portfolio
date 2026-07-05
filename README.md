# Luis Antonio Jopia — Personal Portfolio

> A minimalist, dark/light mode portfolio built to showcase software projects, experience, and skills — designed for recruiters, developers, and anyone who believes software should solve real problems.

**Live Demo:** [portfolio-nine-puce-gmz1mdw9z6.vercel.app](https://portfolio-nine-puce-gmz1mdw9z6.vercel.app)
**Built with:** Next.js 14 · TypeScript · Tailwind CSS · Framer Motion

---

## About

This is the personal portfolio of Luis Antonio M. Jopia, a Computer Science student and full-stack developer based in Batangas, Philippines. The portfolio emphasizes clarity, intentional minimalism, and a builder's identity — someone who writes software close to the people who use it.

---

## Features

- **Dark / Light mode** — system-aware with manual toggle
- **Responsive layout** — mobile-first, fluid across all breakpoints
- **Project showcase** — with tech stack tags, live links, and GitHub links
- **Experience timeline** — leadership, org involvement, and roles
- **Skills grid** — grouped by category (languages, frontend, backend, tools)
- **Certifications section** — compact, credential-forward
- **Contact section** — email, GitHub, LinkedIn

---

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Deployment | Vercel |
| Fonts | Inter (Google Fonts) |

---

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout, font setup, theme provider
│   ├── page.tsx            # Main page — composes all sections
│   └── globals.css         # Base styles, CSS variables
├── components/
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Skills.tsx
│   │   ├── Certifications.tsx
│   │   └── Contact.tsx
│   ├── ui/
│   │   ├── ThemeToggle.tsx
│   │   ├── ThemeProvider.tsx
│   │   ├── NavBar.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── SkillBadge.tsx
│   │   └── SectionHeader.tsx
│   └── layout/
│       ├── Header.tsx
│       └── Footer.tsx
├── lib/
│   └── data.ts             # All static content (projects, skills, experience)
├── public/
│   └── assets/
│       └── og-image.png    # Social sharing image
├── docs/
│   ├── CONTEXT.md
│   ├── AGENTS.md
│   ├── DESIGN.md
│   └── TASKS.md
└── README.md
```

---

## Setup

```bash
# Clone the repo
git clone https://github.com/luisantonioj/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment

Deployed via [Vercel](https://vercel.com). Push to `main` triggers automatic deployment.

---

## Contact

**Luis Antonio M. Jopia**
luisantoniojopia@gmail.com
[github.com/luisantonioj](https://github.com/luisantonioj) · [linkedin.com/in/luis-antonio-jopia-8b9549389](https://linkedin.com/in/luis-antonio-jopia-8b9549389)
