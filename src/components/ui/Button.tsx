"use client";

import React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface DoomButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "border border-gold/80 bg-deepgreen text-ink hover:border-glow hover:bg-emerald shadow-[0_0_24px_rgba(40,97,60,0.34)]",
  secondary:
    "border border-bronze bg-panel text-silver hover:border-gold hover:text-ink",
  outline:
    "border border-bronze bg-transparent text-silver hover:border-glow hover:text-ink",
  ghost:
    "border border-transparent bg-transparent text-muted hover:bg-panel hover:text-ink",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 py-1.5 text-[11px]",
  md: "min-h-11 px-5 py-2.5 text-xs",
  lg: "min-h-12 px-7 py-3 text-xs",
};

export const DoomButton = React.forwardRef<HTMLButtonElement, DoomButtonProps>(
  (
    { className, variant = "primary", size = "md", type = "button", ...props },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.18em] transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 cursor-pointer select-none",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  ),
);
DoomButton.displayName = "DoomButton";
