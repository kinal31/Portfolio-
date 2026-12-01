import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI Trip Planner, 3MTrade enterprise trade-management SPA and JuiceLabs AI product frontend — built with React, TypeScript and modern state/data tooling.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <Reveal>
        <SectionHeading
          kicker="Projects"
          title="Things I've built"
          description="Personal builds and client work — click through for highlights and tech details."
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.06}>
            <ProjectCard project={project} className="h-full" />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
