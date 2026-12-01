export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "React & Frontend",
    items: [
      "React JS",
      "Next JS",
      "Redux Toolkit",
      "JSX",
      "Hooks",
      "Component-Driven Development",
      "Vite",
    ],
  },
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "UI / Styling",
    items: [
      "Tailwind CSS",
      "Material UI",
      "ShadCN UI",
      "Bootstrap",
      "Responsive & Mobile-First Design",
    ],
  },
  {
    category: "State & Data",
    items: [
      "Redux Toolkit",
      "Context API",
      "TanStack Query",
      "RESTful API Integration",
      "Firebase (Authentication)",
    ],
  },
  {
    category: "Forms & Validation",
    items: ["React Hook Form", "Zod"],
  },
  {
    category: "Tools & Workflow",
    items: [
      "VS Code",
      "Git",
      "GitHub",
      "Postman",
      "Git Workflows",
      "Trello",
      "Figma",
      "Agile",
    ],
  },
  {
    category: "AI-Assisted Development",
    items: ["Claude", "Codex", "Antigravity", "Opencode"],
  },
];
