import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPinIcon, ArrowRightIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { about } from "@/content/about";
import { projects } from "@/content/projects";
import { heroStats, site, socials } from "@/content/site";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* Hero — sage */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 text-small font-medium opacity-75">
              <MapPinIcon aria-hidden className="size-4" />
              {socials.location}
            </p>

            <h1 className="text-display font-display">
              Hi, I&apos;m Kinal Kotheeya.
            </h1>

            <p className="mt-3 text-h2 font-display text-primary">
              Frontend Engineer — React.js
            </p>

            <p className="mt-6 max-w-prose text-body opacity-85">
              I build responsive, high-performance web interfaces with React,
              Next.js and TypeScript — turning designs into clean, reusable,
              user-centered products.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                className="h-11 rounded-xl px-6 text-sm font-medium"
              >
                <Link href={site.primaryCta.href}>
                  {site.primaryCta.label}
                  <ArrowRightIcon aria-hidden className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-xl border-primary bg-card px-6 text-sm font-medium text-primary hover:bg-accent"
              >
                <Link href={site.secondaryCta.href}>
                  {site.secondaryCta.label}
                </Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="h-11 rounded-xl px-4 text-sm font-medium underline-offset-4 hover:underline"
              >
                <Link href="/contact">Contact me</Link>
              </Button>
            </div>

            <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:gap-4">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <dt className="text-small opacity-70">{stat.label}</dt>
                  <dd className="mt-1 font-heading text-h3">{stat.value}</dd>
                  <dd className="text-small opacity-70">{stat.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="order-first md:order-last">
            <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-3xl border-[3px] border-card shadow-warm sm:w-72 md:w-full md:max-w-sm">
              <Image
                src="/images/headshot.svg"
                alt="Professional headshot of Kinal Kotheeya (placeholder)"
                fill
                priority
                sizes="(max-width: 768px) 224px, 384px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* About preview — sage */}
      <section
        id="about"
        aria-label="About"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
      >
        <Reveal>
          <SectionHeading
            kicker="About"
            title="Frontend-focused, product-minded."
          />
          <p className="max-w-prose text-body opacity-85">{about.shortBio}</p>

          <ul className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
            {about.brings.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-body before:mt-2.5 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-primary before:content-['']"
              >
                {item}
              </li>
            ))}
          </ul>

          <Button
            asChild
            variant="link"
            className="mt-6 h-auto p-0 text-sm font-medium"
          >
            <Link href="/about">
              More about me
              <ArrowRightIcon aria-hidden className="size-4" />
            </Link>
          </Button>
        </Reveal>
      </section>

      {/* Featured projects — sage with cream cards */}
      <section
        id="projects"
        aria-label="Projects"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
      >
        <Reveal>
          <SectionHeading
            kicker="Projects"
            title="Selected work"
            description="Client products and personal builds — enterprise SPAs, AI-powered apps and polished product frontends."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.06}>
              <ProjectCard project={project} className="h-full" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-xl border-primary bg-card px-6 text-sm font-medium text-primary hover:bg-accent"
          >
            <Link href="/projects">
              View all projects
              <ArrowRightIcon aria-hidden className="size-4" />
            </Link>
          </Button>
        </Reveal>
      </section>

      {/* CTA band — cream */}
      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-h2 font-heading md:text-h1">
              Let&apos;s build something great together.
            </h2>
            <p className="mx-auto mt-4 max-w-prose text-body opacity-85">
              I&apos;m open to frontend opportunities and interesting projects.
              Reach out and I&apos;ll get back to you soon.
            </p>
            <Button
              asChild
              className="mt-8 h-11 rounded-xl px-6 text-sm font-medium"
            >
              <Link href="/contact">
                Contact me
                <ArrowRightIcon aria-hidden className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
