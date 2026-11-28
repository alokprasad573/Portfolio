"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Award, Crosshair, MapPin, Terminal, Trophy, Users } from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  EXTRACURRICULAR_ACTIVITIES,
  HACKATHON_ACTIVITIES,
} from "@/data/activities";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { createScrollReveal } from "@/animations/transitions";
import { EditorialFrame } from "@/components/ui/EditorialFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Activities() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollAnimation(sectionRef, (section, helpers) => {
    const ctx = createScrollReveal(section, {
      selector: "[data-activity-reveal]",
      reducedMotion: helpers.reducedMotion,
    });
    return () => ctx.revert();
  });

  return (
    <section
      ref={sectionRef}
      id="activities"
      aria-labelledby="activities-heading"
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden bg-obsidian px-5 pt-22 pb-12 md:px-10 md:pt-24 md:pb-14"
    >
      {/* Breached bronze-steel vault backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-24"
      >
        <Image
          src={PROFILE.activitiesBackdropSrc}
          alt={PROFILE.activitiesBackdropAlt}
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

      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-10">
        <div data-activity-reveal>
          <SectionHeader
            indexNumber="05"
            eyebrow="EXTRACURRICULAR ACTIVITIES"
            titlePrimary="EXTRACURRICULAR"
            titleAccent="ACTIVITIES"
            headingId="activities-heading"
            subtitle="Hackathon engineering builds, campus leadership, technical club participation, and timed debugging honors."
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left 7 Columns: Hackbyte 4.0 Hackathon Build — RoadWatch-AI */}
          <div data-activity-reveal className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-gold">
              <Terminal className="size-4 text-glow" aria-hidden="true" />
              <span>HACKATHON FIELD DEPLOYMENT</span>
            </div>

            {HACKATHON_ACTIVITIES.map((hack) => (
              <EditorialFrame
                key={hack.id}
                accent="emerald"
                label={`HACKATHON ${hack.indexLabel} // ${hack.date.toUpperCase()}`}
                className="relative overflow-hidden p-6 md:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 right-5 select-none font-display text-[6.5rem] leading-none text-gold/[0.06]"
                >
                  {hack.indexLabel}
                </span>

                <div className="relative z-10 space-y-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="border border-gold/70 bg-deepgreen px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                        {hack.event}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                        <MapPin className="size-3.5 text-glow" aria-hidden="true" />
                        {hack.venue}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl tracking-[0.03em] text-ink uppercase md:text-4xl">
                      {hack.title}
                    </h3>
                    <p className="font-tech text-xs uppercase tracking-[0.16em] text-glow md:text-sm">
                      {hack.subtitle}
                    </p>
                  </div>

                  <ul className="space-y-2.5">
                    {hack.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-silver"
                      >
                        <Crosshair
                          className="mt-1 size-3.5 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2 border-t border-bronze/50 pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      TECH STACK
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {hack.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-bronze/65 bg-void px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-silver"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </EditorialFrame>
            ))}
          </div>

          {/* Right 5 Columns: Extracurricular Leadership & Honors */}
          <div className="space-y-4 lg:col-span-5">
            <div
              data-activity-reveal
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-silver"
            >
              <Users className="size-4 text-gold" aria-hidden="true" />
              <span>CAMPUS &amp; COMMUNITY RECORD</span>
            </div>

            <div className="space-y-4">
              {EXTRACURRICULAR_ACTIVITIES.map((item) => (
                <div key={item.id} data-activity-reveal>
                  <EditorialFrame
                    accent={item.featuredAward ? "emerald" : "gold"}
                    label={`${item.category.toUpperCase()} // ${item.duration.toUpperCase()}`}
                    className="p-5"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-tech text-sm font-bold uppercase text-ink md:text-base">
                            {item.title} — {item.organization}
                          </h3>
                        </div>

                        {item.featuredAward ? (
                          <Trophy
                            className="size-4 shrink-0 text-gold"
                            aria-hidden="true"
                          />
                        ) : (
                          <Award
                            className="size-4 shrink-0 text-glow"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <p className="font-sans text-xs leading-relaxed text-silver md:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </EditorialFrame>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
