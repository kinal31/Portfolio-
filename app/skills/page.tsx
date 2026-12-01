import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SkillChip } from "@/components/skill-chip";
import { skillGroups } from "@/content/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "React, Next.js, TypeScript, Redux Toolkit, TanStack Query, Tailwind CSS, Material UI, forms and AI-assisted development tools.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <div className="bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            kicker="Skills"
            title="Tools I work with"
            description="A component-driven, type-safe frontend stack — plus the workflow and AI tooling around it."
          />
        </Reveal>

        <div className="flex flex-col gap-10">
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.04}>
              <div className="grid gap-4 md:grid-cols-[220px_1fr] md:items-start">
                <h2 className="text-h3 font-heading">{group.category}</h2>
                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <SkillChip
                        label={item}
                        className="bg-background hover:bg-background/80"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
