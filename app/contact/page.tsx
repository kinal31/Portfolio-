import type { Metadata } from "next";
import {
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { socials } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Kinal Kotheeya — open to frontend opportunities and interesting projects. Based in Surat, Gujarat, India.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    label: "Email",
    value: socials.email,
    href: `mailto:${socials.email}`,
    icon: MailIcon,
  },
  {
    label: "Phone",
    value: socials.phone,
    href: socials.phoneHref,
    icon: PhoneIcon,
  },
  {
    label: "GitHub",
    value: "github.com/kinal31",
    href: socials.github,
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/kinal-kotheeya",
    href: socials.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: "Location",
    value: socials.location,
    href: null,
    icon: MapPinIcon,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <Reveal>
        <SectionHeading
          kicker="Contact"
          title="Let's build something great together."
          description="I'm open to frontend opportunities and interesting projects. Reach out and I'll get back to you soon."
        />
      </Reveal>

      <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-start">
        <Reveal>
          <ul className="flex flex-col gap-3">
            {channels.map((channel) => {
              const Icon = channel.icon;
              const content = (
                <>
                  <Icon aria-hidden className="size-5 shrink-0 opacity-70" />
                  <span>
                    <span className="block text-small opacity-70">
                      {channel.label}
                    </span>
                    <span className="text-body font-medium">
                      {channel.value}
                    </span>
                  </span>
                </>
              );

              return (
                <li key={channel.label}>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      {...(channel.href.startsWith("http")
                        ? {
                            target: "_blank",
                            rel: "noopener noreferrer",
                          }
                        : {})}
                      className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-warm transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-accent hover:shadow-warm-lg"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-warm">
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="rounded-2xl border border-border shadow-warm [--card-spacing:--spacing(6)]">
            <CardHeader>
              <CardTitle className="text-h2 font-heading">
                Send a message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
