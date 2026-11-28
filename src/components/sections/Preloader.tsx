"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useAnimation } from "@/hooks/use-animation";
import { runPreloaderExit } from "@/animations/preloader";
import { DoomButton } from "@/components/ui/Button";

interface PreloaderProps {
  onReady: () => void;
  onUserEnter?: () => void;
}

const PRELOAD_IMAGES = [
  PROFILE.heroBackdropSrc,
  PROFILE.heroVideoPosterSrc,
  PROFILE.classifiedBackdropSrc,
  PROFILE.contactBackdropSrc,
  PROFILE.portraitSrc,
] as const;

export function Preloader({ onReady, onUserEnter }: PreloaderProps) {
  const { reducedMotion: prefersReduced } = useAnimation();
  const [progress, setProgress] = useState(0);
  const [entering, setEntering] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const enterBtnRef = useRef<HTMLButtonElement>(null);
  const exitedRef = useRef(false);
  const exitTlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (prefersReduced) {
      onReady();
      return;
    }

    let cancelled = false;
    let completedTasks = 0;
    const totalTasks = PRELOAD_IMAGES.length + 1;

    const advance = () => {
      if (cancelled) return;
      completedTasks += 1;
      const pct = Math.min(100, Math.round((completedTasks / totalTasks) * 100));
      setProgress(pct);
    };

    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(advance, advance);
    } else {
      advance();
    }

    PRELOAD_IMAGES.forEach((src) => {
      const img = new window.Image();
      img.onload = advance;
      img.onerror = advance;
      img.src = src;
      if (img.complete) {
        img.onload = null;
        img.onerror = null;
        advance();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [onReady, prefersReduced]);

  const readyToEnter = !prefersReduced && progress >= 100 && !dismissed;

  useEffect(() => {
    if (!readyToEnter || entering) return;
    const rafId = requestAnimationFrame(() => enterBtnRef.current?.focus());
    return () => cancelAnimationFrame(rafId);
  }, [entering, readyToEnter]);

  useEffect(() => {
    return () => {
      exitTlRef.current?.kill();
    };
  }, []);

  const handleEnter = () => {
    if (entering || exitedRef.current) return;
    exitedRef.current = true;
    setEntering(true);

    // Trigger media playback synchronously inside the user click gesture so
    // browsers allow unmuted Hero trailer audio from frame zero.
    onUserEnter?.();

    const overlay = overlayRef.current;
    if (!overlay) {
      onReady();
      setDismissed(true);
      return;
    }

    exitTlRef.current = runPreloaderExit(
      { overlay, innerContent: innerRef.current },
      false,
      () => {
        onReady();
        setDismissed(true);
      },
    );
  };

  if (prefersReduced || dismissed) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio experience launcher"
      className="fixed inset-0 z-[150] flex flex-col justify-between bg-void px-6 py-10 md:px-14 md:py-12"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="film-grain pointer-events-none absolute inset-0" />

      <div
        ref={innerRef}
        className="relative z-10 flex h-full w-full flex-col justify-between"
      >
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-steel">
          <span className="flex items-center gap-2 font-tech text-ink">
            <span className="size-1.5 bg-emerald" aria-hidden="true" />
            DOOMSDAY SYSTEM
          </span>
          <span className="text-gold">NODE // {PROFILE.callsign}</span>
        </div>

        <div className="mx-auto w-full max-w-2xl space-y-5">
          <div
            role="status"
            aria-live="polite"
            aria-label={
              readyToEnter
                ? "Portfolio ready. Click Launch Experience to enter with audio."
                : `Loading portfolio: ${progress}%`
            }
            className="space-y-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-glow">
              {readyToEnter ? "AUDIO-VISUAL SYSTEM READY" : "INITIALIZING EXPERIENCE"}
            </p>

            {/* Thin signature emerald & gold progress rail */}
            <div className="relative h-[2px] w-full overflow-hidden bg-forest">
              <div
                className="h-full w-full origin-left bg-gradient-to-r from-emerald via-glow to-gold transition-transform duration-2000 ease-out"
                style={{ transform: `scaleX(${Math.max(0.03, progress / 100)})` }}
              />
            </div>

            <div className="flex items-baseline justify-between font-mono text-xs uppercase tracking-[0.2em] text-silver">
              <span>
                {readyToEnter ? "TRANSMISSION STANDING BY" : "LOADING PORTFOLIO..."}
              </span>
              <span className="font-tech text-lg text-gold tabular-nums">
                {progress}%
              </span>
            </div>
          </div>

          {readyToEnter && (
            <div className="flex flex-col items-start gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <DoomButton
                ref={enterBtnRef}
                variant="primary"
                size="lg"
                disabled={entering}
                onClick={handleEnter}
                className="w-full sm:w-auto"
              >
                {/* <Volume2 className="size-4 text-gold" aria-hidden="true" /> */}
                <span>LAUNCH</span>
                <ChevronRight className="size-4 text-gold" aria-hidden="true" />
              </DoomButton>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                YOU CAN&apos;T EXPECT THIS
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-bronze/50 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <span>LATVERIAN COMMAND INTERFACE</span>
          <span>{PROFILE.name.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}
