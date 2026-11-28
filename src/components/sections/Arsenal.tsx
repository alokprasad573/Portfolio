"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Layers } from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  ALL_TECHNOLOGIES,
  TECHNOLOGY_CATEGORIES,
} from "@/data/technologies";
import { useAnimation } from "@/hooks/use-animation";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  animateArsenalCategoryGrid,
  createArsenalReveal,
  createSkillsMarquee,
  type ArsenalMarqueeHandle,
} from "@/animations/skills";
import { EditorialFrame } from "@/components/ui/EditorialFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Arsenal() {
  const { reducedMotion, scheduleRefresh } = useAnimation();
  const [selectedCategory, setSelectedCategory] = useState<string>(
    TECHNOLOGY_CATEGORIES[0]?.id ?? "frontend",
  );
  const [activeTechId, setActiveTechId] = useState<string>(
    ALL_TECHNOLOGIES[0]?.id ?? "react",
  );

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<ArsenalMarqueeHandle | null>(null);
  const hasUserFilteredRef = useRef(false);

  const visibleItems = useMemo(() => {
    if (selectedCategory === "all") return ALL_TECHNOLOGIES;
    return ALL_TECHNOLOGIES.filter((t) => t.categoryId === selectedCategory);
  }, [selectedCategory]);

  const activeTech = useMemo(
    () =>
      ALL_TECHNOLOGIES.find((t) => t.id === activeTechId) ??
      ALL_TECHNOLOGIES[0],
    [activeTechId],
  );

  const activeCatMeta = useMemo(
    () =>
      TECHNOLOGY_CATEGORIES.find((c) => c.id === activeTech.categoryId) ??
      TECHNOLOGY_CATEGORIES[0],
    [activeTech],
  );

  useScrollAnimation(sectionRef, (section, helpers) => {
    const ctx = createArsenalReveal(section, helpers.reducedMotion);
    return () => ctx.revert();
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const handle = createSkillsMarquee(viewport, track, reducedMotion);
    marqueeRef.current = handle;
    return () => {
      handle.kill();
      marqueeRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!hasUserFilteredRef.current) return;
    animateArsenalCategoryGrid(gridRef.current, reducedMotion);
    scheduleRefresh();
  }, [reducedMotion, scheduleRefresh, selectedCategory]);

  const handleCategorySelect = (categoryId: string) => {
    if (categoryId === selectedCategory) return;
    hasUserFilteredRef.current = true;
    setSelectedCategory(categoryId);
    const first =
      categoryId === "all"
        ? ALL_TECHNOLOGIES[0]
        : ALL_TECHNOLOGIES.find((t) => t.categoryId === categoryId);
    if (first) {
      setActiveTechId(first.id);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden bg-obsidian px-5 pt-22 pb-12 md:px-10 md:pt-24 md:pb-14"
    >
      {/* Brutalist tactical command chamber backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-22"
      >
        <Image
          src={PROFILE.arsenalBackdropSrc}
          alt={PROFILE.arsenalBackdropAlt}
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-void via-obsidian/84 to-void"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-8 md:space-y-10">
        <div data-arsenal-reveal>
          <SectionHeader
            indexNumber="02"
            eyebrow="ADVANCED TECHNOLOGY SYSTEMS"
            titlePrimary="TECHNOLOGY"
            titleAccent="ARSENAL"
            headingId="arsenal-heading"
            subtitle={`Drag the continuous systems conveyor or inspect any of ${ALL_TECHNOLOGIES.length} verified engineering systems across six domains.`}
          />
        </div>

        {/* Selected Module Telemetry Bar */}
        <div data-arsenal-reveal>
          <EditorialFrame
            accent="gold"
            label={activeCatMeta.clusterCode}
            className="p-5"
          >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center border border-gold/75 bg-void">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeTech.iconPath}
                  alt={activeTech.name}
                  className="size-7 object-contain"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-tech text-lg font-bold uppercase text-ink">
                    {activeTech.name}
                  </h3>
                  <span className="border border-gold/60 bg-deepgreen px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    {activeCatMeta.label}
                  </span>
                </div>
                <p className="mt-1 font-sans text-sm text-silver">
                  {activeTech.summary}
                </p>
              </div>
            </div>

            {activeTech.levelLabel && (
              <div className="inline-flex shrink-0 items-center gap-2 border border-bronze/75 bg-void px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-glow">
                <Layers className="size-3.5 text-gold" aria-hidden="true" />
                <span>{activeTech.levelLabel}</span>
              </div>
            )}
          </div>
          </EditorialFrame>
        </div>

        {/* Infinite GSAP + Draggable Horizontal Carousel */}
        <div data-arsenal-reveal className="space-y-2.5">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            <span>INFINITE SYSTEMS STREAM (DRAG OR HOVER TO INSPECT)</span>
            <span className="text-gold">{ALL_TECHNOLOGIES.length} MODULES ONLINE</span>
          </div>

          <div
            ref={viewportRef}
            className="relative overflow-hidden border border-bronze/65 bg-void/95 py-4 cursor-grab active:cursor-grabbing select-none"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-void to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-void to-transparent"
            />

            <div ref={trackRef} className="flex w-max items-center gap-3 px-4">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  aria-hidden={dupIdx === 1}
                  className="flex shrink-0 items-center gap-3"
                >
                  {ALL_TECHNOLOGIES.map((tech) => {
                    const isSelected = tech.id === activeTech.id;
                    return (
                      <button
                        key={`${dupIdx}-${tech.id}`}
                        type="button"
                        tabIndex={dupIdx === 1 ? -1 : 0}
                        onClick={() => setActiveTechId(tech.id)}
                        onMouseEnter={() => setActiveTechId(tech.id)}
                        className={`flex min-w-[190px] items-center gap-3 border px-4 py-3 text-left transition-colors cursor-pointer ${isSelected
                          ? "border-gold bg-deepgreen text-ink"
                          : "border-bronze/60 bg-obsidian text-silver hover:border-glow"
                          }`}
                      >
                        <span className="flex size-8 shrink-0 items-center justify-center border border-bronze/50 bg-void">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={tech.iconPath}
                            alt=""
                            className="size-5 object-contain"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-tech text-[11px] font-bold uppercase text-ink">
                            {tech.name}
                          </span>
                          <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-gold">
                            {tech.levelLabel ?? "VERIFIED"}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 6 Engineering Categories Filter Strip */}
        <div
          data-arsenal-reveal
          role="tablist"
          aria-label="Filter technology arsenal by engineering category"
          className="flex flex-wrap gap-2"
        >

          {TECHNOLOGY_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategorySelect(category.id)}
                className={`min-h-10 border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${active
                  ? "border-gold bg-deepgreen text-ink"
                  : "border-bronze/65 bg-void text-muted hover:border-gold hover:text-ink"
                  }`}
              >
                {category.label} ({category.items.length})
              </button>
            );
          })}
        </div>

        {/* Filtered Skill Matrix */}
        <div
          ref={gridRef}
          data-arsenal-reveal
          className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((tech) => {
            const isSelected = tech.id === activeTech.id;
            return (
              <button
                key={tech.id}
                type="button"
                data-skill-card
                onClick={() => setActiveTechId(tech.id)}
                className={`group flex flex-col justify-between gap-3 border p-4 text-left transition-colors cursor-pointer ${isSelected
                  ? "border-gold bg-deepgreen/75"
                  : "border-bronze/60 bg-panel/70 hover:border-gold hover:bg-panel"
                  }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center border border-bronze/65 bg-void">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={tech.iconPath}
                        alt=""
                        className="size-5 object-contain"
                      />
                    </span>
                    <span className="font-tech text-xs font-bold uppercase tracking-[0.06em] text-ink">
                      {tech.name}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    {tech.levelLabel ?? "VERIFIED"}
                  </span>
                </div>

                <p className="font-sans text-xs leading-relaxed text-silver">
                  {tech.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
