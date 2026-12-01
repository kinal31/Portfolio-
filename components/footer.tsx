import { MailIcon, FileTextIcon } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { footer, socials, site } from "@/content/site";

const links = [
  { label: "GitHub", href: socials.github, icon: GithubIcon, external: true },
  {
    label: "LinkedIn",
    href: socials.linkedin,
    icon: LinkedinIcon,
    external: true,
  },
  { label: "Email", href: `mailto:${socials.email}`, icon: MailIcon, external: false },
  {
    label: "Resume",
    href: site.secondaryCta.href,
    icon: FileTextIcon,
    external: false,
  },
];

export function Footer() {
  return (
    <footer className="bg-burgundy text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:px-6 md:flex-row md:justify-between lg:px-8">
        <p className="text-small">{footer.copyright}</p>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {links.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-1.5 text-small transition-opacity hover:underline hover:opacity-80"
            >
              <Icon aria-hidden className="size-4" />
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
