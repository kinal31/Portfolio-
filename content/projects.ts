export type Project = {
  slug: string;
  emoji: string;
  name: string;
  kind: "Personal project" | "Client work";
  client?: string;
  description: string;
  tech: string[];
  highlights: string[];
  links: { label: string; href: string | null }[];
  image: string;
};

export const projects: Project[] = [
  {
    slug: "ai-trip-planner",
    emoji: "🧳",
    name: "AI Trip Planner",
    kind: "Personal project",
    description:
      "An AI-powered travel planner that generates personalized itineraries from a few simple inputs.",
    tech: ["React JS", "ShadCN UI", "Firebase", "Gemini AI", "Google Places"],
    highlights: [
      "Clean landing page and trip-detail form with Google Places autocomplete for destination selection.",
      "Google authentication via Firebase for sign-in and session handling.",
      "UI built with ShadCN UI for a modern, consistent look.",
      "Gemini AI generates itineraries — including hotel recommendations and places to visit — based on destination, number of days, budget and companions.",
    ],
    links: [
      { label: "Live demo", href: null },
      { label: "GitHub", href: "https://github.com/kinal31" },
    ],
    image: "/images/project-ai-trip-planner.svg",
  },
  {
    slug: "3mtrade",
    emoji: "📦",
    name: "3MTrade — Enterprise Trade Management SPA",
    kind: "Client work",
    client: "TeamOpine Solution",
    description: "An enterprise-grade single-page app for managing trade operations.",
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "MUI",
      "TanStack Query v5",
      "React Hook Form",
      "Zod",
      "Material React Table",
    ],
    highlights: [
      "5+ core modules: Inventory/Items, Customers, Vendors, Quotes, Credit Notes.",
      "Reusable component system built on Material React Table and React Hook Form + Zod.",
      "Performance-minded: code-splitting, lazy-loaded routes, optimized data fetching.",
    ],
    links: [{ label: "Case study", href: null }],
    image: "/images/project-3mtrade.svg",
  },
  {
    slug: "juicelabs-ai",
    emoji: "🤖",
    name: "JuiceLabs AI — Product Frontend",
    kind: "Client work",
    client: "TeamOpine Solution",
    description:
      "Frontend development for an AI product, built in close collaboration with the founders.",
    tech: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
    ],
    highlights: [
      "Pixel-perfect UI from Figma with a consistent, responsive design system.",
      "Modular component architecture with Redux Toolkit, Context API and TanStack Query for state and data.",
      "Feature delivery aligned directly with founder-defined product goals.",
      "Active in daily scrum, keeping progress and blockers visible to the team.",
      "Managed complex state across the product, keeping data flows predictable and UI behavior consistent."
    ],
    links: [{ label: "Screenshots", href: null }],
    image: "/images/project-juicelabs.svg",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
