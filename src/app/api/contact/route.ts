import { NextRequest, NextResponse } from "next/server";
import type { ContactFormPayload } from "@/types/portfolio";
import {
  EmailConfigError,
  EmailDeliveryError,
  sendContactEmail,
} from "@/services/email";

export const runtime = "nodejs";

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 6;
const requestHits = new Map<string, number[]>();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getClientKey(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "local";
  }
  return req.headers.get("x-real-ip") ?? "local";
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (requestHits.get(key) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    requestHits.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  requestHits.set(key, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  const clientKey = getClientKey(req);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Rate limit exceeded. Wait one minute or transmit via direct email.",
      },
      { status: 429 }
    );
  }

  let body: Partial<ContactFormPayload>;
  try {
    body = (await req.json()) as Partial<ContactFormPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON transmission payload." },
      { status: 400 }
    );
  }

  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, receivedAt: new Date().toISOString() });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const rawTopic = typeof body.topic === "string" ? body.topic : "";
  const topic =
    rawTopic.replace(/[\r\n]+/g, " ").trim().slice(0, 120) ||
    "General Engineering Inquiry";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 80) {
    errors.name = "Enter operator name (2 to 80 characters).";
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 140) {
    errors.email = "Enter a valid communication address.";
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = "Provide at least 10 characters in your transmission brief.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Transmission validation failed.", errors },
      { status: 400 }
    );
  }

  const receivedAt = new Date().toISOString();
  const referenceId = `CMD-${Date.now().toString(36).toUpperCase()}`;

  try {
    const result = await sendContactEmail({
      name,
      email,
      topic,
      message,
      referenceId,
      receivedAt,
    });

    return NextResponse.json({
      ok: true,
      receivedAt,
      referenceId,
      provider: result.provider,
      message: `Signal transmitted and delivered (${referenceId}).`,
      summary: { name, email, topic },
    });
  } catch (err) {
    if (err instanceof EmailConfigError) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email delivery service is not configured yet. Please transmit via direct email below.",
        },
        { status: 503 }
      );
    }

    const detail =
      err instanceof EmailDeliveryError || err instanceof Error
        ? err.message
        : "Unknown delivery failure";
    console.error("[api/contact] Email delivery failed:", detail);

    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to deliver transmission through mail relay. Please retry or use direct email.",
      },
      { status: 502 }
    );
  }
}
