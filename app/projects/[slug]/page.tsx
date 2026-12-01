import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ImageIcon } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

type Props = PageProps<"/projects/[slug]">;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.name,
      description: project.description,
      url: `${site.url}/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <Reveal>
        <Button
          asChild
          variant="ghost"
          className="mb-8 h-11 rounded-xl px-3 text-sm font-medium"
        >
          <Link href="/projects">
            <ArrowLeftIcon aria-hidden className="size-4" />
            All projects
          </Link>
        </Button>

        <p className="text-small font-medium tracking-widest uppercase opacity-70">
          {project.kind}
          {project.client ? ` · ${project.client}` : ""}
        </p>

        <h1 className="mt-2 text-h1 font-display md:text-display">
          <span aria-hidden className="mr-3">
            {project.emoji}
          </span>
          {project.name}
        </h1>

        <p className="mt-6 max-w-prose text-body opacity-85">
          {project.description}
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-warm">
          <div className="relative aspect-[1200/630] bg-card">
            <Image
              src={project.image}
              alt={`${project.name} screenshot placeholder`}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        </div>

        <section aria-label="Highlights" className="mt-10">
          <h2 className="text-h2 font-heading">Highlights</h2>
          <ul className="mt-5 flex flex-col gap-3.5">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 text-body before:mt-2.5 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-primary before:content-['']"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Tech stack" className="mt-10">
          <h2 className="text-h2 font-heading">Tech stack</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Badge variant="default" className="h-auto px-3 py-1 text-sm">
                  {tech}
                </Badge>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Links" className="mt-10">
          <h2 className="text-h2 font-heading">Links</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {project.links.map((link) =>
              link.href ? (
                <Button
                  key={link.label}
                  asChild
                  variant="outline"
                  className="h-11 rounded-xl border-primary bg-card px-6 text-sm font-medium text-primary hover:bg-accent"
                >
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label === "GitHub" && (
                      <GithubIcon aria-hidden className="size-4" />
                    )}
                    {link.label}
                  </a>
                </Button>
              ) : (
                <span
                  key={link.label}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-6 text-sm font-medium opacity-60"
                >
                  <ImageIcon aria-hidden className="size-4" />
                  {link.label} — coming soon
                </span>
              )
            )}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
