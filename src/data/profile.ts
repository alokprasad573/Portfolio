import type { EngineeringPillar } from "@/types/portfolio";

export const PROFILE = {
  callsign: "Doomsday Portfolio",
  name: "Alok Prasad",
  monogram: "AP",
  handle: "@alokprasad573",
  role: "Software Engineering Undergrad",
  status: "ACTIVE",
  availability: "Available for opportunities",
  location: "Bhilai, India",
  academicStatus: "B.Tech Computer Science Engineering (2023-2027)",
  graduation: "2027",
  heroBackdropSrc: "/images/hero/doomsday-city.jpg",
  heroBackdropAlt:
    "Destroyed brutalist futuristic city bathed in deep emerald mist and tarnished gold edges",
  heroVideoMp4Src: "/videos/hero-trailer.mp4",
  heroVideoWebmSrc: "/videos/hero-trailer.webm",
  heroVideoPosterSrc: "/videos/hero-trailer-poster.jpg",
  contactBackdropSrc: "/images/backgrounds/doomsday-citadel.jpg",
  contactBackdropAlt:
    "Dark ruined underground concrete and bronze chamber lit by emerald volumetric mist",
  classifiedBackdropSrc: "/images/about/classified-backdrop.jpg",
  classifiedBackdropAlt:
    "Dark patinated bronze-gold and steel bulkheads with deep emerald bounce light",
  arsenalBackdropSrc: "/images/backgrounds/arsenal-chamber.jpg",
  arsenalBackdropAlt:
    "Brutalist tactical command hall with tarnished bronze table and volumetric emerald ceiling rays",
  activitiesBackdropSrc: "/images/backgrounds/activities-vault.jpg",
  activitiesBackdropAlt:
    "Massive bronze-and-steel vault doors fractured open with glowing emerald mist pouring across wet stone",
  portraitSrc: "/images/profile-pic.png",
  portraitAlt: "Portrait of Alok Prasad , Software Engineer",
  aboutParagraph1:
    "Hi, I'm Alok Prasad, a CS Engineering student at Rungta College of Engineering and Technology. I build resilient full-stack applications, privacy-preserving browser vision tools, and thoughtful user interfaces.",
  aboutParagraph2:
    "From zero-upload on-device ML pipelines in MediaPipe, TensorFlow.js, and ONNX Runtime Web to hardened backend services in FastAPI, Express, and PostgreSQL, my work focuses on strict type contracts, deterministic performance, and atmospheric motion craft.",
  currentFocus:
    "Currently learning how to build predictable full-stack applications and real-time on-device AI tools.",
  email: "alokprasad573@gmail.com",
} as const;

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: "privacy-ai",
    indexLabel: "01",
    title: "Privacy-First AI & Computer Vision",
    subtitle: "On-Device Inference",
    description:
      "Executing 478-point facial alignment, 33-landmark pose tracking, and Float16 image classification locally in the browser so camera frames never leave the client device.",
    concepts: [
      "MediaPipe Tasks Vision",
      "ONNX Runtime Web",
      "TensorFlow.js",
      "Edge Quantization",
    ],
    featuredProjectIds: ["gymgenie", "haziri", "solarguard", "talentpulse"],
    featuredProjectLabels: ["GymGenie", "Haziri.AI", "SolarGuard", "TalentPulse"],
  },
  {
    id: "security-defense",
    indexLabel: "02",
    title: "Hardened Backend & Security Engineering",
    subtitle: "Defense in Depth",
    description:
      "Architecting FastAPI and Express backends with SSRF socket IP pinning, Argon2id credentials, rotating refresh token families, and ML-assisted anomaly filtering.",
    concepts: [
      "SSRF Socket Pinning",
      "Row-Level Security",
      "EWMA + Random Forest",
      "Outbox Reliability",
    ],
    featuredProjectIds: ["sentrix", "pulsewatch", "civictrack"],
    featuredProjectLabels: ["SENTRIX", "PulseWatch", "CivicTrack"],
  },
  {
    id: "fullstack-motion",
    indexLabel: "03",
    title: "Full-Stack Type Safety & Editorial Motion",
    subtitle: "Schema to Viewport",
    description:
      "Unifying monorepo Zod schemas, PostgreSQL/MongoDB storage, and GPU-composited GSAP timelines into disciplined, responsive web software.",
    concepts: [
      "Next.js App Router",
      "TypeScript Contracts",
      "GSAP ScrollTrigger & Observer",
      "Clean Accessibility",
    ],
    featuredProjectIds: ["civictrack", "prepint", "gymgenie"],
    featuredProjectLabels: ["CivicTrack", "PrepInt", "GymGenie"],
  },
];
