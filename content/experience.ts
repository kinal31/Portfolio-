export type ClientEngagement = {
  client: string;
  role: string;
  techStack: string[];
  bullets: string[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  clients: ClientEngagement[];
};

export const experience: Experience[] = [
  {
    role: "Frontend React JS Developer",
    company: "TeamOpine Solution",
    period: "Oct 2024 – Present",
    summary:
      "Working on client engagements as a frontend developer, building production web applications end-to-end.",
    clients: [
      {
        client: "JuiceLabs AI",
        role: "Frontend Developer",
        techStack: [
          "React.js",
          "TypeScript",
          "Redux Toolkit",
          "Context API",
          "TanStack Query",
          "Tailwind CSS",
          "REST APIs",
          "Figma",
        ],
        bullets: [
          "Developed and maintained scalable frontend applications with reusable, maintainable, modular React components.",
          "Built pixel-perfect interfaces from Figma designs, keeping layouts, components and responsive views consistent.",
          "Worked directly with the company founders to understand business requirements and turn product ideas into frontend solutions aligned with product goals.",
          "Used AI-assisted development tools (Claude, Codex) to accelerate implementation, debugging and productivity.",
          "Collaborated with backend and design teams to integrate APIs and deliver complete, production-ready features.",
        ],
      },
      {
        client: "3MTrade",
        role: "Frontend Developer",
        techStack: [
          "React 19",
          "TypeScript",
          "Vite",
          "MUI",
          "TanStack Query v5",
          "React Hook Form",
          "Zod",
          "Material React Table",
        ],
        bullets: [
          "Developed and maintained 3MTrade, an enterprise-grade Trade Management SPA, delivering 5+ core modules including Inventory/Items, Customers, Vendors, Quotes and Credit Notes.",
          "Architected a scalable, reusable component system with TanStack Query v5, React Hook Form + Zod and Material React Table, implementing code-splitting, lazy-loaded routes and optimized data fetching.",
          "Collaborated in an Agile setup with backend, product and stakeholders to define requirements, integrate APIs and ship features iteratively.",
          "Used Git and AI-assisted tools (Antigravity, Opencode) to speed up implementation and bug-fixing.",
        ],
      },
    ],
  },
];
