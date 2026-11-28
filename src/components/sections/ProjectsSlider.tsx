"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Maximize2,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { registerDoomsdayGsap } from "@/animations/animation.config";
import { useAnimation } from "@/hooks/use-animation";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  createHorizontalProjectsGallery,
  type HorizontalGalleryHandle,
} from "@/animations/projects";
import {
  animateDialogEntrance,
  createScrollReveal,
} from "@/animations/transitions";
import { DoomButton } from "@/components/ui/Button";
import { EditorialFrame } from "@/components/ui/EditorialFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

registerDoomsdayGsap();

const CATEGORIES: readonly ProjectCategory[] = [
  "All",
  "Featured",
  "AI / CV",
  "Security",
  "Full Stack",
];

interface ProjectsSliderProps {
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  modalProjectId: string | null;
  onModalProjectChange: (projectId: string | null) => void;
}

export function ProjectsSlider({
  activeIndex,
  onActiveIndexChange,
  modalProjectId,
  onModalProjectChange,
}: ProjectsSliderProps) {
  const { reducedMotion: prefersReduced, scrollToY, scheduleRefresh } =
    useAnimation();

  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [filteredActivePos, setFilteredActivePos] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const galleryHandleRef = useRef<HorizontalGalleryHandle | null>(null);
  const modalBackdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const onActiveIndexChangeRef = useRef(onActiveIndexChange);
  useEffect(() => {
    onActiveIndexChangeRef.current = onActiveIndexChange;
  }, [onActiveIndexChange]);

  const filteredEntries = useMemo(() => {
    return PROJECTS.map((project, globalIdx) => ({ project, globalIdx })).filter(
      ({ project }) => {
        if (selectedCategory === "All") return true;
        if (selectedCategory === "Featured") return project.featured;
        return project.category === selectedCategory;
      },
    );
  }, [selectedCategory]);

  const safePos = Math.min(
    filteredActivePos,
    Math.max(0, filteredEntries.length - 1),
  );

  const currentProject: ProjectItem =
    filteredEntries[safePos]?.project ?? PROJECTS[activeIndex] ?? PROJECTS[0];

  const modalProject = useMemo(
    () =>
      modalProjectId
        ? PROJECTS.find((p) => p.id === modalProjectId) ?? null
        : null,
    [modalProjectId],
  );

  useScrollAnimation(sectionRef, (section, helpers) => {
    const ctx = createScrollReveal(section, {
      selector: "[data-projects-reveal]",
      reducedMotion: helpers.reducedMotion,
    });
    return () => ctx.revert();
  });

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const handle = createHorizontalProjectsGallery({
      section,
      viewport,
      track,
      progressBar: progressBarRef.current,
      reducedMotion: prefersReduced,
      onActiveCardChange: (localIdx) => {
        setFilteredActivePos(localIdx);
        const globalIdx = filteredEntries[localIdx]?.globalIdx;
        if (typeof globalIdx === "number") {
          onActiveIndexChangeRef.current(globalIdx);
        }
      },
    });
    galleryHandleRef.current = handle;
    scheduleRefresh();

    return () => {
      handle.revert();
      galleryHandleRef.current = null;
    };
  }, [filteredEntries, prefersReduced, scheduleRefresh]);

  const jumpToCard = useCallback(
    (localIdx: number) => {
      const clamped = Math.max(
        0,
        Math.min(filteredEntries.length - 1, localIdx),
      );
      setFilteredActivePos(clamped);
      const globalIdx = filteredEntries[clamped]?.globalIdx;
      if (typeof globalIdx === "number") {
        onActiveIndexChange(globalIdx);
      }

      const targetScrollY = galleryHandleRef.current?.scrollToCard(clamped);
      if (typeof targetScrollY === "number") {
        scrollToY(targetScrollY);
      }
    },
    [filteredEntries, onActiveIndexChange, scrollToY],
  );

  const handleCategoryClick = (category: ProjectCategory) => {
    if (category === selectedCategory) return;

    const startY = galleryHandleRef.current?.scrollToCard(0);
    if (typeof startY === "number" && window.scrollY > startY) {
      scrollToY(startY, { immediate: true });
    }

    setSelectedCategory(category);
    setFilteredActivePos(0);

    const firstMatch = PROJECTS.findIndex((p) => {
      if (category === "All") return true;
      if (category === "Featured") return p.featured;
      return p.category === category;
    });
    if (firstMatch >= 0) {
      onActiveIndexChange(firstMatch);
    }
  };

  useEffect(() => {
    if (!modalProject) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const animCtx = animateDialogEntrance(
      modalBackdropRef.current,
      modalRef.current,
      prefersReduced,
    );
    const rafId = requestAnimationFrame(() =>
      closeModalBtnRef.current?.focus(),
    );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onModalProjectChange(null);
        return;
      }
      if (e.key !== "Tab" || !modalRef.current) return;

      const focusables = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
      animCtx.revert();
      prevFocusRef.current?.focus();
    };
  }, [modalProject, onModalProjectChange, prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className={`relative flex flex-col justify-between overflow-hidden bg-void px-5 pt-20 pb-5 md:px-10 md:pt-22 md:pb-6 ${
        prefersReduced ? "min-h-dvh" : "h-dvh"
      }`}
    >
      {/* Dynamic dark graded screenshot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.06] transition-opacity duration-500"
      >
        <Image
          src={currentProject.screenshot}
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-top scale-105 contrast-125 grayscale"
        />
      </div>
      <div
        aria-hidden="true"
        className="vignette-heavy pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-5">
        {/* Header & Category Filter Strip */}
        <div
          data-projects-reveal
          className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div className="flex-1">
            <SectionHeader
              indexNumber="03"
              eyebrow="CLASSIFIED MISSION ARCHIVE // SCROLL TO EXPLORE"
              titlePrimary="CLASSIFIED"
              titleAccent="MISSIONS"
              headingId="projects-heading"
            />
          </div>

          <div
            role="group"
            aria-label="Filter projects by track"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCategoryClick(category)}
                  className={`min-h-9 border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    active
                      ? "border-gold bg-deepgreen text-ink"
                      : "border-bronze/65 bg-obsidian text-muted hover:border-gold hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Scrolling Gallery Viewport */}
        <div
          ref={viewportRef}
          data-projects-reveal
          aria-label="Horizontal scrolling projects gallery"
          className="w-full overflow-hidden"
        >
          <div
            ref={trackRef}
            className={
              prefersReduced
                ? "grid grid-cols-1 gap-6 md:grid-cols-2"
                : "flex w-max items-stretch gap-5 pr-6 md:gap-7 md:pr-12"
            }
          >
            {filteredEntries.map(({ project }, localIdx) => {
              const isFocused = localIdx === safePos;
              return (
                <article
                  key={project.id}
                  data-gallery-card
                  className={
                    prefersReduced
                      ? "w-full"
                      : "w-[86vw] shrink-0 sm:w-[66vw] md:w-[52vw] lg:w-[42vw] xl:w-[38vw]"
                  }
                >
                  <EditorialFrame
                    accent={localIdx % 2 === 0 ? "gold" : "emerald"}
                    label={`MISSION ${project.indexLabel} // ${project.visualIdentityLabel}`}
                    className={`h-full p-4 transition-colors duration-300 md:p-5 ${
                      isFocused ? "border-gold/90" : ""
                    }`}
                    contentClassName="flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {/* Parallax Gallery Visual Frame */}
                      <div className="group relative h-36 w-full overflow-hidden border border-bronze/75 bg-void sm:h-44 lg:h-48 xl:h-52">
                        <div
                          data-gallery-image
                          className="relative h-full w-full"
                        >
                          <Image
                            src={project.screenshot}
                            alt={`${project.name} production interface screenshot`}
                            fill
                            sizes="(max-width: 768px) 88vw, 44vw"
                            className="object-cover object-top"
                            priority={project.indexLabel === "001"}
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent"
                        />

                        <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between">
                          <span className="border border-gold/65 bg-void/85 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-glow">
                            {project.categoryLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => onModalProjectChange(project.id)}
                            className="inline-flex items-center gap-1.5 border border-bronze/80 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-silver transition-colors hover:border-gold hover:text-ink cursor-pointer"
                          >
                            <Maximize2
                              className="size-3 text-glow"
                              aria-hidden="true"
                            />
                            DOSSIER
                          </button>
                        </div>
                      </div>

                      {/* Editorial Card Copy */}
                      <div className="relative space-y-2">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2 right-0 select-none font-display text-6xl leading-none text-gold/[0.07]"
                        >
                          {project.indexLabel}
                        </span>

                        <h3 className="font-display text-2xl leading-[0.95] tracking-[0.02em] text-ink uppercase md:text-3xl">
                          {project.name}
                        </h3>
                        <p className="line-clamp-2 font-tech text-[11px] uppercase tracking-[0.12em] text-gold">
                          {project.positioning}
                        </p>
                        <p className="hidden font-sans text-xs leading-relaxed text-silver sm:line-clamp-2">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 border-t border-bronze/45 pt-3">
                      <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        {project.stack.slice(0, 5).join(" / ")}
                      </p>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 border border-gold/80 bg-deepgreen px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-glow hover:bg-emerald"
                        >
                          VIEW PROJECT
                          <ExternalLink
                            className="size-3 text-gold"
                            aria-hidden="true"
                          />
                        </a>

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 border border-bronze bg-panel px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-silver transition-colors hover:border-gold hover:text-ink"
                        >
                          <Github
                            className="size-3 text-glow"
                            aria-hidden="true"
                          />
                          SOURCE
                        </a>

                        <DoomButton
                          size="sm"
                          variant="outline"
                          onClick={() => onModalProjectChange(project.id)}
                        >
                          INTEL
                        </DoomButton>
                      </div>
                    </div>
                  </EditorialFrame>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Gallery Telemetry & Quick-Jump Bar */}
        <div className="space-y-2.5">
          <div className="flex flex-col gap-3 border border-bronze/65 bg-obsidian/95 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <DoomButton
                size="sm"
                variant="secondary"
                aria-label="Scroll to previous mission"
                disabled={safePos <= 0}
                onClick={() => jumpToCard(safePos - 1)}
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
                PREV
              </DoomButton>

              <DoomButton
                size="sm"
                variant="secondary"
                aria-label="Scroll to next mission"
                disabled={safePos >= filteredEntries.length - 1}
                onClick={() => jumpToCard(safePos + 1)}
              >
                NEXT
                <ChevronRight className="size-4" aria-hidden="true" />
              </DoomButton>

              <span className="pl-2 font-mono text-xs uppercase tracking-[0.2em] text-gold tabular-nums">
                {String(safePos + 1).padStart(2, "0")} /{" "}
                {String(filteredEntries.length).padStart(2, "0")}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Mission sequence quick jump"
              className="hidden flex-wrap gap-1.5 sm:flex"
            >
              {filteredEntries.map(({ project }, localIdx) => {
                const isSelected = localIdx === safePos;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Jump to mission ${project.indexLabel}: ${project.name}`}
                    onClick={() => jumpToCard(localIdx)}
                    className={`min-h-8 min-w-9 border px-2 font-mono text-[11px] transition-colors cursor-pointer ${
                      isSelected
                        ? "border-gold bg-deepgreen font-bold text-ink"
                        : "border-bronze/60 bg-void text-muted hover:border-gold hover:text-ink"
                    }`}
                  >
                    {project.indexLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-[2px] w-full overflow-hidden bg-forest">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-gradient-to-r from-emerald via-glow to-gold"
              style={{
                transform: prefersReduced
                  ? `scaleX(${(safePos + 1) / Math.max(1, filteredEntries.length)})`
                  : "scaleX(0.06)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Accessible Classified Mission Modal (Portaled above layered pinning contexts) */}
      {modalProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={modalBackdropRef}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-void/92 p-4 backdrop-blur-md md:p-8"
            role="presentation"
            onClick={() => onModalProjectChange(null)}
          >
            <div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="mission-modal-title"
              className="w-fit max-w-[min(92vw,66rem)]"
              onClick={(e) => e.stopPropagation()}
            >
              <EditorialFrame
                accent="gold"
                size="modal"
                label={`CLASSIFIED DOSSIER // MISSION ${modalProject.indexLabel}`}
                className="bg-obsidian p-5 md:p-6"
                contentClassName="pt-4 lg:overflow-hidden"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-7">
                  {/* Left on Laptop: Intrinsic aspect-ratio frame; Below header on Mobile/Tablet */}
                  <div className="order-2 flex shrink-0 justify-center lg:order-1 lg:justify-start">
                    <div className="relative inline-block max-w-full overflow-hidden border border-bronze/75 bg-void">
                      <Image
                        src={modalProject.screenshot}
                        alt={`${modalProject.name} system view`}
                        width={1920}
                        height={1200}
                        sizes="(max-width: 1024px) 92vw, 540px"
                        className="block h-auto max-h-[52dvh] w-auto max-w-full object-contain lg:max-h-[68dvh] lg:max-w-[min(45vw,540px)]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-void/85 to-transparent"
                      />
                      <div className="absolute right-3 bottom-2.5 left-3 hidden items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-silver lg:flex">
                        <span>{modalProject.visualIdentityLabel}</span>
                        <span className="border border-gold/65 bg-void/90 px-2 py-0.5 text-glow">
                          {modalProject.categoryLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right on Laptop: Content-sized scrollable panel with hidden scrollbar */}
                  <div
                    data-lenis-prevent
                    className="order-1 contents lg:order-2 lg:flex lg:max-h-[calc(88dvh-6rem)] lg:w-[min(42vw,31rem)] lg:min-w-0 lg:flex-col lg:gap-5 lg:overflow-y-auto lg:overscroll-contain lg:pr-1 no-scrollbar"
                  >
                    <div className="order-1 flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-glow">
                          {modalProject.categoryLabel}
                        </p>
                        <h3
                          id="mission-modal-title"
                          className="mt-1 font-display text-3xl tracking-[0.04em] text-ink uppercase md:text-4xl"
                        >
                          {modalProject.name}
                        </h3>
                      </div>

                      <button
                        ref={closeModalBtnRef}
                        type="button"
                        aria-label="Close mission dossier"
                        onClick={() => onModalProjectChange(null)}
                        className="flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-bronze bg-panel text-ink hover:border-gold cursor-pointer"
                      >
                        <X className="size-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="order-3 space-y-4 lg:order-2">
                      <p className="font-sans text-sm leading-relaxed text-silver md:text-base">
                        {modalProject.summary}
                      </p>

                      <div className="border-l-2 border-gold bg-void/80 p-3.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                          ARCHITECTURE PIPELINE
                        </p>
                        <p className="mt-1 font-sans text-sm text-ink">
                          {modalProject.architectureNote}
                        </p>
                      </div>

                      <ul className="space-y-1.5">
                        {modalProject.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 font-sans text-sm text-silver"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 bg-glow"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {modalProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-bronze/60 bg-panel px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-silver"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="order-4 flex flex-wrap items-center justify-between gap-3 border-t border-bronze/50 pt-4 lg:order-3">
                      <div className="flex flex-wrap gap-3">
                        <a
                          href={modalProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 border border-gold bg-deepgreen px-5 py-2 font-mono text-xs uppercase tracking-[0.16em] text-ink hover:border-glow hover:bg-emerald"
                        >
                          VIEW PROJECT
                          <ExternalLink className="size-3.5 text-gold" aria-hidden="true" />
                        </a>
                        <a
                          href={modalProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 border border-bronze bg-panel px-5 py-2 font-mono text-xs uppercase tracking-[0.16em] text-silver hover:border-gold hover:text-ink"
                        >
                          <Github className="size-3.5 text-glow" aria-hidden="true" />
                          SOURCE CODE
                        </a>
                      </div>

                      <DoomButton
                        variant="ghost"
                        onClick={() => onModalProjectChange(null)}
                      >
                        CLOSE [ESC]
                      </DoomButton>
                    </div>
                  </div>
                </div>
              </EditorialFrame>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
