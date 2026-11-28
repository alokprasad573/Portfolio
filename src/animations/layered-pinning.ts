import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MOTION_CONFIG,
  registerDoomsdayGsap,
  scheduleScrollRefresh,
} from "./animation.config";

registerDoomsdayGsap();

/**
 * Applies single-level GSAP Layered Pinning (`pinSpacing: false`) across sequential
 * sections while sharing rAF-coalesced ResizeObserver refreshes cleanly.
 */
export function createLayeredPinning(
  panels: HTMLElement[],
  reducedMotion: boolean,
): gsap.Context {
  registerDoomsdayGsap();

  return gsap.context(() => {
    if (reducedMotion || panels.length < 2) return;

    const observedStages: HTMLElement[] = [];

    panels.forEach((panel, index) => {
      if (index === panels.length - 1) return;

      const isRunway = panel.hasAttribute("data-projects-runway");
      const pinTarget =
        panel.querySelector<HTMLElement>(":scope > [data-layered-pin-target]") ??
        panel;
      const stage = panel.querySelector<HTMLElement>("[data-layered-stage]");
      const nextPanel = panels[index + 1];

      if (stage && !isRunway) {
        observedStages.push(stage);
      }

      ScrollTrigger.create({
        trigger: panel,
        start: () =>
          isRunway || panel.offsetHeight <= window.innerHeight
            ? "top top"
            : "bottom bottom",
        end: "bottom top",
        pin: pinTarget,
        pinSpacing: false,
        anticipatePin: 1,
        refreshPriority: MOTION_CONFIG.layeredPinning.refreshPriority,
        invalidateOnRefresh: true,
      });

      if (stage && nextPanel) {
        gsap.to(stage, {
          scale: MOTION_CONFIG.layeredPinning.recessedScale,
          autoAlpha: MOTION_CONFIG.layeredPinning.recessedAlpha,
          ease: "none",
          force3D: true,
          transformOrigin: () =>
            isRunway || panel.offsetHeight <= window.innerHeight
              ? "center center"
              : "center bottom",
          scrollTrigger: {
            trigger: nextPanel,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
            onLeaveBack: () => {
              gsap.set(stage, { clearProps: "transform,opacity,visibility" });
            },
          },
        });
      }
    });

    const lastHeights = new WeakMap<Element, number>();
    const ro = new ResizeObserver((entries) => {
      let changed = false;
      for (const entry of entries) {
        const nextH = Math.round(entry.contentRect.height);
        const prevH = lastHeights.get(entry.target);
        if (prevH === undefined || Math.abs(nextH - prevH) > 2) {
          lastHeights.set(entry.target, nextH);
          changed = true;
        }
      }
      if (changed) {
        scheduleScrollRefresh();
      }
    });

    observedStages.forEach((el) => {
      lastHeights.set(el, el.offsetHeight);
      ro.observe(el);
    });

    return () => {
      ro.disconnect();
    };
  });
}
