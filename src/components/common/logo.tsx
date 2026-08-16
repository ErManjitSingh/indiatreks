"use client";

import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { useSiteContent } from "@/providers/site-content-provider";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  href?: string;
}

export function Logo({ className, showTagline = false, href = siteConfig.parentUrl }: LogoProps) {
  const { site, logoSrc } = useSiteContent();
  const name = String(site.name ?? "India Holiday Destinations");
  return (
    <Link href={href} className={cn("inline-flex flex-col items-start", className)}>
      <Image
        src={logoSrc || "/icons/logo.png"}
        alt={name}
        width={220}
        height={74}
        className="h-10 w-auto object-contain md:h-11"
        priority
      />
      {showTagline ? (
        <span className="mt-1 text-[11px] font-medium text-muted-foreground">
          {String(site.tagline ?? "")}
        </span>
      ) : null}
    </Link>
  );
}
