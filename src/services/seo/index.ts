import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { SOCIALS } from "@/data/socials";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export const SEO_CONFIG = {
  siteUrl: SITE_URL,
  title: `${PROFILE.name} | Software Engineer — Doomsday Portfolio`,
  description:
    "Dark cinematic developer portfolio of Alok Prasad — building full-stack platforms, zero-upload browser computer vision systems, and security architecture.",
  keywords: [
    "Alok Prasad",
    "Software Engineer",
    "Next.js",
    "TypeScript",
    "MediaPipe",
    "ONNX Runtime Web",
    "FastAPI",
    "Full-Stack Engineering",
  ],
} as const;

export function buildPortfolioMetadata(): Metadata {
  return {
    metadataBase: new URL(SEO_CONFIG.siteUrl),
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
    keywords: [...SEO_CONFIG.keywords],
    authors: [{ name: PROFILE.name, url: "https://github.com/alokprasad573" }],
    creator: PROFILE.name,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      url: SEO_CONFIG.siteUrl,
      title: SEO_CONFIG.title,
      description: SEO_CONFIG.description,
      siteName: `${PROFILE.callsign} // ${PROFILE.name}`,
      images: [
        {
          url: PROFILE.heroBackdropSrc,
          width: 1408,
          height: 768,
          alt: `${PROFILE.callsign} — Dark Cinematic Software Engineering Portfolio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SEO_CONFIG.title,
      description: SEO_CONFIG.description,
      images: [PROFILE.heroBackdropSrc],
    },
  };
}

export function buildPersonJsonLd(): string {
  const sameAs = SOCIALS.filter((s) => s.external).map((s) => s.href);
  const payload = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: PROFILE.callsign,
    jobTitle: PROFILE.role,
    url: SEO_CONFIG.siteUrl,
    email: `mailto:${PROFILE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhilai",
      addressCountry: "IN",
    },
    sameAs,
  };

  return JSON.stringify(payload).replace(/</g, "\\u003c");
}
