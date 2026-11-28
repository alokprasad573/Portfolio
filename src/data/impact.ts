import type { EngineeringMilestone, ImpactMetric } from "@/types/portfolio";
import { PROJECTS } from "./projects";
import { ALL_TECHNOLOGIES } from "./technologies";
import { CERTIFICATIONS } from "./certifications";
import { ENGINEERING_PILLARS } from "./profile";

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "deployed-projects",
    value: PROJECTS.length,
    label: "Deployed Systems",
    detail:
      "Full-stack, browser computer vision, and security platforms running live in production.",
    accentHex: "#91A85C",
  },
  {
    id: "verified-tools",
    value: ALL_TECHNOLOGIES.length,
    label: "Verified Stack Modules",
    detail:
      "Languages, runtimes, databases, containers, and ML libraries shipped across production builds.",
    accentHex: "#B49359",
  },
  {
    id: "credentials",
    value: CERTIFICATIONS.length,
    label: "Technical Credentials",
    detail:
      "Completed AWS cloud, full-stack web engineering, ML, and generative AI records.",
    accentHex: "#BFC4BC",
  },
  {
    id: "core-disciplines",
    value: ENGINEERING_PILLARS.length,
    label: "Core Engineering Tracks",
    detail:
      "On-device vision pipelines, defense-in-depth APIs, and strict TypeScript architecture.",
    accentHex: "#657A42",
  },
];

export const ENGINEERING_MILESTONES: EngineeringMilestone[] = [
  {
    id: "zero-upload-cv",
    indexLabel: "01",
    title: "Zero-Upload Browser Vision Pipelines",
    summary:
      "Moved 478-point face alignment, 33-joint pose tracking, and EfficientNetV2B0 solar anomaly detection client-side so raw user imagery stays on-device.",
    evidenceProjects: ["Haziri.AI", "GymGenie", "SolarGuard"],
  },
  {
    id: "hardened-backends",
    indexLabel: "02",
    title: "Defense-in-Depth Service Architecture",
    summary:
      "Engineered SSRF socket IP pinning against DNS rebinding, 3-strike hysteresis with transactional outboxes, PostgreSQL RLS, and EWMA + Random Forest DDoS filtering.",
    evidenceProjects: ["PulseWatch", "SENTRIX", "Haziri.AI"],
  },
  {
    id: "typed-monorepos",
    indexLabel: "03",
    title: "End-to-End Typed Workspace Delivery",
    summary:
      "Built multi-role workflows using shared Zod schemas, Socket.IO contracts, Docker Compose stacks, and deterministic Vitest, Playwright, and pytest suites.",
    evidenceProjects: ["CivicTrack", "PulseWatch", "PrepInt"],
  },
  {
    id: "edge-ml-distillation",
    indexLabel: "04",
    title: "Quantized & Distilled Edge Models",
    summary:
      "Quantized FP32 computer vision weights down to 12.12 MB Float16 shards and distilled 80-feature ensembles scoring under 5 ms inside browser memory.",
    evidenceProjects: ["SolarGuard", "TalentPulse"],
  },
];
