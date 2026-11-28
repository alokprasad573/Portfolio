import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { registerDoomsdayGsap } from "./animation.config";
import {
  animateFilteredCollection,
  createScrollReveal,
} from "./animation.variants";

registerDoomsdayGsap();

export interface ArsenalMarqueeHandle {
  pause: () => void;
  resume: () => void;
  kill: () => void;
}

export function createArsenalReveal(
  section: HTMLElement,
  reducedMotion: boolean,
): gsap.Context {
  return createScrollReveal(section, {
    selector: "[data-arsenal-reveal]",
    reducedMotion,
  });
}

/**
 * Drives the continuous infinite systems marquee via GSAP ticker + Draggable.
 */
export function createSkillsMarquee(
  viewport: HTMLElement,
  track: HTMLElement,
  reducedMotion: boolean,
): ArsenalMarqueeHandle {
  registerDoomsdayGsap();

  if (reducedMotion) {
    gsap.set(track, { x: 0, clearProps: "transform" });
    return {
      pause: () => undefined,
      resume: () => undefined,
      kill: () => undefined,
    };
  }

  let halfWidth = track.scrollWidth / 2 || 1;
  const wrapX = (x: number) => {
    const mod = x % halfWidth;
    return mod > 0 ? mod - halfWidth : mod;
  };

  const proxy = document.createElement("div");
  let offsetX = 0;
  let paused = false;
  let inView = false;

  const updateWidth = () => {
    halfWidth = track.scrollWidth / 2 || 1;
  };

  const resizeObserver = new ResizeObserver(updateWidth);
  resizeObserver.observe(track);

  const io = new IntersectionObserver(
    (entries) => {
      inView = entries[0]?.isIntersecting ?? true;
    },
    { rootMargin: "120px" },
  );
  io.observe(viewport);

  const tick = (_time: number, deltaMs: number) => {
    if (paused || !inView) return;
    offsetX = wrapX(offsetX - (deltaMs / 1000) * 58);
    gsap.set(track, { x: offsetX, force3D: true });
  };

  gsap.ticker.add(tick);

  const draggables = Draggable.create(proxy, {
    type: "x",
    trigger: viewport,
    allowNativeTouchScrolling: true,
    onPress() {
      paused = true;
      gsap.set(proxy, { x: offsetX });
    },
    onDrag() {
      offsetX = wrapX(this.x);
      gsap.set(track, { x: offsetX, force3D: true });
    },
    onRelease() {
      paused = false;
    },
  });

  const onEnter = () => {
    paused = true;
  };
  const onLeave = () => {
    paused = false;
  };

  viewport.addEventListener("pointerenter", onEnter);
  viewport.addEventListener("pointerleave", onLeave);

  return {
    pause: () => {
      paused = true;
    },
    resume: () => {
      paused = false;
    },
    kill: () => {
      gsap.ticker.remove(tick);
      draggables.forEach((d) => d.kill());
      resizeObserver.disconnect();
      io.disconnect();
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointerleave", onLeave);
    },
  };
}

export function animateArsenalCategoryGrid(
  grid: HTMLElement | null,
  reducedMotion: boolean,
): void {
  animateFilteredCollection(grid, "[data-skill-card]", reducedMotion);
}
