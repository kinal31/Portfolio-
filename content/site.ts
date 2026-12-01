export const site = {
  title: "Kinal Kotheeya — Frontend Engineer (React.js)",
  titleTemplate: "%s | Kinal Kotheeya",
  description:
    "Frontend engineer in Surat, India, building fast, polished React and Next.js interfaces — from enterprise trade-management apps to AI-powered products.",
  keywords: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Redux Toolkit",
    "TanStack Query",
    "Tailwind CSS",
    "Material UI",
    "Frontend Developer",
    "Surat",
    "India",
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kinal-kotheeya.vercel.app",
  author: "Kinal Kotheeya",
  jobTitle: "Frontend Engineer (React.js)",
  locale: "en_IN",
  primaryCta: { label: "View my work", href: "/projects" },
  secondaryCta: { label: "Download resume", href: "/Kinal Kotheeya Frontend Engineer.pdf" },
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
] as const;

export const socials = {
  email: "kinalkotheeya31@gmail.com",
  phone: "+91 7698146920",
  phoneHref: "tel:+917698146920",
  github: "https://github.com/kinal31",
  linkedin: "https://linkedin.com/in/kinal-kotheeya",
  location: "Surat, Gujarat, India",
} as const;

export const heroStats = [
  { label: "Experience", value: "2+ years", detail: "Oct 2024 – Nov 2024" },
  { label: "Client products shipped", value: "2", detail: "JuiceLabs AI, 3MTrade" },
  { label: "Core modules on 3MTrade", value: "5+", detail: "Enterprise SPA" },
  {
    label: "Main stack",
    value: "React JS · Frontend",
    detail: "Redux Toolkit · Tailwind/MUI",
  },
] as const;

export const footer = {
  copyright: "© 2026 Kinal Kotheeya. Built with React.",
} as const;
