import type { SocialItem } from "@/types/portfolio";

export const SOCIALS: SocialItem[] = [
  {
    id: "github",
    label: "GitHub",
    value: "github.com/alokprasad573",
    href: "https://github.com/alokprasad573",
    external: true,
    description: "Source repositories, test suites, and technical documentation",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/alokprasad573",
    href: "https://www.linkedin.com/in/alokprasad573/",
    external: true,
    description: "Engineering profile and direct professional network",
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "instagram.com/alokprasad573",
    href: "https://www.instagram.com/alokprasad573",
    external: true,
    description: "Build snapshots and personal updates",
  },
  {
    id: "email",
    label: "Email",
    value: "alokprasad573@gmail.com",
    href: "mailto:alokprasad573@gmail.com",
    external: false,
    description: "Direct inbox for engineering roles and collaborations",
  }
];
