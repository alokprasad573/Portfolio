"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Check, Copy, FileDown, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SOCIALS } from "@/data/socials";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { createScrollReveal } from "@/animations/transitions";
import { DoomButton } from "@/components/ui/Button";
import { EditorialFrame } from "@/components/ui/EditorialFrame";

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
  website: string;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  topic: "Software Engineering Role",
  message: "",
  website: "",
};

const TOPIC_OPTIONS = [
  "Software Engineering Role",
  "Full-Stack / AI Systems Build",
  "Security & Architecture Collaboration",
  "General Engineering Inquiry",
] as const;

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useScrollAnimation(sectionRef, (section, helpers) => {
    const ctx = createScrollReveal(section, {
      selector: "[data-contact-reveal]",
      reducedMotion: helpers.reducedMotion,
    });
    return () => ctx.revert();
  });

  const validateClient = (data: FormState) => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (data.name.trim().length < 2) {
      errors.name = "Enter at least 2 characters for sender name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = "Enter a valid return email address.";
    }
    if (data.message.trim().length < 10) {
      errors.message = "Message payload must be at least 10 characters.";
    }
    return errors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validateClient(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitStatus("error");
      setStatusMessage("Resolve highlighted fields before transmitting.");
      return;
    }

    setFieldErrors({});
    setSubmitStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        errors?: Partial<Record<keyof FormState, string>>;
      };

      if (!response.ok || !json.ok) {
        if (json.errors) {
          setFieldErrors(json.errors);
        }
        setSubmitStatus("error");
        setStatusMessage(
          json.error ??
            json.message ??
            "Transmission gateway returned an error. Use direct email below.",
        );
        return;
      }

      setSubmitStatus("success");
      setStatusMessage(
        json.message ?? "Signal transmitted and acknowledged by Command Center.",
      );
      setForm(INITIAL_FORM);
    } catch {
      setSubmitStatus("error");
      setStatusMessage("Network error occurred. Use direct email fallback.");
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[DOOMSDAY PORTFOLIO // ${form.topic}] ${form.name || "Engineering Inquiry"}`,
  )}&body=${encodeURIComponent(form.message)}`;

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex flex-1 flex-col justify-center overflow-hidden bg-void px-5 pt-22 pb-10 md:px-10 md:pt-24 md:pb-12"
    >
      {/* Destroyed architectural emerald/bronze fortress backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
      >
        <Image
          src={PROFILE.contactBackdropSrc}
          alt={PROFILE.contactBackdropAlt}
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(40, 97, 60, 0.25) 0%, rgba(8, 11, 9, 0.88) 60%, #080B09 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-10">
        {/* Verbatim Closing Editorial Composition */}
        <div data-contact-reveal className="space-y-5">
          <p className="inline-flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.28em] text-gold">
            <span className="size-1.5 bg-crimson" aria-hidden="true" />
            <span>06 {"//"} THE FINAL TRANSMISSION</span>
          </p>
          <h2
            id="contact-heading"
            className="font-display text-[clamp(2.8rem,7vw,5.75rem)] leading-[0.9] tracking-[0.015em] text-ink uppercase"
          >
            THE NEXT CHAPTER
            <br />
            STARTS HERE.
            <br />
            <span className="text-glow">LET&apos;S BUILD</span>
            <br />
            SOMETHING EXTRAORDINARY.
          </h2>
          <div className="doom-divider" aria-hidden="true" />
        </div>

        {/* Two-Column Contact Channels & Encrypted Form */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div data-contact-reveal className="space-y-6 lg:col-span-5">
            <EditorialFrame
              accent="gold"
              label="DIRECT FREQUENCY & PROFILES"
              className="p-6"
            >
              <div className="space-y-5">
                <div className="space-y-2 border border-bronze/65 bg-void p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    PRIMARY EMAIL
                  </p>
                  <p className="break-all font-mono text-sm text-ink">
                    {PROFILE.email}
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <DoomButton
                      size="sm"
                      variant="primary"
                      onClick={handleCopyEmail}
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="size-3.5 text-gold" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5 text-gold" aria-hidden="true" />
                          Copy Email
                        </>
                      )}
                    </DoomButton>
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-9 items-center gap-1.5 border border-bronze bg-panel px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-silver hover:border-gold hover:text-ink"
                    >
                      <Mail className="size-3.5 text-glow" aria-hidden="true" />
                      Mail Client
                    </a>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    VERIFIED LINKS
                  </p>
                  {SOCIALS.map((node) => (
                    <a
                      key={node.id}
                      href={node.href}
                      target={node.external ? "_blank" : undefined}
                      rel={node.external ? "noopener noreferrer" : undefined}
                      className="flex items-center justify-between border border-bronze/60 bg-void/90 px-4 py-3 transition-colors hover:border-gold"
                    >
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink">
                          {node.label}
                        </p>
                        <p className="font-sans text-xs text-muted">
                          {node.description}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-gold">
                        {node.value}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </EditorialFrame>
          </div>

          <div data-contact-reveal className="lg:col-span-7">
            <EditorialFrame
              accent="emerald"
              label="TRANSMISSION FORM // POST /api/contact"
              className="p-6 md:p-8"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, website: e.target.value }))
                    }
                    suppressHydrationWarning
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-silver"
                    >
                      Sender Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Recruiter / Engineering Lead"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "contact-name-error" : undefined
                      }
                      suppressHydrationWarning
                      className="min-h-11 w-full border border-bronze/75 bg-void px-3.5 py-2.5 font-sans text-sm text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                    />
                    {fieldErrors.name && (
                      <p
                        id="contact-name-error"
                        className="font-mono text-[11px] text-crimson"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-silver"
                    >
                      Return Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="name@company.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "contact-email-error" : undefined
                      }
                      suppressHydrationWarning
                      className="min-h-11 w-full border border-bronze/75 bg-void px-3.5 py-2.5 font-sans text-sm text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p
                        id="contact-email-error"
                        className="font-mono text-[11px] text-crimson"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-topic"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-silver"
                  >
                    Mission Directive
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={form.topic}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, topic: e.target.value }))
                    }
                    suppressHydrationWarning
                    className="min-h-11 w-full border border-bronze/75 bg-void px-3.5 py-2.5 font-sans text-sm text-ink focus:border-gold focus:outline-none"
                  >
                    {TOPIC_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-silver"
                  >
                    Transmission Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Role details, system architecture goals, timeline, or collaboration inquiry..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "contact-message-error" : undefined
                    }
                    suppressHydrationWarning
                    className="w-full resize-y border border-bronze/75 bg-void px-3.5 py-2.5 font-sans text-sm text-ink placeholder:text-muted focus:border-gold focus:outline-none"
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-message-error"
                      className="font-mono text-[11px] text-crimson"
                    >
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div aria-live="polite" className="min-h-6">
                  {submitStatus === "success" && (
                    <p className="border border-glow bg-deepgreen px-3.5 py-2 font-mono text-xs text-ink">
                      TRANSMISSION ACKNOWLEDGED // {statusMessage}
                    </p>
                  )}
                  {submitStatus === "error" && statusMessage && (
                    <p className="border border-crimson bg-void px-3.5 py-2 font-mono text-xs text-crimson">
                      TRANSMISSION ALERT // {statusMessage}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-bronze/50 pt-4">
                  <DoomButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={submitStatus === "submitting"}
                  >
                    <Send className="size-3.5 text-gold" aria-hidden="true" />
                    {submitStatus === "submitting"
                      ? "TRANSMITTING..."
                      : "TRANSMIT SIGNAL"}
                  </DoomButton>

                  <a
                    href="/api/resume"
                    download
                    className="inline-flex min-h-11 items-center gap-2 border border-bronze bg-panel px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-silver hover:border-gold hover:text-ink"
                  >
                    <FileDown className="size-3.5 text-glow" aria-hidden="true" />
                    RESUME TXT
                  </a>
                </div>
              </form>
            </EditorialFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
