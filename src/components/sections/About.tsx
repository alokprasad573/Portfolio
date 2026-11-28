"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, FileDown, Github, Linkedin } from "lucide-react";
import { ENGINEERING_PILLARS, PROFILE } from "@/data/profile";
import { IMPACT_METRICS } from "@/data/impact";
import { SOCIALS } from "@/data/socials";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { createAboutTimeline } from "@/animations/about";
import { EditorialFrame } from "@/components/ui/EditorialFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface AboutProps {
  onSelectProjectById: (projectId: string) => void;
}

export function About({ onSelectProjectById }: AboutProps) {
  const [pillarIdx, setPillarIdx] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const activePillar =
    ENGINEERING_PILLARS[pillarIdx] ?? ENGINEERING_PILLARS[0];
  const github = SOCIALS.find((s) => s.id === "github");
  const linkedin = SOCIALS.find((s) => s.id === "linkedin");

  useScrollAnimation(sectionRef, (section, { reducedMotion }) => {
    const ctx = createAboutTimeline(
      section,
      portraitRef.current,
      statsRef.current,
      reducedMotion,
    );
    return () => ctx.revert();
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden bg-forest/70 px-5 pt-22 pb-12 md:px-10 md:pt-24 md:pb-14"
    >
      {/* Patinated architectural bulkhead backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-24"
      >
        <Image
          src={PROFILE.classifiedBackdropSrc}
          alt={PROFILE.classifiedBackdropAlt}
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void via-forest/80 to-obsidian"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-12">
        <div data-about-reveal>
          <SectionHeader
            indexNumber="01"
            eyebrow="CLASSIFIED PROFILE"
            titlePrimary="CLASSIFIED"
            titleAccent="PROFILE"
            headingId="about-heading"
            subtitle="Verified engineering identity, core architectural focus, and technical philosophy."
          />
        </div>

        {/* Two-Column Editorial Dossier */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left 5 Columns: Portrait & Classified Identification Table */}
          <div data-about-reveal className="lg:col-span-5">
            <EditorialFrame
              accent="gold"
              label={`PERSONNEL FILE // ${PROFILE.callsign}`}
              className="p-5"
            >
              <div className="space-y-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-bronze/75 bg-void">
                  <div
                    ref={portraitRef}
                    data-about-parallax
                    className="relative h-full w-full scale-105"
                  >
                    <Image
                      src={PROFILE.portraitSrc}
                      alt={PROFILE.portraitAlt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top contrast-110 saturate-75"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/85 via-transparent to-transparent"
                  />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                    <span>SUBJECT // {PROFILE.handle}</span>
                    <span className="inline-flex items-center gap-1.5 border border-gold/70 bg-deepgreen/90 px-2 py-0.5 text-ink">
                      <span className="size-1.5 bg-emerald" aria-hidden="true" />
                      {PROFILE.status}
                    </span>
                  </div>
                </div>

                <dl className="divide-y divide-bronze/45 border-t border-bronze/55 font-mono text-xs uppercase tracking-[0.14em]">
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-muted">IDENTITY</dt>
                    <dd className="text-right font-bold text-ink">
                      {PROFILE.callsign} ({PROFILE.name})
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-muted">ROLE</dt>
                    <dd className="text-right text-silver">{PROFILE.role}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-muted">STATUS</dt>
                    <dd className="text-right font-bold text-glow">
                      {PROFILE.status}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-muted">EDUCATION</dt>
                    <dd className="text-right text-gold">
                      B.Tech CSE (2023-2027)
                    </dd>
                  </div>
                </dl>
              </div>
            </EditorialFrame>
          </div>

          {/* Right 7 Columns: Biography, Philosophy & Engineering Pillars */}
          <div data-about-reveal className="lg:col-span-7">
            <EditorialFrame
              accent="emerald"
              label="OPERATIONAL BRIEF & PHILOSOPHY"
              className="p-6 md:p-8"
            >
              <div className="space-y-6">
                <div className="space-y-3">
                  <p className="font-sans text-base leading-relaxed text-ink">
                    {PROFILE.aboutParagraph1}
                  </p>
                  <p className="font-sans text-sm leading-relaxed text-silver">
                    {PROFILE.aboutParagraph2}
                  </p>
                </div>

                <div className="border-l-2 border-gold bg-void/75 px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                    CURRENT LEARNING &amp; ENGINEERING FOCUS
                  </p>
                  <p className="mt-1 font-sans text-sm text-silver">
                    {PROFILE.currentFocus}
                  </p>
                </div>

                {/* Interactive Technical Track Selector */}
                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    CORE ENGINEERING TRACKS
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ENGINEERING_PILLARS.map((pillar, idx) => {
                      const active = idx === pillarIdx;
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          onClick={() => setPillarIdx(idx)}
                          aria-pressed={active}
                          className={`min-h-9 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                            active
                              ? "border-gold bg-deepgreen text-ink"
                              : "border-bronze/65 bg-void text-muted hover:border-gold hover:text-ink"
                          }`}
                        >
                          {pillar.indexLabel} {"//"} {pillar.subtitle}
                        </button>
                      );
                    })}
                  </div>

                  <div className="border border-bronze/60 bg-void/85 p-4">
                    <p className="font-tech text-xs font-bold uppercase tracking-[0.12em] text-glow">
                      {activePillar.title}
                    </p>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-silver md:text-sm">
                      {activePillar.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activePillar.featuredProjectIds.map((pid, idx) => (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => onSelectProjectById(pid)}
                          className="inline-flex items-center gap-1 border border-bronze/75 bg-panel px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-silver transition-colors hover:border-gold hover:text-ink cursor-pointer"
                        >
                          {activePillar.featuredProjectLabels[idx]}
                          <ArrowUpRight className="size-3 text-gold" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Verified External Profiles & Resume */}
                <div className="flex flex-wrap items-center gap-3 border-t border-bronze/50 pt-5">
                  {github && (
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 border border-bronze/80 bg-panel px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-silver transition-colors hover:border-gold hover:text-ink"
                    >
                      <Github className="size-4 text-glow" aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                  {linkedin && (
                    <a
                      href={linkedin.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 border border-bronze/80 bg-panel px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-silver transition-colors hover:border-gold hover:text-ink"
                    >
                      <Linkedin className="size-4 text-glow" aria-hidden="true" />
                      LinkedIn
                    </a>
                  )}
                  <a
                    href="/api/resume"
                    download
                    className="inline-flex min-h-10 items-center gap-2 border border-bronze/70 bg-transparent px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-silver transition-colors hover:border-gold hover:text-ink"
                  >
                    <FileDown className="size-4 text-gold" aria-hidden="true" />
                    Resume TXT
                  </a>
                </div>
              </div>
            </EditorialFrame>
          </div>
        </div>

        {/* Bottom Verified Telemetry Row */}
        <div
          ref={statsRef}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {IMPACT_METRICS.map((metric) => (
            <EditorialFrame key={metric.id} accent="gold" className="p-5">
              <div className="flex items-start justify-between">
                <span
                  data-stat-counter={metric.value}
                  className="font-display text-5xl leading-none tabular-nums"
                  style={{ color: metric.accentHex }}
                >
                  {String(metric.value).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1 size-2"
                  style={{ backgroundColor: metric.accentHex }}
                />
              </div>
              <h3 className="mt-3 font-tech text-xs font-bold uppercase tracking-[0.14em] text-ink">
                {metric.label}
              </h3>
              <p className="mt-1.5 font-sans text-xs leading-relaxed text-muted">
                {metric.detail}
              </p>
            </EditorialFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
