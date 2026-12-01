import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, ImageIcon } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project } from "@/content/projects";
import { cn } from "cn";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Card
      className={cn(
        "group rounded-2xl border border-border shadow-warm transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-warm-lg hover:bg-accent [--card-spacing:--spacing(6)]",
        className
      )}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-h3 font-heading">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-primary/80"
            >
              <span aria-hidden className="mr-2">
                {project.emoji}
              </span>
              {project.name}
            </Link>
          </CardTitle>
          <ArrowUpRightIcon
            aria-hidden
            className="size-5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
          />
        </div>
        <p className="text-small opacity-70">
          {project.kind}
          {project.client ? ` · ${project.client}` : ""}
        </p>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="relative aspect-[1200/630] overflow-hidden rounded-xl border border-border bg-background/40 shadow-warm">
          <Image
            src={project.image}
            alt={`${project.name} screenshot placeholder`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
          />
        </div>

        <p className="text-body opacity-85">{project.description}</p>

        <ul className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li key={tech}>
              <Badge variant="default">{tech}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-4 pt-2 text-small font-medium">
          <Link
            href={`/projects/${project.slug}`}
            className="underline-offset-4 hover:underline"
          >
            Read more
          </Link>
          {project.links.map((link) =>
            link.href ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
              >
                {link.label === "GitHub" && (
                  <GithubIcon aria-hidden className="size-4" />
                )}
                {link.label === "GitHub" ? null : (
                  <ImageIcon aria-hidden className="size-4" />
                )}
                {link.label}
              </a>
            ) : (
              <span
                key={link.label}
                className="inline-flex items-center gap-1 opacity-50"
                title="Link coming soon"
              >
                <ImageIcon aria-hidden className="size-4" />
                {link.label} (soon)
              </span>
            )
          )}
        </div>
      </CardContent>
    </Card>
  );
}
