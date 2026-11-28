import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DOOMSDAY_EASE, registerDoomsdayGsap } from "@/lib/gsap";
import type { MotionTier } from "./animation.types";

export { DOOMSDAY_EASE, registerDoomsdayGsap };

/**
 * Unified motion tokens controlling timing, curves, distances, and hardware tiering
 * across every GSAP timeline, ScrollTrigger, and CSS micro-interaction.
 */
export const MOTION_CONFIG = {
  ease: DOOMSDAY_EASE,
  durations: {
    instant: 0,
    micro: 0.22,
    fast: 0.34,
    base: 0.68,
    slow: 0.86,
    heroEntrance: 1.35,
    preloaderExit: 0.78,
    counter: 1.1,
    lenisScroll: 1.05,
  },
  staggers: {
    tight: 0.04,
    normal: 0.075,
    card: 0.09,
    headline: 0.1,
  },
  distances: {
    microY: 12,
    revealY: 22,
    modalY: 14,
    drawerX: -22,
    heroParallaxYPercent: 10,
    aboutPortraitY: -16,
    galleryImageXPercent: 5.5,
  },
  thresholds: {
    topNavScrollPx: 96,
    scrollRevealStart: "top 88%",
    immediateViewportRatio: 0.92,
    activeSectionProbeRatio: 0.42,
  },
  layeredPinning: {
    recessedScale: 0.96,
    recessedAlpha: 0.42,
    refreshPriority: 1,
  },
  projects: {
    refreshPriority: 2,
  },
  experience: {
    orbStart: "top 55%",
    orbEnd: "bottom 72%",
    orbScrub: 0.75,
  },
  breakpoints: {
    desktopFinePointer: "(min-width: 1024px) and (pointer: fine)",
    tabletUp: "(min-width: 768px)",
  },
} as const;

let refreshRafId = 0;

/**
 * Coalesces concurrent ScrollTrigger.refresh() requests within the same frame so
 * dynamic filters, font readiness, and panel mounts only incur one layout pass.
 */
export function scheduleScrollRefresh(): void {
  if (typeof window === "undefined") return;
  if (refreshRafId) return;
  refreshRafId = window.requestAnimationFrame(() => {
    refreshRafId = 0;
    registerDoomsdayGsap();
    ScrollTrigger.refresh();
  });
}

export function cancelScheduledScrollRefresh(): void {
  if (typeof window === "undefined" || !refreshRafId) return;
  window.cancelAnimationFrame(refreshRafId);
  refreshRafId = 0;
}

/**
 * Classifies hardware capability into three smooth degradation tiers:
 * - full: desktop fine pointer with adequate RAM & motion enabled
 * - balanced: touch devices / compact viewports (disables heavy scrub parallax)
 * - reduced: OS `prefers-reduced-motion: reduce`
 */
export function resolveMotionTier(reducedMotion: boolean): MotionTier {
  if (reducedMotion) return "reduced";
  if (typeof window === "undefined") return "full";

  const isFineDesktop = window.matchMedia(
    MOTION_CONFIG.breakpoints.desktopFinePointer,
  ).matches;
  const deviceMemory = (navigator as Navigator & { deviceMemory?: number })
    .deviceMemory;
  const lowMemory = typeof deviceMemory === "number" && deviceMemory <= 2;

  return isFineDesktop && !lowMemory ? "full" : "balanced";
}
