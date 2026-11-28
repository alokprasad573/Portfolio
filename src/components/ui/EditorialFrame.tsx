"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface EditorialFrameProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  accent?: "gold" | "emerald" | "steel";
  label?: string;
  size?: "default" | "modal";
}

export function EditorialFrame({
  children,
  className,
  contentClassName,
  accent = "gold",
  label,
  size = "default",
}: EditorialFrameProps) {
  const cornerTone =
    accent === "emerald"
      ? "border-glow"
      : accent === "steel"
        ? "border-silver"
        : "border-gold";

  const isModal = size === "modal";

  const frameSizing = isModal
    ? "max-h-[88dvh] w-[min(92vw,38rem)] lg:w-fit lg:max-w-[min(92vw,66rem)]"
    : "";

  return (
    <div
      className={cn(
        "doom-panel flex flex-col",
        isModal && "overflow-hidden",
        frameSizing,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-0 left-0 z-20 size-2.5 border-t-2 border-l-2",
          cornerTone,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-0 right-0 z-20 size-2.5 border-t-2 border-r-2",
          cornerTone,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0 left-0 z-20 size-2.5 border-b-2 border-l-2",
          cornerTone,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0 right-0 z-20 size-2.5 border-b-2 border-r-2",
          cornerTone,
        )}
      />

      {label && (
        <div className="shrink-0 border-b border-bronze/60 bg-obsidian/95 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
          {label}
        </div>
      )}

      <div
        data-lenis-prevent={isModal ? true : undefined}
        className={cn(
          "min-h-0 flex-1",
          isModal && "overflow-y-auto overscroll-contain no-scrollbar",
          contentClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
