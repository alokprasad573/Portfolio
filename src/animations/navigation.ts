import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG, registerDoomsdayGsap } from "./animation.config";

registerDoomsdayGsap();

export const TOP_NAV_SCROLL_THRESHOLD = MOTION_CONFIG.thresholds.topNavScrollPx;

export function createTopNavigationScrollAnimation(
  header: HTMLElement,
  reducedMotion: boolean,
  onScrollTriggerChange: (visible: boolean) => void,
): {
  ctx: gsap.Context;
  syncVisibility: (forceVisible: boolean) => void;
} {
  registerDoomsdayGsap();

  let tl: gsap.core.Timeline | null = null;
  let trigger: ScrollTrigger | null = null;

  const ctx = gsap.context(() => {
    const brand = header.querySelector("[data-top-nav-brand]");
    const navItems = header.querySelectorAll("[data-top-nav-item]");
    const meta = header.querySelector("[data-top-nav-meta]");
    const children = [brand, ...Array.from(navItems), meta].filter(
      (el): el is HTMLElement => el !== null,
    );

    if (reducedMotion) {
      gsap.set(header, {
        yPercent: 0,
        autoAlpha: 0,
        pointerEvents: "none",
      });
      gsap.set(children, { autoAlpha: 1, y: 0 });
    } else {
      gsap.set(header, {
        yPercent: -105,
        autoAlpha: 0,
        pointerEvents: "none",
      });

      tl = gsap.timeline({ paused: true });
      tl.to(header, {
        yPercent: 0,
        autoAlpha: 1,
        pointerEvents: "auto",
        duration: MOTION_CONFIG.durations.fast + 0.06,
        ease: MOTION_CONFIG.ease.swift,
      });

      if (children.length > 0) {
        tl.fromTo(
          children,
          { y: -8, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            stagger: MOTION_CONFIG.staggers.tight,
            duration: MOTION_CONFIG.durations.fast,
            ease: MOTION_CONFIG.ease.out,
          },
          "-=0.2",
        );
      }
    }

    const applyState = (shouldShow: boolean, instant = false) => {
      onScrollTriggerChange(shouldShow);
      if (reducedMotion) {
        gsap.set(header, {
          autoAlpha: shouldShow ? 1 : 0,
          pointerEvents: shouldShow ? "auto" : "none",
        });
        return;
      }
      if (!tl) return;
      if (instant) {
        if (shouldShow) tl.progress(1).pause();
        else tl.progress(0).pause();
      } else if (shouldShow) {
        tl.timeScale(1).play();
      } else {
        tl.timeScale(1.25).reverse();
      }
    };

    trigger = ScrollTrigger.create({
      start: TOP_NAV_SCROLL_THRESHOLD,
      end: "max",
      invalidateOnRefresh: true,
      onEnter: () => applyState(true),
      onEnterBack: () => applyState(true),
      onLeaveBack: () => applyState(false),
    });

    applyState(trigger.isActive, true);
  }, header);

  const syncVisibility = (forceVisible: boolean) => {
    const shouldShow = forceVisible || Boolean(trigger?.isActive);
    onScrollTriggerChange(shouldShow);
    if (reducedMotion) {
      gsap.set(header, {
        autoAlpha: shouldShow ? 1 : 0,
        pointerEvents: shouldShow ? "auto" : "none",
      });
      return;
    }
    if (!tl) return;
    if (shouldShow) {
      tl.timeScale(1).play();
    } else {
      tl.timeScale(1.25).reverse();
    }
  };

  return { ctx, syncVisibility };
}

export function createMobileMenuTimeline(
  drawer: HTMLElement,
  reducedMotion: boolean,
): gsap.core.Timeline {
  const links = drawer.querySelectorAll("[data-mobile-nav-item]");
  const tl = gsap.timeline({ paused: true });

  if (reducedMotion) {
    tl.set(drawer, { autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)" }).set(
      links,
      { autoAlpha: 1, x: 0 },
    );
    return tl;
  }

  tl.fromTo(
    drawer,
    { autoAlpha: 0, clipPath: "inset(0% 0% 100% 0%)" },
    {
      autoAlpha: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      duration: MOTION_CONFIG.durations.fast + 0.08,
      ease: MOTION_CONFIG.ease.swift,
    },
  ).fromTo(
    links,
    { x: MOTION_CONFIG.distances.drawerX, autoAlpha: 0 },
    {
      x: 0,
      autoAlpha: 1,
      stagger: MOTION_CONFIG.staggers.tight + 0.015,
      duration: MOTION_CONFIG.durations.fast,
      ease: MOTION_CONFIG.ease.out,
    },
    "-=0.18",
  );

  return tl;
}
