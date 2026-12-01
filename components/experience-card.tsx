import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Experience } from "@/content/experience";

export function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <Card className="rounded-2xl border border-border shadow-warm [--card-spacing:--spacing(6)]">
      <CardHeader>
        <p className="text-small font-medium tracking-widest uppercase opacity-70">
          {experience.period}
        </p>
        <CardTitle className="text-h2 font-heading">
          {experience.role}
        </CardTitle>
        <CardDescription className="text-body font-medium opacity-90">
          {experience.company}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        <p className="max-w-prose text-body opacity-85">{experience.summary}</p>

        {experience.clients.map((client) => (
          <div
            key={client.client}
            className="rounded-xl border border-border bg-background/30 p-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-h3 font-heading">
                <span aria-hidden className="mr-2">
                  ▸
                </span>
                {client.client}
              </h3>
              <p className="text-small opacity-70">{client.role}</p>
            </div>

            <ul className="mt-4 flex flex-col gap-2.5">
              {client.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex gap-3 text-body opacity-90 before:mt-2.5 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-primary before:content-['']"
                >
                  {bullet}
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-2">
              {client.techStack.map((tech) => (
                <li key={tech}>
                  <Badge variant="default">{tech}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
