import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MOTION_CONFIG, registerDoomsdayGsap } from "./animation.config";
import { createSectionParallax } from "./animation.variants";
import { TOP_NAV_SCROLL_THRESHOLD } from "./navigation";

registerDoomsdayGsap();

export interface HeroAnimationRefs {
  root: HTMLElement;
  crimsonGlow: HTMLElement | null;
  backdropImage: HTMLElement | null;
  headlineContainer: HTMLElement | null;
  nameElement: HTMLElement | null;
  designationBlock: HTMLElement | null;
  actionRow: HTMLElement | null;
  hudStrip: HTMLElement | null;
}

/**
 * Choreographs the opening Doomsday Hero entrance sequence and desktop-only
 * backdrop depth scrub using centralized timing tokens.
 */
export function createHeroTimeline(
  refs: HeroAnimationRefs,
  reducedMotion: boolean,
): gsap.Context {
  registerDoomsdayGsap();

  return gsap.context(() => {
    const allTargets = [
      refs.crimsonGlow,
      refs.backdropImage,
      refs.headlineContainer,
      refs.nameElement,
      refs.designationBlock,
      refs.actionRow,
      refs.hudStrip,
    ].filter((el): el is HTMLElement => el !== null);

    if (reducedMotion) {
      gsap.set(allTargets, {
        autoAlpha: 1,
        scale: 1,
        x: 0,
        y: 0,
        clipPath: "none",
        clearProps: "transform",
      });
      return;
    }

    const tl = gsap.timeline();

    if (refs.crimsonGlow) {
      tl.fromTo(
        refs.crimsonGlow,
        { autoAlpha: 0, scale: 0.88 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: MOTION_CONFIG.durations.slow + 0.25,
          ease: MOTION_CONFIG.ease.power,
        },
        0,
      );
    }

    if (refs.backdropImage) {
      tl.fromTo(
        refs.backdropImage,
        { autoAlpha: 0, scale: 1.06 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: MOTION_CONFIG.durations.heroEntrance,
          ease: MOTION_CONFIG.ease.power,
        },
        0.1,
      );
    }

    if (refs.headlineContainer) {
      const splitHead = SplitText.create(refs.headlineContainer, {
        type: "lines",
        mask: "lines",
      });
      tl.from(
        splitHead.lines,
        {
          yPercent: 105,
          autoAlpha: 0,
          duration: MOTION_CONFIG.durations.base + 0.08,
          stagger: MOTION_CONFIG.staggers.headline,
          ease: MOTION_CONFIG.ease.out,
        },
        0.3,
      );
    }

    if (refs.nameElement) {
      tl.fromTo(
        refs.nameElement,
        { clipPath: "inset(0% 100% 0% 0%)", autoAlpha: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          autoAlpha: 1,
          duration: MOTION_CONFIG.durations.base,
          ease: MOTION_CONFIG.ease.swift,
          clearProps: "clipPath",
        },
        0.62,
      );
    }

    if (refs.designationBlock) {
      tl.fromTo(
        refs.designationBlock,
        { y: MOTION_CONFIG.distances.microY + 4, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: MOTION_CONFIG.durations.base - 0.06,
          ease: MOTION_CONFIG.ease.out,
          clearProps: "transform",
        },
        0.78,
      );
    }

    if (refs.actionRow) {
      tl.fromTo(
        refs.actionRow,
        { y: MOTION_CONFIG.distances.microY + 2, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: MOTION_CONFIG.durations.base - 0.12,
          ease: MOTION_CONFIG.ease.out,
          clearProps: "transform",
        },
        0.92,
      );
    }

    if (refs.hudStrip) {
      tl.fromTo(
        refs.hudStrip,
        { y: MOTION_CONFIG.distances.microY, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: MOTION_CONFIG.durations.base - 0.12,
          ease: MOTION_CONFIG.ease.out,
          clearProps: "transform",
        },
        1.0,
      );
    }

    createSectionParallax(refs.backdropImage, refs.root, reducedMotion, {
      yPercent: MOTION_CONFIG.distances.heroParallaxYPercent,
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
      desktopOnly: true,
    });
  }, refs.root);
}

/**
 * Synchronizes Hero media pause/resume cleanly with TopNavigation's ScrollTrigger threshold.
 */
export function createHeroScrollStopTrigger(
  onScrollStop: () => void,
  onReturnToTop: () => void,
): gsap.Context {
  registerDoomsdayGsap();
  return gsap.context(() => {
    const trigger = ScrollTrigger.create({
      start: TOP_NAV_SCROLL_THRESHOLD,
      end: "max",
      invalidateOnRefresh: true,
      onEnter: onScrollStop,
      onEnterBack: onScrollStop,
      onLeaveBack: onReturnToTop,
    });
    if (trigger.isActive) {
      onScrollStop();
    } else {
      onReturnToTop();
    }
  });
}
