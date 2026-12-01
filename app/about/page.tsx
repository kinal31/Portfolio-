import type { Metadata } from "next";
import Image from "next/image";
import { LanguagesIcon, SparklesIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SkillChip } from "@/components/skill-chip";
import { about } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Frontend-focused software engineer in Surat, India — React.js, React Native, Redux Toolkit and pixel-perfect UI from Figma.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <Reveal>
        <SectionHeading
          kicker="About"
          title="Hi, I'm Kinal."
          description={about.shortBio}
        />
      </Reveal>

      <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
        <Reveal className="flex flex-col gap-6">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="max-w-prose text-body opacity-85">
              {paragraph}
            </p>
          ))}

          <div className="mt-4 rounded-2xl border border-border bg-card p-6 shadow-warm">
            <h2 className="flex items-center gap-2 text-h3 font-heading">
              <SparklesIcon aria-hidden className="size-5" />
              What I bring
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {about.brings.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-body before:mt-2.5 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-primary before:content-['']"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-warm">
            <h2 className="flex items-center gap-2 text-h3 font-heading">
              <LanguagesIcon aria-hidden className="size-5" />
              Languages I speak
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.languages.map((lang) => (
                <li key={lang.label}>
                  <SkillChip
                    label={`${lang.label} (${lang.level})`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-3xl border-[3px] border-card shadow-warm md:sticky md:top-24 md:w-full">
            <Image
              src="/images/headshot.svg"
              alt="Professional headshot of Kinal Kotheeya (placeholder)"
              fill
              sizes="(max-width: 768px) 224px, 384px"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-center text-small opacity-70">
            {site.author} · {site.jobTitle}
          </p>
        </Reveal>
      </div>
    </div>
  );
}
