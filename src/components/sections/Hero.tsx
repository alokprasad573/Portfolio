"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { ChevronRight, Volume2, VolumeX } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { registerDoomsdayGsap } from "@/animations/animation.config";
import { useAnimation } from "@/hooks/use-animation";
import {
  createHeroScrollStopTrigger,
  createHeroTimeline,
} from "@/animations/hero";
import { DoomButton } from "@/components/ui/Button";

registerDoomsdayGsap();

interface HeroProps {
  onVideoElement?: (video: HTMLVideoElement | null) => void;
  preloaderComplete: boolean;
  isActive?: boolean;
  onEnterExperience: () => void;
}

export function Hero({
  onVideoElement,
  preloaderComplete,
  isActive = true,
  onEnterExperience,
}: HeroProps) {
  const { reducedMotion: prefersReduced } = useAnimation();
  const [isMuted, setIsMuted] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasSyncedStartRef = useRef(false);
  const manualMuteRef = useRef(false);
  const scrollStoppedRef = useRef(false);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const designationRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const hudStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onVideoElement?.(prefersReduced ? null : videoRef.current);
    return () => {
      onVideoElement?.(null);
    };
  }, [onVideoElement, prefersReduced]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReduced) return;

    let unlockAttached = false;
    const removeUnlock = () => {
      if (!unlockAttached) return;
      unlockAttached = false;
      window.removeEventListener("pointerdown", handleFirstGesture, true);
      window.removeEventListener("keydown", handleFirstGesture, true);
    };

    const handleFirstGesture = () => {
      removeUnlock();
      if (
        manualMuteRef.current ||
        scrollStoppedRef.current ||
        !isActive ||
        video.ended
      ) {
        return;
      }
      video.defaultMuted = false;
      video.muted = false;
      video.volume = 0.85;
      setIsMuted(false);
      void video.play().catch(() => {});
    };

    const attachUnlock = () => {
      if (unlockAttached) return;
      unlockAttached = true;
      window.addEventListener("pointerdown", handleFirstGesture, {
        capture: true,
        passive: true,
      });
      window.addEventListener("keydown", handleFirstGesture, {
        capture: true,
        passive: true,
      });
    };

    const attemptUnmutedPlay = async () => {
      if (
        !preloaderComplete ||
        !isActive ||
        scrollStoppedRef.current ||
        video.ended
      ) {
        video.pause();
        return;
      }

      if (!hasSyncedStartRef.current) {
        hasSyncedStartRef.current = true;
        // Skip rewind if Preloader button click already started unmuted playback.
        if (video.paused && video.currentTime < 0.1) {
          try {
            if (video.readyState >= 1) {
              video.currentTime = 0;
            }
          } catch {
            // Ignore seek failure before metadata settles.
          }
        }
      }

      const targetMuted = manualMuteRef.current;
      video.defaultMuted = false;
      video.muted = targetMuted;
      if (!targetMuted) {
        video.volume = 0.85;
      }

      if (!video.paused) {
        setIsMuted(video.muted);
        return;
      }

      try {
        await video.play();
      } catch {
        // Fallback if browser policy intervened prior to gesture.
        if (!manualMuteRef.current) {
          video.muted = true;
          setIsMuted(true);
          void video.play().catch(() => {});
          attachUnlock();
        }
      }
    };

    const scrollCtx = createHeroScrollStopTrigger(
      () => {
        scrollStoppedRef.current = true;
        video.pause();
      },
      () => {
        scrollStoppedRef.current = false;
        void attemptUnmutedPlay();
      },
    );

    return () => {
      removeUnlock();
      scrollCtx.revert();
    };
  }, [isActive, preloaderComplete, prefersReduced]);

  const handleToggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    manualMuteRef.current = nextMuted;
    video.defaultMuted = false;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 0.85;
      if (!scrollStoppedRef.current && !video.ended) {
        void video.play().catch(() => {});
      }
    }
    setIsMuted(nextMuted);
  };

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || !preloaderComplete) return;

      const ctx = createHeroTimeline(
        {
          root,
          crimsonGlow: glowRef.current,
          backdropImage: backdropRef.current,
          headlineContainer: headlineRef.current,
          nameElement: nameRef.current,
          designationBlock: designationRef.current,
          actionRow: ctaRef.current,
          hudStrip: hudStripRef.current,
        },
        prefersReduced,
      );

      return () => ctx.revert();
    },
    { scope: rootRef, dependencies: [preloaderComplete, prefersReduced] },
  );

  return (
    <section
      ref={rootRef}
      id="home"
      aria-labelledby="hero-headline"
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-void px-5 pt-24 pb-8 md:px-10 md:pt-28 md:pb-10"
    >
      {/* Parallax Doomsday Cinematic Trailer Backdrop */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        {prefersReduced ? (
          <Image
            src={PROFILE.heroBackdropSrc}
            alt={PROFILE.heroBackdropAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center md:object-right"
          />
        ) : (
          <video
            ref={videoRef}
            aria-hidden="true"
            playsInline
            loop
            preload={preloaderComplete ? "auto" : "metadata"}
            poster={PROFILE.heroVideoPosterSrc}
            className="h-full w-full object-cover object-center md:object-right"
          >
            <source src={PROFILE.heroVideoWebmSrc} type="video/webm" />
            <source src={PROFILE.heroVideoMp4Src} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Atmospheric Emerald Glow & Void Contrast Gradient */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 72% 44%, rgba(40, 97, 60, 0.36) 0%, rgba(20, 37, 27, 0.24) 38%, transparent 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-void via-void/84 to-void/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 bg-gradient-to-t from-void via-void/88 to-transparent"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 z-0"
      />

      {/* Foreground Typographic Composition */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-col items-start gap-7 py-6">
        <div className="inline-flex items-center gap-3 border-l-2 border-gold bg-obsidian/85 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-silver">
          {/* 1% Marvel Red high-intent pip */}
          <span className="size-1.5 bg-emerald" aria-hidden="true" />
          <span>00 // DOOMSDAY BREACH LOG</span>
        </div>

        {/* Monumental Opening Statement */}
        <h1
          ref={headlineRef}
          id="hero-headline"
          className="font-display text-[clamp(3.1rem,8.8vw,7.4rem)] leading-[0.89] tracking-[0.015em] text-ink uppercase"
        >
          <span className="block">THE WORLD IS</span>
          <span className="block">NOT WHAT IT</span>
          <span className="block text-glow">USED TO BE.</span>
        </h1>

        {/* Masked Operator Callsign & Role */}
        <div className="space-y-4">
          <div
            ref={nameRef}
            className="inline-flex flex-wrap items-baseline gap-4 border-l-2 border-gold pl-4"
          >
            <span className="font-display text-4xl tracking-[0.06em] text-ink uppercase md:text-5xl">
              {PROFILE.name}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-gold">
              {"//"} {PROFILE.callsign}
            </span>
          </div>

          <div ref={designationRef} className="space-y-2">
            <p className="font-tech text-xs font-bold uppercase tracking-[0.3em] text-gold md:text-sm">
              {PROFILE.role}
            </p>
            <p className="max-w-xl font-mono text-xs leading-relaxed uppercase tracking-[0.16em] text-silver md:text-sm">
              BUILDING USER-FOCUSED
              <br />
              DIGITAL PRODUCTS.
            </p>
          </div>
        </div>

        {/* Primary CTA Trigger & Audio Control */}
        <div
          ref={ctaRef}
          className="flex flex-wrap items-center gap-3.5 pt-2"
        >
          <DoomButton variant="primary" size="lg" onClick={onEnterExperience}>
            <span>ENTER EXPERIENCE</span>
            <ChevronRight className="size-4 text-gold" aria-hidden="true" />
          </DoomButton>
          {!prefersReduced && (
            <DoomButton
              variant="outline"
              size="lg"
              onClick={handleToggleSound}
              aria-pressed={!isMuted}
              aria-label={isMuted ? "Enable trailer audio" : "Mute trailer audio"}
              className="border-bronze/90 bg-obsidian/90"
            >
              {isMuted ? (
                <>
                  <VolumeX className="size-4 text-muted" aria-hidden="true" />
                  <span>SOUND: OFF</span>
                </>
              ) : (
                <>
                  <Volume2 className="size-4 text-glow" aria-hidden="true" />
                  <span className="text-ink">SOUND: ON</span>
                </>
              )}
            </DoomButton>
          )}
        </div>
      </div>

      {/* Bottom Technical HUD Telemetry Bar */}
      <div
        ref={hudStripRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-bronze/60 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
      >
        <div className="flex flex-wrap items-center gap-5">
          <span>
            SECTOR: <strong className="text-silver">{PROFILE.location}</strong>
          </span>
          <span>
            ARCHIVE:{" "}
            <strong className="text-gold">
              0{PROJECTS.length} CLASSIFIED MISSIONS
            </strong>
          </span>
        </div>
        <span className="flex items-center gap-2 text-silver">
          <span className="size-1.5 bg-glow" aria-hidden="true" />
          {PROFILE.availability}
        </span>
      </div>
    </section>
  );
}
