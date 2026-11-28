import gsap from "gsap";
import { MOTION_CONFIG, registerDoomsdayGsap } from "./animation.config";

registerDoomsdayGsap();

export interface PreloaderExitRefs {
  overlay: HTMLElement;
  innerContent: HTMLElement | null;
}

/**
 * Animates the Doomsday curtain reveal once user activation occurs and critical
 * fonts/imagery finish preloading.
 */
export function runPreloaderExit(
  { overlay, innerContent }: PreloaderExitRefs,
  reducedMotion: boolean,
  onComplete: () => void,
): gsap.core.Timeline {
  const tl = gsap.timeline({ onComplete });

  if (reducedMotion) {
    tl.to(overlay, {
      autoAlpha: 0,
      duration: 0.15,
      ease: "none",
    });
    return tl;
  }

  if (innerContent) {
    tl.to(innerContent, {
      y: -MOTION_CONFIG.distances.modalY,
      autoAlpha: 0,
      duration: MOTION_CONFIG.durations.fast,
      ease: "power2.in",
    });
  }

  tl.to(
    overlay,
    {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: MOTION_CONFIG.durations.preloaderExit,
      ease: MOTION_CONFIG.ease.swift,
    },
    "-=0.1",
  );

  return tl;
}
