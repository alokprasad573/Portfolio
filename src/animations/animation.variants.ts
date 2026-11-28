import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG, registerDoomsdayGsap } from "./animation.config";
import type { ParallaxOptions, ScrollRevealOptions } from "./animation.types";

registerDoomsdayGsap();

/**
 * Reveals an element set cleanly upon entering the viewport while guaranteeing
 * immediate visibility when already in view, scrolled past, or in reduced-motion mode.
 */
export function createScrollReveal(
  container: HTMLElement,
  options: ScrollRevealOptions = {},
): gsap.Context {
  registerDoomsdayGsap();

  const {
    selector = "[data-reveal]",
    variant = "rise",
    start = MOTION_CONFIG.thresholds.scrollRevealStart,
    duration = MOTION_CONFIG.durations.base,
    stagger = MOTION_CONFIG.staggers.normal,
    distance = MOTION_CONFIG.distances.revealY,
    once = true,
    reducedMotion = false,
  } = options;

  return gsap.context(() => {
    const items = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (items.length === 0) return;

    const showInstant = () => {
      gsap.set(items, {
        y: 0,
        autoAlpha: 1,
        clipPath: variant === "clip" ? "inset(0% 0% 0% 0%)" : "none",
        clearProps: "transform",
      });
    };

    if (
      reducedMotion ||
      container.getBoundingClientRect().top <=
        window.innerHeight * MOTION_CONFIG.thresholds.immediateViewportRatio
    ) {
      showInstant();
      return;
    }

    const fromState: gsap.TweenVars =
      variant === "clip"
        ? { clipPath: "inset(0% 100% 0% 0%)", autoAlpha: 0 }
        : {
            y: variant === "subtle" ? Math.round(distance * 0.55) : distance,
            autoAlpha: 0,
          };

    const toState: gsap.TweenVars =
      variant === "clip"
        ? {
            clipPath: "inset(0% 0% 0% 0%)",
            autoAlpha: 1,
            duration,
            stagger,
            ease: MOTION_CONFIG.ease.swift,
            clearProps: "clipPath",
          }
        : {
            y: 0,
            autoAlpha: 1,
            duration,
            stagger,
            ease: MOTION_CONFIG.ease.out,
            clearProps: "transform",
          };

    gsap.set(items, fromState);

    const play = () => gsap.to(items, toState);

    ScrollTrigger.create({
      trigger: container,
      start,
      once,
      onEnter: play,
      onEnterBack: play,
      onLeave: play,
    });
  }, container);
}

/**
 * Runs a crisp staggered re-entry animation on filtered grids/collections while
 * canceling any in-flight tweens to avoid visual jitter across rapid clicks.
 */
export function animateFilteredCollection(
  container: HTMLElement | null,
  selector: string,
  reducedMotion: boolean,
): void {
  if (!container) return;
  const targets = Array.from(container.querySelectorAll<HTMLElement>(selector));
  if (targets.length === 0) return;

  gsap.killTweensOf(targets);

  if (reducedMotion) {
    gsap.set(targets, { y: 0, autoAlpha: 1, clearProps: "transform" });
    return;
  }

  gsap.fromTo(
    targets,
    { y: MOTION_CONFIG.distances.microY, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 1,
      duration: MOTION_CONFIG.durations.fast,
      stagger: MOTION_CONFIG.staggers.tight,
      ease: MOTION_CONFIG.ease.out,
      clearProps: "transform",
    },
  );
}

/**
 * Shared portal dialog & lightbox opening choreography (opacity + subtle scale/translate).
 */
export function animateDialogEntrance(
  backdrop: HTMLElement | null,
  dialog: HTMLElement | null,
  reducedMotion: boolean,
): gsap.Context {
  registerDoomsdayGsap();

  return gsap.context(() => {
    if (reducedMotion) {
      if (backdrop) gsap.set(backdrop, { autoAlpha: 1 });
      if (dialog) gsap.set(dialog, { autoAlpha: 1, scale: 1, y: 0 });
      return;
    }

    if (backdrop) {
      gsap.fromTo(
        backdrop,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: MOTION_CONFIG.durations.micro,
          ease: MOTION_CONFIG.ease.power,
        },
      );
    }

    if (dialog) {
      gsap.fromTo(
        dialog,
        { autoAlpha: 0, y: MOTION_CONFIG.distances.modalY, scale: 0.975 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: MOTION_CONFIG.durations.fast,
          ease: MOTION_CONFIG.ease.out,
          clearProps: "transform",
        },
      );
    }
  });
}

/**
 * Binds hardware-aware scroll parallax constrained strictly to GPU transforms
 * and automatically disabled on reduced-motion or mobile touch viewports.
 */
export function createSectionParallax(
  target: HTMLElement | null,
  trigger: HTMLElement,
  reducedMotion: boolean,
  options: ParallaxOptions = {},
): void {
  if (!target || reducedMotion) return;

  const {
    y,
    yPercent,
    xPercent,
    start = "top bottom",
    end = "bottom top",
    scrub = 0.65,
    desktopOnly = true,
  } = options;

  const tweenVars: gsap.TweenVars = {
    ease: "none",
    force3D: true,
    scrollTrigger: {
      trigger,
      start,
      end,
      scrub,
      invalidateOnRefresh: true,
    },
  };
  if (typeof y === "number") tweenVars.y = y;
  if (typeof yPercent === "number") tweenVars.yPercent = yPercent;
  if (typeof xPercent === "number") tweenVars.xPercent = xPercent;

  if (desktopOnly) {
    const mm = gsap.matchMedia();
    mm.add(MOTION_CONFIG.breakpoints.desktopFinePointer, () => {
      gsap.to(target, tweenVars);
    });
  } else {
    gsap.to(target, tweenVars);
  }
}
