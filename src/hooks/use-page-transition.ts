"use client";

import { useCallback, useRef } from "react";
import { useAnimation } from "./use-animation";

/**
 * Coordinates the opening curtain launch transition with synchronous Hero
 * audio activation during Preloader dismissal.
 */
export function usePageTransition() {
  const { reducedMotion, preloaderComplete, setPreloaderComplete } =
    useAnimation();
  const heroVideoElRef = useRef<HTMLVideoElement | null>(null);

  const registerHeroVideo = useCallback((el: HTMLVideoElement | null) => {
    heroVideoElRef.current = el;
  }, []);

  const unlockHeroAudioOnEnter = useCallback(() => {
    const video = heroVideoElRef.current;
    if (!video || reducedMotion) return;
    try {
      if (video.readyState >= 1) {
        video.currentTime = 0;
      }
    } catch {
      // Ignore seek before metadata settles.
    }
    video.defaultMuted = false;
    video.muted = false;
    video.volume = 0.85;
    void video.play().catch(() => {
      // Hero playback handler keeps visual fallback if playback cannot start yet.
    });
  }, [reducedMotion]);

  const markExperienceReady = useCallback(() => {
    setPreloaderComplete(true);
  }, [setPreloaderComplete]);

  return {
    preloaderComplete,
    reducedMotion,
    registerHeroVideo,
    unlockHeroAudioOnEnter,
    markExperienceReady,
  };
}
