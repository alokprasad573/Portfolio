"use client";

import React, { useEffect, useRef } from "react";
import { ChevronRight, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useAnimation } from "@/hooks/use-animation";
import { createMobileMenuTimeline } from "@/animations/navigation";
import { NAV_ITEMS } from "./TopNavigation";
import type { NavSectionId } from "@/types/portfolio";

interface MobileDrawerProps {
  open: boolean;
  activeSection: NavSectionId;
  onClose: () => void;
  onSelectSection: (id: NavSectionId) => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileDrawer({
  open,
  activeSection,
  onClose,
  onSelectSection,
  returnFocusRef,
}: MobileDrawerProps) {
  const { reducedMotion: prefersReduced } = useAnimation();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const el = drawerRef.current;
    if (!el) return;
    tlRef.current = createMobileMenuTimeline(el, prefersReduced);
    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!tlRef.current) return;
    if (open) {
      tlRef.current.play(0);
    } else {
      tlRef.current.reverse();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const el = drawerRef.current;
    if (!el) return;

    const rafId = requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        requestAnimationFrame(() => returnFocusRef.current?.focus());
        return;
      }

      if (e.key !== "Tab") return;
      const focusables = Array.from(
        el.querySelectorAll<HTMLElement>(
          "button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])",
        ),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, returnFocusRef]);

  return (
    <div
      ref={drawerRef}
      id="doomsday-mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation drawer"
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-[90] flex flex-col justify-between bg-void/98 px-6 pt-20 pb-10 opacity-0 backdrop-blur-lg lg:hidden ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <div className="flex items-center justify-between border-b border-bronze/60 pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          DOOMSDAY SYSTEM // DIRECTORY
        </span>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={() => {
            onClose();
            requestAnimationFrame(() => returnFocusRef.current?.focus());
          }}
          aria-label="Close navigation menu"
          className="inline-flex size-10 items-center justify-center border border-bronze bg-obsidian text-ink hover:border-gold cursor-pointer"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile sections" className="my-auto flex flex-col gap-2.5">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-mobile-nav-item
              onClick={() => onSelectSection(item.id)}
              className={`flex items-center justify-between border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                isActive
                  ? "border-gold bg-deepgreen text-ink"
                  : "border-bronze/60 bg-obsidian text-silver hover:border-glow"
              }`}
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-gold">
                  {item.code}
                </span>
                <span className="font-display text-2xl tracking-[0.04em] uppercase">
                  {item.label}
                </span>
              </span>
              <ChevronRight className="size-4 text-steel" aria-hidden="true" />
            </button>
          );
        })}
      </nav>

      <div className="border-t border-bronze/60 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        {PROFILE.callsign} {"//"} {PROFILE.name} — {PROFILE.location}
      </div>
    </div>
  );
}
