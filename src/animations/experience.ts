import gsap from "gsap";
import { MOTION_CONFIG, registerDoomsdayGsap } from "./animation.config";
import { createScrollReveal } from "./animation.variants";

registerDoomsdayGsap();

export interface ExperienceAnimationRefs {
  section: HTMLElement;
  orb: HTMLElement | null;
  path: SVGPathElement | null;
}

/**
 * Animates vertical timeline cards cleanly via shared ScrollReveal presets and
 * drives the MotionPath emerald orb along `#timeline-motion-path`.
 */
export function createExperienceTimeline(
  { section, orb, path }: ExperienceAnimationRefs,
  reducedMotion: boolean,
): gsap.Context {
  registerDoomsdayGsap();

  return gsap.context(() => {
    createScrollReveal(section, {
      selector: "[data-timeline-item]",
      start: "top 88%",
      stagger: MOTION_CONFIG.staggers.card,
      reducedMotion,
    });

    if (reducedMotion) {
      if (orb) gsap.set(orb, { autoAlpha: 1 });
      return;
    }

    if (orb && path) {
      gsap.to(orb, {
        motionPath: {
          path,
          align: path,
          alignOrigin: [0.5, 0.5],
          autoRotate: false,
        },
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: section,
          start: MOTION_CONFIG.experience.orbStart,
          end: MOTION_CONFIG.experience.orbEnd,
          scrub: MOTION_CONFIG.experience.orbScrub,
          invalidateOnRefresh: true,
        },
      });
    }
  }, section);
}
