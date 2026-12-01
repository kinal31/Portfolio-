import type { Metadata } from "next";
import { GraduationCapIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { education } from "@/content/education";

export const metadata: Metadata = {
  title: "Education",
  description:
    "B.E. in Computer Engineering from Government Engineering College (GEC), Rajkot — CGPA 8.18/10 (2020–2024).",
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return (
    <div className="bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            kicker="Education"
            title="Where I studied"
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 0.06}>
              <Card className="h-full rounded-2xl border border-border bg-background/40 shadow-warm [--card-spacing:--spacing(6)]">
                <CardHeader>
                  <GraduationCapIcon
                    aria-hidden
                    className="mb-2 size-6 opacity-70"
                  />
                  <p className="text-small font-medium tracking-widest uppercase opacity-70">
                    {item.period}
                  </p>
                  <CardTitle className="text-h3 font-heading">
                    {item.degree}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-body opacity-85">{item.institution}</p>
                  <p className="mt-2 text-small font-medium">{item.detail}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
