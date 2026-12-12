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

export interface Education {
  school: string
  location: string
  program: string
  period: string
  highlights: string[]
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

export interface HeroStat {
  value: number
  suffix?: string
  label: string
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
    location: string
    timeZone: string
    portraitAlt: string
    roles: string[]
    stats: HeroStat[]
  }
  sections: {
    projects: SectionCopy
    experience: SectionCopy
    education: SectionCopy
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
    githubUrl: "https://github.com/dlsl-jpcs/whackio-arduino",
    year: 2026,
    highlights: [
      "Live event installation",
      "More than 250 participant engagements",
    ],
  },
  {
    title: "AnimoQuorum",
    description:
      "A proposed mobile voting platform for DLSL COMELEC, built to make student elections secure, accessible, and engaging.",
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    githubUrl: "https://github.com/luisantonioj/animo-quorum",
    year: 2026,
    highlights: [
      "Role-based student and administrator experiences with real-time results",
      "Row Level Security and atomic voting transactions protect ballot integrity",
    ],
  },
  {
    title: "Kalma",
    description:
      "An offline-first mobile app prototype for the DDB Mobile App Challenge, helping Filipino youth learn, reflect, and find support without judgment.",
    stack: ["JavaScript", "HTML", "CSS", "LocalStorage"],
    githubUrl: "https://github.com/2xe2ipii/ddb-hackathon",
    year: 2026,
    highlights: [
      "Interactive prevention education, PHQ-4 screening, and guided breathing",
      "Private on-device data with Tagalog and accessibility controls",
    ],
  },
  {
    title: "Group Builder",
    description:
      "A conflict-aware event grouping PWA that replaces manual spreadsheet coordination for youth ministry facilitators.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    githubUrl: "https://github.com/luisantonioj/group-builder",
    year: 2026,
    highlights: [
      "Relationship mapping and fuzzy matching surface participant conflicts",
      "Drag-and-drop group and room assignments with multi-organization support",
    ],
  },
  {
    title: "MediSys",
    description:
      "A healthcare management web client connecting patients, doctors, and administrators through dedicated role-based workflows.",
    stack: ["React", "Vite", "Tailwind CSS", "Axios"],
    liveUrl: "https://medisys.vercel.app",
    githubUrl: "https://github.com/mklshane/medisys-client",
    year: 2025,
    highlights: [
      "End-to-end appointment booking, review, scheduling, and completion flows",
      "Medical records and operational dashboards tailored to each user role",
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
    role: "Head of Formation Ministry, Pentacord",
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

export const education: Education[] = [
  {
    school: "De La Salle Lipa",
    location: "Lipa City, Batangas",
    program: "Bachelor of Science in Computer Science",
    period: "August 2023 – Present",
    highlights: [
      "Dean's List, 2023–2026 · GWA: 3.57",
      "Finalist, Ten Outstanding Junior College Students (2026) · Best Class Mayor (2024–2025)",
      "Br. Gregory Refuerzo Scholarship Grant, 2023–2027",
    ],
  },
  {
    school: "De La Salle Lipa",
    location: "Lipa City, Batangas",
    program: "Science, Technology, Engineering, and Mathematics (STEM)",
    period: "July 2021 – June 2023",
    highlights: [
      "Graduated with Highest Honors · GWA: 98",
      "St. Br. Benilde Romancon Awardee · Loyalty Awardee",
      "Br. Gregory Refuerzo Scholarship Grant, 2021–2023",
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
    skills: ["Supabase", "Firebase", "Neon", "PostgreSQL", "MySQL", "MongoDB"],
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
      "Docker",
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
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "CS student · Full-stack developer",
    primaryCta: "View Projects",
    secondaryCta: "Contact Me",
    location: "Batangas, PH",
    timeZone: "Asia/Manila",
    portraitAlt:
      "Portrait of Luis Antonio Jopia smiling with arms crossed, rendered as ASCII art",
    roles: [
      "full-stack developer",
      "IoT tinkerer",
      "student leader",
      "builder for real people",
    ],
    stats: [
      { value: 7, label: "projects shipped" },
      { value: 250, suffix: "+", label: "event engagements" },
      { value: 200, suffix: "+", label: "youth served" },
      { value: 3, label: "years on the Dean’s List" },
    ],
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
    education: {
      label: "Education",
      heading: "A foundation built through learning and leadership",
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
