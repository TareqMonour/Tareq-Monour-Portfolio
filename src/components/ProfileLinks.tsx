import { ArrowUpRight, Mail } from "lucide-react";
import { SiGithub, SiLinkedin, SiOrcid } from "react-icons/si";
import { profile } from "@/data/portfolio";

export const professionalLinks = [
  { label: "GitHub", href: profile.github, icon: SiGithub, external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: SiLinkedin, external: true },
  { label: "ORCID", href: profile.orcid, icon: SiOrcid, external: true },
  { label: "Email", href: profile.emails.personal.href, icon: Mail, external: false },
];

export function ProfileLinks({ className, variant = "inline" }: { className: string; variant?: "inline" | "footer" | "contact" }) {
  const links = variant === "inline" ? professionalLinks : professionalLinks.filter((link) => link.external);
  return (
    <div className={className}>
      {links.map(({ label, href, icon: Icon, external }) => (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? (label === "ORCID" ? "me noreferrer" : "noreferrer") : undefined}
        >
          <Icon size={17} aria-hidden="true" />
          {label}
          {variant === "contact" && <ArrowUpRight size={14} aria-hidden="true" />}
        </a>
      ))}
    </div>
  );
}
