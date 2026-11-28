"use client";

import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useAnimation } from "@/hooks/use-animation";
import { createTopNavigationScrollAnimation } from "@/animations/navigation";
import type { NavSectionId } from "@/types/portfolio";

export interface NavItem {
  id: NavSectionId;
  code: string;
  label: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", code: "00", label: "HOME" },
  { id: "about", code: "01", label: "ABOUT" },
  { id: "arsenal", code: "02", label: "ARSENAL" },
  { id: "projects", code: "03", label: "PROJECTS" },
  { id: "experience", code: "04", label: "EXPERIENCE" },
  { id: "activities", code: "05", label: "ACTIVITIES" },
  { id: "contact", code: "06", label: "CONTACT" },
] as const;

interface TopNavigationProps {
  activeSection: NavSectionId;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onNavigate: (id: NavSectionId) => void;
  toggleButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export function TopNavigation({
  activeSection,
  mobileOpen,
  onToggleMobile,
  onNavigate,
  toggleButtonRef,
}: TopNavigationProps) {
  const { reducedMotion: prefersReduced } = useAnimation();
  const headerRef = useRef<HTMLElement>(null);
  const syncVisibilityRef = useRef<((forceVisible: boolean) => void) | null>(
    null,
  );
  const [scrollVisible, setScrollVisible] = useState(false);

  const activeItem =
    NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;

      const controller = createTopNavigationScrollAnimation(
        header,
        prefersReduced,
        setScrollVisible,
      );
      syncVisibilityRef.current = controller.syncVisibility;

      return () => {
        syncVisibilityRef.current = null;
        controller.ctx.revert();
      };
    },
    { scope: headerRef, dependencies: [prefersReduced] },
  );

  useEffect(() => {
    syncVisibilityRef.current?.(mobileOpen);
  }, [mobileOpen]);

  const isInteractive = scrollVisible || mobileOpen;

  return (
    <header
      ref={headerRef}
      inert={!isInteractive}
      aria-hidden={!isInteractive}
      className="fixed inset-x-0 top-0 z-50 border-b border-bronze/60 bg-void/92 backdrop-blur-md opacity-0 invisible pointer-events-none"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        {/* Callsign & Sector Metadata */}
        <button
          type="button"
          data-top-nav-brand
          onClick={() => onNavigate("home")}
          aria-label="Return to Doomsday Home Hero"
          className="flex items-center gap-3 text-left cursor-pointer"
        >
          <span className="flex size-8 items-center justify-center border border-gold bg-deepgreen font-display text-sm tracking-wider text-ink">
            {PROFILE.monogram}
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-tech text-xs font-bold uppercase tracking-[0.2em] text-ink">
              {PROFILE.name}
            </span>
            <span className="mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
              <span className="size-1.5 bg-glow" aria-hidden="true" />
              {activeItem.code} {"//"} {activeItem.label}
            </span>
          </span>
        </button>

        {/* Desktop Minimal Editorial Navigation */}
        <nav
          aria-label="Primary portfolio navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-top-nav-item
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  isActive ? "text-ink" : "text-muted hover:text-gold"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] bg-glow transition-transform duration-300 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Metadata & Mobile Menu Button */}
        <div data-top-nav-meta className="flex items-center gap-4">
          <div className="hidden items-center gap-2 border border-bronze/70 bg-obsidian px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-silver sm:flex">
            {/* 1% Marvel Red high-intent indicator */}
            <span className="size-1.5 bg-emerald" aria-hidden="true" />
            <span>STATUS: {PROFILE.status}</span>
          </div>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={onToggleMobile}
            aria-expanded={mobileOpen}
            aria-controls="doomsday-mobile-menu"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex min-h-10 min-w-10 items-center justify-center gap-2 border border-bronze bg-obsidian px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-silver transition-colors hover:border-gold hover:text-ink lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
            <span>MENU</span>
          </button>
        </div>
      </div>
    </header>
  );
}
