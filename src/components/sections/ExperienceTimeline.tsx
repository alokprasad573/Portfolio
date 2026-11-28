"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
  X,
} from "lucide-react";
import { EDUCATION } from "@/data/education";
import { CERTIFICATIONS } from "@/data/certifications";
import { ENGINEERING_MILESTONES } from "@/data/impact";
import { useAnimation } from "@/hooks/use-animation";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { createExperienceTimeline } from "@/animations/experience";
import { animateDialogEntrance } from "@/animations/transitions";
import { EditorialFrame } from "@/components/ui/EditorialFrame";
import { DoomButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface ExperienceTimelineProps {
  activeCertId: string | null;
  onCertChange: (certId: string | null) => void;
}

export function ExperienceTimeline({
  activeCertId,
  onCertChange,
}: ExperienceTimelineProps) {
  const { reducedMotion: prefersReduced } = useAnimation();

  const sectionRef = useRef<HTMLElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const certBackdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const activeCert = useMemo(
    () =>
      activeCertId
        ? CERTIFICATIONS.find((c) => c.id === activeCertId) ?? null
        : null,
    [activeCertId],
  );

  useScrollAnimation(sectionRef, (section, helpers) => {
    const ctx = createExperienceTimeline(
      {
        section,
        orb: orbRef.current,
        path: pathRef.current,
      },
      helpers.reducedMotion,
    );
    return () => ctx.revert();
  });

  useEffect(() => {
    if (!activeCert) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const animCtx = animateDialogEntrance(
      certBackdropRef.current,
      modalRef.current,
      prefersReduced,
    );
    const rafId = requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCertChange(null);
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
  }, [activeCert, onCertChange, prefersReduced]);

  const orderedEducation = useMemo(() => [...EDUCATION].reverse(), []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative flex min-h-dvh flex-col justify-center bg-forest/55 px-5 pt-22 pb-12 md:px-10 md:pt-24 md:pb-14"
    >
      <div className="mx-auto w-full max-w-7xl space-y-10">
        <SectionHeader
          indexNumber="04"
          eyebrow="THE JOURNEY"
          titlePrimary="TIMELINE &"
          titleAccent="CREDENTIALS"
          headingId="experience-heading"
          subtitle="Verified academic chronology, core software engineering milestones, and technical certifications."
        />

        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Emerald & Gold Vertical SVG MotionPath Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative hidden lg:col-span-1 lg:block"
          >
            <svg
              className="h-full min-h-[760px] w-full overflow-visible"
              viewBox="0 0 80 800"
              preserveAspectRatio="none"
            >
              <path
                ref={pathRef}
                id="timeline-motion-path"
                d="M 40 20 L 40 780"
                fill="none"
                stroke="#B49359"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                strokeOpacity="0.7"
              />
            </svg>

            <div
              ref={orbRef}
              id="timeline-emerald-orb"
              className="absolute top-0 left-0 size-4 border border-gold bg-emerald shadow-[0_0_18px_rgba(145,168,92,0.85)]"
            />
          </div>

          {/* Left Stream: Academic History + Engineering Milestones */}
          <div className="space-y-10 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-gold">
                <GraduationCap className="size-4 text-glow" aria-hidden="true" />
                <span>ACADEMIC FOUNDATION</span>
              </div>

              <div className="space-y-4">
                {orderedEducation.map((edu) => (
                  <div key={edu.id} data-timeline-item>
                    <EditorialFrame
                      accent="gold"
                      label={`STAGE ${edu.indexLabel} // ${edu.duration}`}
                      className="relative overflow-hidden p-5"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-2 right-4 font-display text-6xl text-gold/[0.08]"
                      >
                        {edu.indexLabel}
                      </span>

                      <div className="relative z-10 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-tech text-sm font-bold uppercase text-ink md:text-base">
                            {edu.degree}
                          </h3>
                          <span className="border border-gold/70 bg-deepgreen px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                            {edu.status}
                          </span>
                        </div>

                        <p className="font-sans text-sm font-medium text-silver">
                          {edu.institution}
                        </p>
                        {edu.institutionNote && (
                          <p className="font-sans text-xs text-muted">
                            {edu.institutionNote}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              className="size-3.5 text-glow"
                              aria-hidden="true"
                            />
                            {edu.location}
                          </span>
                          <span className="text-gold">{edu.coordinate}</span>
                        </div>
                      </div>
                    </EditorialFrame>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-silver">
                <CheckCircle2 className="size-4 text-glow" aria-hidden="true" />
                <span>VERIFIED ENGINEERING MILESTONES</span>
              </div>

              <div className="space-y-3">
                {ENGINEERING_MILESTONES.map((milestone) => (
                  <div key={milestone.id} data-timeline-item>
                    <EditorialFrame accent="emerald" className="p-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-tech text-sm font-bold uppercase text-ink">
                            {milestone.title}
                          </h3>
                          <span className="font-mono text-xs text-gold">
                            #{milestone.indexLabel}
                          </span>
                        </div>
                        <p className="font-sans text-xs leading-relaxed text-silver md:text-sm">
                          {milestone.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {milestone.evidenceProjects.map((proj) => (
                            <span
                              key={proj}
                              className="border border-bronze/60 bg-void px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold"
                            >
                              {proj}
                            </span>
                          ))}
                        </div>
                      </div>
                    </EditorialFrame>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Stream: Verified Certifications */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-silver">
              <Award className="size-4 text-gold" aria-hidden="true" />
              <span>VERIFIED CERTIFICATIONS</span>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} data-timeline-item>
                  <EditorialFrame
                    accent="gold"
                    label={`RECORD ${cert.indexLabel} // ${cert.date.toUpperCase()}`}
                    className="p-5"
                  >
                    <div className="space-y-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-glow">
                          {cert.provider}
                        </p>
                        <h3 className="mt-1 font-tech text-sm font-bold uppercase text-ink md:text-base">
                          {cert.title}
                        </h3>
                      </div>

                      <p className="font-sans text-xs leading-relaxed text-silver md:text-sm">
                        {cert.summary}
                      </p>

                      {cert.credentialCode && (
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                          ID: {cert.credentialCode}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        {cert.canEmbedImage && cert.previewImage && (
                          <DoomButton
                            size="sm"
                            variant="primary"
                            onClick={() => onCertChange(cert.id)}
                          >
                            <ShieldCheck className="size-3.5 text-gold" aria-hidden="true" />
                            Inspect Certificate
                          </DoomButton>
                        )}
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 border border-bronze bg-panel px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-silver hover:border-gold hover:text-ink"
                        >
                          Verify Issuer
                          <ExternalLink className="size-3 text-glow" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </EditorialFrame>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Certificate Lightbox (Portaled above layered pinning contexts) */}
      {activeCert &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={certBackdropRef}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-void/92 p-4 backdrop-blur-md md:p-8"
            role="presentation"
            onClick={() => onCertChange(null)}
          >
            <div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-dialog-title"
              className="w-fit max-w-[min(92vw,64rem)]"
              onClick={(e) => e.stopPropagation()}
            >
              <EditorialFrame
                accent="gold"
                size="modal"
                label={`VERIFIED CREDENTIAL // ${activeCert.provider.toUpperCase()}`}
                className="bg-obsidian p-5 md:p-6"
                contentClassName="pt-4 lg:overflow-hidden"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-7">
                  {activeCert.previewImage && (
                    <div className="order-2 flex shrink-0 justify-center lg:order-1 lg:justify-start">
                      <div className="inline-block max-w-full overflow-hidden border border-bronze/75 bg-void">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={activeCert.previewImage}
                          alt={`${activeCert.title} credential certificate`}
                          className="block h-auto max-h-[54dvh] w-auto max-w-full object-contain lg:max-h-[68dvh] lg:max-w-[min(45vw,540px)]"
                        />
                      </div>
                    </div>
                  )}

                  <div
                    data-lenis-prevent
                    className={
                      activeCert.previewImage
                        ? "order-1 contents lg:order-2 lg:flex lg:max-h-[calc(88dvh-6rem)] lg:w-[min(40vw,26rem)] lg:min-w-0 lg:flex-col lg:justify-between lg:gap-5 lg:overflow-y-auto lg:overscroll-contain no-scrollbar"
                        : "order-1 contents lg:flex lg:max-h-[calc(88dvh-6rem)] lg:w-[min(86vw,34rem)] lg:min-w-0 lg:flex-col lg:justify-between lg:gap-5 lg:overflow-y-auto lg:overscroll-contain no-scrollbar"
                    }
                  >
                    <div className="order-1 flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-glow">
                          {activeCert.date}
                        </p>
                        <h3
                          id="cert-dialog-title"
                          className="mt-1 font-tech text-lg font-bold uppercase text-ink md:text-xl"
                        >
                          {activeCert.title}
                        </h3>
                      </div>

                      <button
                        ref={closeBtnRef}
                        type="button"
                        aria-label="Close certificate preview"
                        onClick={() => onCertChange(null)}
                        className="flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-bronze bg-panel text-ink hover:border-gold cursor-pointer"
                      >
                        <X className="size-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="order-3 font-sans text-sm leading-relaxed text-silver lg:order-2">
                      {activeCert.summary}
                    </p>

                    <div className="order-4 flex flex-wrap items-center justify-between gap-3 border-t border-bronze/50 pt-4 lg:order-3">
                      <a
                        href={activeCert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 border border-gold bg-deepgreen px-5 py-2 font-mono text-xs uppercase tracking-[0.16em] text-ink hover:border-glow hover:bg-emerald"
                      >
                        Open Official Credential
                        <ExternalLink className="size-3.5 text-gold" aria-hidden="true" />
                      </a>

                      <DoomButton
                        variant="ghost"
                        onClick={() => onCertChange(null)}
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
