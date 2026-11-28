import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MOTION_CONFIG,
  registerDoomsdayGsap,
} from "./animation.config";

registerDoomsdayGsap();

export interface HorizontalGalleryOptions {
  section: HTMLElement;
  viewport: HTMLElement;
  track: HTMLElement;
  progressBar: HTMLElement | null;
  reducedMotion: boolean;
  onActiveCardChange?: (index: number) => void;
}

export interface HorizontalGalleryHandle {
  scrollToCard: (index: number) => number | null;
  revert: () => void;
}

/**
 * Drives the GSAP Horizontal Scrolling Gallery synchronized inside the outer
 * `[data-projects-runway]` panel (owned by `layered-pinning.ts` with a single pin).
 *
 * Per-card image parallax (`containerAnimation`) runs strictly on Tier 1 desktop
 * fine-pointer viewports to preserve 60fps scrolling on mobile hardware.
 */
export function createHorizontalProjectsGallery({
  section,
  viewport,
  track,
  progressBar,
  reducedMotion,
  onActiveCardChange,
}: HorizontalGalleryOptions): HorizontalGalleryHandle {
  registerDoomsdayGsap();

  const runway = section.closest<HTMLElement>("[data-projects-runway]");
  let mainTrigger: ScrollTrigger | null = null;
  let lastReportedIdx = -1;

  const getScrollDistance = () =>
    Math.max(0, track.scrollWidth - viewport.clientWidth);

  const syncRunwayHeight = () => {
    if (!runway) return;
    if (reducedMotion) {
      runway.style.height = "";
      return;
    }
    const dist = getScrollDistance();
    runway.style.height = `${window.innerHeight + dist}px`;
  };

  syncRunwayHeight();

  const ctx = gsap.context(() => {
    const cards = Array.from(
      track.querySelectorAll<HTMLElement>("[data-gallery-card]"),
    );

    if (reducedMotion || cards.length === 0) {
      gsap.set(track, { clearProps: "transform" });
      if (runway) runway.style.height = "";
      return;
    }

    const dist = getScrollDistance();
    if (dist <= 8) {
      gsap.set(track, { x: 0 });
      if (progressBar) {
        gsap.set(progressBar, { scaleX: 1, transformOrigin: "left center" });
      }
      return;
    }

    const triggerEl = runway ?? section;

    const horizontalTween = gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: "none",
      force3D: true,
      scrollTrigger: {
        trigger: triggerEl,
        start: "top top",
        end: () => `+=${Math.max(1, getScrollDistance())}`,
        scrub: true,
        refreshPriority: MOTION_CONFIG.projects.refreshPriority,
        invalidateOnRefresh: true,
        onRefreshInit: syncRunwayHeight,
        onUpdate: (self) => {
          if (progressBar) {
            gsap.set(progressBar, {
              scaleX: Math.max(0.06, self.progress),
              transformOrigin: "left center",
            });
          }

          if (onActiveCardChange && cards.length > 0) {
            const idx = Math.min(
              cards.length - 1,
              Math.max(0, Math.round(self.progress * (cards.length - 1))),
            );
            if (idx !== lastReportedIdx) {
              lastReportedIdx = idx;
              onActiveCardChange(idx);
            }
          }
        },
      },
    });

    mainTrigger = horizontalTween.scrollTrigger ?? null;

    // Gate per-card containerAnimation parallax strictly to desktop fine-pointer devices
    const mm = gsap.matchMedia();
    mm.add(MOTION_CONFIG.breakpoints.desktopFinePointer, () => {
      cards.forEach((card) => {
        const image = card.querySelector<HTMLElement>("[data-gallery-image]");
        if (!image) return;

        gsap.fromTo(
          image,
          { xPercent: -MOTION_CONFIG.distances.galleryImageXPercent, scale: 1.1 },
          {
            xPercent: MOTION_CONFIG.distances.galleryImageXPercent,
            scale: 1.1,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left right",
              end: "right left",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });
  }, section);

  return {
    scrollToCard: (index: number) => {
      const cards = track.querySelectorAll<HTMLElement>("[data-gallery-card]");
      if (!mainTrigger || cards.length <= 1) return null;
      const clamped = Math.max(0, Math.min(cards.length - 1, index));
      const ratio = clamped / (cards.length - 1);
      return mainTrigger.start + (mainTrigger.end - mainTrigger.start) * ratio;
    },
    revert: () => {
      ctx.revert();
      if (runway) {
        runway.style.height = "";
      }
    },
  };
}
