import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";
import { Draggable } from "gsap/Draggable";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

let registered = false;

export function registerDoomsdayGsap(): void {
  if (registered) return;
  gsap.registerPlugin(
    ScrollTrigger,
    Observer,
    Draggable,
    MotionPathPlugin,
    SplitText,
    CustomEase,
    useGSAP,
  );
  if (typeof window !== "undefined") {
    CustomEase.create("doomsdayOut", "0.16, 1, 0.3, 1");
    CustomEase.create("doomsdaySwift", "0.77, 0, 0.175, 1");
  }
  registered = true;
}

export const DOOMSDAY_EASE = {
  out: "doomsdayOut",
  swift: "doomsdaySwift",
  expo: "expo.out",
  power: "power3.out",
} as const;
