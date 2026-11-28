import gsap from "gsap";
import { MOTION_CONFIG, registerDoomsdayGsap } from "./animation.config";
import { createScrollReveal, createSectionParallax } from "./animation.variants";

registerDoomsdayGsap();

/**
 * Orchestrates About section reveals, isolated inner portrait parallax (avoiding
 * transform collisions with entrance reveals), and metric counters.
 */
export function createAboutTimeline(
  section: HTMLElement,
  portraitParallaxTarget: HTMLElement | null,
  statsContainer: HTMLElement | null,
  reducedMotion: boolean,
): gsap.Context {
  registerDoomsdayGsap();

  return gsap.context(() => {
    createScrollReveal(section, {
      selector: "[data-about-reveal]",
      start: "top 86%",
      reducedMotion,
    });

    createSectionParallax(portraitParallaxTarget, section, reducedMotion, {
      y: MOTION_CONFIG.distances.aboutPortraitY,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.7,
      desktopOnly: true,
    });

    const counters = Array.from(
      section.querySelectorAll<HTMLElement>("[data-stat-counter]"),
    );

    if (reducedMotion) {
      counters.forEach((el) => {
        el.textContent = String(Number(el.dataset.statCounter ?? "0")).padStart(
          2,
          "0",
        );
      });
      return;
    }

    counters.forEach((el) => {
      const target = Number(el.dataset.statCounter ?? "0");
      const proxy = { val: 0 };
      const updateText = () => {
        el.textContent = String(Math.round(proxy.val)).padStart(2, "0");
      };

      gsap.to(proxy, {
        val: target,
        duration: MOTION_CONFIG.durations.counter,
        ease: MOTION_CONFIG.ease.power,
        scrollTrigger: {
          trigger: statsContainer ?? el,
          start: "top 92%",
          once: true,
        },
        onUpdate: updateText,
      });
    });
  }, section);
}
