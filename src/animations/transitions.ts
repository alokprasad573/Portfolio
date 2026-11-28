import type gsap from "gsap";
import { createScrollReveal } from "./animation.variants";

export { animateDialogEntrance, createScrollReveal } from "./animation.variants";

/**
 * Reveals an array of elements once their container enters the viewport,
 * backed by the centralized `createScrollReveal` orchestration primitive.
 */
export function revealOnScroll(
  container: HTMLElement,
  selector: string,
  reducedMotion: boolean,
): gsap.Context {
  return createScrollReveal(container, { selector, reducedMotion });
}
