import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ExperienceCard } from "@/components/experience-card";
import { experience } from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Frontend React JS Developer at TeamOpine Solution — shipping JuiceLabs AI and 3MTrade production apps since Oct 2024.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <Reveal>
        <SectionHeading
          kicker="Experience"
          title="Where I've worked"
          description="Client engagements building production web applications end-to-end."
        />
      </Reveal>

      <div className="flex flex-col gap-8">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.06}>
            <ExperienceCard experience={job} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
