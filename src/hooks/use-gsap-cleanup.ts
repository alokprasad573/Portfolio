"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Registers a cleanup bucket for imperative GSAP timelines/tweens created
 * outside useGSAP (such as click-triggered transition timelines).
 */
export function useGsapCleanup() {
  const timelinesRef = useRef<Set<gsap.core.Animation>>(new Set());

  const trackAnimation = <T extends gsap.core.Animation>(anim: T): T => {
    timelinesRef.current.add(anim);
    return anim;
  };

  useEffect(() => {
    const bucket = timelinesRef.current;
    return () => {
      bucket.forEach((anim) => anim.kill());
      bucket.clear();
    };
  }, []);

  return { trackAnimation };
}
