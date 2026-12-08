import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { PointerFollower } from "@/components/PointerFollower";
import { profile } from "@/data/portfolio";
import "./globals.css";

const title = `${profile.name} — AI Researcher & Data Systems Engineer`;
const description = "Tareq Monour’s research and engineering portfolio, covering agentic AI, bioinformatics, computational biology, medical AI, and intelligent data systems.";
const socialImage = { url: profile.portrait.src, width: profile.portrait.width, height: profile.portrait.height, alt: `Portrait of ${profile.name}` };

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: title,
    template: `%s · ${profile.name}`,
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: profile.name,
    url: "/",
    images: [socialImage],
  },
  twitter: { card: "summary", title, description, images: [socialImage] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#061019",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.url,
    jobTitle: profile.role,
    image: new URL(profile.portrait.src, profile.url).href,
    sameAs: [profile.github, profile.linkedin, profile.orcid],
    knowsAbout: ["Agentic AI", "Computational Biology", "Bioinformatics", "Medical AI", "Data Systems"],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
        <PointerFollower />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
