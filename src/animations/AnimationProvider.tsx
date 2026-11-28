"use client";

import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NAV_ITEMS } from "@/components/navigation/TopNavigation";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import {
  MOTION_CONFIG,
  cancelScheduledScrollRefresh,
  registerDoomsdayGsap,
  resolveMotionTier,
  scheduleScrollRefresh,
} from "./animation.config";
import type {
  AnimationContextValue,
  ScrollToYOptions,
} from "./animation.types";
import type { NavSectionId } from "@/types/portfolio";

registerDoomsdayGsap();

export const AnimationContext = createContext<AnimationContextValue | null>(
  null,
);

function subscribeFineDesktop(callback: () => void): () => void {
  const mq = window.matchMedia(MOTION_CONFIG.breakpoints.desktopFinePointer);
  mq.addEventListener("change", callback);
  window.addEventListener("resize", callback, { passive: true });
  return () => {
    mq.removeEventListener("change", callback);
    window.removeEventListener("resize", callback);
  };
}

function getMotionTierSnapshot(reducedMotion: boolean) {
  return resolveMotionTier(reducedMotion);
}

export function AnimationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const fineDesktopKey = useSyncExternalStore(
    subscribeFineDesktop,
    () => getMotionTierSnapshot(reducedMotion),
    () => (reducedMotion ? "reduced" : "full"),
  );
  const motionTier = reducedMotion ? "reduced" : fineDesktopKey;

  const [preloaderComplete, setPreloaderCompleteState] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>("home");
  const [scrollLocked, setScrollLocked] = useState(true);

  const lenisRef = useRef<Lenis | null>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const lockKeysRef = useRef<Set<string>>(new Set(["preloader"]));

  const setScrollLock = useCallback((key: string, locked: boolean) => {
    const keys = lockKeysRef.current;
    const had = keys.has(key);
    if (locked && !had) {
      keys.add(key);
    } else if (!locked && had) {
      keys.delete(key);
    } else {
      return;
    }
    const nextLocked = keys.size > 0;
    setScrollLocked((prev) => (prev === nextLocked ? prev : nextLocked));
  }, []);

  const setPreloaderComplete = useCallback(
    (ready: boolean) => {
      setPreloaderCompleteState(ready);
      setScrollLock("preloader", !ready);
      if (ready) {
        scheduleScrollRefresh();
      }
    },
    [setScrollLock],
  );

  const registerPanels = useCallback((panels: (HTMLDivElement | null)[]) => {
    panelsRef.current = panels;
  }, []);

  const updateActiveSectionFromScroll = useCallback(() => {
    const panels = panelsRef.current;
    if (panels.length === 0) return;

    const probeY =
      window.scrollY +
      window.innerHeight * MOTION_CONFIG.thresholds.activeSectionProbeRatio;
    let offset = 0;
    let currentId: NavSectionId = NAV_ITEMS[0].id;

    for (let i = 0; i < NAV_ITEMS.length; i += 1) {
      const h = panels[i]?.offsetHeight ?? 0;
      if (probeY >= offset) {
        currentId = NAV_ITEMS[i].id;
      }
      offset += h;
    }

    setActiveSection((prev) => (prev === currentId ? prev : currentId));
  }, []);

  useEffect(() => {
    registerDoomsdayGsap();

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    const teardownLenis = () => {
      if (tick) {
        gsap.ticker.remove(tick);
        tick = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      lenisRef.current = null;
    };

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: MOTION_CONFIG.durations.lenisScroll,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;

      if (lockKeysRef.current.size > 0) {
        lenis.stop();
      }

      lenis.on("scroll", () => {
        ScrollTrigger.update();
        updateActiveSectionFromScroll();
      });

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const onWindowScroll = () => {
      updateActiveSectionFromScroll();
    };
    window.addEventListener("scroll", onWindowScroll, { passive: true });
    scheduleScrollRefresh();

    return () => {
      cancelScheduledScrollRefresh();
      window.removeEventListener("scroll", onWindowScroll);
      teardownLenis();
    };
  }, [reducedMotion, updateActiveSectionFromScroll]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (scrollLocked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [scrollLocked]);

  useEffect(() => {
    document.documentElement.dataset.motionTier = motionTier;
  }, [motionTier]);

  const scrollToY = useCallback(
    (targetY: number, options: ScrollToYOptions = {}) => {
      const { immediate = false, duration = MOTION_CONFIG.durations.lenisScroll } =
        options;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.start();
        lenisRef.current.scrollTo(targetY, {
          immediate,
          duration: immediate ? 0 : duration,
        });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: reducedMotion || immediate ? "auto" : "smooth",
        });
      }
    },
    [reducedMotion],
  );

  const scrollToSection = useCallback(
    (id: NavSectionId) => {
      const idx = NAV_ITEMS.findIndex((item) => item.id === id);
      if (idx < 0) return;

      setActiveSection(id);

      let targetY = 0;
      for (let i = 0; i < idx; i += 1) {
        targetY += panelsRef.current[i]?.offsetHeight ?? 0;
      }

      scrollToY(targetY);
    },
    [scrollToY],
  );

  const value = useMemo<AnimationContextValue>(
    () => ({
      reducedMotion,
      motionTier,
      preloaderComplete,
      activeSection,
      scrollLocked,
      setPreloaderComplete,
      setActiveSection,
      registerPanels,
      setScrollLock,
      scrollToSection,
      scrollToY,
      scheduleRefresh: scheduleScrollRefresh,
    }),
    [
      activeSection,
      motionTier,
      preloaderComplete,
      reducedMotion,
      registerPanels,
      scrollLocked,
      scrollToSection,
      scrollToY,
      setPreloaderComplete,
      setScrollLock,
    ],
  );

  return (
    <AnimationContext.Provider value={value}>
      {children}
    </AnimationContext.Provider>
  );
}
