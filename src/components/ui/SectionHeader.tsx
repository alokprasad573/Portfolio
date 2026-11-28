import React from "react";

interface SectionHeaderProps {
  indexNumber: string;
  eyebrow: string;
  titlePrimary: string;
  titleAccent?: string;
  headingId: string;
  subtitle?: string;
}

export function SectionHeader({
  indexNumber,
  eyebrow,
  titlePrimary,
  titleAccent,
  headingId,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="relative space-y-5">
      <div className="relative flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="relative space-y-2">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -left-2 -z-10 select-none font-display text-[6.5rem] leading-none text-gold/[0.06] md:-top-14 md:text-[9.5rem]"
          >
            {indexNumber}
          </span>

          <p className="inline-flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.28em] text-gold">
            <span className="size-1.5 bg-crimson" aria-hidden="true" />
            <span>
              {indexNumber} {"//"} {eyebrow}
            </span>
          </p>

          <h2
            id={headingId}
            className="font-display text-[clamp(2.4rem,6vw,4.75rem)] leading-[0.94] tracking-[0.02em] text-ink uppercase"
          >
            {titlePrimary}{" "}
            {titleAccent && <span className="text-glow">{titleAccent}</span>}
          </h2>
        </div>

        {subtitle && (
          <p className="max-w-md font-sans text-sm leading-relaxed text-silver">
            {subtitle}
          </p>
        )}
      </div>

      <div className="doom-divider" aria-hidden="true" />
    </div>
  );
}
