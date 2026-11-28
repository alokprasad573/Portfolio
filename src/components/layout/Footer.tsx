"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { NavSectionId } from "@/types/portfolio";

interface FooterProps {
  onNavigateSection: (id: NavSectionId) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  return (
    <footer className="border-t border-bronze/60 bg-void px-5 py-7 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold text-gold">{PROFILE.callsign}</span>
          <span aria-hidden="true">{"//"}</span>
          <span>{PROFILE.name}</span>
          <span aria-hidden="true">{"//"}</span>
          <span>{PROFILE.role}</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigateSection("home")}
          className="inline-flex min-h-9 items-center gap-1.5 border border-bronze bg-obsidian px-3.5 py-1.5 text-silver transition-colors hover:border-gold hover:text-ink cursor-pointer"
        >
          <ArrowUp className="size-3.5 text-glow" aria-hidden="true" />
          RETURN TO TOP
        </button>
      </div>
    </footer>
  );
}
