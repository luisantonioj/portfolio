export interface Project {
  title: string
  description: string
  stack: string[]
  liveUrl?: string
  githubUrl?: string
  year: number
  highlights: string[]
}

export interface Experience {
  role: string
  org: string
  location: string
  period: string
  bullets: string[]
}

export interface SkillGroup {
  category: string
  skills: string[]
}

export interface Certification {
  name: string
  issuer: string
  date: string
}

export interface NavigationItem {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
}

export interface SectionCopy {
  label: string
  heading: string
}

export interface SiteConfig {
  name: string
  shortName: string
  tagline: string
  description: string
  metadata: {
    locale: string
    imageAlt: string
    imageUrl: string
    keywords: string[]
  }
  email: string
  github: string
  linkedin: string
  url: string
  themeToggle: {
    toLight: string
    toDark: string
  }
  projectLinks: {
    live: string
    source: string
  }
  primaryNavigationLabel: string
  navigation: NavigationItem[]
  hero: {
    eyebrow: string
    primaryCta: string
    secondaryCta: string
  }
  sections: {
    projects: SectionCopy
    experience: SectionCopy
    skills: SectionCopy
    certifications: SectionCopy
    contact: SectionCopy & {
      closing: string
    }
  }
}

export const projects: Project[] = [
  {
    title: "Compyle",
    description:
      "A personal life-management PWA integrating tasks, habits, finance tracking, notes, saved links, focus sessions, reminders, and partner collaboration.",
    stack: ["React", "TypeScript", "Firebase"],
    liveUrl: "https://icompyle.vercel.app",
    year: 2026,
    highlights: [
      "Firestore persistence and partner privacy controls",
      "Progressive web app with offline support",
    ],
  },
  {
    title: "Operation Keep Safe!",
    description:
      "A full-stack crisis management platform with three-tier role-based access for stakeholders, offices, and administrators through distinct dashboards.",
    stack: ["Next.js", "Supabase", "PostgreSQL"],
    liveUrl: "https://oks-web.vercel.app",
    year: 2026,
    highlights: [
      "Normalized PostgreSQL schema with Row Level Security",
      "Geo-tagged SOS requests, broadcasts, and safety surveys",
    ],
  },
  {
    title: "Whack.io",
    description:
      "A two-player arcade system built from the ground up, with real-time button inputs, LED feedback, and score tracking.",
    stack: ["C++", "Arduino Mega", "Hardware"],
    year: 2026,
    highlights: [
      "Live event installation",
      "More than 250 participant engagements",
    ],
  },
]

export const experiences: Experience[] = [
  {
    role: "Project Head for Internal Affairs",
    org: "Junior Philippine Computer Society — DLSL Chapter",
    location: "Batangas, Philippines",
    period: "July 2025 – May 2026",
    bullets: [
      "Organized a four-session Java technical training series for more than 20 ITE students.",
      "Spearheaded the design and deployment of Whack.io as a live installation with more than 250 engagements.",
    ],
  },
  {
    role: "Head of Formation Ministry",
    org: "Bukas Loob sa Diyos Lipa Youth Ministry",
    location: "Lipa, Batangas, Philippines",
    period: "September 2023 – June 2026",
    bullets: [
      "Organized five large-scale community events serving more than 200 youth participants.",
      "Built and deployed Group Builder to automate conflict-aware participant allocation.",
    ],
  },
  {
    role: "Class Mayor (C2B)",
    org: "DLSL Student Government — CITE",
    location: "Lipa, Batangas, Philippines",
    period: "September 2024 – June 2025",
    bullets: [
      "Mediated academic concerns for more than 20 students with faculty and administrators, improving communication.",
    ],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "C++"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js"],
  },
  {
    category: "Databases",
    skills: [
      "Supabase",
      "Firebase",
      "Neon",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    category: "Hardware & IoT",
    skills: ["Arduino", "ESP32", "Node-RED"],
  },
  {
    category: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "Postman",
      "VS Code",
      "UiPath",
      "ClickUp",
    ],
  },
]

export const certifications: Certification[] = [
  {
    name: "Foundations of Project Management",
    issuer: "Google (Coursera)",
    date: "June 2026",
  },
  {
    name: "Leadership Training and Seminar 2025",
    issuer: "DLSL College Students Activities Office",
    date: "July 2025",
  },
  {
    name: "Let's GIT IT: Git & Version Control Workshop",
    issuer: "JPCS DLSL Chapter",
    date: "February 2025",
  },
]

export const siteConfig: SiteConfig = {
  name: "Luis Antonio M. Jopia",
  shortName: "Luis Jopia",
  tagline: "I build software close to the people who use it.",
  description:
    "Computer Science student and full-stack developer building practical software grounded in real operational needs.",
  metadata: {
    locale: "en_US",
    imageAlt: "Luis Antonio M. Jopia — full-stack developer portfolio",
    imageUrl:
      "https://raw.githubusercontent.com/luisantonioj/portfolio/main/public/assets/og-image.png",
    keywords: [
      "Luis Antonio Jopia",
      "Full-stack developer",
      "Software engineer",
      "Next.js developer",
      "Portfolio",
    ],
  },
  email: "luisantoniojopia@gmail.com",
  github: "https://github.com/luisantonioj",
  linkedin: "https://linkedin.com/in/luis-antonio-jopia-8b9549389",
  url: "https://portfolio-nine-puce-gmz1mdw9z6.vercel.app",
  themeToggle: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  projectLinks: {
    live: "View live site",
    source: "View source",
  },
  primaryNavigationLabel: "Primary navigation",
  navigation: [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "CS student · Full-stack developer · Batangas, Philippines",
    primaryCta: "View Projects",
    secondaryCta: "Contact Me",
  },
  sections: {
    projects: {
      label: "Selected work",
      heading: "Projects built for real people",
    },
    experience: {
      label: "Experience",
      heading: "Taking ownership beyond the code",
    },
    skills: {
      label: "Toolkit",
      heading: "Technologies I build with",
    },
    certifications: {
      label: "Credentials",
      heading: "Certifications and training",
    },
    contact: {
      label: "Contact",
      heading: "Let’s build something useful",
      closing:
        "Have a problem worth solving or a role where I can contribute? I’d be glad to hear from you.",
    },
  },
}

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: siteConfig.github },
  { label: "LinkedIn", href: siteConfig.linkedin },
]
