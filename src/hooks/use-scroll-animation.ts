"use client";

import type React from "react";
import { useGSAP } from "@gsap/react";
import { registerDoomsdayGsap } from "@/animations/animation.config";
import type { MotionTier } from "@/animations/animation.types";
import { useAnimation } from "./use-animation";

export interface ScrollAnimationHelpers {
  reducedMotion: boolean;
  motionTier: MotionTier;
  scheduleRefresh: () => void;
}

/**
 * Reusable GSAP ScrollTrigger lifecycle hook bound cleanly to a React scope ref,
 * enforcing unified motion tiers and automatic GSAP context reversion on unmount/update.
 */
export function useScrollAnimation<T extends HTMLElement>(
  scopeRef: React.RefObject<T | null>,
  setup: (scope: T, helpers: ScrollAnimationHelpers) => void | (() => void),
  dependencies: unknown[] = [],
  options: { revertOnUpdate?: boolean } = {},
): ScrollAnimationHelpers {
  const { reducedMotion, motionTier, scheduleRefresh } = useAnimation();

  registerDoomsdayGsap();

  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;
      return setup(scope, { reducedMotion, motionTier, scheduleRefresh });
    },
    {
      scope: scopeRef,
      dependencies: [reducedMotion, motionTier, ...dependencies],
      revertOnUpdate: options.revertOnUpdate ?? true,
    },
  );

  return { reducedMotion, motionTier, scheduleRefresh };
}
