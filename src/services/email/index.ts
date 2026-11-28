import nodemailer from "nodemailer";
import { PROFILE } from "@/data/profile";

export type EmailProvider = "resend" | "smtp";

export interface SendContactEmailInput {
  name: string;
  email: string;
  topic: string;
  message: string;
  referenceId: string;
  receivedAt: string;
}

export interface SendContactEmailResult {
  provider: EmailProvider;
  messageId: string;
}

/** Raised when no real email provider credentials are configured in env. */
export class EmailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigError";
  }
}

/** Raised when the upstream email provider fails to accept the message. */
export class EmailDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailDeliveryError";
  }
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailContent(input: SendContactEmailInput): {
  subject: string;
  html: string;
  text: string;
} {
  const safeTopic = stripHeaderBreaks(input.topic) || "General Engineering Inquiry";
  const safeName = stripHeaderBreaks(input.name);
  const safeEmail = stripHeaderBreaks(input.email);
  const safeRef = stripHeaderBreaks(input.referenceId);

  const subject = `[DOOMSDAY PORTFOLIO // ${safeTopic}] ${safeName} (${safeRef})`;

  const text = [
    `DOOMSDAY PORTFOLIO — NEW TRANSMISSION`,
    `Reference: ${safeRef}`,
    `Received:  ${input.receivedAt}`,
    `Sender:    ${safeName} <${safeEmail}>`,
    `Directive: ${safeTopic}`,
    ``,
    `MESSAGE`,
    `-------`,
    input.message,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#080b09;color:#e8e9e1;font-family:Inter,Segoe UI,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#101612;border:1px solid #755b37;">
      <tr>
        <td style="padding:20px 24px;border-bottom:1px solid #755b37;background-color:#14251b;">
          <p style="margin:0 0 6px 0;font-family:'Space Mono',Consolas,monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#b49359;">
            06 // DOOMSDAY TRANSMISSION LOG
          </p>
          <h1 style="margin:0;font-size:20px;line-height:1.3;color:#e8e9e1;">
            New Contact Message from ${escapeHtml(safeName)}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:13px;line-height:1.6;border-collapse:collapse;">
            <tr>
              <td style="padding:6px 0;color:#929a90;width:120px;font-family:'Space Mono',Consolas,monospace;font-size:11px;text-transform:uppercase;">Reference</td>
              <td style="padding:6px 0;color:#b49359;font-family:'Space Mono',Consolas,monospace;">${escapeHtml(safeRef)}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#929a90;font-family:'Space Mono',Consolas,monospace;font-size:11px;text-transform:uppercase;">Sender</td>
              <td style="padding:6px 0;color:#e8e9e1;">${escapeHtml(safeName)}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#929a90;font-family:'Space Mono',Consolas,monospace;font-size:11px;text-transform:uppercase;">Return Email</td>
              <td style="padding:6px 0;"><a href="mailto:${escapeHtml(safeEmail)}" style="color:#91a85c;text-decoration:none;">${escapeHtml(safeEmail)}</a></td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#929a90;font-family:'Space Mono',Consolas,monospace;font-size:11px;text-transform:uppercase;">Directive</td>
              <td style="padding:6px 0;color:#e8e9e1;">${escapeHtml(safeTopic)}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#929a90;font-family:'Space Mono',Consolas,monospace;font-size:11px;text-transform:uppercase;">Timestamp</td>
              <td style="padding:6px 0;color:#bfc4bc;font-family:'Space Mono',Consolas,monospace;font-size:12px;">${escapeHtml(input.receivedAt)}</td>
            </tr>
          </table>

          <div style="margin-top:18px;padding:16px;background-color:#080b09;border-left:2px solid #28613c;color:#e8e9e1;font-size:14px;line-height:1.65;white-space:pre-wrap;">${escapeHtml(input.message)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;border-top:1px solid rgba(117,91,55,0.5);font-family:'Space Mono',Consolas,monospace;font-size:11px;color:#929a90;">
          Reply directly to this email to respond to ${escapeHtml(safeName)} (${escapeHtml(safeEmail)}).
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text };
}

async function sendViaResend(
  apiKey: string,
  toEmail: string,
  replyToEmail: string,
  content: { subject: string; html: string; text: string },
): Promise<SendContactEmailResult> {
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Doomsday Portfolio <onboarding@resend.dev>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: replyToEmail,
      subject: content.subject,
      html: content.html,
      text: content.text,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new EmailDeliveryError(
      `Resend API rejected message (${response.status}): ${errorText.slice(0, 240)}`,
    );
  }

  const data = (await response.json().catch(() => ({}))) as { id?: string };
  return {
    provider: "resend",
    messageId: data.id ?? "resend-accepted",
  };
}

async function sendViaSmtp(
  toEmail: string,
  replyToEmail: string,
  content: { subject: string; html: string; text: string },
): Promise<SendContactEmailResult> {
  const user = process.env.SMTP_USER?.trim() ?? "";
  const pass = process.env.SMTP_PASS?.trim() ?? "";
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const parsedPort = Number.parseInt(process.env.SMTP_PORT?.trim() || "465", 10);
  const port = Number.isFinite(parsedPort) ? parsedPort : 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.trim().toLowerCase() === "true"
    : port === 465;

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || `"Doomsday Portfolio" <${user}>`;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const info = await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    replyTo: replyToEmail,
    subject: content.subject,
    text: content.text,
    html: content.html,
  });

  return {
    provider: "smtp",
    messageId: info.messageId || "smtp-accepted",
  };
}

/**
 * Dispatches a portfolio contact form submission via configured real email provider.
 * Priority: Resend HTTPS API (`RESEND_API_KEY`) -> SMTP/Gmail (`SMTP_USER` + `SMTP_PASS`).
 */
export async function sendContactEmail(
  input: SendContactEmailInput,
): Promise<SendContactEmailResult> {
  const toEmail = stripHeaderBreaks(
    process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.email,
  );
  const replyToEmail = stripHeaderBreaks(input.email);
  const content = buildEmailContent(input);

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    return sendViaResend(resendKey, toEmail, replyToEmail, content);
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    return sendViaSmtp(toEmail, replyToEmail, content);
  }

  throw new EmailConfigError(
    "No email provider configured. Set RESEND_API_KEY or SMTP_USER/SMTP_PASS in environment.",
  );
}
