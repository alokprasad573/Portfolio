import type { NavSectionId } from "@/types/portfolio";

export type MotionTier = "full" | "balanced" | "reduced";

export type RevealVariant = "rise" | "subtle" | "clip";

export interface ScrollRevealOptions {
  selector?: string;
  variant?: RevealVariant;
  start?: string;
  duration?: number;
  stagger?: number;
  distance?: number;
  once?: boolean;
  reducedMotion?: boolean;
}

export interface ParallaxOptions {
  y?: number;
  yPercent?: number;
  xPercent?: number;
  start?: string;
  end?: string;
  scrub?: number | boolean;
  desktopOnly?: boolean;
}

export interface ScrollToYOptions {
  immediate?: boolean;
  duration?: number;
}

export interface AnimationContextValue {
  reducedMotion: boolean;
  motionTier: MotionTier;
  preloaderComplete: boolean;
  activeSection: NavSectionId;
  scrollLocked: boolean;
  setPreloaderComplete: (ready: boolean) => void;
  setActiveSection: (id: NavSectionId) => void;
  registerPanels: (panels: (HTMLDivElement | null)[]) => void;
  setScrollLock: (key: string, locked: boolean) => void;
  scrollToSection: (id: NavSectionId) => void;
  scrollToY: (targetY: number, options?: ScrollToYOptions) => void;
  scheduleRefresh: () => void;
}
