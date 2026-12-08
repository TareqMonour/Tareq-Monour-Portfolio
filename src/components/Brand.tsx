import Image from "next/image";
import { profile } from "@/data/portfolio";

export function Brand({ subtitle = profile.brandLine }: { subtitle?: string }) {
  return (
    <a href="#home" className="brand">
      <Image src="/icon.svg" alt="" width={38} height={38} className="brand-mark" unoptimized />
      <span className="brand-copy"><strong>{profile.name}</strong><small>{subtitle}</small></span>
      <span className="sr-only">Home</span>
    </a>
  );
}
