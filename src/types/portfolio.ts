export type NavSectionId =
  | "home"
  | "about"
  | "arsenal"
  | "projects"
  | "experience"
  | "activities"
  | "contact";

export type SliderTransitionState = "idle" | "transitioning" | "completed";

export type ProjectCategory =
  | "All"
  | "Featured"
  | "AI / CV"
  | "Security"
  | "Full Stack";

export interface EngineeringPillar {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  concepts: string[];
  featuredProjectIds: string[];
  featuredProjectLabels: string[];
}

export interface EducationItem {
  id: string;
  indexLabel: string;
  institution: string;
  institutionNote?: string;
  degree: string;
  duration: string;
  location: string;
  coordinate: string;
  status: string;
}

export interface TechnologyItem {
  id: string;
  name: string;
  categoryId: string;
  iconPath: string;
  summary: string;
  levelLabel?: string;
}

export interface TechnologyCategory {
  id: string;
  label: string;
  clusterCode: string;
  description: string;
  accentHex: string;
  items: TechnologyItem[];
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  name: string;
  featured: boolean;
  categoryLabel: string;
  category: "AI / CV" | "Security" | "Full Stack";
  positioning: string;
  summary: string;
  highlights: string[];
  stack: string[];
  visualIdentityLabel: string;
  screenshot: string;
  repoUrl: string;
  liveUrl: string;
  architectureNote: string;
  accentHex: string;
}

export interface CertificationItem {
  id: string;
  indexLabel: string;
  title: string;
  provider: string;
  date: string;
  url: string;
  previewImage?: string;
  canEmbedImage: boolean;
  credentialCode?: string;
  summary: string;
}

export interface ImpactMetric {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  detail: string;
  accentHex: string;
}

export interface EngineeringMilestone {
  id: string;
  indexLabel: string;
  title: string;
  summary: string;
  evidenceProjects: string[];
}

export interface SocialItem {
  id: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
  description: string;
}

export interface ContactFormPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
  website?: string;
}
