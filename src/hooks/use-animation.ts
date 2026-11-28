"use client";

import { useCallback, useContext } from "react";
import { AnimationContext } from "@/animations/AnimationProvider";
import {
  resolveMotionTier,
  scheduleScrollRefresh,
} from "@/animations/animation.config";
import type { AnimationContextValue } from "@/animations/animation.types";
import { useReducedMotion } from "./use-reduced-motion";

const NOOP = () => undefined;

/**
 * Accesses the shared AnimationProvider orchestration context with safe standalone
 * defaults when components are rendered isolated in tests.
 */
export function useAnimation(): AnimationContextValue {
  const ctx = useContext(AnimationContext);
  const reducedMotion = useReducedMotion();

  const fallbackScrollToY = useCallback(
    (targetY: number, options?: { immediate?: boolean }) => {
      window.scrollTo({
        top: targetY,
        behavior: reducedMotion || options?.immediate ? "auto" : "smooth",
      });
    },
    [reducedMotion],
  );

  if (ctx) return ctx;

  return {
    reducedMotion,
    motionTier: resolveMotionTier(reducedMotion),
    preloaderComplete: true,
    activeSection: "home",
    scrollLocked: false,
    setPreloaderComplete: NOOP,
    setActiveSection: NOOP,
    registerPanels: NOOP,
    setScrollLock: NOOP,
    scrollToSection: NOOP,
    scrollToY: fallbackScrollToY,
    scheduleRefresh: scheduleScrollRefresh,
  };
}
